# BookHub - Complete Project Overview

## Project Summary

BookHub is a comprehensive ebook management system with:
- **Frontend**: Single-page web application (HTML/CSS/JavaScript)
- **Backend**: RESTful API server (Node.js/Express)
- **Database**: SQLite for persistent data storage

## Complete Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONT END (Browser)                     │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  index.html + script.js + styles.css                │  │
│  │  (Single Page Application)                          │  │
│  │  - Browse books                                     │  │
│  │  - Search & filter                                 │  │
│  │  - Add/edit/delete books                           │  │
│  │  - Rate books (1-5 stars)                          │  │
│  │  - Add reviews                                     │  │
│  │  - Mark favorites                                 │  │
│  │  - Book covers                                     │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────┬─────────────────────────────────────┘
                         │ HTTP REST API
                         │ (JSON requests/responses)
┌────────────────────────┴─────────────────────────────────────┐
│                  BACKEND (Node.js/Express)                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              server.js (Main Entry)                  │  │
│  └──────────────────┬───────────────────────────────────┘  │
│                     │                                       │
│  ┌──────────────────┴───────────────────────────────────┐  │
│  │                 API Routes                          │  │
│  │  /books /ratings /reviews /favorites               │  │
│  └──────────────────┬───────────────────────────────────┘  │
│                     │                                       │
│  ┌──────────────────┴───────────────────────────────────┐  │
│  │             Controllers (Business Logic)             │  │
│  │  BookController  RatingController                    │  │
│  │  ReviewController  FavoriteController               │  │
│  └──────────────────┬───────────────────────────────────┘  │
│                     │                                       │
│  ┌──────────────────┴───────────────────────────────────┐  │
│  │            Models (Database Access)                  │  │
│  │  Book  Rating  Review  Favorite                     │  │
│  └──────────────────┬───────────────────────────────────┘  │
│                     │                                       │
│  ┌──────────────────┴───────────────────────────────────┐  │
│  │          Config (Database Connection)               │  │
│  │  SQLite3 Database Setup                             │  │
│  └──────────────────────────────────────────────────────┘  │
└────────────────────────┬─────────────────────────────────────┘
                         │
┌────────────────────────┴─────────────────────────────────────┐
│              DATABASE (SQLite - bookhub.db)                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Tables:                                            │  │
│  │  - books (title, author, category, etc)            │  │
│  │  - ratings (book_id, rating 1-5)                  │  │
│  │  - reviews (book_id, review_text)                 │  │
│  │  - favorites (book_id)                            │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Project Structure

```
ebook/
│
├── 📄 index.html                 # Main web page
├── 📄 script.js                  # Frontend logic (690+ lines)
├── 📄 styles.css                 # Styling (theme, responsive design)
├── 📄 STRUCTURE.md               # Project structure documentation
├── 📄 INTEGRATION.md             # Frontend-Backend integration guide
│
├── 📁 backend/                   # Backend API Server
│   ├── 📁 config/
│   │   └── 📄 database.js        # SQLite configuration
│   │
│   ├── 📁 controllers/           # Business logic
│   │   ├── 📄 BookController.js
│   │   ├── 📄 RatingController.js
│   │   ├── 📄 ReviewController.js
│   │   └── 📄 FavoriteController.js
│   │
│   ├── 📁 middleware/
│   │   └── 📄 errorHandler.js    # Error handling
│   │
│   ├── 📁 models/                # Data models
│   │   ├── 📄 Book.js
│   │   ├── 📄 Rating.js
│   │   ├── 📄 Review.js
│   │   └── 📄 Favorite.js
│   │
│   ├── 📁 routes/                # API endpoints
│   │   ├── 📄 books.js
│   │   ├── 📄 ratings.js
│   │   ├── 📄 reviews.js
│   │   └── 📄 favorites.js
│   │
│   ├── 📄 server.js              # Main server file
│   ├── 📄 package.json           # Dependencies
│   ├── 📄 .env                   # Environment config
│   ├── 📄 README.md              # Backend docs
│   ├── 📄 API_DOCS.md            # Complete API reference
│   ├── 📄 SETUP.md               # Setup instructions
│   └── 📄 STRUCTURE.md           # Backend structure
│
└── 📄 bookhub.db                 # SQLite database (created on first run)
```

## Features

### Complete Feature Set

✅ **Book Management**
  - Add books with multiple fields
  - Edit existing books
  - Delete books
  - Book covers with image URLs
  - Automatic ID generation

✅ **Search & Filter**
  - Search by title or author
  - Filter by category
  - Favorites-only view
  - Real-time search results

✅ **Rating System**
  - 1-5 star ratings
  - Per-book rating (unique)
  - Visual star display
  - Rating persistence

✅ **Review System**
  - Add multiple reviews per book
  - View all reviews
  - Delete reviews
  - Timestamps on reviews

✅ **Favorites**
  - Mark books as favorites
  - Quick favorite access
  - Toggle favorite status

✅ **Book Details Modal**
  - View complete book information
  - Display book cover
  - Rate and review inline
  - Link to book download

✅ **Categories**
  - Fiction, Non-Fiction, Science, Technology
  - History, Self-Help, Other
  - Filter by category

✅ **Responsive Design**
  - Dark theme interface
  - Mobile-friendly layout
  - Gradient effects
  - Smooth animations

## Technology Stack

### Frontend
- HTML5
- CSS3 (with CSS variables, gradients, animations)
- Vanilla JavaScript (no frameworks)
- localStorage (fallback storage)

### Backend
- Node.js
- Express.js (web framework)
- SQLite3 (database)
- CORS (cross-origin support)

### Development Tools
- npm (package manager)
- nodemon (auto-reload)
- dotenv (environment variables)

