const fs = require('fs');
const path = require('path');

// Paths to storage files
const emailsJsonPath = path.join(__dirname, '..', '..', 'emails.json');
const emailsTxtPath = path.join(__dirname, '..', '..', 'emails.txt');
const emailsCsvPath = path.join(__dirname, '..', '..', 'emails.csv');

class EmailExporter {
    // Export emails to JSON file
    static exportToJSON(emails) {
        try {
            fs.writeFileSync(emailsJsonPath, JSON.stringify(emails, null, 2), 'utf8');
            console.log(`✓ Emails exported to: emails.json (${emails.length} records)`);
        } catch (error) {
            console.error('Error exporting to JSON:', error);
        }
    }

    // Export emails to TXT file
    static exportToTXT(emails) {
        try {
            let txtContent = 'BOOKHUB - EMAIL DOWNLOADS LOG\n';
            txtContent += '='.repeat(80) + '\n';
            txtContent += `Generated: ${new Date().toLocaleString()}\n`;
            txtContent += `Total Downloads: ${emails.length}\n`;
            txtContent += '='.repeat(80) + '\n\n';

            if (emails.length === 0) {
                txtContent += 'No emails recorded yet.\n';
            } else {
                emails.forEach((email, index) => {
                    txtContent += `${index + 1}. Email Entry\n`;
                    txtContent += `   Email: ${email.email}\n`;
                    txtContent += `   Book: ${email.book_title || email.bookTitle || 'Unknown'}\n`;
                    if (email.book_id || email.bookId) {
                        txtContent += `   Book ID: ${email.book_id || email.bookId}\n`;
                    }
                    if (email.created_at) {
                        txtContent += `   Downloaded: ${email.created_at}\n`;
                    } else if (email.downloadDate) {
                        txtContent += `   Downloaded: ${email.downloadDate}\n`;
                    }
                    txtContent += '\n';
                });
            }

            fs.writeFileSync(emailsTxtPath, txtContent, 'utf8');
            console.log(`✓ Emails exported to: emails.txt (${emails.length} records)`);
        } catch (error) {
            console.error('Error exporting to TXT:', error);
        }
    }

    // Export emails to CSV file
    static exportToCSV(emails) {
        try {
            let csvContent = 'Email,Book Title,Book ID,Download Date\n';
            
            emails.forEach(email => {
                const emailAddr = email.email;
                const bookTitle = (email.book_title || email.bookTitle || 'Unknown').replace(/"/g, '""');
                const bookId = email.book_id || email.bookId || '';
                const downloadDate = email.created_at || email.downloadDate || new Date().toLocaleString();
                
                csvContent += `"${emailAddr}","${bookTitle}","${bookId}","${downloadDate}"\n`;
            });

            fs.writeFileSync(emailsCsvPath, csvContent, 'utf8');
            console.log(`✓ Emails exported to: emails.csv (${emails.length} records)`);
        } catch (error) {
            console.error('Error exporting to CSV:', error);
        }
    }

    // Export to all formats
    static exportAll(emails) {
        this.exportToJSON(emails);
        this.exportToTXT(emails);
        this.exportToCSV(emails);
    }

    // Read current emails from JSON
    static readEmails() {
        try {
            if (fs.existsSync(emailsJsonPath)) {
                const data = fs.readFileSync(emailsJsonPath, 'utf8');
                return JSON.parse(data || '[]');
            }
            return [];
        } catch (error) {
            console.error('Error reading emails:', error);
            return [];
        }
    }
}

module.exports = EmailExporter;
