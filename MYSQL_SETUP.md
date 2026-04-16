# MySQL Setup Instructions for BookHub

## Prerequisites
- MySQL Server installed and running
- MySQL command line or MySQL Workbench

## Step 1: Update .env File
The `.env` file has already been updated with MySQL configuration:
```
MYSQL_HOST=localhost
MYSQL_USER=root
MYSQL_PASSWORD=
MYSQL_DATABASE=bookhub
MYSQL_PORT=3306
```

**Update the MYSQL_PASSWORD if your MySQL root user has a password.**

## Step 2: Create Database and Tables

### Option A: Using MySQL Command Line
```bash
mysql -u root -p < backend/database.sql
```
(Enter your password when prompted)

### Option B: Using MySQL Workbench
1. Open MySQL Workbench
2. Connect to your MySQL server
3. Go to File → Open SQL Script
4. Select `backend/database.sql`
5. Click "Execute" button or press Ctrl+Shift+Enter

## Step 3: Install Dependencies
```bash
cd backend
npm install
```

This will install the new `mysql2` package along with existing dependencies.

## Step 4: Start the Backend Server
```bash
npm start
```

You should see:
```
Server running on http://localhost:5000
✓ MySQL Connected successfully
```

## Step 4: Test Email Saving
1. Open your browser and go to `http://localhost:3000`
2. Click "View" on any book
3. Click "Download Book" button
4. Enter your email address
5. Submit the form

The email should now be saved in your MySQL `bookhub.emails` table!

## API Endpoints for Emails

### Save Email (POST)
```
POST http://localhost:5000/api/emails
Content-Type: application/json

{
  "book_id": 1,
  "book_title": "Book Title",
  "email": "user@example.com"
}
```

### Get All Emails (GET)
```
GET http://localhost:5000/api/emails
```

### Get Emails by Book ID (GET)
```
GET http://localhost:5000/api/emails/book/1
```

### Get Emails by Email Address (GET)
```
GET http://localhost:5000/api/emails/search/email?email=user@example.com
```

### Get Download Statistics (GET)
```
GET http://localhost:5000/api/emails/stats/downloads
```

### Delete Email by ID (DELETE)
```
DELETE http://localhost:5000/api/emails/1
```

## Troubleshooting

### "Connection refused" or "ECONNREFUSED"
- Ensure MySQL server is running
- Check MYSQL_HOST and MYSQL_PORT in .env

### "Access denied for user 'root'"
- Check MYSQL_USER and MYSQL_PASSWORD in .env
- Make sure you're using the correct credentials

### "Unknown database 'bookhub'"
- Run the database.sql script to create the database

## Database Schema

### emails table
```sql
CREATE TABLE emails (
    id INT AUTO_INCREMENT PRIMARY KEY,
    book_id INT NOT NULL,
    book_title VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_book_id (book_id),
    INDEX idx_created_at (created_at)
);
```

- **id**: Unique identifier for each email record
- **book_id**: ID of the book being downloaded
- **book_title**: Title of the book
- **email**: Email address of the downloader
- **created_at**: Timestamp when email was recorded
- **updated_at**: Timestamp when record was last updated
