const express = require('express');
const router = express.Router();
const employeeController = require('./employee.controller');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');
const { validate } = require('../../middlewares/validate.middleware');
const { createEmployeeValidation, updateEmployeeValidation } = require('./employee.validation');
const ROLES = require('../../constants/roles');

router.use(authenticate, authorize(ROLES.ADMIN));

router.get('/', employeeController.list);
router.post('/', validate(createEmployeeValidation), employeeController.create);
router.get('/:id', employeeController.getById);
router.put('/:id', validate(updateEmployeeValidation), employeeController.update);
router.delete('/:id', employeeController.remove);

module.exports = router;
