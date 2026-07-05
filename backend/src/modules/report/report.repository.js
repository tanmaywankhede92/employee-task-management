const db = require('../../database/connection');

class ReportRepository {
  async getEmployeeWiseReport() {
    return db.query(
      `SELECT e.id as employee_id, u.full_name, u.email, e.department, e.designation,
              COUNT(t.id) as total_tasks,
              SUM(CASE WHEN t.status = 'completed' THEN 1 ELSE 0 END) as completed_tasks,
              SUM(CASE WHEN t.status IN ('pending', 'in_progress') THEN 1 ELSE 0 END) as pending_tasks,
              SUM(CASE WHEN t.due_date < CURDATE() AND t.status != 'completed' THEN 1 ELSE 0 END) as overdue_tasks
       FROM employees e
       JOIN users u ON u.id = e.user_id
       LEFT JOIN tasks t ON t.assigned_to = e.id
       GROUP BY e.id, u.full_name, u.email, e.department, e.designation
       ORDER BY u.full_name ASC`
    );
  }
}

module.exports = new ReportRepository();
