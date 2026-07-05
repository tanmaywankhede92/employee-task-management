const jwt = require('jsonwebtoken');
const env = require('../config/env.config');
const ApiError = require('../utils/ApiError');
const MESSAGES = require('../constants/messages');

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(ApiError.unauthorized(MESSAGES.AUTH.UNAUTHORIZED));
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, env.jwt.accessSecret);
    req.user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role
    };
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return next(ApiError.unauthorized(MESSAGES.AUTH.TOKEN_EXPIRED));
    }
    return next(ApiError.unauthorized(MESSAGES.AUTH.INVALID_TOKEN));
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(ApiError.forbidden(MESSAGES.AUTH.FORBIDDEN));
    }
    next();
  };
};

module.exports = { authenticate, authorize };
