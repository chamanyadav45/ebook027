# BookHub Backend Setup & Getting Started

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

## Installation Steps

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- `express` - Web framework
- `sqlite3` - Database
- `cors` - Cross-origin support
- `dotenv` - Environment variables
- `nodemon` - Auto-reload during development

### Step 3: Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

You should see output like:
```
BookHub Backend running on http://localhost:5000
API Documentation:
  Books: GET/POST /api/books
  Ratings: GET/POST /api/ratings
  Reviews: GET/POST /api/reviews
  Favorites: GET/POST /api/favorites
```

## Database Initialization

The database initializes automatically on first run:

1. A file named `bookhub.db` is created in the `ebook` root folder
2. Four tables are created:
   - `books` - Store book information
   - `ratings` - Store book ratings (1-5 stars)
   - `reviews` - Store book reviews
   - `favorites` - Store favorite books

## Testing the API

### Using Postman or curl

#### Create a Book
```bash
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Book",
    "author": "Test Author",
    "description": "A test book",
    "category": "Fiction",
    "year": 2023,
    "link": "https://example.com",
    "cover": "https://example.com/cover.jpg"
  }'
```

#### Get All Books
```bash
curl http://localhost:5000/api/books
```

#### Search Books
```bash
curl "http://localhost:5000/api/books/search/query?query=fiction&category=Fiction"
```

#### Rate a Book
```bash
curl -X POST http://localhost:5000/api/ratings \
  -H "Content-Type: application/json" \
  -d '{"book_id": 1, "rating": 5}'
```

#### Add Review
```bash
curl -X POST http://localhost:5000/api/reviews \
  -H "Content-Type: application/json" \
  -d '{"book_id": 1, "review_text": "Great book!"}'
```

#### Add to Favorites
```bash
curl -X POST http://localhost:5000/api/favorites \
  -H "Content-Type: application/json" \
  -d '{"book_id": 1}'
```

## Project Files Explained

| File | Purpose |
|------|---------|
| `server.js` | Main Express application entry point |
| `config/database.js` | SQLite database setup and initialization |
| `models/Book.js` | Book data model and queries |
| `models/Rating.js` | Rating data model and queries |
| `models/Review.js` | Review data model and queries |
| `models/Favorite.js` | Favorite data model and queries |
| `controllers/BookController.js` | Book API logic |
| `controllers/RatingController.js` | Rating API logic |
| `controllers/ReviewController.js` | Review API logic |
| `controllers/FavoriteController.js` | Favorite API logic |
| `routes/books.js` | Book API routes |
| `routes/ratings.js` | Rating API routes |
| `routes/reviews.js` | Review API routes |
| `routes/favorites.js` | Favorite API routes |
| `middleware/errorHandler.js` | Error handling for all requests |

## File Structure After Installation

```
backend/
├── node_modules/          # Dependencies (auto-created)
├── config/
│   └── database.js
├── controllers/
│   ├── BookController.js
│   ├── RatingController.js
│   ├── ReviewController.js
│   └── FavoriteController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   ├── Book.js
│   ├── Rating.js
│   ├── Review.js
│   └── Favorite.js
├── routes/
│   ├── books.js
│   ├── ratings.js
│   ├── reviews.js
│   └── favorites.js
├── server.js
├── package.json
├── package-lock.json      # Auto-generated
├── .env
├── README.md
└── STRUCTURE.md
```

## Common Issues & Solutions

### Port Already in Use
If port 5000 is already in use:

```bash
# Change PORT in .env file
PORT=5001
```

Then restart the server.

### Database Not Created
- Check that you have write permissions in the `ebook` folder
- Delete `bookhub.db` and restart the server to reinitialize
- Check the console output for any errors

### Module Not Found Error
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors
If frontend is on a different port, the backend already has CORS enabled. No changes needed for localhost development.

## Environment Variables

Edit `.env` file to configure:

```env
PORT=5000              # Server port
NODE_ENV=development   # development or production
```

## Database Backup

To backup your data:

```bash
# Simply copy the bookhub.db file
cp bookhub.db bookhub_backup.db
```

## Next Steps

1. ✅ Backend is running
2. → Connect frontend to backend (see INTEGRATION.md)
3. → Deploy to production

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production` in `.env`
2. Deploy to a server (Heroku, AWS, DigitalOcean, etc.)
3. Consider:
   - Using PostgreSQL instead of SQLite
   - Adding authentication
   - Implementing rate limiting
   - Using environment-specific database URLs

## Support

For issues or questions:
- Check the logs output in the terminal
- Review API endpoint documentation in README.md
- Check INTEGRATION.md for frontend connection issues
