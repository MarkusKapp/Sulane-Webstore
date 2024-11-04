// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBZNqLLYJ2hK4fSg5jvk9_CNIgEaviP6y4",
    authDomain: "sulanefb.firebaseapp.com",
    projectId: "sulanefb",
    storageBucket: "sulanefb.firebasestorage.app",
    messagingSenderId: "891314688829",
    appId: "1:891314688829:web:0626ff87f270fbe8bc6b54"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


export default function mySignup() {
    // Saab sisendi, mille id on "email", väärtuse mis on kasutaja sisestatud
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Leiab elemendi, kuhu kuvatakse veateated
    const errorElement = document.getElementById('error');

    // Kasutaja loomine emaili ja parooliga
    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Kasutaja registreeritud
            const user = userCredential.user;
            console.log('Kasutaja registreeritud:', user);
            // Saate suunata kasutaja teisele lehel
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            console.error('Registreerimise viga:', errorCode, errorMessage);
            // Kuvage kasutajale veateade
            errorElement.textContent = errorMessage;
            errorElement.style.color = 'red';
        });
}