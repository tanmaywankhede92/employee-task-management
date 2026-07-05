const db = require('../../database/connection');

class AuthRepository {
  async findByEmail(email) {
    return db.queryOne('SELECT * FROM users WHERE email = ?', [email]);
  }

  async findById(id) {
    return db.queryOne(
      'SELECT u.id, u.full_name, u.email, u.role, u.is_active, e.department, e.designation, e.avatar_url FROM users u LEFT JOIN employees e ON e.user_id = u.id WHERE u.id = ?',
      [id]
    );
  }

  async createUser({ fullName, email, hashedPassword, role }) {
    const result = await db.insert(
      'INSERT INTO users (full_name, email, password, role) VALUES (?, ?, ?, ?)',
      [fullName, email, hashedPassword, role]
    );
    return result.insertId;
  }

  async createEmployee(userId) {
    await db.insert(
      'INSERT INTO employees (user_id) VALUES (?)',
      [userId]
    );
  }

  async saveRefreshToken(userId, token, expiresAt) {
    await db.insert(
      'INSERT INTO refresh_tokens (user_id, token, expires_at) VALUES (?, ?, ?)',
      [userId, token, expiresAt]
    );
  }

  async findRefreshToken(token) {
    return db.queryOne(
      'SELECT * FROM refresh_tokens WHERE token = ? AND is_revoked = FALSE AND expires_at > NOW()',
      [token]
    );
  }

  async revokeRefreshToken(token) {
    await db.query('UPDATE refresh_tokens SET is_revoked = TRUE WHERE token = ?', [token]);
  }

  async revokeAllUserTokens(userId) {
    await db.query('UPDATE refresh_tokens SET is_revoked = TRUE WHERE user_id = ?', [userId]);
  }
}

module.exports = new AuthRepository();
