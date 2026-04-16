const fs = require('fs');
const path = require('path');

const emailsFilePath = path.join(__dirname, '../../emails.json');
const emailsTxtPath = path.join(__dirname, '../../emails.txt');
const emailsCsvPath = path.join(__dirname, '../../emails.csv');

class EmailJSON {
    static readEmails() {
        try {
            if (fs.existsSync(emailsFilePath)) {
                const data = fs.readFileSync(emailsFilePath, 'utf8');
                return JSON.parse(data);
            }
            return [];
        } catch (error) {
            console.error('Error reading emails.json:', error);
            return [];
        }
    }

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
                    txtContent += `   Book: ${email.bookTitle || 'Unknown'}\n`;
                    txtContent += `   Book ID: ${email.bookId || 'N/A'}\n`;
                    txtContent += `   Downloaded: ${email.downloadDate}\n\n`;
                });
            }

            fs.writeFileSync(emailsTxtPath, txtContent, 'utf8');
        } catch (error) {
            console.error('Error exporting to TXT:', error);
        }
    }

    static exportToCSV(emails) {
        try {
            let csvContent = 'Email,Book Title,Book ID,Download Date\n';
            
            emails.forEach(email => {
                const emailAddr = email.email;
                const bookTitle = (email.bookTitle || 'Unknown').replace(/"/g, '""');
                const bookId = email.bookId || '';
                const downloadDate = email.downloadDate;
                
                csvContent += `"${emailAddr}","${bookTitle}","${bookId}","${downloadDate}"\n`;
            });

            fs.writeFileSync(emailsCsvPath, csvContent, 'utf8');
        } catch (error) {
            console.error('Error exporting to CSV:', error);
        }
    }

    static saveEmail(emailData) {
        try {
            const emails = this.readEmails();
            const newEmail = {
                id: emails.length + 1,
                bookId: emailData.book_id,
                bookTitle: emailData.book_title,
                email: emailData.email,
                downloadDate: new Date().toLocaleString(),
                timestamp: new Date().toISOString()
            };
            emails.push(newEmail);
            
            // Save to JSON
            fs.writeFileSync(emailsFilePath, JSON.stringify(emails, null, 2), 'utf8');
            
            // Export to TXT and CSV
            this.exportToTXT(emails);
            this.exportToCSV(emails);
            
            return newEmail;
        } catch (error) {
            console.error('Error saving email to JSON:', error);
            throw error;
        }
    }

    static getEmailsByBook(bookId) {
        const emails = this.readEmails();
        return emails.filter(e => e.bookId === bookId);
    }

    static getEmailsByAddress(email) {
        const emails = this.readEmails();
        return emails.filter(e => e.email === email);
    }

    static getAllEmails() {
        return this.readEmails();
    }

    static getDownloadStats() {
        const emails = this.readEmails();
        const stats = {};
        
        emails.forEach(email => {
            const key = `${email.bookId}_${email.bookTitle}`;
            if (!stats[key]) {
                stats[key] = {
                    bookId: email.bookId,
                    bookTitle: email.bookTitle,
                    downloadCount: 0
                };
            }
            stats[key].downloadCount++;
        });
        
        return Object.values(stats).sort((a, b) => b.downloadCount - a.downloadCount);
    }

    static deleteEmail(id) {
        try {
            const emails = this.readEmails();
            const filtered = emails.filter(e => e.id !== id);
            fs.writeFileSync(emailsFilePath, JSON.stringify(filtered, null, 2), 'utf8');
            return true;
        } catch (error) {
            console.error('Error deleting email from JSON:', error);
            throw error;
        }
    }
}

module.exports = EmailJSON;
