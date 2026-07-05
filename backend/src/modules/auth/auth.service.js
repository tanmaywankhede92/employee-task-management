const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const env = require('../../config/env.config');
const ApiError = require('../../utils/ApiError');
const MESSAGES = require('../../constants/messages');
const authRepository = require('./auth.repository');

class AuthService {
  async register({ fullName, email, password, role }) {
    const existing = await authRepository.findByEmail(email);
    if (existing) {
      throw ApiError.conflict(MESSAGES.AUTH.EMAIL_EXISTS);
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const userId = await authRepository.createUser({ fullName, email, hashedPassword, role });
    await authRepository.createEmployee(userId);

    const user = await authRepository.findById(userId);
    const tokens = await this.generateTokens(user, false);

    return { user, ...tokens };
  }

  async login({ email, password, rememberMe }) {
    const user = await authRepository.findByEmail(email);
    if (!user) {
      throw ApiError.unauthorized(MESSAGES.AUTH.INVALID_CREDENTIALS);
    }

    if (!user.is_active) {
      throw ApiError.forbidden('Account is deactivated');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw ApiError.unauthorized(MESSAGES.AUTH.INVALID_CREDENTIALS);
    }

    const tokens = await this.generateTokens(user, rememberMe);

    return { user, ...tokens };
  }

  async generateTokens(user, rememberMe = false) {
    const accessExpiry = rememberMe ? env.jwt.accessExpiresRemember : env.jwt.accessExpires;
    const refreshExpiry = rememberMe ? env.jwt.refreshExpiresRemember : env.jwt.refreshExpires;

    const accessToken = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      env.jwt.accessSecret,
      { expiresIn: accessExpiry }
    );

    const refreshToken = crypto.randomBytes(40).toString('hex');
    const expiresAt = this.calculateExpiry(refreshExpiry);

    await authRepository.saveRefreshToken(user.id, refreshToken, expiresAt);

    return { accessToken, refreshToken, rememberMe };
  }

  calculateExpiry(expiry) {
    const match = expiry.match(/^(\d+)([dhms])$/);
    if (!match) return new Date(Date.now() + 24 * 60 * 60 * 1000);

    const value = parseInt(match[1]);
    const unit = match[2];
    const multipliers = { d: 86400000, h: 3600000, m: 60000, s: 1000 };
    return new Date(Date.now() + value * (multipliers[unit] || 86400000));
  }

  async refreshTokens(oldRefreshToken) {
    const storedToken = await authRepository.findRefreshToken(oldRefreshToken);
    if (!storedToken) {
      throw ApiError.unauthorized(MESSAGES.AUTH.INVALID_TOKEN);
    }

    await authRepository.revokeRefreshToken(oldRefreshToken);

    const user = await authRepository.findById(storedToken.user_id);
    if (!user) {
      throw ApiError.unauthorized(MESSAGES.AUTH.USER_NOT_FOUND);
    }

    const tokens = await this.generateTokens(user, false);

    return { user, ...tokens };
  }

  async logout(refreshToken) {
    await authRepository.revokeRefreshToken(refreshToken);
  }

  async logoutAll(userId) {
    await authRepository.revokeAllUserTokens(userId);
  }

  async getMe(userId) {
    const user = await authRepository.findById(userId);
    if (!user) {
      throw ApiError.notFound(MESSAGES.AUTH.USER_NOT_FOUND);
    }
    return user;
  }
}

module.exports = new AuthService();
