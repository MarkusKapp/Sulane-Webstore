//const nodemailer = require('nodemailer');
import nodemailer from 'nodemailer';


// Create a transporter
/*
const transporter = nodemailer.createTransport({
    service: 'gmail', // or 'hotmail', 'yahoo', etc., or use SMTP
    auth: {
            user: 'REMOVED', // Your email address
        pass: '', // Your email password or app-specific password
    },
});

*/

const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com', // Use Gmail's SMTP server
    port: 587, // Standard port for TLS
    secure: false, // Use true for SSL (port 465); false for STARTTLS (port 587)
    auth: {
            user: 'REMOVED', // Your Gmail address
        pass: '', // Your App Password from Google
    },
});




// Define the email options
const mailOptions = {
    from: 'Sulane.sulane.eu@gmail.com',
    to: 'acidayy@gmail.com',
    subject: 'Order Confirmation',
    text: 'This is a test email from Nodemailer!',
    html: `
      <h1>Booking Confirmation</h1>
      <p>Dear ${customerName},</p>
      <p>Thank you for your booking!</p>
      <p>Here are your booking details:</p>
      <p>${bookingDetails}</p>
      <p>To complete your payment, click the link below:</p>
      <a href="http://localhost:5174/maksekinnitus" target="_blank">Complete Your Payment</a>
      <p>Thank you for choosing our service!</p>
      <p>Best regards,<br>Sulane</p>
    `,
};

// Send the email
transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
        console.error('Error sending email:', error);
    } else {
        console.log('Email sent:', info.response);
    }
});
