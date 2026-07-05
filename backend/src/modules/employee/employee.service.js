const bcrypt = require('bcrypt');
const ApiError = require('../../utils/ApiError');
const MESSAGES = require('../../constants/messages');
const employeeRepository = require('./employee.repository');
const authRepository = require('../auth/auth.repository');

class EmployeeService {
  async list({ search = '', sortField = 'created_at', sortOrder = 'desc', page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;
    const [items, total] = await Promise.all([
      employeeRepository.findAll({ search, sortField, sortOrder, limit, offset }),
      employeeRepository.countAll(search)
    ]);

    return { items, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async create({ fullName, email, password, department, designation }) {
    const existing = await authRepository.findByEmail(email);
    if (existing) {
      throw ApiError.conflict(MESSAGES.AUTH.EMAIL_EXISTS);
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const userId = await authRepository.createUser({
      fullName,
      email,
      hashedPassword,
      role: 'employee'
    });

    await authRepository.createEmployee(userId);
    await employeeRepository.update(userId, { department, designation });

    const employeeRow = await employeeRepository.findByUserId(userId);
    return this.getById(employeeRow.id);
  }

  async getById(id) {
    const employee = await employeeRepository.findById(id);
    if (!employee) {
      throw ApiError.notFound(MESSAGES.EMPLOYEE.NOT_FOUND);
    }
    return employee;
  }

  async update(id, data) {
    const employee = await employeeRepository.findById(id);
    if (!employee) {
      throw ApiError.notFound(MESSAGES.EMPLOYEE.NOT_FOUND);
    }

    const userId = employee.id;

    if (data.fullName || data.email) {
      const fields = [];
      const params = [];
      if (data.fullName) { fields.push('full_name = ?'); params.push(data.fullName); }
      if (data.email) { fields.push('email = ?'); params.push(data.email); }

      if (data.email && data.email !== employee.email) {
        const existing = await authRepository.findByEmail(data.email);
        if (existing && existing.id !== userId) {
          throw ApiError.conflict(MESSAGES.AUTH.EMAIL_EXISTS);
        }
      }

      if (fields.length > 0) {
        params.push(userId);
        const db = require('../../database/connection');
        await db.query(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, params);
      }
    }

    await employeeRepository.update(userId, {
      department: data.department,
      designation: data.designation,
      phone: data.phone
    });

    return this.getById(id);
  }

  async remove(id) {
    const employee = await employeeRepository.findById(id);
    if (!employee) {
      throw ApiError.notFound(MESSAGES.EMPLOYEE.NOT_FOUND);
    }

    await employeeRepository.deleteByUserId(employee.id);
  }
}

module.exports = new EmployeeService();
