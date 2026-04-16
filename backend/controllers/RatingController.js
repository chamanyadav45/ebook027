const Rating = require('../models/Rating');
const Book = require('../models/Book');

class RatingController {
    static async createRating(req, res) {
        try {
            const { book_id, rating } = req.body;

            if (!book_id || !rating) {
                return res.status(400).json({ success: false, message: 'Missing required fields' });
            }

            if (rating < 1 || rating > 5) {
                return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5' });
            }

            const book = await Book.getById(book_id);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }

            const result = await Rating.create(book_id, rating);
            res.status(201).json({ success: true, data: result });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getRating(req, res) {
        try {
            const { book_id } = req.params;

            const book = await Book.getById(book_id);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }

            const rating = await Rating.getByBookId(book_id);
            res.json({ success: true, data: rating || { book_id, rating: 0 } });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getAllRatings(req, res) {
        try {
            const ratings = await Rating.getAll();
            res.json({ success: true, data: ratings });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async deleteRating(req, res) {
        try {
            const { book_id } = req.params;

            const book = await Book.getById(book_id);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }

            const result = await Rating.delete(book_id);
            res.json({ success: true, data: result });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
}

module.exports = RatingController;
