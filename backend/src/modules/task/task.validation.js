const { body } = require('express-validator');

const createTaskValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 200 }).withMessage('Title must be under 200 characters'),
  body('description')
    .optional()
    .trim(),
  body('priority')
    .trim()
    .notEmpty().withMessage('Priority is required')
    .isIn(['low', 'medium', 'high', 'urgent']).withMessage('Invalid priority'),
  body('startDate')
    .notEmpty().withMessage('Start date is required')
    .isISO8601().withMessage('Invalid start date'),
  body('dueDate')
    .notEmpty().withMessage('Due date is required')
    .isISO8601().withMessage('Invalid due date')
    .custom((value, { req }) => {
      if (new Date(value) < new Date(req.body.startDate)) {
        throw new Error('Due date cannot be earlier than start date');
      }
      return true;
    }),
  body('assignedTo')
    .notEmpty().withMessage('Assigned employee is required')
    .isInt().withMessage('Invalid employee')
];

const updateTaskValidation = [
  body('title')
    .optional()
    .trim()
    .isLength({ max: 200 }).withMessage('Title must be under 200 characters'),
  body('description')
    .optional()
    .trim(),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent']).withMessage('Invalid priority'),
  body('status')
    .optional()
    .isIn(['pending', 'in_progress', 'completed']).withMessage('Invalid status'),
  body('startDate')
    .optional()
    .isISO8601().withMessage('Invalid start date'),
  body('dueDate')
    .optional()
    .isISO8601().withMessage('Invalid due date'),
  body('assignedTo')
    .optional()
    .isInt().withMessage('Invalid employee')
];

const statusUpdateValidation = [
  body('status')
    .trim()
    .notEmpty().withMessage('Status is required')
    .isIn(['pending', 'in_progress', 'completed']).withMessage('Invalid status')
];

module.exports = { createTaskValidation, updateTaskValidation, statusUpdateValidation };
