# Quick Start: MySQL Email Storage for BookHub

## What Was Changed

✅ **MySQL Integration Added**
- `backend/config/mysql.js` - MySQL connection pool
- `backend/models/EmailMySQL.js` - MySQL Email model with full CRUD operations
- `backend/controllers/EmailController.js` - Updated to use MySQL as primary storage
- `backend/database.sql` - SQL schema for emails table
- `backend/.env` - MySQL connection settings
- `backend/package.json` - Added mysql2 dependency

## Files You Need to Run MySQL

1. **backend/config/mysql.js** - Connection to MySQL
2. **backend/models/EmailMySQL.js** - Database operations
3. **backend/database.sql** - Table creation script

## Quick Setup (4 Steps)

### 1. Create Database
Run this in MySQL:
```sql
mysql -u root -p < backend/database.sql
```

### 2. Update .env if needed
Edit `backend/.env` and update:
- `MYSQL_PASSWORD` - Your MySQL root password (if you have one)

### 3. Install Dependencies
```bash
cd backend
npm install
```

### 4. Start Backend
```bash
npm start
```

Expected output:
```
Server running on http://localhost:5000
✓ MySQL Connected successfully
```

## How It Works

1. **User downloads a book** → Enters email in modal
2. **Frontend sends to backend** → POST http://localhost:5000/api/emails
3. **Backend saves to MySQL** → Uses EmailMySQL model
4. **JSON backup** → Also saves to emails.json as backup
5. **Done!** → Email stored in MySQL bookhub.emails table

## View Saved Emails in MySQL

```sql
USE bookhub;
SELECT * FROM emails;
```

You'll see all downloaded emails with:
- Email address
- Book ID & Title
- Download timestamp

## Key Features

✨ **Primary Storage**: MySQL Database
- Fast queries
- Can filter by book, email, or date
- Get download statistics
- Permanent storage

📄 **Backup Storage**: JSON File
- Keeps emails.json as fallback
- Easy to export/share
- Human-readable format

## API Endpoints

```bash
# Save email
POST /api/emails
{"book_id": 1, "book_title": "Book", "email": "user@example.com"}

# Get all emails
GET /api/emails

# Get by book
GET /api/emails/book/1

# Get by email
GET /api/emails/search/email?email=user@example.com

# Download stats
GET /api/emails/stats/downloads

# Delete email
DELETE /api/emails/1
```

## Environment Variables (.env)

```
MYSQL_HOST=localhost          # MySQL server address
MYSQL_USER=root               # MySQL username
MYSQL_PASSWORD=               # MySQL password (leave empty if none)
MYSQL_DATABASE=bookhub        # Database name
MYSQL_PORT=3306               # MySQL port
```

## Done! 🎉

Your BookHub now stores all download emails in MySQL!

Need help? Check MYSQL_SETUP.md for detailed instructions.
