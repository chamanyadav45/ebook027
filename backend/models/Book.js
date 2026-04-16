const { runAsync, getAsync, allAsync } = require('../config/database');

class Book {
    static async create(book) {
        const sql = `
            INSERT INTO books (title, author, description, category, year, link, cover, price)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;
        const result = await runAsync(sql, [
            book.title,
            book.author,
            book.description,
            book.category,
            book.year,
            book.link,
            book.cover,
            book.price || 0
        ]);
        return { id: result.lastID, ...book };
    }

    static async getAll() {
        const sql = 'SELECT * FROM books ORDER BY created_at DESC';
        return await allAsync(sql);
    }

    static async getById(id) {
        const sql = 'SELECT * FROM books WHERE id = ?';
        return await getAsync(sql, [id]);
    }

    static async update(id, book) {
        const sql = `
            UPDATE books 
            SET title = ?, author = ?, description = ?, category = ?, 
                year = ?, link = ?, cover = ?, price = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `;
        await runAsync(sql, [
            book.title,
            book.author,
            book.description,
            book.category,
            book.year,
            book.link,
            book.cover,
            book.price !== undefined ? book.price : 0,
            id
        ]);
        return this.getById(id);
    }

    static async delete(id) {
        const sql = 'DELETE FROM books WHERE id = ?';
        await runAsync(sql, [id]);
        return { id, success: true };
    }

    static async search(searchTerm, category = null) {
        let sql = `
            SELECT * FROM books 
            WHERE (title LIKE ? OR author LIKE ?)
        `;
        const params = [`%${searchTerm}%`, `%${searchTerm}%`];

        if (category) {
            sql += ' AND category = ?';
            params.push(category);
        }

        sql += ' ORDER BY created_at DESC';
        return await allAsync(sql, params);
    }

    static async getCategories() {
        const sql = 'SELECT DISTINCT category FROM books ORDER BY category';
        return await allAsync(sql);
    }
}

module.exports = Book;
