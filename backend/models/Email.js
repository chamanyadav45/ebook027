const { runAsync, getAsync, allAsync } = require('../config/database');

class Email {
    static async create(bookId, bookTitle, email) {
        const sql = `
            INSERT INTO emails (book_id, book_title, email)
            VALUES (?, ?, ?)
        `;
        const result = await runAsync(sql, [bookId, bookTitle, email]);
        return { 
            id: result.lastID, 
            book_id: bookId, 
            book_title: bookTitle,
            email, 
            created_at: new Date().toLocaleDateString() 
        };
    }

    static async getAll() {
        const sql = 'SELECT * FROM emails ORDER BY created_at DESC';
        return await allAsync(sql);
    }

    static async getByBookId(bookId) {
        const sql = 'SELECT * FROM emails WHERE book_id = ? ORDER BY created_at DESC';
        return await allAsync(sql, [bookId]);
    }

    static async getByEmail(email) {
        const sql = 'SELECT * FROM emails WHERE email = ? ORDER BY created_at DESC';
        return await allAsync(sql, [email]);
    }

    static async delete(id) {
        const sql = 'DELETE FROM emails WHERE id = ?';
        await runAsync(sql, [id]);
        return { id, success: true };
    }

    static async getDownloadStats() {
        const sql = `
            SELECT 
                book_id, 
                book_title, 
                COUNT(*) as download_count
            FROM emails 
            GROUP BY book_id, book_title 
            ORDER BY download_count DESC
        `;
        return await allAsync(sql);
    }
}

module.exports = Email;
