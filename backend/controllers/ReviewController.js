const Review = require('../models/Review');
const Book = require('../models/Book');

class ReviewController {
    static async createReview(req, res) {
        try {
            const { book_id, review_text } = req.body;

            if (!book_id || !review_text) {
                return res.status(400).json({ success: false, message: 'Missing required fields' });
            }

            const book = await Book.getById(book_id);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }

            const review = await Review.create(book_id, review_text);
            res.status(201).json({ success: true, data: review });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getReviews(req, res) {
        try {
            const { book_id } = req.params;

            const book = await Book.getById(book_id);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }

            const reviews = await Review.getByBookId(book_id);
            res.json({ success: true, data: reviews });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getAllReviews(req, res) {
        try {
            const reviews = await Review.getAll();
            res.json({ success: true, data: reviews });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async deleteReview(req, res) {
        try {
            const { id } = req.params;

            const result = await Review.delete(id);
            res.json({ success: true, data: result });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
}

module.exports = ReviewController;
