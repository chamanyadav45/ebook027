# BookHub API Documentation

Complete API reference for BookHub Backend

## Base URL
```
http://localhost:5000/api
```

## Response Format

### Success Response
```json
{
    "success": true,
    "data": {}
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

---

## Books Endpoints

### Get All Books
```http
GET /books
```

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "title": "Atomic Habits",
            "author": "James Clear",
            "description": "Transform your life...",
            "category": "Self-Help",
            "year": 2018,
            "link": "https://example.com",
            "cover": "https://example.com/cover.jpg",
            "created_at": "2024-02-26T10:00:00.000Z",
            "updated_at": "2024-02-26T10:00:00.000Z"
        }
    ]
}
```

### Get Book by ID
```http
GET /books/:id
```

**Parameters:**
- `id` (integer) - Book ID

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "title": "Atomic Habits",
        ...
    }
}
```

### Create Book
```http
POST /books
Content-Type: application/json
```

**Request Body:**
```json
{
    "title": "New Book",              // Required
    "author": "Author Name",           // Required
    "description": "Book description", // Optional
    "category": "Fiction",             // Required
    "year": 2024,                      // Optional
    "link": "https://example.com",     // Required (download/drive link)
    "cover": "https://example.com/cover.jpg" // Optional (cover image URL)
}
```

**Response:** (201 Created)
```json
{
    "success": true,
    "data": {
        "id": 5,
        "title": "New Book",
        ...
    }
}
```

### Update Book
```http
PUT /books/:id
Content-Type: application/json
```

**Parameters:**
- `id` (integer) - Book ID

**Request Body:**
```json
{
    "title": "Updated Title",
    "author": "Updated Author",
    "category": "Technology",
    ...
}
```

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "title": "Updated Title",
        ...
    }
}
```

### Delete Book
```http
DELETE /books/:id
```

**Parameters:**
- `id` (integer) - Book ID

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "success": true
    }
}
```

### Search Books
```http
GET /books/search/query?query=searchterm&category=Fiction
```

**Query Parameters:**
- `query` (string, required) - Search term (searches title and author)
- `category` (string, optional) - Filter by category

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "title": "Atomic Habits",
            ...
        }
    ]
}
```

### Get Categories
```http
GET /books/categories/list
```

**Response:**
```json
{
    "success": true,
    "data": ["Fiction", "Non-Fiction", "Science", "Technology", "History", "Self-Help", "Other"]
}
```

---

## Ratings Endpoints

### Create or Update Rating
```http
POST /ratings
Content-Type: application/json
```

**Request Body:**
```json
{
    "book_id": 1,     // Required
    "rating": 5       // Required (1-5)
}
```

**Response:** (201 Created)
```json
{
    "success": true,
    "data": {
        "book_id": 1,
        "rating": 5
    }
}
```

### Get Rating for Book
```http
GET /ratings/:book_id
```

**Parameters:**
- `book_id` (integer) - Book ID

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "book_id": 1,
        "rating": 5,
        "created_at": "2024-02-26T10:00:00.000Z"
    }
}
```

**Note:** Returns `{book_id, rating: 0}` if no rating exists

### Get All Ratings
```http
GET /ratings
```

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "book_id": 1,
            "rating": 5,
            "created_at": "2024-02-26T10:00:00.000Z"
        }
    ]
}
```

### Delete Rating
```http
DELETE /ratings/:book_id
```

**Parameters:**
- `book_id` (integer) - Book ID

**Response:**
```json
{
    "success": true,
    "data": {
        "book_id": 1,
        "success": true
    }
}
```

---

## Reviews Endpoints

### Create Review
```http
POST /reviews
Content-Type: application/json
```

**Request Body:**
```json
{
    "book_id": 1,                    // Required
    "review_text": "Great book!"     // Required
}
```

**Response:** (201 Created)
```json
{
    "success": true,
    "data": {
        "id": 1,
        "book_id": 1,
        "review_text": "Great book!",
        "created_at": "2/26/2024"
    }
}
```

### Get Reviews for Book
```http
GET /reviews/:book_id
```

