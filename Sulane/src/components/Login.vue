<script setup>

import {onAuthStateChanged, signInWithEmailAndPassword} from "firebase/auth";
import {onMounted, ref} from "vue";
import axios from "axios";
import {auth} from "@/firebase.js";
import {useAuth} from "@/utils/UseAuth.js";
import { getErrorMessage } from "@/utils/errorMessages.js";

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
const StellaKoduIP = "182.131.48.27";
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


  <div id = "login_existing">
    <form id="login_existing_user">
      <p v-if="!isUserLoggedIn" style="color: whitesmoke;">Logi sisse</p>
      <img v-if="!isUserLoggedIn" class ="googleDeBunkers"  src="../assets/google-icon.png" alt="login with google"
           type="button" @click="googleLogin"/>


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
    <p id="login_error" class="error"></p>
    <p id="login_success"></p>
  </div>



</template>


<style scoped>
#login_btn {
  position: relative;
  transition: 0.3s;
}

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

.googleDeBunkers{
  justify-content: flex-end;
  align-items: flex-end;
}

form {
  display: flex;
  flex-direction: column;
}

h2 {
  text-align: center;
  margin-bottom: 1rem;
}

input {
  margin-bottom: 1rem;
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
}

button {
  background-color: #007bff;
  color: white;
  padding: 0.8rem;
  font-size: 1rem;
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.2s;
}


#login_btn:hover {
  background-color:  #218838;
  transform: scale(1.05);
}

.googleDeBunkers{
  display: block;
  margin: 0 auto 1rem auto;
  width: 40px;
  cursor: pointer;
}

.error{
  text-align: center;
  margin-top: 1rem;
}

</style>