## Getting Started

### Quick Start (5 minutes)

1. **Start Backend**
   ```bash
   cd backend
   npm install
   npm start
   ```

2. **Open Frontend**
   - Open `index.html` in browser
   - Or access via `http://localhost:5000` if serving

3. **Start Using**
   - Go to Admin Panel
   - Add first book
   - Rate and review
   - Mark as favorite

### Detailed Setup

See [backend/SETUP.md](backend/SETUP.md) for complete setup instructions.

## API Endpoints Summary

### Books
```
GET    /api/books                      # Get all books
GET    /api/books/:id                  # Get book by ID
POST   /api/books                      # Create book
PUT    /api/books/:id                  # Update book
DELETE /api/books/:id                  # Delete book
GET    /api/books/search/query         # Search books
GET    /api/books/categories/list      # Get categories
```

### Ratings
```
POST   /api/ratings                    # Create/update rating
GET    /api/ratings/:book_id           # Get rating
GET    /api/ratings                    # Get all ratings
DELETE /api/ratings/:book_id           # Delete rating
```

### Reviews
```
POST   /api/reviews                    # Create review
GET    /api/reviews/:book_id           # Get reviews for book
GET    /api/reviews                    # Get all reviews
DELETE /api/reviews/:id                # Delete review
```

### Favorites
```
POST   /api/favorites                  # Add favorite
GET    /api/favorites/:book_id         # Check if favorite
GET    /api/favorites                  # Get favorite IDs
GET    /api/favorites/books/list       # Get favorite books
DELETE /api/favorites/:book_id         # Remove favorite
```

See [backend/API_DOCS.md](backend/API_DOCS.md) for complete API documentation.

## Data Models

### Book
```javascript
{
    id: integer (auto-generated),
    title: string (required),
    author: string (required),
    description: string,
    category: string (required),
    year: integer,
    link: string (required - download/drive URL),
    cover: string (image URL),
    created_at: datetime,
    updated_at: datetime
}
```

### Rating
```javascript
{
    id: integer,
    book_id: integer (unique),
    rating: integer (1-5),
    created_at: datetime
}
```

### Review
```javascript
{
    id: integer,
    book_id: integer,
    review_text: string,
    created_at: datetime
}
```

### Favorite
```javascript
{
    id: integer,
    book_id: integer (unique),
    created_at: datetime
}
```

## Integration Guide

To connect frontend to backend API:

1. Review [INTEGRATION.md](INTEGRATION.md)
2. Create `api.js` with API client methods
3. Replace localStorage calls with API calls
4. Update `script.js` to use new API

See [INTEGRATION.md](INTEGRATION.md) for detailed integration steps.

## Development Workflow

### Making Changes

1. **Frontend Changes**
   - Edit `index.html`, `script.js`, or `styles.css`
   - Changes appear immediately when you refresh

2. **Backend Changes**
   - Edit files in `backend/` folder
   - Server auto-reloads with `npm run dev`

3. **Database Changes**
   - Modify schema in `backend/config/database.js`
   - Delete `bookhub.db` to reinitialize
   - Restart backend

### Testing

**Test frontend**: Open `index.html` in browser
**Test API endpoints**: Use curl or Postman
**Test database**: Check `bookhub.db` with SQLite viewer

## Production Deployment

### Backend Deployment
1. Set `NODE_ENV=production` in `.env`
2. Deploy to Heroku, AWS, DigitalOcean, etc.
3. Consider using PostgreSQL instead of SQLite

### Frontend Deployment
1. Build static site (no build required currently)
2. Deploy to Netlify, Vercel, GitHub Pages, etc.
3. Update API base URL for production

### Database Migration
1. Current: SQLite (development)
2. Recommended: PostgreSQL (production)
3. Use database migration tools for data transfer

## Future Enhancements

- 🔐 User authentication & authorization
- 👥 Multi-user support
- 📊 Advanced analytics
- 🔔 Notifications
- 🏷️ Tags system
- 📈 Ratings aggregation
- 🎯 Reading list/collections
- 📱 Mobile app
- 🌐 Cloud sync
- 🔍 Advanced search

## File Sizes & Performance

- Frontend: ~20KB (HTML + CSS + JS combined)
- Backend: ~50KB (node_modules excluded)
- Database: Grows with data (~100KB per 1000 books)

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (responsive design)

## Database Backup

```bash
# Backup database
cp bookhub.db bookhub_backup_$(date +%Y%m%d).db

# Restore database
cp bookhub_backup_20240226.db bookhub.db
```

## Troubleshooting

For common issues and solutions, see:
- [backend/SETUP.md](backend/SETUP.md) - Common issues
- [backend/README.md](backend/README.md) - Backend troubleshooting
- [INTEGRATION.md](INTEGRATION.md) - Integration issues

## Documentation Files

| File | Purpose |
|------|---------|
| STRUCTURE.md | Project folder structure |
| INTEGRATION.md | Frontend-Backend integration guide |
| backend/README.md | Backend documentation |
| backend/SETUP.md | Backend setup & getting started |
| backend/API_DOCS.md | Complete API reference |
| backend/STRUCTURE.md | Backend architecture |

## Support & Help

1. Check documentation files
2. Review API_DOCS.md for endpoint details
3. Check terminal for error messages
4. Verify backend is running
5. Check browser console for frontend errors

## License

Open source - Feel free to use and modify

## Author Notes

- Frontend uses vanilla JavaScript (easy to understand)
- Backend follows MVC pattern (scalable)
- Database uses SQLite (simple, no setup required)
- All features work offline with localStorage fallback
- Easy to migrate to PostgreSQL/MongoDB later

Enjoy using BookHub! 📚
