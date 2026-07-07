const API_URL = '/api/books';

document.addEventListener('DOMContentLoaded', fetchBooks);
document.getElementById('bookForm').addEventListener('submit', saveBook);
document.getElementById('clearBtn').addEventListener('click', () => {
    document.getElementById('bookForm').reset();
    document.getElementById('isbn').disabled = false;
});

// 1. ฟังก์ชันดึงข้อมูลหนังสือมาแสดงในตาราง
async function fetchBooks() {
    try {
        const res = await fetch(API_URL);
        const books = await res.json();
        const tbody = document.getElementById('bookTableBody');
        tbody.innerHTML = '';

        if (!books || books.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;">📭 ยังไม่มีข้อมูลหนังสือในระบบ</td></tr>`;
            return;
        }

        books.forEach(book => {
            let statusClass = 'status-available';
            if (book.status === 'ถูกยืม') statusClass = 'status-borrowed';
            if (book.status === 'ชำรุด') statusClass = 'status-damaged';

            tbody.innerHTML += `
                <tr>
                    <td><code>${book.isbn}</code></td>
                    <td><strong>${book.title}</strong></td>
                    <td>${book.author}</td>
                    <td>${book.category}</td>
                    <td>${book.year}</td>
                    <td><span class="badge-status ${statusClass}">${book.status}</span></td>
                    <td>
                        <button type="button" onclick="editBook('${book.isbn}', '${book.title}', '${book.author}', '${book.category}', ${book.year}, '${book.status}')" style="background: #007bff; padding: 4px 8px; font-size: 0.85em;">แก้ไข</button>
                        <button type="button" onclick="deleteBook('${book.isbn}')" style="background: #dc3545; padding: 4px 8px; font-size: 0.85em;">ลบ</button>
                    </td>
                </tr>
            `;
        });
    } catch (err) {
        console.error('Error fetching books:', err);
    }
}

// 2. ฟังก์ชันบันทึกข้อมูล (แก้บั๊กจุดที่กดแล้วไม่ขึ้นให้แล้วครับ)
async function saveBook(e) {
    e.preventDefault();
    
    // ดึงค่าจากหน้าฟอร์ม
    const isbnElement = document.getElementById('isbn');
    const isbn = isbnElement.value.trim(); // .trim() เพื่อตัดช่องว่างออก
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const category = document.getElementById('category').value;
    const year = parseInt(document.getElementById('year').value);
    const status = document.getElementById('status').value;

    // 🎯 แก้ไขตรงนี้: มัดรวม payload และใส่ isbn ลงไปเป็นค่าเริ่มต้นให้ชัวร์
    const payload = { isbn, title, author, category, year, status };
    
    const isEditing = isbnElement.disabled;
    const url = isEditing ? `${API_URL}/${isbn}` : API_URL;
    const method = isEditing ? 'PUT' : 'POST';

    try {
        const response = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            alert(isEditing ? '✏️ อัปเดตข้อมูลสำเร็จ!' : '✨ เพิ่มหนังสือสำเร็จ!');
            document.getElementById('bookForm').reset();
            isbnElement.disabled = false;
            await fetchBooks(); // โหลดข้อมูลมาวาดลงตารางใหม่
        } else {
            const errData = await response.json();
            alert(`❌ ข้อผิดพลาด: ${errData.error || 'กรุณาตรวจสอบข้อมูล'}`);
        }
    } catch (err) {
        console.error(err);
        alert('❌ ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์หลังบ้านได้');
    }
}

function editBook(isbn, title, author, category, year, status) {
    document.getElementById('isbn').value = isbn;
    document.getElementById('isbn').disabled = true; 
    document.getElementById('title').value = title;
    document.getElementById('author').value = author;
    document.getElementById('category').value = category;
    document.getElementById('year').value = year;
    document.getElementById('status').value = status;
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteBook(isbn) {
    if (confirm(`⚠️ ต้องการลบหนังสือรหัส ${isbn}?`)) {
        try {
            const res = await fetch(`${API_URL}/${isbn}`, { method: 'DELETE' });
            if (res.ok) {
                await fetchBooks();
            } else {
                alert('❌ ไม่สามารถลบได้');
            }
        } catch (err) {
            console.error(err);
        }
    }
}