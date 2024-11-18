<script setup>
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword , signOut, onAuthStateChanged} from 'firebase/auth';
import {onMounted, ref} from "vue";
import axios from "axios";



// TODO: VAJA MUUTA NAVBARI VÄLIMUST SISSELOGITUD KASUTAJA JAOKS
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

// Track the user's authentication state
const isUserLoggedIn = ref(false);
const userEmail = ref("");

//catching error
// Helper function to map Firebase errors to user-friendly messages
function getErrorMessage(errorCode) {
  switch (errorCode) {
    case 'auth/email-already-in-use':
      return "See meiliaadress on juba kontoga seotud. Palun kasuta teist meili.";
    case 'auth/invalid-email':
      return "Palun kontrolli kas kirjutasid meiliaadressi õigesti. Enamasti on meiliaadressides sümbolid nagu '@' ja '.ee/.com'";
    case 'auth/weak-password':
      return "Parool peab olema vähemalt 6 tähemärki pikk.";
    case 'auth/user-not-found':
      return "Sellise meiliaadressiga kasutajat ei leitud. Palun proovige uuesti või looge uus kasutaja.";
    case 'auth/invalid-credential':
      return "Vale parool või kasutajanimi(meiliaadress). Palun kontrollige ning proovige uuesti.";
    default:
      return "Esines viga. Palun proovige uuesti.";
  }
}


function mySignup() {
  // Saab sisendi, mille id on "email", väärtuse mis on kasutaja sisestatud
  const email = document.getElementById('signup_email').value.trim(); // see võtab enne signup nupule vajutust emaili väljas olevad tähed ja TRIM eemaldab kõik kogemata meili lõppu jäänud tühikud kaa
  const password = document.getElementById('signup_password').value.trim();
  // Leiab elemendi, kuhu kuvatakse veateated
  const errorElement = document.getElementById('signup_error');
  const successElement = document.getElementById('signup_success');

  // Kasutaja loomine emaili ja parooliga
  createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Kasutaja registreeritud
        const user = userCredential.user;
        console.log('Kasutaja registreeritud:', user);
        successElement.textContent = "Kasutaja registreerimine õnnestus! ";
        successElement.style.color = 'green';
        errorElement.textContent = ""; // Clear any previous error message
        // Saate suunata kasutaja teisele lehel
      })
      .catch((error) => {
        errorElement.textContent = getErrorMessage(error.code);
        errorElement.style.color = 'red';
        successElement.textContent = ""; // Clear any previous success message

      });
}


function existingLogin() {
  // Saab sisendi, mille id on "email", väärtuse mis on kasutaja sisestatud
  const email = document.getElementById('login_email').value.trim();
  const password = document.getElementById('login_password').value.trim();
  // Leiab elemendi, kuhu kuvatakse veateated
  const errorElement = document.getElementById('login_error'); // tunnen funcis kasutatava errorElemendi ära id 'login_error' järgi
  const successElement = document.getElementById('login_success');
  signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        console.log("Edukas sisselogimine! ", userCredential)
        successElement.textContent = "Oled sisse logitud! Tere tulemast tagasi, " + user.email + ".";
        successElement.style.color = 'green';
        errorElement.textContent = ""; // Clear any previous error message
        // ...
      })
      .catch((error) => {
        console.log(error);
        errorElement.textContent = getErrorMessage(error.code);
        errorElement.style.color = 'red';
        successElement.textContent = ""; // Clear any previous success message

      });
}

// Move button function - see nupp aitab kasutajal paremini sisse logida
function moveLoginButton() {
  const button = document.getElementById("login_btn");
  if (button) {
    button.style.position = "absolute";
    button.style.top = `${Math.random() * 80}%`;
    button.style.left = `${Math.random() * 80}%`;
    // Trigger explosion effect at the button's new location
    createExplosion(button.offsetLeft, button.offsetTop);
  }

}

//very important muutujad
const StellaKoduIP = "82.131.48.27";
// Define ref for the login button
const lgnbtn = ref(null);
let movementInterval;

