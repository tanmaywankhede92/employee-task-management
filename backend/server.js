require('dotenv').config();
const app = require('./src/app');
const { pool } = require('./src/database/connection');
const { initCronJobs } = require('./src/cron/dueTomorrow');

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    const conn = await pool.getConnection();
    console.log('Database connected successfully.');
    conn.release();
  } catch (err) {
    console.error('Database connection failed: MySQL is not available. Ensure the MySQL service is running and the connection settings in .env are correct.');
    process.exit(1);
  }

  initCronJobs();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

start();
