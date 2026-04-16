const { allAsync } = require('../config/database');

(async function dumpBooks(){
    try {
        const books = await allAsync('SELECT * FROM books ORDER BY created_at DESC');
        if (!books || books.length === 0) {
            console.log('No books found in the database.');
        } else {
            console.log(JSON.stringify(books, null, 2));
        }
    } catch (err) {
        console.error('Error querying books:', err.message || err);
    } finally {
        process.exit(0);
    }
})();
