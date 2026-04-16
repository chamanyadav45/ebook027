const { runAsync, getAsync, allAsync } = require('../config/database');

class Favorite {
    static async create(bookId) {
        const sql = `
            INSERT OR REPLACE INTO favorites (book_id)
            VALUES (?)
        `;
        await runAsync(sql, [bookId]);
        return { book_id: bookId };
    }

    static async getByBookId(bookId) {
        const sql = 'SELECT * FROM favorites WHERE book_id = ?';
        return await getAsync(sql, [bookId]);
    }

    static async getAll() {
        const sql = 'SELECT * FROM favorites ORDER BY created_at DESC';
        return await allAsync(sql);
    }

    static async getAllFavoriteBooks() {
        const sql = `
            SELECT b.* FROM books b
            INNER JOIN favorites f ON b.id = f.book_id
            ORDER BY f.created_at DESC
        `;
        return await allAsync(sql);
    }

    static async delete(bookId) {
        const sql = 'DELETE FROM favorites WHERE book_id = ?';
        await runAsync(sql, [bookId]);
        return { book_id: bookId, success: true };
    }
}

module.exports = Favorite;
