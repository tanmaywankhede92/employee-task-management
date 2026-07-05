const express = require('express');
const router = express.Router();
const dashboardController = require('./dashboard.controller');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');
const ROLES = require('../../constants/roles');

router.use(authenticate);

router.get('/admin', authorize(ROLES.ADMIN), dashboardController.adminDashboard);
router.get('/employee', authorize(ROLES.EMPLOYEE), dashboardController.employeeDashboard);

module.exports = router;
