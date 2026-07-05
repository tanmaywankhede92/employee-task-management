const catchAsync = require('../../utils/catchAsync');
const ApiResponse = require('../../utils/ApiResponse');
const MESSAGES = require('../../constants/messages');
const employeeService = require('./employee.service');

exports.list = catchAsync(async (req, res) => {
  const { search, sortField, sortOrder, page, limit } = req.query;
  const result = await employeeService.list({
    search,
    sortField,
    sortOrder,
    page: parseInt(page) || 1,
    limit: parseInt(limit) || 10
  });
  ApiResponse.paginated(res, result.items, result.total, result.page, result.limit, MESSAGES.EMPLOYEE.FETCHED);
});

exports.create = catchAsync(async (req, res) => {
  const employee = await employeeService.create(req.body);
  ApiResponse.created(res, employee, MESSAGES.EMPLOYEE.CREATED);
});

exports.getById = catchAsync(async (req, res) => {
  const employee = await employeeService.getById(parseInt(req.params.id));
  ApiResponse.success(res, employee, MESSAGES.EMPLOYEE.FETCHED_ONE);
});

exports.update = catchAsync(async (req, res) => {
  const employee = await employeeService.update(parseInt(req.params.id), req.body);
  ApiResponse.success(res, employee, MESSAGES.EMPLOYEE.UPDATED);
});

exports.remove = catchAsync(async (req, res) => {
  await employeeService.remove(parseInt(req.params.id));
  ApiResponse.noContent(res, MESSAGES.EMPLOYEE.DELETED);
});
