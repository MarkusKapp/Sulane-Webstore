
const {onRequest} = require("firebase-functions/v2/https");
const logger = require("firebase-functions/logger");
const functions = require("firebase-functions");
const nodemailer = require("nodemailer");

// Load email credentials from Firebase environment config
const EMAIL = functions.config().email.address;
const PASSWORD = functions.config().email.password;

// Create a Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: "gmail", // Use "gmail" for Gmail; replace with your SMTP provider if different
  auth: {
    user: Sulane.sulane.eu,
    pass: rqcrqtoglljusbnc, // Use an App Password for Gmail (not your regular password)
  },
});

// Cloud Function to send order confirmation email
exports.sendOrderConfirmation = functions.https.onCall(async (data, context) => {
  // Ensure the user is authenticated
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "User must be authenticated");
  }

  const { email, orderId, paymentLink } = data;

  // Compose the email
  const mailOptions = {
    from: `"Your Company" <${EMAIL}>`, // Sender email
    to: "acidayy@gmail.com", // Recipient email
    subject: "Order Confirmation",
    html: `
      <h1>Thank you for your order!</h1>
      <p>Your order ID is <strong>${orderId}</strong>.</p>
      <p>To complete your payment, click the link below:</p>
      <a href="${paymentLink}" target="_blank">Pay Now</a>
    `,
  };

  try {
    // Send the email
    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully!");
    return { success: true, message: "Email sent successfully!" };
  } catch (error) {
    console.error("Error sending email:", error);
    throw new functions.https.HttpsError("internal", "Unable to send email");
  }
});


