const { runAsync, getAsync, allAsync } = require('../config/database');

class Rating {
    static async create(bookId, rating) {
        const sql = `
            INSERT OR REPLACE INTO ratings (book_id, rating)
            VALUES (?, ?)
        `;
        await runAsync(sql, [bookId, rating]);
        return { book_id: bookId, rating };
    }

    static async getByBookId(bookId) {
        const sql = 'SELECT * FROM ratings WHERE book_id = ?';
        return await getAsync(sql, [bookId]);
    }

    static async getAll() {
        const sql = 'SELECT * FROM ratings';
        return await allAsync(sql);
    }

    static async delete(bookId) {
        const sql = 'DELETE FROM ratings WHERE book_id = ?';
        await runAsync(sql, [bookId]);
        return { book_id: bookId, success: true };
    }
}

module.exports = Rating;
