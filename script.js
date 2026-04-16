// BookHub - Ebook Management App
// Data Management
const STORAGE_KEY = 'bookhub_books';
const RATINGS_KEY = 'bookhub_ratings';
const REVIEWS_KEY = 'bookhub_reviews';
const FAVORITES_KEY = 'bookhub_favorites';
const EMAILS_KEY = 'bookhub_emails';
const ADMIN_LOGGED_IN = 'bookhub_admin_logged_in';

// Default Admin Credentials (change these in production!)
const ADMIN_CREDENTIALS = {
    id: 'admin',
    password: 'admin123'
};

let books = [];
let currentBookId = null;
let isAdminLoggedIn = false;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadBooks();
    checkAdminSession();
    initEventListeners();
    renderBooks();
    renderAdminTable();
});

// Event Listeners
function initEventListeners() {
    // Panel navigation
    document.querySelectorAll('.btn-nav').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const panel = e.target.dataset.panel;
            if (panel === 'admin') {
                if (!isAdminLoggedIn) {
                    showLoginModal();
                    e.preventDefault();
                } else {
                    switchPanel(panel);
                }
            } else {
                switchPanel(panel);
            }
        });
    });

    // Browse panel
    document.getElementById('search-input').addEventListener('input', filterAndRenderBooks);
    document.getElementById('category-filter').addEventListener('change', filterAndRenderBooks);
    document.getElementById('favorites-only').addEventListener('change', filterAndRenderBooks);

    // Admin panel
    document.getElementById('add-book-form').addEventListener('submit', handleAddBook);

    // Price type radio buttons
    document.querySelectorAll('input[name="price-type"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            const priceGroup = document.getElementById('price-group');
            if (e.target.value === 'paid') {
                priceGroup.style.display = 'block';
                document.getElementById('book-price').required = true;
            } else {
                priceGroup.style.display = 'none';
                document.getElementById('book-price').required = false;
                document.getElementById('book-price').value = '';
            }
        });
    });

    // Book cover preview
    document.getElementById('book-cover').addEventListener('input', (e) => {
        const coverUrl = e.target.value.trim();
        const coverImage = document.getElementById('cover-image');
        if (coverUrl) {
            coverImage.src = coverUrl;
        } else {
            coverImage.src = '';
        }
    });

    // Modal - Book details modal
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (e.target.closest('#book-modal')) {
                closeModal();
            } else if (e.target.closest('#login-modal')) {
                closeLoginModal();
            } else if (e.target.closest('#email-modal')) {
                closeEmailModal();
            }
        });
    });

    document.getElementById('book-modal').addEventListener('click', (e) => {
        if (e.target.id === 'book-modal') closeModal();
    });

    // Login modal handlers
    document.getElementById('login-modal').addEventListener('click', (e) => {
        if (e.target.id === 'login-modal') closeLoginModal();
    });

    document.getElementById('login-form').addEventListener('submit', handleAdminLogin);

    // Email modal handlers
    document.getElementById('email-modal').addEventListener('click', (e) => {
        if (e.target.id === 'email-modal') closeEmailModal();
    });

    document.getElementById('email-form').addEventListener('submit', handleEmailSubmit);

    // Rating stars
    document.querySelectorAll('#modal-stars .star').forEach(star => {
        star.addEventListener('click', () => rateBook(star.dataset.value));
    });

    // Review
    document.getElementById('add-review-btn').addEventListener('click', addReview);

    // Download book
    document.getElementById('download-book-btn').addEventListener('click', showEmailModal);
}

// Panel Management
function switchPanel(panelName) {
    // Hide all panels
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.btn-nav').forEach(b => b.classList.remove('active'));

    // Show selected panel
    document.getElementById(`${panelName}-panel`).classList.add('active');
    event.target.classList.add('active');
}

// Data Management
function loadBooks() {
    const stored = localStorage.getItem(STORAGE_KEY);
    books = stored ? JSON.parse(stored) : getSampleBooks();
    saveBooks();
}

