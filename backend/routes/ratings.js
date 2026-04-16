const express = require('express');
const RatingController = require('../controllers/RatingController');

const router = express.Router();

// Create or update rating
router.post('/', RatingController.createRating);

// Get rating for specific book
router.get('/:book_id', RatingController.getRating);

// Get all ratings
router.get('/', RatingController.getAllRatings);

// Delete rating
router.delete('/:book_id', RatingController.deleteRating);

module.exports = router;
