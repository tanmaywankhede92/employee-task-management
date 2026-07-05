const express = require('express');
const router = express.Router();

const authRoutes = require('../modules/auth/auth.routes');
const employeeRoutes = require('../modules/employee/employee.routes');
const taskRoutes = require('../modules/task/task.routes');
const dashboardRoutes = require('../modules/dashboard/dashboard.routes');
const reportRoutes = require('../modules/report/report.routes');
const notificationRoutes = require('../modules/notification/notification.routes');

router.use('/auth', authRoutes);
router.use('/employees', employeeRoutes);
router.use('/tasks', taskRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/reports', reportRoutes);
router.use('/notifications', notificationRoutes);

module.exports = router;