**Parameters:**
- `book_id` (integer) - Book ID

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "book_id": 1,
            "review_text": "Great book!",
            "created_at": "2024-02-26T10:00:00.000Z"
        }
    ]
}
```

### Get All Reviews
```http
GET /reviews
```

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "book_id": 1,
            "review_text": "Great book!",
            "created_at": "2024-02-26T10:00:00.000Z"
        }
    ]
}
```

### Delete Review
```http
DELETE /reviews/:id
```

**Parameters:**
- `id` (integer) - Review ID

**Response:**
```json
{
    "success": true,
    "data": {
        "id": 1,
        "success": true
    }
}
```

---

## Favorites Endpoints

### Add to Favorites
```http
POST /favorites
Content-Type: application/json
```

**Request Body:**
```json
{
    "book_id": 1  // Required
}
```

**Response:** (201 Created)
```json
{
    "success": true,
    "data": {
        "book_id": 1
    }
}
```

### Check if Book is Favorite
```http
GET /favorites/:book_id
```

**Parameters:**
- `book_id` (integer) - Book ID

**Response:**
```json
{
    "success": true,
    "data": {
        "is_favorite": true
    }
}
```

### Get All Favorites (IDs only)
```http
GET /favorites
```

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "book_id": 1,
            "created_at": "2024-02-26T10:00:00.000Z"
        }
    ]
}
```

### Get All Favorite Books (with details)
```http
GET /favorites/books/list
```

**Response:**
```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "title": "Atomic Habits",
            "author": "James Clear",
            "description": "...",
            "category": "Self-Help",
            "year": 2018,
            "link": "https://example.com",
            "cover": "https://example.com/cover.jpg",
            "created_at": "2024-02-26T10:00:00.000Z",
            "updated_at": "2024-02-26T10:00:00.000Z"
        }
    ]
}
```

### Remove from Favorites
```http
DELETE /favorites/:book_id
```

**Parameters:**
- `book_id` (integer) - Book ID

**Response:**
```json
{
    "success": true,
    "data": {
        "book_id": 1,
        "success": true
    }
}
```

---

## Health Check

### Check API Status
```http
GET /health
```

**Response:**
```json
{
    "status": "BookHub Backend is running"
}
```

---

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid request data |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server error |

---

## Example Workflow

### 1. Add a Book
```bash
curl -X POST http://localhost:5000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Atomic Habits",
    "author": "James Clear",
    "category": "Self-Help",
    "year": 2018,
    "link": "https://example.com/atomic-habits"
  }'
# Returns: { "success": true, "data": { "id": 1, ... } }
```

### 2. Rate the Book
```bash
curl -X POST http://localhost:5000/api/ratings \
  -H "Content-Type: application/json" \
  -d '{"book_id": 1, "rating": 5}'
# Returns: { "success": true, "data": { "book_id": 1, "rating": 5 } }
```

### 3. Add Review
```bash
curl -X POST http://localhost:5000/api/reviews \
  -H "Content-Type: application/json" \
  -d '{
    "book_id": 1,
    "review_text": "Excellent book on building habits!"
  }'
# Returns: { "success": true, "data": { "id": 1, "book_id": 1, ... } }
```

### 4. Add to Favorites
```bash
curl -X POST http://localhost:5000/api/favorites \
  -H "Content-Type: application/json" \
  -d '{"book_id": 1}'
# Returns: { "success": true, "data": { "book_id": 1 } }
```

### 5. Get All Favorite Books
```bash
curl http://localhost:5000/api/favorites/books/list
# Returns: { "success": true, "data": [ { "id": 1, "title": "Atomic Habits", ... } ] }
```

---

## Error Examples

### Missing Required Field
```json
{
    "success": false,
    "status": 400,
    "message": "Missing required fields"
}
```

### Book Not Found
```json
{
    "success": false,
    "status": 404,
    "message": "Book not found"
}
```

### Invalid Rating
```json
{
    "success": false,
    "status": 400,
    "message": "Rating must be between 1 and 5"
}
```

---

## Rate Limiting

Currently no rate limiting. For production, consider implementing rate limiting middleware.

## Authentication

Currently no authentication. For production, consider adding JWT or API key authentication.
