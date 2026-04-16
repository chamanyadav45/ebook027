const express = require('express');
const BookController = require('../controllers/BookController');

const router = express.Router();

// Get all books
router.get('/', BookController.getAllBooks);

// Get book by ID
router.get('/:id', BookController.getBookById);

// Create book
router.post('/', BookController.createBook);

// Update book
router.put('/:id', BookController.updateBook);

// Delete book
router.delete('/:id', BookController.deleteBook);

// Search books
router.get('/search/query', BookController.searchBooks);

// Get categories
router.get('/categories/list', BookController.getCategories);

module.exports = router;
