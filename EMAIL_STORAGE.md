# 📧 View Downloaded Emails

Your emails are automatically saved in **3 formats** in your project folder!

## 📁 Files Location

```
c:\Users\lenov\OneDrive\Documents\ebook\
├── emails.json      ← JSON format (structured data)
├── emails.txt       ← Text format (human readable)
├── emails.csv       ← CSV format (for Excel/Sheets)
└── backend\
    └── (backend code)
```

## 1️⃣ **emails.json** - Structured Data

**Format:** JSON array with full details

**Example content:**
```json
[
  {
    "id": 1,
    "bookId": 1,
    "bookTitle": "Atomic Habits",
    "email": "john@example.com",
    "downloadDate": "2/26/2026, 3:45:20 PM",
    "timestamp": "2026-02-26T15:45:20.123Z"
  },
  {
    "id": 2,
    "bookId": 2,
    "bookTitle": "Dune",
    "email": "jane@example.com",
    "downloadDate": "2/26/2026, 4:10:15 PM",
    "timestamp": "2026-02-26T16:10:15.456Z"
  }
]
```

**Use for:** Exporting to other apps, API integrations, backups

---

## 2️⃣ **emails.txt** - Human Readable

**Format:** Clean, easy-to-read text

**Example content:**
```
BOOKHUB - EMAIL DOWNLOADS LOG
================================================================================
Generated: 2/26/2026, 4:15:30 PM
Total Downloads: 2
================================================================================

1. Email Entry
   Email: john@example.com
   Book: Atomic Habits
   Book ID: 1
   Downloaded: 2/26/2026, 3:45:20 PM

2. Email Entry
   Email: jane@example.com
   Book: Dune
   Book ID: 2
   Downloaded: 2/26/2026, 4:10:15 PM
```

**Use for:** Printing, sharing, reading in Notepad

---

## 3️⃣ **emails.csv** - Excel/Spreadsheet Format

**Format:** Comma-separated values

**Example content:**
```
Email,Book Title,Book ID,Download Date
"john@example.com","Atomic Habits","1","2/26/2026, 3:45:20 PM"
"jane@example.com","Dune","2","2/26/2026, 4:10:15 PM"
```

**Use for:** Opening in Excel, Google Sheets, or any spreadsheet app

---

## 🔄 How It Works

When a user downloads a book:
1. ✅ Enters email in modal
2. ✅ Email is **automatically saved** to all 3 files:
   - `emails.json`
   - `emails.txt`
   - `emails.csv`
3. ✅ Same entry saved to MySQL (when backend runs)
4. ✅ Same entry saved to browser localStorage

## 📊 View via API

You can also view emails via the backend API:

**Get all emails as JSON:**
```
GET http://localhost:5000/api/admin/emails/json
```

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [...]
}
```

**Get statistics:**
```
GET http://localhost:5000/api/admin/stats
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalDownloads": 2,
    "uniqueEmails": 2,
    "books": [
      {
        "bookId": 1,
        "bookTitle": "Atomic Habits",
        "downloadCount": 1
      }
    ]
  }
}
```

---

## ✨ Features

✅ **Automatic Updates** - Files update instantly when someone downloads
✅ **Multiple Formats** - JSON, TXT, CSV all saved simultaneously
✅ **No Backend Needed** - Files work even if MySQL isn't set up
✅ **Easy Export** - Just open the files directly
✅ **Backup Storage** - All 3 formats prevent data loss

---

## 🎯 Quick Access

Simply open your project folder and look for:
- `emails.json` → For data processing
- `emails.txt` → For reading/printing
- `emails.csv` → For spreadsheets

That's it! 🎉

