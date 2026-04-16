# BookHub Project Structure

## Full Project Layout

```
ebook/
│
├── frontend/                    # Frontend files
│   ├── index.html              # Main HTML file
│   ├── script.js               # Frontend JavaScript (localStorage based)
│   └── styles.css              # CSS styles
│
├── backend/                     # Backend API Server
│   ├── config/
│   │   └── database.js          # SQLite database configuration
│   │
│   ├── controllers/             # Business logic handlers
│   │   ├── BookController.js    # Handle book operations
│   │   ├── RatingController.js  # Handle ratings
│   │   ├── ReviewController.js  # Handle reviews
│   │   └── FavoriteController.js# Handle favorites
│   │
│   ├── middleware/
│   │   └── errorHandler.js      # Error handling middleware
│   │
│   ├── models/                  # Data models
│   │   ├── Book.js              # Book database model
│   │   ├── Rating.js            # Rating database model
│   │   ├── Review.js            # Review database model
│   │   └── Favorite.js          # Favorite database model
│   │
│   ├── routes/                  # API route handlers
│   │   ├── books.js             # Book API routes
│   │   ├── ratings.js           # Rating API routes
│   │   ├── reviews.js           # Review API routes
│   │   └── favorites.js         # Favorite API routes
│   │
│   ├── server.js                # Main Express server
│   ├── package.json             # Node dependencies
│   ├── .env                     # Environment variables
│   ├── README.md                # Backend documentation
│   └── STRUCTURE.md             # This file
│
└── bookhub.db                   # SQLite database (created on first run)
```

## Architecture Overview

### Frontend (Browser)
- Single Page Application using vanilla JavaScript
- Uses localStorage for client-side data persistence (fallback)
- Can connect to backend API when available

### Backend (Node.js + Express)
- RESTful API server powered by Express.js
- SQLite database for persistent data storage
- Structured with MVC pattern (Models, Controllers, Routes)

## Database Schema

### Books Table
```sql
CREATE TABLE books (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    author TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL,
    year INTEGER,
    link TEXT NOT NULL,
    cover TEXT,
    created_at DATETIME,
    updated_at DATETIME
);
```

### Ratings Table
```sql
CREATE TABLE ratings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book_id INTEGER NOT NULL UNIQUE,
    rating INTEGER (1-5),
    created_at DATETIME,
    FOREIGN KEY(book_id) REFERENCES books(id) ON DELETE CASCADE
);
```

### Reviews Table
```sql
CREATE TABLE reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book_id INTEGER NOT NULL,
    review_text TEXT NOT NULL,
    created_at DATETIME,
    FOREIGN KEY(book_id) REFERENCES books(id) ON DELETE CASCADE
);
```

### Favorites Table
```sql
CREATE TABLE favorites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    book_id INTEGER NOT NULL UNIQUE,
    created_at DATETIME,
    FOREIGN KEY(book_id) REFERENCES books(id) ON DELETE CASCADE
);
```

## API Response Format

All API responses follow this format:

### Success Response
```json
{
    "success": true,
    "data": { /* response data */ }
}
```

### Error Response
```json
{
    "success": false,
    "status": 400,
    "message": "Error description"
}
```

## Running the Application

### Backend Setup
```bash
cd backend
npm install
npm start
```
Backend runs on: `http://localhost:5000`

### Frontend
Open `index.html` in a browser or serve via HTTP server

## Integration Points

1. **Data Sources**: Frontend currently uses localStorage, can be modified to use backend API
2. **API Base URL**: Set in frontend JavaScript (currently hardcoded to localhost:5000)
3. **CORS**: Backend configured to accept requests from any origin (production: restrict to frontend domain)

## Development Notes

- SQLite database file (`bookhub.db`) is created automatically in the root ebook folder
- No external database installation needed
- Perfect for personal/development use
- Can be easily scaled to PostgreSQL/MongoDB for production

## Key Features Supported

✅ Book Management (CRUD)
✅ Search and Filter
✅ Rating System (1-5 stars)
✅ Reviews (Create/Read/Delete)
✅ Favorites Management
✅ Book Cover Images
✅ Category Organization
✅ Timestamps (created_at, updated_at)
