const db = require('../../database/connection');

class TaskRepository {
  async findAll({ status, priority, search, sortField, sortOrder, limit, offset, assignedTo, isAdmin }) {
    let sql = `SELECT t.*, u.full_name as assigned_by_name, e.id as employee_id, e2.full_name as assigned_to_name, e2.email as assigned_to_email
               FROM tasks t
               JOIN users u ON u.id = t.assigned_by
               LEFT JOIN employees e ON e.id = t.assigned_to
               LEFT JOIN users e2 ON e2.id = e.user_id
               WHERE 1=1`;
    const params = [];

    if (!isAdmin && assignedTo) {
      sql += ' AND t.assigned_to = ?';
      params.push(assignedTo);
    }

    if (status) {
      sql += ' AND t.status = ?';
      params.push(status);
    }

    if (priority) {
      sql += ' AND t.priority = ?';
      params.push(priority);
    }

    if (search) {
      sql += ' AND (t.title LIKE ? OR t.description LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern);
    }

    const allowedSortFields = { 'title': 't.title', 'priority': 't.priority', 'status': 't.status', 'due_date': 't.due_date', 'created_at': 't.created_at' };
    const sortColumn = allowedSortFields[sortField] || 't.created_at';
    const sortDir = sortOrder === 'asc' ? 'ASC' : 'DESC';
    sql += ` ORDER BY ${sortColumn} ${sortDir} LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    return db.query(sql, params);
  }

  async countAll({ status, priority, search, assignedTo, isAdmin }) {
    let sql = 'SELECT COUNT(*) as total FROM tasks t WHERE 1=1';
    const params = [];

    if (!isAdmin && assignedTo) {
      sql += ' AND t.assigned_to = ?';
      params.push(assignedTo);
    }

    if (status) { sql += ' AND t.status = ?'; params.push(status); }
    if (priority) { sql += ' AND t.priority = ?'; params.push(priority); }
    if (search) {
      sql += ' AND (t.title LIKE ? OR t.description LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern);
    }

    const result = await db.queryOne(sql, params);
    return result.total;
  }

  async findById(id) {
    return db.queryOne(
      `SELECT t.*, u.full_name as assigned_by_name, e.id as employee_id, e2.full_name as assigned_to_name, e2.email as assigned_to_email
       FROM tasks t
       JOIN users u ON u.id = t.assigned_by
       LEFT JOIN employees e ON e.id = t.assigned_to
       LEFT JOIN users e2 ON e2.id = e.user_id
       WHERE t.id = ?`,
      [id]
    );
  }

  async create(data) {
    const result = await db.insert(
      `INSERT INTO tasks (title, description, priority, start_date, due_date, assigned_to, assigned_by, attachment_url, attachment_file_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [data.title, data.description, data.priority, data.startDate, data.dueDate, data.assignedTo, data.assignedBy, data.attachmentUrl ?? null, data.attachmentFileId ?? null]
    );
    return result.insertId;
  }

  async update(id, data) {
    const fields = [];
    const params = [];
    const allowedFields = ['title', 'description', 'priority', 'status', 'start_date', 'due_date', 'assigned_to', 'attachment_url', 'attachment_file_id'];
    const fieldMap = {
      title: 'title', description: 'description', priority: 'priority', status: 'status',
      startDate: 'start_date', dueDate: 'due_date', assignedTo: 'assigned_to',
      attachmentUrl: 'attachment_url', attachmentFileId: 'attachment_file_id'
    };

    for (const [key, column] of Object.entries(fieldMap)) {
      if (data[key] !== undefined) {
        if (allowedFields.includes(column)) {
          fields.push(`${column} = ?`);
          params.push(data[key]);
        }
      }
    }

    if (fields.length === 0) return;
    params.push(id);
    await db.query(`UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`, params);
  }

  async updateStatus(id, status) {
    await db.query('UPDATE tasks SET status = ? WHERE id = ?', [status, id]);
  }

  async markCompleted(id) {
    await db.query('UPDATE tasks SET status = ?, completed_at = NOW() WHERE id = ?', ['completed', id]);
  }

  async remove(id) {
    await db.query('DELETE FROM tasks WHERE id = ?', [id]);
  }

  async findCompletedTasks() {
    return db.query(
      `SELECT t.*, e2.full_name as assigned_to_name, u.full_name as assigned_by_name
       FROM tasks t
       JOIN users u ON u.id = t.assigned_by
       LEFT JOIN employees e ON e.id = t.assigned_to
       LEFT JOIN users e2 ON e2.id = e.user_id
       WHERE t.status = 'completed'
       ORDER BY t.completed_at DESC`
    );
  }

  async findPendingTasks() {
    return db.query(
      `SELECT t.*, e2.full_name as assigned_to_name, u.full_name as assigned_by_name
       FROM tasks t
       JOIN users u ON u.id = t.assigned_by
       LEFT JOIN employees e ON e.id = t.assigned_to
       LEFT JOIN users e2 ON e2.id = e.user_id
       WHERE t.status IN ('pending', 'in_progress')
       ORDER BY t.due_date ASC`
    );
  }
}

module.exports = new TaskRepository();
