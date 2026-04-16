const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.MYSQL_HOST || 'localhost',
    user: process.env.MYSQL_USER || 'root',
    password: process.env.MYSQL_PASSWORD || '',
    database: process.env.MYSQL_DATABASE || 'bookhub',
    port: process.env.MYSQL_PORT || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true
});

// Test connection
pool.getConnection().then(conn => {
    console.log('✓ MySQL Connected successfully');
    conn.release();
}).catch(err => {
    console.error('✗ MySQL Connection Error:', err.message);
});

module.exports = pool;
