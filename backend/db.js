const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME, // <-- เปลี่ยนตรงนี้จาก DB_DATABASE เป็น DB_NAME
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT || 5432,
});

const initDb = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS books (
      isbn VARCHAR(13) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      author VARCHAR(155) NOT NULL,
      category VARCHAR(100) NOT NULL,
      year INTEGER NOT NULL,
      status VARCHAR(20) NOT NULL CHECK (status IN ('พร้อมให้ยืม', 'ถูกยืม', 'ชำรุด')) DEFAULT 'พร้อมให้ยืม'
    );
  `;
  try {
    await pool.query(queryText);
    console.log("Database table 'books' verified/created successfully.");
  } catch (err) {
    console.error("Error initializing database:", err);
  }
};

module.exports = { pool, initDb };