function saveBooks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function getSampleBooks() {
    return [
        {
            id: 1,
            title: "Atomic Habits",
            author: "James Clear",
            description: "Transform your life by building good habits and breaking bad ones.",
            category: "Self-Help",
            year: 2018,
            link: "https://example.com/atomic-habits",
            price: 0
        },
        {
            id: 2,
            title: "Dune",
            author: "Frank Herbert",
            description: "A science fiction masterpiece about politics, religion, and ecology.",
            category: "Fiction",
            year: 1965,
            link: "https://example.com/dune",
            price: 299.99
        },
        {
            id: 3,
            title: "Sapiens",
            author: "Yuval Noah Harari",
            description: "A brief history of humankind from the Stone Age to modern times.",
            category: "Non-Fiction",
            year: 2011,
            link: "https://example.com/sapiens",
            price: 0
        },
        {
            id: 4,
            title: "The Lean Startup",
            author: "Eric Ries",
            description: "Build effective business practices to reduce waste and iteration time.",
            category: "Technology",
            year: 2011,
            link: "https://example.com/lean-startup",
            price: 450.00
        }
    ];
}

function addBook(book) {
    const newId = Math.max(0, ...books.map(b => b.id)) + 1;
    book.id = newId;
    books.push(book);
    saveBooks();
    return book;
}

function deleteBook(id) {
    books = books.filter(b => b.id !== id);
    saveBooks();
    // Also clear ratings and reviews
    const ratings = JSON.parse(localStorage.getItem(RATINGS_KEY) || '{}');
    const reviews = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}');
    delete ratings[id];
    delete reviews[id];
    localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings));
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
}

// Form Handling
function handleAddBook(e) {
    e.preventDefault();

    const priceType = document.querySelector('input[name="price-type"]:checked').value;
    const price = priceType === 'paid' ? parseFloat(document.getElementById('book-price').value) || 0 : 0;

    const book = {
        title: document.getElementById('book-title').value.trim(),
        author: document.getElementById('book-author').value.trim(),
        description: document.getElementById('book-description').value.trim(),
        category: document.getElementById('book-category').value,
        year: document.getElementById('book-year').value || new Date().getFullYear(),
        link: document.getElementById('book-drive-link').value.trim(),
        cover: document.getElementById('book-cover').value.trim(),
        price: price
    };

    if (!book.title || !book.author || !book.category || !book.link) {
        alert('Please fill in all required fields');
        return;
    }

    if (priceType === 'paid' && (!book.price || book.price <= 0)) {
        alert('Please enter a valid price for paid books');
        return;
    }

    addBook(book);

    // Reset form
    e.target.reset();
    // Reset price type to free
    document.querySelector('input[name="price-type"][value="free"]').checked = true;
    document.getElementById('price-group').style.display = 'none';
    // Clear cover preview
    document.getElementById('cover-image').src = '';
    alert('Book added successfully!');

    // Refresh displays
    renderBooks();
    renderAdminTable();
}

// Rendering
function renderBooks() {
    const container = document.getElementById('books-container');
    container.innerHTML = '';

    if (books.length === 0) {
        document.getElementById('empty-state').style.display = 'block';
        return;
    }

    document.getElementById('empty-state').style.display = 'none';

    books.forEach(book => {
        const card = createBookCard(book);
        container.appendChild(card);
    });
}

function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    const isFavorite = isFavorited(book.id);
    const priceDisplay = book.price > 0 ? `₹${book.price.toFixed(2)}` : 'Free';

    card.innerHTML = `
        <div class="book-card-header">
            <div class="book-card-cover-container">
                ${book.cover ? `<img src="${book.cover}" alt="${escapeHtml(book.title)}" class="book-card-cover">` : `<div class="book-card-icon">📖</div>`}
            </div>
            <div class="book-card-title">${escapeHtml(book.title)}</div>
            <div class="book-card-price">${priceDisplay}</div>
        </div>
        <div class="book-card-body">
            <div class="book-card-author">by ${escapeHtml(book.author)}</div>
            <span class="book-card-category">${book.category}</span>
            <p class="book-card-description">${escapeHtml(book.description)}</p>
        </div>
        <div class="book-card-footer">
            <button class="btn-small view-btn">View</button>
            <button class="btn-small favorite ${isFavorite ? 'active' : ''}">
                ${isFavorite ? '❤️ Saved' : '🤍 Save'}
            </button>
        </div>
    `;

    card.querySelector('.view-btn').addEventListener('click', () => openModal(book));
    card.querySelector('.favorite').addEventListener('click', () => toggleFavorite(book.id));

    return card;
}

