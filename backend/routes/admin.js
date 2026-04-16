const express = require('express');
const EmailJSON = require('../config/emailJSON');

const router = express.Router();

// Get all emails as JSON
router.get('/emails/json', (req, res) => {
    try {
        const emails = EmailJSON.getAllEmails();
        res.json({ 
            success: true, 
            count: emails.length,
            data: emails 
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// Get stats dashboard
router.get('/stats', (req, res) => {
    try {
        const emails = EmailJSON.getAllEmails();
        const stats = EmailJSON.getDownloadStats();
        
        const uniqueEmails = new Set(emails.map(e => e.email)).size;
        
        res.json({
            success: true,
            data: {
                totalDownloads: emails.length,
                uniqueEmails: uniqueEmails,
                books: stats
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

module.exports = router;