// Add event listener on hover
onMounted(() => {
  axios.get("https://api.ipify.org?format=json")
  .then(response => {
    const currentIP = response.data.ip;
    if (lgnbtn.value && currentIP!==StellaKoduIP) {
    lgnbtn.value.addEventListener("mouseenter", () => {
      if (!movementInterval) {
        movementInterval = setInterval(moveLoginButton, 300);
      }
    });
  }
  })
  .catch(error => console.error("IPekkis:", error));
 
});


function createExplosion(x, y) {
  const explosionContainer = document.createElement("div");
  explosionContainer.className = "explosion";  // Use the CSS class for the container
  explosionContainer.style.left = `${x - 50}px`; // Offset to center the explosion
  explosionContainer.style.top = `${y - 50}px`;  // Offset to center the explosion

  // Create an image element for the explosion GIF
  const explosionGif = document.createElement("img");
  explosionGif.src = "src/assets/explosiongif.gif"; // Replace with the path to your GIF
  explosionGif.alt = "Explosion";
  explosionContainer.appendChild(explosionGif);

  document.body.appendChild(explosionContainer);

  // Remove the explosion container after the GIF animation duration
  setTimeout(() => explosionContainer.remove(), 1000);  // Adjust the timeout based on the GIF duration
}

// Watch for authentication state changes
onAuthStateChanged(auth, (user) => {
  if (user) {
    isUserLoggedIn.value = true;
    userEmail.value = user.email;
  } else {
    isUserLoggedIn.value = false;
    userEmail.value = "";
  }
});

// Logout function
function handleLogout() {
  signOut(auth)
      .then(() => {
        console.log("User logged out");
        isUserLoggedIn.value = false;
      })
      .catch((error) => {
        console.error("Error during logout:", error);
      });
}

</script>

<template>
  <div id="signup">
      <form  v-if="!isUserLoggedIn" id="myForm">
        <p style="color: antiquewhite;">Registreeri kasutajaks</p>
        <input type="text" id="signup_email" name="signup" placeholder="Meiliaadress" />
        <input type="password" id="signup_password" name="signup" placeholder="Parool" />
        <input id="sign_up_btn" type="button" @click="mySignup" value="Loo kasutaja" />
      </form>
      <p id="signup_error" class="error"></p>
      <p id="signup_success"></p> <!-- Success message for saignup -->
  </div>



  <div id = "login_existing">
    <form id="login_existing_user">
      <p v-if="!isUserLoggedIn" style="color: antiquewhite;">Logi sisse</p>
      <input
          v-if="!isUserLoggedIn"
          type="text"
          id="login_email"
          name="login_email"
          placeholder="Meiliaadress"
      />
      <input
          v-if="!isUserLoggedIn"
          type="password"
          id="login_password"


          name="login_password"
          placeholder="Parool"
      />
      <input
          v-if="!isUserLoggedIn"
          ref="lgnbtn"
          id="login_btn"
          type="button"
          @click="existingLogin"
          value="Logi sisse"
      />
      <input
          v-if="!isUserLoggedIn"
          ref="pls_btn"
          id="pls_btn"
          type="button"
          @click="existingLogin"
          value="Pls"
      />
      <p v-if="isUserLoggedIn">Tere tulemast, {{ userEmail }}!</p>
      <button
          v-if="isUserLoggedIn"
          id="logout_btn"
          @click="handleLogout"
          style="background-color: red; color: white; border: none; padding: 10px 20px; cursor: pointer; border-radius: 5px;"
      >
        Logi välja
      </button>
    </form>
    <p id="login_error" class="error"></p>
    <p id="login_success"></p>
  </div>

</template>

<style scoped>
#pls_btn {
  position: fixed;         /* Keeps the button fixed in place */
  bottom: 20px;            /* Distance from the bottom of the screen */
  right: 20px;             /* Distance from the right edge of the screen */
  background-color: white; /* White background */
  color: black;            /* Black text for contrast */
  border: 1px solid white; /* Border to match background */
  padding: 10px 20px;      /* Padding to make the button larger */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2); /* Slight shadow for visibility */
  border-radius: 5px;      /* Rounded corners */
  font-weight: bold;       /* Bold text */
}

#pls_btn:hover {
  background-color: #f0f0f0; /* Light gray on hover for effect */
}


#login_btn {
  position: relative;
  transition: 0.3s;
}

</style>
