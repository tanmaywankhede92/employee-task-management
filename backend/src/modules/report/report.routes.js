const express = require('express');
const router = express.Router();
const reportController = require('./report.controller');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');
const ROLES = require('../../constants/roles');

router.use(authenticate, authorize(ROLES.ADMIN));

router.get('/completed', reportController.completedTasks);
router.get('/pending', reportController.pendingTasks);
router.get('/employee-wise', reportController.employeeWise);
router.get('/export/csv', reportController.exportCsv);
router.get('/export/excel', reportController.exportExcel);

module.exports = router;
