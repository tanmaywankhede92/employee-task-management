const db = require('../../database/connection');

class NotificationRepository {
  async findByUserId(userId, limit = 20) {
    return db.query(
      'SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT ?',
      [userId, limit]
    );
  }

  async countUnread(userId) {
    const result = await db.queryOne(
      'SELECT COUNT(*) as count FROM notifications WHERE user_id = ? AND is_read = FALSE',
      [userId]
    );
    return result.count;
  }

  async create(data) {
    const result = await db.insert(
      'INSERT INTO notifications (user_id, title, message, type, reference_id, reference_type) VALUES (?, ?, ?, ?, ?, ?)',
      [data.userId, data.title, data.message, data.type, data.referenceId, data.referenceType]
    );
    return result.insertId;
  }

  async markRead(id, userId) {
    await db.query('UPDATE notifications SET is_read = TRUE WHERE id = ? AND user_id = ?', [id, userId]);
  }

  async markAllRead(userId) {
    await db.query('UPDATE notifications SET is_read = TRUE WHERE user_id = ? AND is_read = FALSE', [userId]);
  }
}

module.exports = new NotificationRepository();
