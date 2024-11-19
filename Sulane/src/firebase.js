import {initializeApp} from 'firebase/app'
import {getAuth} from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBZNqLLYJ2hK4fSg5jvk9_CNIgEaviP6y4",
    authDomain: "sulanefb.firebaseapp.com",
    projectId: "sulanefb",
    storageBucket: "sulanefb.firebasestorage.app",
    messagingSenderId: "891314688829",
    appId: "1:891314688829:web:0626ff87f270fbe8bc6b54"
};

//const database = firebase.database()
//export {database}

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
export { auth };
