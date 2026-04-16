const Favorite = require('../models/Favorite');
const Book = require('../models/Book');

class FavoriteController {
    static async addFavorite(req, res) {
        try {
            const { book_id } = req.body;

            if (!book_id) {
                return res.status(400).json({ success: false, message: 'book_id required' });
            }

            const book = await Book.getById(book_id);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }

            const favorite = await Favorite.create(book_id);
            res.status(201).json({ success: true, data: favorite });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async isFavorite(req, res) {
        try {
            const { book_id } = req.params;

            const book = await Book.getById(book_id);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }

            const favorite = await Favorite.getByBookId(book_id);
            res.json({ success: true, data: { is_favorite: !!favorite } });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getFavorites(req, res) {
        try {
            const favorites = await Favorite.getAll();
            res.json({ success: true, data: favorites });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getFavoriteBooks(req, res) {
        try {
            const books = await Favorite.getAllFavoriteBooks();
            res.json({ success: true, data: books });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async removeFavorite(req, res) {
        try {
            const { book_id } = req.params;

            const book = await Book.getById(book_id);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }

            const result = await Favorite.delete(book_id);
            res.json({ success: true, data: result });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
}

module.exports = FavoriteController;
