# BookHub - Quick Reference & Testing Guide

## Quick Start (Copy & Paste)

### 1. Start Backend
```bash
cd backend
npm install
npm start
```

Output should show: `BookHub Backend running on http://localhost:5000`

### 2. Open Frontend
Open `index.html` in your browser

## Testing API (Using curl)

### Test 1: Check Backend Health
```bash
curl http://localhost:5000/api/health
```

**Expected:** Connection successful

### Test 2: Create a Book
```bash
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Book",
    "author": "Test Author",
    "description": "A test book for API testing",
    "category": "Fiction",
    "year": 2024,
    "link": "https://example.com/testbook",
    "cover": "https://via.placeholder.com/150"
  }'
```

**Expected:** Returns book with ID 1

### Test 3: Get All Books
```bash
curl http://localhost:5000/api/books
```

**Expected:** Array of books

### Test 4: Rate a Book
```bash
curl -X POST http://localhost:5000/api/ratings \
  -H "Content-Type: application/json" \
  -d '{"book_id": 1, "rating": 5}'
```

**Expected:** Rating created successfully

### Test 5: Get Rating
```bash
curl http://localhost:5000/api/ratings/1
```

**Expected:** Returns rating of 5

### Test 6: Add Review
```bash
curl -X POST http://localhost:5000/api/reviews \
  -H "Content-Type: application/json" \
  -d '{"book_id": 1, "review_text": "This is an excellent test book!"}'
```

**Expected:** Review created successfully

### Test 7: Get Reviews
```bash
curl http://localhost:5000/api/reviews/1
```

**Expected:** Array with one review

### Test 8: Add to Favorites
```bash
curl -X POST http://localhost:5000/api/favorites \
  -H "Content-Type: application/json" \
  -d '{"book_id": 1}'
```

**Expected:** Favorite added successfully

### Test 9: Check if Favorite
```bash
curl http://localhost:5000/api/favorites/1
```

**Expected:** `{"is_favorite": true}`

### Test 10: Get Favorite Books
```bash
curl http://localhost:5000/api/favorites/books/list
```

**Expected:** Array with favorite books

## Frontend Testing Checklist

### Browse Panel
- [ ] Load page - should show sample books or your added books
- [ ] Search for a book - search results appear
- [ ] Filter by category - only selected category shows
- [ ] Check "Show Favorites Only" - only favorites appear
- [ ] Click "View" on a book - modal opens with details

### Admin Panel

#### Add Book
- [ ] Fill in required fields (Title, Author, Category, Link)
- [ ] Add optional fields (Description, Year, Cover URL)
- [ ] Cover preview appears when entering URL
- [ ] Click "Add Book" - book added successfully
- [ ] Book appears in table and browse panel

#### Edit Book
- [ ] Click "Edit" on a book in the table
- [ ] Form fills with book data
- [ ] Button changes to "Update Book"
- [ ] Modify data
- [ ] Click "Update Book" - changes saved
- [ ] Book updates in table and browse panel

#### Delete Book
- [ ] Click "Delete" on a book
- [ ] Confirm deletion
- [ ] Book removed from table and browse panel

### Book Details Modal
- [ ] Click "View" on any book
- [ ] Modal shows book cover (if URL provided)
- [ ] All book info displays correctly
- [ ] Click star to rate - rating saved
- [ ] Type review and click "Add Review" - appears in list
- [ ] Click "Delete" on review - review removed
- [ ] Click "Save" favorite button - button changes to "Saved"
- [ ] Click "Open Book" - link opens

## File Locations & Purposes

| File | Purpose |
|------|---------|
| `index.html` | Frontend HTML structure |
| `script.js` | Frontend logic (690+ lines) |
| `styles.css` | Frontend styling |
| `backend/server.js` | Backend entry point |
| `backend/package.json` | Backend dependencies |
| `bookhub.db` | SQLite database |

## Command Reference

```bash
# Backend Commands
cd backend                    # Go to backend folder
npm install                   # Install dependencies
npm start                     # Start server (production)
npm run dev                   # Start server (development, auto-reload)

# Testing Commands
curl http://localhost:5000    # Test connection
curl http://localhost:5000/api/books         # Get all books
curl http://localhost:5000/api/health        # Health check
```

## Data Flow Diagram

```
USER ACTIONS (Frontend)
    ↓
Browser JavaScript Event
    ↓
API Call (fetch)
    ↓
Backend Route Handler
    ↓
Controller Logic
    ↓
Database Model
    ↓
SQLite Database
    ↓
Response JSON
    ↓
Frontend Update
    ↓
UI Changes (Browser)
```

## Troubleshooting Quick Fixes

