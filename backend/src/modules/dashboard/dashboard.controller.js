const catchAsync = require('../../utils/catchAsync');
const ApiResponse = require('../../utils/ApiResponse');
const MESSAGES = require('../../constants/messages');
const dashboardService = require('./dashboard.service');

exports.adminDashboard = catchAsync(async (req, res) => {
  const data = await dashboardService.getAdminDashboard();
  ApiResponse.success(res, data, MESSAGES.DASHBOARD.FETCHED);
});

exports.employeeDashboard = catchAsync(async (req, res) => {
  const data = await dashboardService.getEmployeeDashboard(req.user.id);
  ApiResponse.success(res, data, MESSAGES.DASHBOARD.FETCHED);
});
