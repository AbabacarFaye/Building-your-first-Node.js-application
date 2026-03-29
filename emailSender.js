const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'abacar1108@gmail.com', 
        pass: 'your_app_password' 
    }
});

// Define mail options
const mailOptions = {
    from: 'abacar1108@gmail.com', // sender address
    to: 'recipient@example.com', // list of receivers
    subject: 'Hello from Node.js', 
    text: 'This is a test email sent using Node.js and Nodemailer!' 
};

// Send mail
transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        return console.log('Error occurred: ' + error.message);
    }
    console.log('Email sent: ' + info.response);
});