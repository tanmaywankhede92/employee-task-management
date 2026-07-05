const db = require('../../database/connection');

class EmployeeRepository {
  async findAll({ search, sortField, sortOrder, limit, offset }) {
    let sql = 'SELECT u.id, u.full_name, u.email, u.role, u.is_active, u.created_at, e.id as employee_id, e.department, e.designation, e.phone, e.avatar_url FROM users u INNER JOIN employees e ON e.user_id = u.id WHERE u.role = ?';
    const params = ['employee'];

    if (search) {
      sql += ' AND (u.full_name LIKE ? OR u.email LIKE ? OR e.department LIKE ? OR e.designation LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern, searchPattern);
    }

    const allowedSortFields = { 'full_name': 'u.full_name', 'email': 'u.email', 'department': 'e.department', 'designation': 'e.designation', 'created_at': 'u.created_at' };
    const sortColumn = allowedSortFields[sortField] || 'u.created_at';
    const sortDir = sortOrder === 'asc' ? 'ASC' : 'DESC';
    sql += ` ORDER BY ${sortColumn} ${sortDir} LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    return db.query(sql, params);
  }

  async countAll(search) {
    let sql = 'SELECT COUNT(*) as total FROM users u INNER JOIN employees e ON e.user_id = u.id WHERE u.role = ?';
    const params = ['employee'];

    if (search) {
      sql += ' AND (u.full_name LIKE ? OR u.email LIKE ? OR e.department LIKE ? OR e.designation LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern, searchPattern);
    }

    const result = await db.queryOne(sql, params);
    return result.total;
  }

  async findById(id) {
    return db.queryOne(
      'SELECT u.id, u.full_name, u.email, u.role, u.is_active, u.created_at, e.id as employee_id, e.department, e.designation, e.phone, e.avatar_url FROM users u INNER JOIN employees e ON e.user_id = u.id WHERE e.id = ?',
      [id]
    );
  }

  async findByUserId(userId) {
    return db.queryOne('SELECT * FROM employees WHERE user_id = ?', [userId]);
  }

  async update(userId, data) {
    const fields = [];
    const params = [];
    if (data.department !== undefined) { fields.push('department = ?'); params.push(data.department); }
    if (data.designation !== undefined) { fields.push('designation = ?'); params.push(data.designation); }
    if (data.phone !== undefined) { fields.push('phone = ?'); params.push(data.phone); }
    if (data.avatar_url !== undefined) { fields.push('avatar_url = ?'); params.push(data.avatar_url); }
    if (data.avatar_file_id !== undefined) { fields.push('avatar_file_id = ?'); params.push(data.avatar_file_id); }

    if (fields.length === 0) return;
    params.push(userId);
    await db.query(`UPDATE employees SET ${fields.join(', ')} WHERE user_id = ?`, params);
  }

  async deleteByUserId(userId) {
    await db.query('DELETE FROM users WHERE id = ?', [userId]);
  }
}

module.exports = new EmployeeRepository();
