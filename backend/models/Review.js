const { runAsync, getAsync, allAsync } = require('../config/database');

class Review {
    static async create(bookId, reviewText) {
        const sql = `
            INSERT INTO reviews (book_id, review_text)
            VALUES (?, ?)
        `;
        const result = await runAsync(sql, [bookId, reviewText]);
        return { id: result.lastID, book_id: bookId, review_text: reviewText, created_at: new Date().toLocaleDateString() };
    }

    static async getByBookId(bookId) {
        const sql = 'SELECT * FROM reviews WHERE book_id = ? ORDER BY created_at DESC';
        return await allAsync(sql, [bookId]);
    }

    static async getAll() {
        const sql = 'SELECT * FROM reviews ORDER BY created_at DESC';
        return await allAsync(sql);
    }

    static async delete(id) {
        const sql = 'DELETE FROM reviews WHERE id = ?';
        await runAsync(sql, [id]);
        return { id, success: true };
    }

    static async deleteByBookId(bookId) {
        const sql = 'DELETE FROM reviews WHERE book_id = ?';
        await runAsync(sql, [bookId]);
        return { book_id: bookId, success: true };
    }
}

module.exports = Review;
