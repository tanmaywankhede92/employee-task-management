const catchAsync = require('../../utils/catchAsync');
const ApiResponse = require('../../utils/ApiResponse');
const MESSAGES = require('../../constants/messages');
const authService = require('./auth.service');

const REFRESH_COOKIE = 'refreshToken';

const setRefreshCookie = (res, token, rememberMe) => {
  const maxAge = rememberMe ? 30 * 24 * 60 * 60 * 1000 : 24 * 60 * 60 * 1000;
  res.cookie(REFRESH_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge,
    path: '/api'
  });
};

const clearRefreshCookie = (res) => {
  res.clearCookie(REFRESH_COOKIE, { path: '/api' });
};

exports.register = catchAsync(async (req, res) => {
  const result = await authService.register(req.body);
  setRefreshCookie(res, result.refreshToken, false);
  ApiResponse.created(res, {
    user: result.user,
    accessToken: result.accessToken
  }, MESSAGES.AUTH.REGISTER_SUCCESS);
});

exports.login = catchAsync(async (req, res) => {
  const result = await authService.login(req.body);
  setRefreshCookie(res, result.refreshToken, result.rememberMe);
  ApiResponse.success(res, {
    user: result.user,
    accessToken: result.accessToken
  }, MESSAGES.AUTH.LOGIN_SUCCESS);
});

exports.logout = catchAsync(async (req, res) => {
  const token = req.cookies[REFRESH_COOKIE];
  if (token) {
    await authService.logout(token);
  }
  clearRefreshCookie(res);
  ApiResponse.success(res, null, MESSAGES.AUTH.LOGOUT_SUCCESS);
});

exports.logoutAll = catchAsync(async (req, res) => {
  await authService.logoutAll(req.user.id);
  clearRefreshCookie(res);
  ApiResponse.success(res, null, MESSAGES.AUTH.LOGOUT_ALL_SUCCESS);
});

exports.refreshToken = catchAsync(async (req, res) => {
  const token = req.cookies[REFRESH_COOKIE];
  if (!token) {
    clearRefreshCookie(res);
    return ApiResponse.success(res, { accessToken: null, user: null }, MESSAGES.AUTH.TOKEN_EXPIRED);
  }

  try {
    const result = await authService.refreshTokens(token);
    setRefreshCookie(res, result.refreshToken, false);
    ApiResponse.success(res, {
      user: result.user,
      accessToken: result.accessToken
    }, MESSAGES.AUTH.TOKEN_REFRESHED);
  } catch (error) {
    clearRefreshCookie(res);
    throw error;
  }
});

exports.getMe = catchAsync(async (req, res) => {
  const user = await authService.getMe(req.user.id);
  ApiResponse.success(res, user, MESSAGES.AUTH.FETCHED);
});
