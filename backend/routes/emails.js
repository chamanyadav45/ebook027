const express = require('express');
const EmailController = require('../controllers/EmailController');

const router = express.Router();

// Save email for download
router.post('/', EmailController.saveEmail);

// Get all emails
router.get('/', EmailController.getEmails);

// Get emails by book ID
router.get('/book/:book_id', EmailController.getEmailsByBook);

// Get emails by email address
router.get('/search/email', EmailController.getEmailsByAddress);

// Get download statistics
router.get('/stats/downloads', EmailController.getDownloadStats);

// Delete email record
router.delete('/:id', EmailController.deleteEmail);

module.exports = router;
