import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import nodemailer from 'nodemailer';
import admin from 'firebase-admin';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFile } from 'fs/promises';

// For ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Async initialization function
async function initializeFirebaseAdmin() {
  try {
    // Construct the full path to the service account key
    const serviceAccountPath = join(__dirname, 'SulanefbAccountKey.json');

    // Read and parse the service account key file
    const serviceAccountJson = await readFile(serviceAccountPath, 'utf8');
    const serviceAccount = JSON.parse(serviceAccountJson);

    // Initialize Firebase Admin
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });

    console.log('Firebase Admin initialized successfully');
    return admin;
  } catch (error) {
    console.error('Error initializing Firebase Admin:', error);
    throw error;
  }
}
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error.message);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});

// Create and configure Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5174', 'http://localhost:5173', 'http://127.0.0.1:5174', 'http://172.21.13.250:8080'],
  methods: ['POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(bodyParser.json());

// Nodemailer Transporter
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
        user: 'REMOVED',
    pass: '', // App password
  },
});

// Main server startup function
async function startServer() {
  try {
    // Initialize Firebase Admin
    await initializeFirebaseAdmin();

    // Email Sending Endpoint
    app.post('/send-email', async (req, res) => {
      try {
        // Extract idToken and address from the request body or headers
        const idToken = req.body.idToken || req.headers.authorization?.split('Bearer ')[1];
        const { address } = req.body;

        if (!idToken) {
          return res.status(401).json({
            success: false,
            message: 'No authentication token provided',
          });
        }

        if (!address) {
          return res.status(400).json({
            success: false,
            message: 'Address is required but not provided',
          });
        }

        // Verify the user's ID token
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        const userEmail = decodedToken.email;
        const userName = decodedToken.name || 'klient';

        // Email details
        const mailOptions = {
          from: {
            name: 'Sulane.eu',
            address: 'Sulane.sulane.eu@gmail.com',
          },
          to: userEmail,
          subject: 'Broneeringu kinnitus',
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <h1 style="color: #1C5E3B;">Tellimus kinnitatud!</h1>
              <p>Kallis ${userName},</p>
              <p>Aitäh tellimast kasutades Sulast!</p>
              <p><strong>Tellimuse aadress:</strong></p>
              <ul>
                <li>Maakond: ${address.county}</li>
                <li>Linn: ${address.city}</li>
                <li>Postiindeks: ${address.postcode}</li>
                <li>Tänav: ${address.street}</li>
                <li>Maja number: ${address.buildingNumber}</li>
                <li>Telefon: ${address.phoneNumber}</li>
                ${address.additionalInfo ? `
                  <li>Lisa informatsioon: ${address.additionalInfo}</li>` : ''}
              </ul>
              <a href="http://172.21.13.250:8080/maksekinnitus" 
                 style="display: inline-block; 
                        background-color: #1C5E3B; 
                        color: white; 
                        padding: 10px 20px; 
                        text-decoration: none; 
                        border-radius: 5px;">
                Kinnitage broneering makstes
              </a>
            </div>
          `,
        };

        // Send email
        const info = await transporter.sendMail(mailOptions);
        console.log('Email sent:', info.response);

        res.status(200).json({
          success: true,
          message: 'Email sent successfully',
          details: {
            messageId: info.messageId,
            recipient: userEmail,
          },
        });
      } catch (error) {
        console.error('Email sending error:', error);
        res.status(500).json({
          success: false,
          message: 'Failed to send email',
          error: error.message,
        });
      }
    });

    // Start server
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Run the server
startServer();