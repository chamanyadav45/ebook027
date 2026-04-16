# BookHub Backend API

Backend server for BookHub Ebook Management System

## Installation

```bash
cd backend
npm install
```

## Running the Server

Development mode with auto-reload:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server runs on `http://localhost:5000`

## Database

Uses SQLite3 database (`bookhub.db`) stored in the root directory. Database is automatically initialized on first run with tables for:
- Books
- Ratings
- Reviews
- Favorites

## API Endpoints

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book by ID
- `POST /api/books` - Create new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book
- `GET /api/books/search/query?query=text&category=category` - Search books
- `GET /api/books/categories/list` - Get all categories

### Ratings
- `POST /api/ratings` - Create/update rating (body: {book_id, rating})
- `GET /api/ratings/:book_id` - Get rating for book
- `GET /api/ratings` - Get all ratings
- `DELETE /api/ratings/:book_id` - Delete rating

### Reviews
- `POST /api/reviews` - Create review (body: {book_id, review_text})
- `GET /api/reviews/:book_id` - Get reviews for book
- `GET /api/reviews` - Get all reviews
- `DELETE /api/reviews/:id` - Delete review

### Favorites
- `POST /api/favorites` - Add favorite (body: {book_id})
- `GET /api/favorites/:book_id` - Check if book is favorite
- `GET /api/favorites` - Get all favorite IDs
- `GET /api/favorites/books/list` - Get all favorite books with details
- `DELETE /api/favorites/:book_id` - Remove favorite

## Folder Structure

```
backend/
├── config/
│   └── database.js          # SQLite database setup
├── controllers/
│   ├── BookController.js    # Book business logic
│   ├── RatingController.js  # Rating business logic
│   ├── ReviewController.js  # Review business logic
│   └── FavoriteController.js # Favorite business logic
├── middleware/
│   └── errorHandler.js      # Error handling middleware
├── models/
│   ├── Book.js              # Book data model
│   ├── Rating.js            # Rating data model
│   ├── Review.js            # Review data model
│   └── Favorite.js          # Favorite data model
├── routes/
│   ├── books.js             # Book routes
│   ├── ratings.js           # Rating routes
│   ├── reviews.js           # Review routes
│   └── favorites.js         # Favorite routes
├── server.js                # Main Express server
├── package.json             # Dependencies
└── .env                     # Environment variables
```

## Technologies

- Express.js - Web framework
- SQLite3 - Lightweight database
- CORS - Cross-origin resource sharing
- Dotenv - Environment variables

## Future Enhancements

- User authentication and authorization
- Pagination for large datasets
- Input validation and sanitization
- Rate limiting
- Caching layers
- Database backup automation
