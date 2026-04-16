const fs = require('fs');
const path = require('path');

// Path to emails.json
const emailsFile = path.join(__dirname, '..', 'emails.json');

// Read emails from JSON file
function getStoredEmails() {
    try {
        if (fs.existsSync(emailsFile)) {
            const data = fs.readFileSync(emailsFile, 'utf8');
            return JSON.parse(data);
        }
        return [];
    } catch (error) {
        console.error('Error reading emails:', error);
        return [];
    }
}

// Display emails in console
function displayEmails() {
    const emails = getStoredEmails();
    
    console.log('\n' + '='.repeat(60));
    console.log('📧 ALL STORED EMAILS');
    console.log('='.repeat(60));
    
    if (emails.length === 0) {
        console.log('No emails stored yet.');
    } else {
        emails.forEach((emailData, index) => {
            console.log(`\n${index + 1}. Email Record:`);
            console.log(`   - ID: ${emailData.id}`);
            console.log(`   - Email: ${emailData.email}`);
            console.log(`   - Book ID: ${emailData.book_id}`);
            console.log(`   - Book Title: ${emailData.book_title}`);
            console.log(`   - Date: ${emailData.timestamp}`);
        });
    }
    
    console.log('\n' + '='.repeat(60));
    console.log(`Total emails: ${emails.length}`);
    console.log('='.repeat(60) + '\n');
}

// Export for use in routes
module.exports = { getStoredEmails, displayEmails };
