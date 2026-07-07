# 📚 ระบบบันทึกข้อมูลหนังสือห้องสมุด (libbook)

[![CI - libbook](https://github.com/68319010009-star/libbook-68319010009/actions/workflows/ci.yml/badge.badge.svg)](https://github.com/68319010009-star/midterm-devops-libbook-68319010009/actions)

### 👤 ข้อมูลผู้พัฒนา
* **ชื่อ-นามสกุล:** นายธนัชนันท์ วิจิตรจันทร์
* **รหัสนักศึกษา:** 68319010009
* **ระดับชั้น/กลุ่มเรียน:** ปวส2 กลุ่ม2/3
* **ชื่อระบบตามโจทย์:** ระบบบันทึกข้อมูลหนังสือห้องสมุด (libbook)

---

## 📖 คำอธิบายระบบสั้น ๆ
ระบบ **libbook** เป็นเว็บแอปพลิเคชันสถาปัตยกรรมแบบ Microservices สำหรับการจัดการและบันทึกข้อมูลหนังสือในห้องสมุด รองรับการทำงานพื้นฐานครบวงจร (CRUD Operations) ประกอบด้วยระบบหน้าบ้าน (Frontend Static Web), ระบบหลังบ้าน (RESTful API Node.js/Express) และระบบจัดการฐานข้อมูล (PostgreSQL) พัฒนาและควบคุมสภาพแวดล้อมโดยใช้ Docker และมีระบบ Automation Validation ผ่าน GitHub Actions (CI)

---

## 🛣️ ตาราง API Endpoints (Backend)

| Method | Endpoint | Description | Request Body (JSON) | Success Status |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/health` | ตรวจสอบสถานะการทำงานของระบบหลังบ้าน | *None* | `200 OK` |
| **GET** | `/api/books` | ดึงข้อมูลหนังสือทั้งหมดในระบบ | *None* | `200 OK` |
| **GET** | `/api/books/:id` | ดูรายละเอียดหนังสือผ่านเลข ISBN รายเล่ม | *None* | `200 OK` |
| **POST** | `/api/books` | เพิ่มข้อมูลหนังสือเล่มใหม่เข้าฐานข้อมูล | `{ "isbn", "title", "author", "category", "year", "status" }` | `201 Created` |
| **PUT** | `/api/books/:id` | อัปเดต/แก้ไขข้อมูลหนังสือตามเลข ISBN | `{ "title", "author", "category", "year", "status" }` | `200 OK` |
| **DELETE**| `/api/books/:id` | ลบข้อมูลหนังสือออกจากระบบ | *None* | `200 OK` |

---

## 🚀 วิธีการสั่งรันระบบด้วย Docker Compose

### 🛠️ แบบที่ 1: การรันในสภาพแวดล้อมการพัฒนา (Development Mode)
ใช้สำหรับรันโค้ดและทดสอบไฟล์จากซอร์สโค้ดภายในเครื่องคอมพิวเตอร์โดยตรง:

```bash
# 1. สั่งบิวด์อิมเมจและเปิดคอนเทนเนอร์ขึ้นมาทำงานในเบื้องหลัง (Detached Mode)
docker compose up --build -d

# 2. เข้าใช้งานหน้าจอระบบผ่านเว็บเบราว์เซอร์
# URL: http://localhost:8080
