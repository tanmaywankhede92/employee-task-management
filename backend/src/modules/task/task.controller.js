const catchAsync = require('../../utils/catchAsync');
const ApiResponse = require('../../utils/ApiResponse');
const MESSAGES = require('../../constants/messages');
const taskService = require('./task.service');

exports.list = catchAsync(async (req, res) => {
  const { status, priority, search, sortField, sortOrder, page, limit } = req.query;
  const result = await taskService.list({
    status, priority, search, sortField, sortOrder,
    page: parseInt(page) || 1,
    limit: parseInt(limit) || 10,
    userId: req.user.id,
    userRole: req.user.role
  });
  ApiResponse.paginated(res, result.items, result.total, result.page, result.limit, MESSAGES.TASK.FETCHED);
});

exports.create = catchAsync(async (req, res) => {
  const task = await taskService.create(req.body, req.user.id);
  ApiResponse.created(res, task, MESSAGES.TASK.CREATED);
});

exports.getById = catchAsync(async (req, res) => {
  const task = await taskService.getById(parseInt(req.params.id), req.user.id, req.user.role);
  ApiResponse.success(res, task, MESSAGES.TASK.FETCHED_ONE);
});

exports.update = catchAsync(async (req, res) => {
  const task = await taskService.update(parseInt(req.params.id), req.body, req.user.id, req.user.role);
  ApiResponse.success(res, task, MESSAGES.TASK.UPDATED);
});

exports.updateStatus = catchAsync(async (req, res) => {
  const task = await taskService.updateStatus(parseInt(req.params.id), req.body.status, req.user.id, req.user.role);
  ApiResponse.success(res, task, MESSAGES.TASK.STATUS_UPDATED);
});

exports.remove = catchAsync(async (req, res) => {
  await taskService.remove(parseInt(req.params.id));
  ApiResponse.noContent(res, MESSAGES.TASK.DELETED);
});

exports.uploadAttachment = catchAsync(async (req, res) => {
  if (!req.file) {
    return ApiResponse.success(res, null, 'No file provided');
  }
  const result = await taskService.uploadAttachment(parseInt(req.params.id), req.file, req.user.id, req.user.role);
  ApiResponse.success(res, result, MESSAGES.TASK.ATTACHMENT_UPLOADED);
});
