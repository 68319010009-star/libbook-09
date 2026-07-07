const request = require('supertest');
const app = require('../index'); // ดึง Express App มาทดสอบ
const { pool } = require('../db'); // ดึง Database Pool มาปิดการเชื่อมต่อเมื่อทดสอบเสร็จ

// หลังจากทดสอบเสร็จทุกเคส ให้ปิด Database Connection ไม่เช่นนั้น Jest จะค้าง
afterAll(async () => {
  await pool.end();
});

describe('Library Book API Tests', () => {
  
  // เคสที่ 1: ตรวจสอบเส้น Health Check (GET /health)
  it('GET /health ควรส่งสถานะ 200 และคืนค่า JSON ที่ถูกต้อง', async () => {
    const res = await request(app).get('/health');
    
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('status', 'ok');
    expect(res.body).toHaveProperty('version', '1.0.0');
  });

  // เคสที่ 2: ตรวจสอบการดึงข้อมูลหนังสือทั้งหมด (GET /api/books)
  it('GET /api/books ควรส่งสถานะ 200 และส่งข้อมูลกลับมาเป็น Array', async () => {
    const res = await request(app).get('/api/books');
    
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  // เคสที่ 3: ตรวจสอบกรณีค้นหาหนังสือด้วย ISBN ที่ไม่มีอยู่จริง (GET /api/books/:id)
  it('GET /api/books/:id ด้วย ISBN ที่ไม่มีในระบบ ควรส่งสถานะ 404', async () => {
    const invalidIsbn = '0000000000000';
    const res = await request(app).get(`/api/books/${invalidIsbn}`);
    
    expect(res.statusCode).toEqual(404);
    expect(res.body).toHaveProperty('error', 'Book not found');
  });

});