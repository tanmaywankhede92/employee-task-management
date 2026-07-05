const express = require('express');
const router = express.Router();
const taskController = require('./task.controller');
const { authenticate, authorize } = require('../../middlewares/auth.middleware');
const { validate } = require('../../middlewares/validate.middleware');
const { createTaskValidation, updateTaskValidation, statusUpdateValidation } = require('./task.validation');
const upload = require('../../middlewares/upload.middleware');
const ROLES = require('../../constants/roles');

router.use(authenticate);

router.get('/', taskController.list);
router.post('/', authorize(ROLES.ADMIN), validate(createTaskValidation), taskController.create);
router.get('/:id', taskController.getById);
router.put('/:id', validate(updateTaskValidation), taskController.update);
router.put('/:id/status', validate(statusUpdateValidation), taskController.updateStatus);
router.delete('/:id', authorize(ROLES.ADMIN), taskController.remove);
router.post('/:id/attachment', upload.single('attachment'), taskController.uploadAttachment);

module.exports = router;
