const dashboardRepository = require('./dashboard.repository');
const employeeRepository = require('../employee/employee.repository');

class DashboardService {
  async getAdminDashboard() {
    const [stats, statusDistribution, priorityDistribution, recentTasks] = await Promise.all([
      dashboardRepository.getAdminStats(),
      dashboardRepository.getTaskStatusDistribution(),
      dashboardRepository.getPriorityDistribution(),
      dashboardRepository.getRecentTasks(5)
    ]);

    return {
      stats,
      charts: {
        statusDistribution,
        priorityDistribution
      },
      recentTasks
    };
  }

  async getEmployeeDashboard(userId) {
    const employee = await employeeRepository.findByUserId(userId);
    if (!employee) {
      return { stats: null, upcomingDeadlines: [], recentTasks: [] };
    }

    const [stats, upcomingDeadlines] = await Promise.all([
      dashboardRepository.getEmployeeStats(userId),
      dashboardRepository.getUpcomingDeadlines(employee.id, 5)
    ]);

    const recentTasks = await dashboardRepository.getRecentTasks(5);

    return {
      stats,
      upcomingDeadlines,
      recentTasks
    };
  }
}

module.exports = new DashboardService();