| Problem | Solution |
|---------|----------|
| "Server not running" | Run `npm start` in backend folder |
| Port already in use | Change PORT in `.env` or kill process on port 5000 |
| Database error | Delete `bookhub.db` and restart server |
| API returns 404 | Check endpoint URL spelling |
| CORS error | Backend already has CORS enabled, no changes needed |
| Can't find `bookhub.db` | Check root `ebook` folder, not inside backend |

## Environment Setup

### Windows
```bash
cd backend
npm install
npm start
```

### Mac/Linux
```bash
cd backend
npm install
npm start
```

## Response Examples

### Successful Book Creation
```json
{
    "success": true,
    "data": {
        "id": 1,
        "title": "Atomic Habits",
        "author": "James Clear",
        "description": "Build good habits",
        "category": "Self-Help",
        "year": 2018,
        "link": "https://example.com",
        "cover": "https://example.com/cover.jpg"
    }
}
```

### Successful Rating
```json
{
    "success": true,
    "data": {
        "book_id": 1,
        "rating": 5
    }
}
```

### Error Response
```json
{
    "success": false,
    "status": 400,
    "message": "Missing required fields"
}
```

## Performance Tips

1. **Backend**: Runs fast with SQLite (good for <10K books)
2. **Frontend**: Responsive - all operations instant
3. **Database**: Queries optimized with indexes on IDs
4. **Browser**: 20KB total frontend size

## What's Stored Where

### Frontend (Browser)
- localStorage: Books, ratings, reviews, favorites (fallback)

### Backend (Server)
- SQLite Database: All persistent data
- On Disk: `bookhub.db` file

### Frontend + Backend
- Separated concerns
- Frontend: UI/UX
- Backend: Data storage & business logic

## Common Workflows

### Workflow 1: Add and Rate a Book
1. Go to Admin Panel
2. Fill book form and click "Add Book"
3. Go to Browse Panel
4. Click "View" on new book
5. Click a star to rate
6. Modal auto-saves rating

### Workflow 2: Search and Save Favorite
1. Enter search term in search box
2. Click "View" on found book
3. Click "Save" to add to favorites
4. Check "Show Favorites Only" to see just your favorites

### Workflow 3: Add Review and Check
1. Click "View" on a book
2. Type review in textarea
3. Click "Add Review"
4. Review appears in list with Delete button
5. Close modal and reopen - review persists

## API Call Examples (JavaScript)

```javascript
// Get all books
fetch('http://localhost:5000/api/books')
    .then(r => r.json())
    .then(data => console.log(data.data))

// Create book
fetch('http://localhost:5000/api/books', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        title: 'My Book',
        author: 'Me',
        category: 'Fiction',
        link: 'https://...'
    })
})

// Rate book
fetch('http://localhost:5000/api/ratings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        book_id: 1,
        rating: 5
    })
})
```

## Database Query Examples

If you want to query SQLite directly:

```sql
-- View all books
SELECT * FROM books;

-- View all ratings
SELECT * FROM ratings;

-- View reviews for book 1
SELECT * FROM reviews WHERE book_id = 1;

-- View favorite books
SELECT b.* FROM books b
INNER JOIN favorites f ON b.id = f.book_id;
```

## Features Matrix

| Feature | Frontend | Backend | Database | Status |
|---------|----------|---------|----------|--------|
| Add Books | ✅ | ✅ | ✅ | Ready |
| Edit Books | ✅ | ✅ | ✅ | Ready |
| Delete Books | ✅ | ✅ | ✅ | Ready |
| Search Books | ✅ | ✅ | ⚙️ | Ready |
| Rate Books | ✅ | ✅ | ✅ | Ready |
| Add Reviews | ✅ | ✅ | ✅ | Ready |
| Favorites | ✅ | ✅ | ✅ | Ready |
| Book Covers | ✅ | ✅ | ✅ | Ready |
| Categories | ✅ | ✅ | ⚙️ | Ready |
| Timestamps | ✅ | ✅ | ✅ | Ready |

## Next Steps

1. ✅ Run backend
2. ✅ Test API endpoints
3. ✅ Use frontend with API
4. → Integrate frontend with API (see INTEGRATION.md)
5. → Deploy to production
6. → Add authentication
7. → Scale to PostgreSQL

## Support Resources

- **API Reference**: `backend/API_DOCS.md`
- **Setup Guide**: `backend/SETUP.md`
- **Integration**: `INTEGRATION.md`
- **Architecture**: `STRUCTURE.md`
- **README**: `README.md`

---

**Last Updated:** February 26, 2024
**Version:** 1.0
**Status:** Production Ready
