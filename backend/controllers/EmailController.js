const EmailMySQL = require('../models/EmailMySQL');
const EmailJSON = require('../config/emailJSON');

class EmailController {
    static async saveEmail(req, res) {
        try {
            const { book_id, book_title, email } = req.body;

            if (!book_id || !email) {
                return res.status(400).json({ success: false, message: 'Missing required fields' });
            }

            // Validate email format
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                return res.status(400).json({ success: false, message: 'Invalid email format' });
            }

            // Save to MySQL database (primary source)
            const emailRecord = await EmailMySQL.create(book_id, book_title, email);
            
            // Also save to JSON file as backup
            try {
                EmailJSON.saveEmail({ book_id, book_title, email });
            } catch (jsonError) {
                console.log('JSON file save skipped, using MySQL only');
            }

            res.status(201).json({ success: true, data: emailRecord });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getEmails(req, res) {
        try {
            // Get from MySQL database (primary source)
            const emails = await EmailMySQL.getAll();
            res.json({ success: true, data: emails });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getEmailsByBook(req, res) {
        try {
            const { book_id } = req.params;
            const emails = await EmailMySQL.getByBookId(parseInt(book_id));
            res.json({ success: true, data: emails });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getEmailsByAddress(req, res) {
        try {
            const { email } = req.query;

            if (!email) {
                return res.status(400).json({ success: false, message: 'Email parameter required' });
            }

            const records = await EmailMySQL.getByEmail(email);
            res.json({ success: true, data: records });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getDownloadStats(req, res) {
        try {
            const stats = await EmailMySQL.getDownloadStats();
            res.json({ success: true, data: stats });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async deleteEmail(req, res) {
        try {
            const { id } = req.params;
            const result = await EmailMySQL.delete(parseInt(id));
            res.json({ success: true, data: result });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
}

module.exports = EmailController;
