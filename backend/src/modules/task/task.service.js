const ApiError = require('../../utils/ApiError');
const MESSAGES = require('../../constants/messages');
const taskRepository = require('./task.repository');
const employeeRepository = require('../employee/employee.repository');
const notificationRepository = require('../notification/notification.repository');
const { uploadToImageKit, deleteFromImageKit } = require('../../imagekit/upload');

class TaskService {
  async list({ status, priority, search, sortField, sortOrder, page, limit, userId, userRole }) {
    const offset = (page - 1) * limit;
    const isAdmin = userRole === 'admin';
    let assignedTo = null;

    if (!isAdmin) {
      const employee = await employeeRepository.findByUserId(userId);
      if (employee) assignedTo = employee.id;
    }

    const [items, total] = await Promise.all([
      taskRepository.findAll({ status, priority, search, sortField, sortOrder, limit, offset, assignedTo, isAdmin }),
      taskRepository.countAll({ status, priority, search, assignedTo, isAdmin })
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async create(data, userId) {
    const taskId = await taskRepository.create({
      ...data,
      assignedBy: userId
    });

    const task = await taskRepository.findById(taskId);

    const employee = await employeeRepository.findById(data.assignedTo);
    if (employee) {
      await notificationRepository.create({
        userId: employee.id,
        title: 'New Task Assigned',
        message: `You have been assigned a new task: ${data.title}`,
        type: 'task_assigned',
        referenceId: taskId,
        referenceType: 'task'
      });
    }

    return task;
  }

  async getById(id, userId, userRole) {
    const task = await taskRepository.findById(id);
    if (!task) {
      throw ApiError.notFound(MESSAGES.TASK.NOT_FOUND);
    }

    if (userRole !== 'admin' && task.assigned_to !== null) {
      const employee = await employeeRepository.findByUserId(userId);
      if (!employee || task.assigned_to !== employee.id) {
        throw ApiError.forbidden(MESSAGES.AUTH.FORBIDDEN);
      }
    }

    return task;
  }

  async update(id, data, userId, userRole) {
    const task = await taskRepository.findById(id);
    if (!task) {
      throw ApiError.notFound(MESSAGES.TASK.NOT_FOUND);
    }

    if (task.status === 'completed') {
      throw ApiError.badRequest(MESSAGES.TASK.COMPLETED_CANNOT_EDIT);
    }

    if (userRole !== 'admin') {
      throw ApiError.forbidden(MESSAGES.AUTH.FORBIDDEN);
    }

    await taskRepository.update(id, data);
    return taskRepository.findById(id);
  }

  async updateStatus(id, status, userId, userRole) {
    const task = await taskRepository.findById(id);
    if (!task) {
      throw ApiError.notFound(MESSAGES.TASK.NOT_FOUND);
    }

    if (userRole !== 'admin') {
      const employee = await employeeRepository.findByUserId(userId);
      if (!employee || task.assigned_to !== employee.id) {
        throw ApiError.forbidden(MESSAGES.AUTH.FORBIDDEN);
      }
    }

    if (status === 'completed') {
      await taskRepository.markCompleted(id);
    } else {
      await taskRepository.updateStatus(id, status);
    }

    if (status === 'completed') {
      const adminQuery = 'SELECT id FROM users WHERE role = ?';
      const { query } = require('../../database/connection');
      const admins = await query(adminQuery, ['admin']);
      for (const admin of admins) {
        await notificationRepository.create({
          userId: admin.id,
          title: 'Task Completed',
          message: `Task "${task.title}" has been marked as completed`,
          type: 'task_completed',
          referenceId: id,
          referenceType: 'task'
        });
      }
    }

    return taskRepository.findById(id);
  }

  async remove(id) {
    const task = await taskRepository.findById(id);
    if (!task) {
      throw ApiError.notFound(MESSAGES.TASK.NOT_FOUND);
    }

    if (task.attachment_file_id) {
      await deleteFromImageKit(task.attachment_file_id);
    }

    await taskRepository.remove(id);
  }

  async uploadAttachment(id, file, userId, userRole) {
    const task = await taskRepository.findById(id);
    if (!task) {
      throw ApiError.notFound(MESSAGES.TASK.NOT_FOUND);
    }

    if (userRole !== 'admin') {
      const employee = await employeeRepository.findByUserId(userId);
      if (!employee || task.assigned_to !== employee.id) {
        throw ApiError.forbidden(MESSAGES.AUTH.FORBIDDEN);
      }
    }

    if (task.attachment_file_id) {
      await deleteFromImageKit(task.attachment_file_id);
    }

    const { url, fileId } = await uploadToImageKit(file, file.originalname);
    await taskRepository.update(id, { attachmentUrl: url, attachmentFileId: fileId });

    return { url, fileId };
  }
}

module.exports = new TaskService();
