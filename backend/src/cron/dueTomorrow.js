const cron = require('node-cron');
const db = require('../database/connection');
const notificationRepository = require('../modules/notification/notification.repository');

const runDueTomorrowCheck = async () => {
  try {
    const tasks = await db.query(
      `SELECT t.id, t.title, t.due_date, e.user_id
       FROM tasks t
       JOIN employees e ON e.id = t.assigned_to
       WHERE t.status != 'completed'
       AND t.due_date = DATE_ADD(CURDATE(), INTERVAL 1 DAY)`
    );

    for (const task of tasks) {
      const existing = await db.queryOne(
        `SELECT id FROM notifications WHERE user_id = ? AND reference_id = ? AND type = 'due_tomorrow' AND DATE(created_at) = CURDATE()`,
        [task.user_id, task.id]
      );

      if (!existing) {
        await notificationRepository.create({
          userId: task.user_id,
          title: 'Task Due Tomorrow',
          message: `Task "${task.title}" is due tomorrow (${task.due_date})`,
          type: 'due_tomorrow',
          referenceId: task.id,
          referenceType: 'task'
        });
      }
    }
  } catch (error) {
    console.error('Due-tomorrow cron failed:', error.message);
  }
};

const runOverdueCheck = async () => {
  try {
    const tasks = await db.query(
      `SELECT t.id, t.title, t.due_date, e.user_id
       FROM tasks t
       JOIN employees e ON e.id = t.assigned_to
       WHERE t.status != 'completed'
       AND t.due_date < CURDATE()`
    );

    for (const task of tasks) {
      const existing = await db.queryOne(
        `SELECT id FROM notifications WHERE user_id = ? AND reference_id = ? AND type = 'overdue' AND DATE(created_at) = CURDATE()`,
        [task.user_id, task.id]
      );

      if (!existing) {
        await notificationRepository.create({
          userId: task.user_id,
          title: 'Task Overdue',
          message: `Task "${task.title}" is overdue (was due ${task.due_date})`,
          type: 'overdue',
          referenceId: task.id,
          referenceType: 'task'
        });
      }
    }
  } catch (error) {
    console.error('Overdue cron failed:', error.message);
  }
};

const initCronJobs = () => {
  cron.schedule('0 8 * * *', runDueTomorrowCheck);
  cron.schedule('0 9 * * *', runOverdueCheck);
  console.log('Cron jobs initialized');
};

module.exports = { initCronJobs, runDueTomorrowCheck, runOverdueCheck };
