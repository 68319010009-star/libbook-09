const API_URL = '/api/books';

document.addEventListener('DOMContentLoaded', fetchBooks);
document.getElementById('bookForm').addEventListener('submit', saveBook);

async function fetchBooks() {
    const res = await fetch(API_URL);
    const books = await res.json();
    const tbody = document.getElementById('bookTableBody');
    tbody.innerHTML = '';

    books.forEach(book => {
        tbody.innerHTML += `
            <tr>
                <td>${book.isbn}</td>
                <td>${book.title}</td>
                <td>${book.author}</td>
                <td>${book.category}</td>
                <td>${book.year}</td>
                <td><strong>${book.status}</strong></td>
                <td>
                    <button onclick="editBook('${book.isbn}', '${book.title}', '${book.author}', '${book.category}', ${book.year}, '${book.status}')">แก้ไข</button>
                    <button style="background: #ff4d4d;" onclick="deleteBook('${book.isbn}')">ลบ</button>
                </td>
            </tr>
        `;
    });
}

async function saveBook(e) {
    e.preventDefault();
    const isbn = document.getElementById('isbn').value;
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const category = document.getElementById('category').value;
    const year = document.getElementById('year').value;
    const status = document.getElementById('status').value;

    // ลองค้นหาดูก่อนว่ามีหนังสือรหัสนี้ไหม ถ้ามีให้ทำ PUT (แก้ไข) ถ้าไม่มีให้ทำ POST (เพิ่มใหม่)
    const checkRes = await fetch(`${API_URL}/${isbn}`);
    const method = checkRes.ok ? 'PUT' : 'POST';
    const url = checkRes.ok ? `${API_URL}/${isbn}` : API_URL;

    await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, author, category, year: parseInt(year), status })
    });

    document.getElementById('bookForm').reset();
    fetchBooks();
}

async function editBook(isbn, title, author, category, year, status) {
    document.getElementById('isbn').value = isbn;
    document.getElementById('title').value = title;
    document.getElementById('author').value = author;
    document.getElementById('category').value = category;
    document.getElementById('year').value = year;
    document.getElementById('status').value = status;
}

async function deleteBook(isbn) {
    if (confirm('ยืนยันที่จะลบหนังสือเล่มนี้?')) {
        await fetch(`${API_URL}/${isbn}`, { method: 'DELETE' });
        fetchBooks();
    }
}