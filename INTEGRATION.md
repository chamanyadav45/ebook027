# Frontend to Backend Integration Guide

This guide shows how to modify the existing frontend to use the backend API instead of localStorage.

## Quick Start

1. Make sure backend is running: `npm start` in the backend folder
2. The backend will be available at `http://localhost:5000`
3. Frontend should auto-connect to the API

## Frontend Modifications

### Option 1: Modify Existing script.js

Add this configuration at the top of `script.js`:

```javascript
// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';
const USE_API = true; // Set to false to use localStorage fallback

// Storage Keys (for fallback)
const STORAGE_KEY = 'bookhub_books';
const RATINGS_KEY = 'bookhub_ratings';
const REVIEWS_KEY = 'bookhub_reviews';
const FAVORITES_KEY = 'bookhub_favorites';
```

### Option 2: Create a Separate API Layer

Create a new file `api.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';

class BookHubAPI {
    // Books
    static async getAllBooks() {
        const response = await fetch(`${API_BASE_URL}/books`);
        return response.json();
    }

    static async getBook(id) {
        const response = await fetch(`${API_BASE_URL}/books/${id}`);
        return response.json();
    }

    static async createBook(book) {
        const response = await fetch(`${API_BASE_URL}/books`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(book)
        });
        return response.json();
    }

    static async updateBook(id, book) {
        const response = await fetch(`${API_BASE_URL}/books/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(book)
        });
        return response.json();
    }

    static async deleteBook(id) {
        const response = await fetch(`${API_BASE_URL}/books/${id}`, {
            method: 'DELETE'
        });
        return response.json();
    }

    static async searchBooks(query, category = null) {
        let url = `${API_BASE_URL}/books/search/query?query=${encodeURIComponent(query)}`;
        if (category) url += `&category=${encodeURIComponent(category)}`;
        const response = await fetch(url);
        return response.json();
    }

    // Ratings
    static async createRating(bookId, rating) {
        const response = await fetch(`${API_BASE_URL}/ratings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ book_id: bookId, rating })
        });
        return response.json();
    }

    static async getRating(bookId) {
        const response = await fetch(`${API_BASE_URL}/ratings/${bookId}`);
        return response.json();
    }

    static async deleteRating(bookId) {
        const response = await fetch(`${API_BASE_URL}/ratings/${bookId}`, {
            method: 'DELETE'
        });
        return response.json();
    }

    // Reviews
    static async createReview(bookId, reviewText) {
        const response = await fetch(`${API_BASE_URL}/reviews`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ book_id: bookId, review_text: reviewText })
        });
        return response.json();
    }

    static async getReviews(bookId) {
        const response = await fetch(`${API_BASE_URL}/reviews/${bookId}`);
        return response.json();
    }

    static async deleteReview(id) {
        const response = await fetch(`${API_BASE_URL}/reviews/${id}`, {
            method: 'DELETE'
        });
        return response.json();
    }

    // Favorites
    static async addFavorite(bookId) {
        const response = await fetch(`${API_BASE_URL}/favorites`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ book_id: bookId })
        });
        return response.json();
    }

    static async isFavorite(bookId) {
        const response = await fetch(`${API_BASE_URL}/favorites/${bookId}`);
        return response.json();
    }

    static async removeFavorite(bookId) {
        const response = await fetch(`${API_BASE_URL}/favorites/${bookId}`, {
            method: 'DELETE'
        });
        return response.json();
    }

    static async getFavoriteBooks() {
        const response = await fetch(`${API_BASE_URL}/favorites/books/list`);
        return response.json();
    }
}
```

Reference the new file in `index.html`:
```html
<script src="api.js"></script>
<script src="script.js"></script>
```

## Using the API in script.js

Replace the data management functions:

```javascript
// Instead of localStorage, use API
async function loadBooks() {
    try {
        const response = await BookHubAPI.getAllBooks();
        if (response.success) {
            books = response.data;
        } else {
            books = getSampleBooks();
        }
    } catch (error) {
        console.warn('API error, using sample books:', error);
        books = getSampleBooks();
    }
}

async function saveBooks() {
    // No longer needed when using API
    // Books are saved via API calls during operations
}

async function addBook(book) {
    try {
        const response = await BookHubAPI.createBook(book);
        if (response.success) {
            books.push(response.data);
            return response.data;
        }
    } catch (error) {
        console.error('Error adding book:', error);
    }
}

async function deleteBook(id) {
    try {
        const response = await BookHubAPI.deleteBook(id);
        if (response.success) {
            books = books.filter(b => b.id !== id);
        }
    } catch (error) {
        console.error('Error deleting book:', error);
    }
}

// Similarly update rating, review, and favorite functions
```

## Error Handling

Add error handling middleware:

```javascript
async function handleAPIRequest(apiCall) {
    try {
        return await apiCall();
    } catch (error) {
        console.error('API request failed:', error);
        alert('An error occurred. Please try again.');
        return null;
    }
}
```

## Testing the Integration

1. Start backend: `cd backend && npm start`
2. Open frontend: `http://localhost:5000` (if serving backend) or open `index.html` directly
3. Add a book - should see it in the database
4. Refresh page - data should persist
5. Check `bookhub.db` in the ebook folder - it's a SQLite database with all your data

## Debugging API Calls

Enable logging in browser console:

```javascript
// Add to top of script.js
const DEBUG = true;

async function apiRequest(url, options = {}) {
    if (DEBUG) console.log('API Request:', url, options);
    const response = await fetch(url, options);
    const data = await response.json();
    if (DEBUG) console.log('API Response:', data);
    return data;
}
```

## Migration from localStorage to Database

All existing localStorage data will be preserved. To migrate:

1. Load books from localStorage
2. Use API to add each book to the database
3. Import ratings, reviews, and favorites similarly

```javascript
async function migrateFromLocalStorage() {
    // Migrate books
    const storedBooks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    for (const book of storedBooks) {
        await BookHubAPI.createBook(book);
    }
    console.log('Migration complete');
}
```

## CORS Configuration

Backend already has CORS enabled. To modify allowed origins, edit `server.js`:

```javascript
// From:
app.use(cors());

// To:
app.use(cors({
    origin: ['http://localhost:3000', 'http://example.com'],
    credentials: true
}));
```
