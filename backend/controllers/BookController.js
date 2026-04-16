const Book = require('../models/Book');

class BookController {
    static async getAllBooks(req, res) {
        try {
            const books = await Book.getAll();
            res.json({ success: true, data: books });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getBookById(req, res) {
        try {
            const { id } = req.params;
            const book = await Book.getById(id);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }
            res.json({ success: true, data: book });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async createBook(req, res) {
        try {
            const { title, author, description, category, year, link, cover, price } = req.body;

            if (!title || !author || !category || !link) {
                return res.status(400).json({ success: false, message: 'Missing required fields' });
            }

            const book = {
                title,
                author,
                description: description || '',
                category,
                year: year || new Date().getFullYear(),
                link,
                cover: cover || '',
                price: price ? parseFloat(price) : 0
            };

            const newBook = await Book.create(book);
            res.status(201).json({ success: true, data: newBook });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async updateBook(req, res) {
        try {
            const { id } = req.params;
            const { title, author, description, category, year, link, cover, price } = req.body;

            const book = await Book.getById(id);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }

            const updatedBook = {
                title: title || book.title,
                author: author || book.author,
                description: description !== undefined ? description : book.description,
                category: category || book.category,
                year: year || book.year,
                link: link || book.link,
                cover: cover !== undefined ? cover : book.cover,
                price: price !== undefined ? parseFloat(price) : book.price
            };

            const result = await Book.update(id, updatedBook);
            res.json({ success: true, data: result });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async deleteBook(req, res) {
        try {
            const { id } = req.params;
            const book = await Book.getById(id);
            if (!book) {
                return res.status(404).json({ success: false, message: 'Book not found' });
            }

            const result = await Book.delete(id);
            res.json({ success: true, data: result });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async searchBooks(req, res) {
        try {
            const { query, category } = req.query;

            if (!query) {
                return res.status(400).json({ success: false, message: 'Search query required' });
            }

            const books = await Book.search(query, category);
            res.json({ success: true, data: books });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }

    static async getCategories(req, res) {
        try {
            const categories = await Book.getCategories();
            res.json({ success: true, data: categories.map(c => c.category) });
        } catch (error) {
            res.status(500).json({ success: false, message: error.message });
        }
    }
}

module.exports = BookController;
