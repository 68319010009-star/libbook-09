const express = require('express');
const { pool, initDb } = require('./db');

const app = express();
app.use(express.json());

// ตรวจสอบฐานข้อมูลเมื่อเปิดเซิร์ฟเวอร์
initDb();

// 1. Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', version: '1.0.0' });
});

// 2. GET /api/books - แสดงรายการหนังสือทั้งหมด
app.get('/api/books', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM books');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. GET /api/books/:id - ดูรายละเอียดหนังสือรายเล่ม
app.get('/api/books/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM books WHERE isbn = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Book not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. POST /api/books - เพิ่มข้อมูลหนังสือใหม่
app.post('/api/books', async (req, res) => {
  const { isbn, title, author, category, year, status } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO books (isbn, title, author, category, year, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [isbn, title, author, category, year, status || 'พร้อมให้ยืม']
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 5. PUT /api/books/:id - แก้ไขข้อมูลหนังสือ / อัปเดตสถานะ
app.put('/api/books/:id', async (req, res) => {
  const { title, author, category, year, status } = req.body;
  try {
    const result = await pool.query(
      'UPDATE books SET title=$1, author=$2, category=$3, year=$4, status=$5 WHERE isbn=$6 RETURNING *',
      [title, author, category, year, status, req.params.id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Book not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 6. DELETE /api/books/:id - ลบหนังสือ
app.delete('/api/books/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM books WHERE isbn = $1 RETURNING *', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Book not found' });
    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001; // <-- เปลี่ยนจาก 5000 เป็น 3001 ตรงนี้ครับ
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;  