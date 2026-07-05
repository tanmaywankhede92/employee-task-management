const notificationRepository = require('./notification.repository');

class NotificationService {
  async list(userId) {
    const [items, unreadCount] = await Promise.all([
      notificationRepository.findByUserId(userId),
      notificationRepository.countUnread(userId)
    ]);
    return { items, unreadCount };
  }

  async markRead(id, userId) {
    await notificationRepository.markRead(id, userId);
  }

  async markAllRead(userId) {
    await notificationRepository.markAllRead(userId);
  }

  async create(data) {
    return notificationRepository.create(data);
  }
}

module.exports = new NotificationService();
