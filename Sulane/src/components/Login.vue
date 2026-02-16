<script setup>

import {onAuthStateChanged, signInWithEmailAndPassword} from "firebase/auth";
import {onMounted, ref} from "vue";
import axios from "axios";
import {auth} from "@/firebase.js";
import {useAuth} from "@/utils/UseAuth.js";
import { getErrorMessage } from "@/utils/ErrorMessagesEstonian.js";

// Track the user's authentication state
const { isUserLoggedIn, userEmail } = useAuth();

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
const StellaKoduIP = "81.90.113.72"; 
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

///////////////////////////////////////// GOOGLE LOGIN BELOW /////////////////////

const provider = new GoogleAuthProvider();

provider.addScope('https://www.googleapis.com/auth/contacts.readonly');

import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";

  // Google login functionality triggered by button click
  function googleLogin() {
    signInWithPopup(auth, provider)
        .then((result) => {
          const credential = GoogleAuthProvider.credentialFromResult(result);
          const token = credential.accessToken;
          const user = result.user;
          console.log("Google login success:", user, token);
        })
        .catch((error) => {
          console.error("Google login failed:", error);
        });
  }
</script>


<template>
  <div id="login_existing" class="login-section">
    <form id="login_existing_user">
      <p v-if="!isUserLoggedIn" class="login-text">Logi sisse</p>
      <img
          v-if="!isUserLoggedIn"
          class="google-button"
          src="../assets/google-icon.png"
          alt="Login with Google"
          @click="googleLogin"
      />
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
    </form>
    <p id="login_error" class="error-message"></p>
    <p id="login_success" class="success-message"></p>
  </div>
</template>

<style scoped>
/* General styling */
body {
  background-color: #090806; /* Background color */
  color: #ffffff; /* Text color */
}

.login-section {
  padding: 2rem;
  background-color: #0b6c99; /* Secondary color */
  border-radius: 10px;
  max-width: 400px;
  margin: 2rem auto;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

form {
  display: flex;
  flex-direction: column;
}

.login-text {
  color: #ffffff;
  text-align: center;
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
}

input {
  margin-bottom: 1rem;
  padding: 0.8rem;
  border: 1px solid #62d095; /* Accent color */
  border-radius: 8px;
  font-size: 1rem;
  background-color: #ffffff;
  color: #0a0a11;
}

input:hover{
  background-color: #bff5da;

}

input::placeholder {
  color: #708090; /* Accent color */
}

#login_btn{
  background-color: #09a4ec; /* Primary color */
  color: #ffffff;
  border: none;
  padding: 0.8rem;
  font-size: 1rem;
  border-radius: 50px;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.2s;
}

#pls_btn {
  background-color: #0b6c99 ; /* Primary color */
  color: #0b6c68;
  border: none;
  padding: 0.8rem;
  font-size: 1rem;
  border-radius: 50px;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.2s;
}


#login_btn:hover,
#pls_btn:hover {
  background-color: #62d095; /* Accent color */
  transform: scale(1); /* Removed the enlarging effect */
}

.google-button {
  display: block;
  margin: 0 auto 1rem auto;
  width: 40px;
  cursor: pointer;
}

.error-message {
  text-align: center;
  margin-top: 1rem;
  color: #ff4d4d; /* Red for error messages */
}

.success-message {
  text-align: center;
  margin-top: 1rem;
  color: #62d095; /* Accent color for success */
}
</style>