function filterAndRenderBooks() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    const favoritesOnly = document.getElementById('favorites-only').checked;

    const filtered = books.filter(book => {
        const matchesSearch = book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || book.category === category;
        const matchesFavorite = !favoritesOnly || isFavorited(book.id);
        return matchesSearch && matchesCategory && matchesFavorite;
    });

    const container = document.getElementById('books-container');
    container.innerHTML = '';

    if (filtered.length === 0) {
        document.getElementById('empty-state').style.display = 'block';
        return;
    }

    document.getElementById('empty-state').style.display = 'none';

    filtered.forEach(book => {
        container.appendChild(createBookCard(book));
    });
}

function renderAdminTable() {
    const tbody = document.getElementById('admin-table-body');
    tbody.innerHTML = '';

    if (books.length === 0) {
        document.getElementById('admin-empty-state').style.display = 'block';
        return;
    }

    document.getElementById('admin-empty-state').style.display = 'none';

    books.forEach(book => {
        const row = document.createElement('tr');
        const priceDisplay = book.price > 0 ? `₹${book.price.toFixed(2)}` : 'Free';
        row.innerHTML = `
            <td>${escapeHtml(book.title)}</td>
            <td>${escapeHtml(book.author)}</td>
            <td>${book.category}</td>
            <td>${book.year}</td>
            <td>${priceDisplay}</td>
            <td>
                <div class="table-actions">
                    <button class="btn-edit" onclick="editBook(${book.id})">Edit</button>
                    <button class="btn-danger" onclick="confirmDelete(${book.id})">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function editBook(id) {
    const book = books.find(b => b.id === id);
    if (!book) return;

    document.getElementById('book-title').value = book.title;
    document.getElementById('book-author').value = book.author;
    document.getElementById('book-description').value = book.description;
    document.getElementById('book-category').value = book.category;
    document.getElementById('book-year').value = book.year;
    document.getElementById('book-drive-link').value = book.link;
    document.getElementById('book-cover').value = book.cover || '';

    // Set price type and value
    if (book.price > 0) {
        document.querySelector('input[name="price-type"][value="paid"]').checked = true;
        document.getElementById('price-group').style.display = 'block';
        document.getElementById('book-price').value = book.price;
        document.getElementById('book-price').required = true;
    } else {
        document.querySelector('input[name="price-type"][value="free"]').checked = true;
        document.getElementById('price-group').style.display = 'none';
        document.getElementById('book-price').value = '';
        document.getElementById('book-price').required = false;
    }

    // Update cover preview
    const coverImage = document.getElementById('cover-image');
    if (book.cover) {
        coverImage.src = book.cover;
    } else {
        coverImage.src = '';
    }

    // Update form to edit mode
    const form = document.getElementById('add-book-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Update Book';

    // Handle update
    const oldHandler = form.onsubmit;
    form.onsubmit = (e) => {
        e.preventDefault();

        const priceType = document.querySelector('input[name="price-type"]:checked').value;
        const price = priceType === 'paid' ? parseFloat(document.getElementById('book-price').value) || 0 : 0;

        book.title = document.getElementById('book-title').value.trim();
        book.author = document.getElementById('book-author').value.trim();
        book.description = document.getElementById('book-description').value.trim();
        book.category = document.getElementById('book-category').value;
        book.year = document.getElementById('book-year').value;
        book.link = document.getElementById('book-drive-link').value.trim();
        book.cover = document.getElementById('book-cover').value.trim();
        book.price = price;

        saveBooks();
        alert('Book updated successfully!');
        form.reset();
        document.getElementById('cover-image').src = '';
        document.querySelector('input[name="price-type"][value="free"]').checked = true;
        document.getElementById('price-group').style.display = 'none';
        submitBtn.textContent = 'Add Book';
        form.onsubmit = handleAddBook;
        renderBooks();
        renderAdminTable();
    };

    // Scroll to form
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

function confirmDelete(id) {
    if (confirm('Are you sure you want to delete this book?')) {
        deleteBook(id);
        renderBooks();
        renderAdminTable();
    }
}

// Modal Management
function openModal(book) {
    currentBookId = book.id;
    document.getElementById('modal-title').textContent = book.title;
    document.getElementById('modal-author').textContent = book.author;
    document.getElementById('modal-category').textContent = book.category;
    document.getElementById('modal-year').textContent = book.year;

    const priceDisplay = book.price > 0 ? `₹${book.price.toFixed(2)}` : 'Free';
    document.getElementById('modal-price').textContent = priceDisplay;

    document.getElementById('modal-description').textContent = book.description;

    // Display book cover
    const coverImage = document.getElementById('modal-cover-image');
    if (book.cover) {
        coverImage.src = book.cover;
    } else {
        coverImage.src = '';
    }

    loadRating(book.id);
    loadReviews(book.id);

    document.getElementById('book-modal').classList.add('active');
}

function closeModal() {
    document.getElementById('book-modal').classList.remove('active');
    currentBookId = null;
}

// Admin Authentication
function checkAdminSession() {
    const loggedIn = sessionStorage.getItem(ADMIN_LOGGED_IN);
    isAdminLoggedIn = loggedIn === 'true';
}

function showLoginModal() {
    document.getElementById('login-modal').classList.add('active');
    document.getElementById('login-message').textContent = '';
    document.getElementById('login-form').reset();
}

function closeLoginModal() {
    document.getElementById('login-modal').classList.remove('active');
    document.getElementById('login-message').textContent = '';
}

function handleAdminLogin(e) {
    e.preventDefault();

    const adminId = document.getElementById('admin-id').value.trim();
    const password = document.getElementById('admin-password').value.trim();
    const messageEl = document.getElementById('login-message');

    if (adminId === ADMIN_CREDENTIALS.id && password === ADMIN_CREDENTIALS.password) {
        isAdminLoggedIn = true;
        sessionStorage.setItem(ADMIN_LOGGED_IN, 'true');
        messageEl.textContent = 'Login successful! Redirecting...';
        messageEl.className = 'login-message success';

        setTimeout(() => {
            closeLoginModal();
            switchPanel('admin');
        }, 1000);
    } else {
        messageEl.textContent = 'Invalid Admin ID or Password!';
        messageEl.className = 'login-message error';
    }
}

// Email & Download System
function showEmailModal() {
    if (!currentBookId) return;
    document.getElementById('email-modal').classList.add('active');
    document.getElementById('email-form').reset();
}

function closeEmailModal() {
    document.getElementById('email-modal').classList.remove('active');
}

function handleEmailSubmit(e) {
    e.preventDefault();

    const email = document.getElementById('download-email').value.trim();
    const book = books.find(b => b.id === currentBookId);

    if (email && book) {
        // Save email to storage
        saveEmail(book.id, book.title, email);

        // Show download message
        alert('Redirecting to the Ebook...');

        // In a real application, this would trigger the download
        // For now, just open the book link
        if (book.link) {
            window.open(book.link, '_blank');
        }

        closeEmailModal();
    }
}

function saveEmail(bookId, bookTitle, email) {
    // Get existing emails
    const emails = JSON.parse(localStorage.getItem(EMAILS_KEY) || '[]');

    // Add new email with timestamp
    emails.push({
        bookId: bookId,
        bookTitle: bookTitle,
        email: email,
        downloadDate: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString()
    });

    // Save to localStorage (browser storage)
    localStorage.setItem(EMAILS_KEY, JSON.stringify(emails));

    // Also send to Google Sheets database
    // TODO: Replace the URL below with your Google Apps Script Web App URL
    const scriptURL = 'https://script.google.com/macros/s/AKfycbwsZGceMhD9wS-1iVU3BvRkCgfmRYd3nHq3Z4sLvgqmCkjdUT1jwoRziyYZqHm7aOaH/exec';

    // Using FormData is the most reliable way to submit to Google Apps Script
    // without running into CORS (Cross-Origin Resource Sharing) blocked errors.
    const formData = new FormData();
    formData.append('book_id', bookId);
    formData.append('book_title', bookTitle);
    formData.append('email', email);

    if (scriptURL !== 'YOUR_GOOGLE_SCRIPT_WEB_APP_URL') {
        fetch(scriptURL, {
            method: 'POST',
            mode: 'no-cors', // Bypasses CORS errors
            body: formData
        })
            .then(() => {
                console.log('Email saved to Google Sheets:', email, 'for book:', bookTitle);
            })
            .catch(err => console.log('Google Sheets save failed:', err));
    }

    console.log('Email saved:', email, 'for book:', bookTitle);
}

// Rating System
function rateBook(value) {
    if (!currentBookId) return;

    const ratings = JSON.parse(localStorage.getItem(RATINGS_KEY) || '{}');
    ratings[currentBookId] = parseInt(value);
    localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings));

    // Update stars UI
    document.querySelectorAll('#modal-stars .star').forEach((star, index) => {
        star.classList.toggle('active', index < value);
    });

    updateRatingText();
}

function loadRating(bookId) {
    const ratings = JSON.parse(localStorage.getItem(RATINGS_KEY) || '{}');
    const rating = ratings[bookId] || 0;

    document.querySelectorAll('#modal-stars .star').forEach((star, index) => {
        star.classList.toggle('active', index < rating);
    });

    updateRatingText();
}

function updateRatingText() {
    const activeStars = document.querySelectorAll('#modal-stars .star.active').length;
    const text = activeStars > 0 ? `You rated: ${activeStars}/5 ⭐` : 'Click to rate this book';
    document.getElementById('rating-text').textContent = text;
}

// Reviews System
function addReview(e) {
    if (!currentBookId) return;

    const reviewText = document.getElementById('review-input').value.trim();
    if (!reviewText) {
        alert('Please enter a review');
        return;
    }

    const reviews = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}');
    if (!reviews[currentBookId]) {
        reviews[currentBookId] = [];
    }

    reviews[currentBookId].push({
        text: reviewText,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
    document.getElementById('review-input').value = '';
    loadReviews(currentBookId);
}

function loadReviews(bookId) {
    const reviews = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}');
    const bookReviews = reviews[bookId] || [];
    const reviewsList = document.getElementById('reviews-list');

    reviewsList.innerHTML = '';

    if (bookReviews.length === 0) {
        reviewsList.innerHTML = '<p style="color: var(--text-secondary); font-size: 13px;">No reviews yet. Be the first to review!</p>';
        return;
    }

    bookReviews.forEach((review, index) => {
        const reviewDiv = document.createElement('div');
        reviewDiv.className = 'review-item';
        reviewDiv.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div style="flex: 1;">
                    <p>${escapeHtml(review.text)}</p>
                    <small style="color: var(--text-secondary); font-size: 11px;">${review.date}</small>
                </div>
                <button class="btn-danger" onclick="deleteReview(${index})" style="margin-left: 10px;">Delete</button>
            </div>
        `;
        reviewsList.appendChild(reviewDiv);
    });
}

function deleteReview(index) {
    if (!currentBookId) return;

    const reviews = JSON.parse(localStorage.getItem(REVIEWS_KEY) || '{}');
    if (reviews[currentBookId]) {
        reviews[currentBookId].splice(index, 1);
        localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
        loadReviews(currentBookId);
    }
}

// Favorites System
function toggleFavorite(bookId) {
    const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
    const index = favorites.indexOf(bookId);

    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(bookId);
    }

    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    filterAndRenderBooks();
}

function isFavorited(bookId) {
    const favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
    return favorites.includes(bookId);
}

// Utility
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
