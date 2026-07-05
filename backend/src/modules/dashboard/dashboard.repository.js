const db = require('../../database/connection');

class DashboardRepository {
  async getAdminStats() {
    const totalEmployees = await db.queryOne("SELECT COUNT(*) as count FROM users WHERE role = 'employee' AND is_active = TRUE");
    const totalTasks = await db.queryOne('SELECT COUNT(*) as count FROM tasks');
    const completedTasks = await db.queryOne("SELECT COUNT(*) as count FROM tasks WHERE status = 'completed'");
    const pendingTasks = await db.queryOne("SELECT COUNT(*) as count FROM tasks WHERE status IN ('pending', 'in_progress')");
    const overdueTasks = await db.queryOne('SELECT COUNT(*) as count FROM tasks WHERE due_date < CURDATE() AND status != ?', ['completed']);

    return {
      totalEmployees: totalEmployees.count,
      totalTasks: totalTasks.count,
      completedTasks: completedTasks.count,
      pendingTasks: pendingTasks.count,
      overdueTasks: overdueTasks.count
    };
  }

  async getTaskStatusDistribution() {
    return db.query('SELECT status, COUNT(*) as count FROM tasks GROUP BY status');
  }

  async getPriorityDistribution() {
    return db.query('SELECT priority, COUNT(*) as count FROM tasks GROUP BY priority');
  }

  async getRecentTasks(limit = 5) {
    return db.query(
      `SELECT t.*, e2.full_name as assigned_to_name
       FROM tasks t
       LEFT JOIN employees e ON e.id = t.assigned_to
       LEFT JOIN users e2 ON e2.id = e.user_id
       ORDER BY t.created_at DESC LIMIT ?`,
      [limit]
    );
  }

  async getEmployeeStats(userId) {
    const employee = await db.queryOne('SELECT id FROM employees WHERE user_id = ?', [userId]);
    if (!employee) return null;

    const assignedTasks = await db.queryOne('SELECT COUNT(*) as count FROM tasks WHERE assigned_to = ?', [employee.id]);
    const completedTasks = await db.queryOne('SELECT COUNT(*) as count FROM tasks WHERE assigned_to = ? AND status = ?', [employee.id, 'completed']);
    const pendingTasks = await db.queryOne('SELECT COUNT(*) as count FROM tasks WHERE assigned_to = ? AND status IN (?, ?)', [employee.id, 'pending', 'in_progress']);
    const overdueTasks = await db.queryOne('SELECT COUNT(*) as count FROM tasks WHERE assigned_to = ? AND due_date < CURDATE() AND status != ?', [employee.id, 'completed']);

    return {
      employeeId: employee.id,
      assignedTasks: assignedTasks.count,
      completedTasks: completedTasks.count,
      pendingTasks: pendingTasks.count,
      overdueTasks: overdueTasks.count
    };
  }

  async getUpcomingDeadlines(employeeId, limit = 5) {
    return db.query(
      `SELECT t.*, e2.full_name as assigned_to_name
       FROM tasks t
       LEFT JOIN employees e ON e.id = t.assigned_to
       LEFT JOIN users e2 ON e2.id = e.user_id
       WHERE t.assigned_to = ? AND t.status != 'completed' AND t.due_date >= CURDATE()
       ORDER BY t.due_date ASC LIMIT ?`,
      [employeeId, limit]
    );
  }
}

module.exports = new DashboardRepository();
