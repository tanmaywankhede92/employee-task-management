const catchAsync = require('../../utils/catchAsync');
const ApiResponse = require('../../utils/ApiResponse');
const MESSAGES = require('../../constants/messages');
const notificationService = require('./notification.service');

exports.list = catchAsync(async (req, res) => {
  const result = await notificationService.list(req.user.id);
  ApiResponse.success(res, result, MESSAGES.NOTIFICATION.FETCHED);
});

exports.markRead = catchAsync(async (req, res) => {
  await notificationService.markRead(parseInt(req.params.id), req.user.id);
  ApiResponse.success(res, null, MESSAGES.NOTIFICATION.MARKED_READ);
});

exports.markAllRead = catchAsync(async (req, res) => {
  await notificationService.markAllRead(req.user.id);
  ApiResponse.success(res, null, MESSAGES.NOTIFICATION.ALL_MARKED_READ);
});
