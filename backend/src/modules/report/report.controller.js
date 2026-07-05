const catchAsync = require('../../utils/catchAsync');
const ApiResponse = require('../../utils/ApiResponse');
const MESSAGES = require('../../constants/messages');
const reportService = require('./report.service');

exports.completedTasks = catchAsync(async (req, res) => {
  const tasks = await reportService.getCompletedTasks();
  ApiResponse.success(res, tasks, MESSAGES.REPORT.FETCHED);
});

exports.pendingTasks = catchAsync(async (req, res) => {
  const tasks = await reportService.getPendingTasks();
  ApiResponse.success(res, tasks, MESSAGES.REPORT.FETCHED);
});

exports.employeeWise = catchAsync(async (req, res) => {
  const report = await reportService.getEmployeeWiseReport();
  ApiResponse.success(res, report, MESSAGES.REPORT.FETCHED);
});

exports.exportCsv = catchAsync(async (req, res) => {
  const { csvString, filename } = await reportService.exportCsv(req.query.type);
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(csvString);
});

exports.exportExcel = catchAsync(async (req, res) => {
  const { buffer, filename } = await reportService.exportExcel(req.query.type);
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(buffer);
});
