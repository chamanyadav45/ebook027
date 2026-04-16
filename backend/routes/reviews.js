const express = require('express');
const ReviewController = require('../controllers/ReviewController');

const router = express.Router();

// Create review
router.post('/', ReviewController.createReview);

// Get reviews for specific book
router.get('/:book_id', ReviewController.getReviews);

// Get all reviews
router.get('/', ReviewController.getAllReviews);

// Delete review
router.delete('/:id', ReviewController.deleteReview);

module.exports = router;
