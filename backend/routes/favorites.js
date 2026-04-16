const express = require('express');
const FavoriteController = require('../controllers/FavoriteController');

const router = express.Router();

// Add favorite
router.post('/', FavoriteController.addFavorite);

// Check if book is favorite
router.get('/:book_id', FavoriteController.isFavorite);

// Get all favorites (IDs only)
router.get('/', FavoriteController.getFavorites);

// Get all favorite books (with details)
router.get('/books/list', FavoriteController.getFavoriteBooks);

// Remove favorite
router.delete('/:book_id', FavoriteController.removeFavorite);

module.exports = router;
