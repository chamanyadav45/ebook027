const pool = require('../config/mysql');

class Email {
    // Create new email record in MySQL
    static async create(bookId, bookTitle, email) {
        try {
            const connection = await pool.getConnection();
            const query = 'INSERT INTO emails (book_id, book_title, email) VALUES (?, ?, ?)';
            const [result] = await connection.execute(query, [bookId, bookTitle, email]);
            connection.release();
            
            return {
                id: result.insertId,
                book_id: bookId,
                book_title: bookTitle,
                email: email,
                created_at: new Date().toISOString()
            };
        } catch (error) {
            console.error('Error creating email:', error);
            throw error;
        }
    }

    // Get all emails
    static async getAll() {
        try {
            const connection = await pool.getConnection();
            const query = 'SELECT * FROM emails ORDER BY created_at DESC';
            const [rows] = await connection.execute(query);
            connection.release();
            return rows;
        } catch (error) {
            console.error('Error getting all emails:', error);
            throw error;
        }
    }

    // Get emails by book ID
    static async getByBookId(bookId) {
        try {
            const connection = await pool.getConnection();
            const query = 'SELECT * FROM emails WHERE book_id = ? ORDER BY created_at DESC';
            const [rows] = await connection.execute(query, [bookId]);
            connection.release();
            return rows;
        } catch (error) {
            console.error('Error getting emails by book ID:', error);
            throw error;
        }
    }

    // Get emails by email address
    static async getByEmail(email) {
        try {
            const connection = await pool.getConnection();
            const query = 'SELECT * FROM emails WHERE email = ? ORDER BY created_at DESC';
            const [rows] = await connection.execute(query, [email]);
            connection.release();
            return rows;
        } catch (error) {
            console.error('Error getting emails by address:', error);
            throw error;
        }
    }

    // Get download statistics by book
    static async getDownloadStats() {
        try {
            const connection = await pool.getConnection();
            const query = `
                SELECT 
                    book_id, 
                    book_title, 
                    COUNT(*) as download_count 
                FROM emails 
                GROUP BY book_id, book_title 
                ORDER BY download_count DESC
            `;
            const [rows] = await connection.execute(query);
            connection.release();
            return rows;
        } catch (error) {
            console.error('Error getting download stats:', error);
            throw error;
        }
    }

    // Delete email by ID
    static async delete(id) {
        try {
            const connection = await pool.getConnection();
            const query = 'DELETE FROM emails WHERE id = ?';
            const [result] = await connection.execute(query, [id]);
            connection.release();
            return { id, success: result.affectedRows > 0 };
        } catch (error) {
            console.error('Error deleting email:', error);
            throw error;
        }
    }

    // Delete emails by book ID
    static async deleteByBookId(bookId) {
        try {
            const connection = await pool.getConnection();
            const query = 'DELETE FROM emails WHERE book_id = ?';
            const [result] = await connection.execute(query, [bookId]);
            connection.release();
            return { bookId, deleted: result.affectedRows };
        } catch (error) {
            console.error('Error deleting emails by book:', error);
            throw error;
        }
    }

    // Get email count
    static async getCount() {
        try {
            const connection = await pool.getConnection();
            const query = 'SELECT COUNT(*) as count FROM emails';
            const [rows] = await connection.execute(query);
            connection.release();
            return rows[0].count;
        } catch (error) {
            console.error('Error getting email count:', error);
            throw error;
        }
    }
}

module.exports = Email;
