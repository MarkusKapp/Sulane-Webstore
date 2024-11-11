<script setup>
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import {onMounted, ref} from "vue";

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
    case 'auth/wrong-password':
      console.log("Vale parool")
      return "Vale parool. Palun proovige uuesti.";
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
        /*
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error('Registreerimise viga:', errorCode, errorMessage);
        // Kuvage kasutajale veateade
        errorElement.textContent = errorMessage;
        errorElement.style.color = 'red';
         */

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
        errorElement.textContent = getErrorMessage(error.code);
        errorElement.style.color = 'red';
        successElement.textContent = ""; // Clear any previous success message
        /*
         const errorCode = error.code;
        const errorMessage = error.message;
        console.error('Sisselogimise viga: ', errorCode, errorMessage)
        //kuvab kasutajale veateate
        errorElement.textContent = errorMessage;
        errorElement.style.color = 'red';
         */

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

// Define ref for the login button
const lgnbtn = ref(null);
let movementInterval;

// Add event listener on hover
onMounted(() => {
  if (lgnbtn.value) {
    lgnbtn.value.addEventListener("mouseenter", () => {
      if (!movementInterval) {
        movementInterval = setInterval(moveLoginButton, 300);
      }
    });
  }
});

/*
function createExplosion(x, y) {
  const explosionContainer = document.createElement("div");
  explosionContainer.className = "explosion";
  explosionContainer.style.left = `${x - 50}px`;  // Offset the explosion position a bit
  explosionContainer.style.top = `${y - 50}px`;  // Offset the explosion position a bit
  document.body.appendChild(explosionContainer);

  // Create multiple particles
  for (let i = 0; i < 20; i++) {
    const particle = document.createElement("div");
    particle.style.width = "5px";
    particle.style.height = "5px";
    particle.style.backgroundColor = "orange";
    particle.style.borderRadius = "50%";
    particle.style.position = "absolute";
    particle.style.opacity = "1";
    particle.style.animation = "explode 1s ease-out forwards";
    explosionContainer.appendChild(particle);

    // Animate particle with random direction and fade-out
    const angle = Math.random() * 360;
    const distance = Math.random() * 30 + 20;
    const direction = `rotate(${angle}deg) translate(${distance}px, 0)`;
    particle.style.transform = direction;
    //particle.style.animationDelay = `${Math.random() * 0.2}s`; // Delay the animation for randomness
  }

  // Remove explosion effect after animation ends
  setTimeout(() => explosionContainer.remove(), 500);
}
 */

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

</script>

<template>
  <div id="signup">
      <form id="myForm">
        <p>Registreeri kasutajaks</p>
        <input type="text" id="signup_email" name="signup" placeholder="Kasutajanimi" />
        <input type="password" id="signup_password" name="signup" placeholder="Parool" />
        <input id="sign_up_btn" type="button" @click="mySignup" value="Loo kasutaja" />
      </form>
      <p id="signup_error" class="error"></p>
      <p id="signup_success"></p>
  </div>



  <div id = "login_existing">
    <form id="login_existing_user">
      <p>Logi sisse</p>
      <input type="text" id="login_email" name="login_email" placeholder="Meiliaadress" />
      <input type="password" id="login_password" name="login_password" placeholder="Parool" />
      <input ref = "lgnbtn" id="login_btn" type="button" @click="existingLogin" value="Logi sisse" />
      <input id="pls_btn" type="button" @click="existingLogin" value="Pls" />


    </form>
    <p id="login_error" class="error"></p>
    <p id="login_success"></p> <!-- Success message for login -->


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


/*
  @keyframes explode {
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0.5); }
  }
*/

.explosion {
  position: absolute;
  pointer-events: none;
  width: 100px; /* Adjust width of the explosion container */
  height: 100px; /* Adjust height of the explosion container */
  display: flex;
  justify-content: center;
  align-items: center;
  transform: translate(-50%, -50%);
  z-index: 1000;
}

.explosion img {
  width: 100%; /* Ensure the GIF fills the container */
  height: 100%; /* Ensure the GIF fills the container */
  object-fit: contain; /* Make sure the GIF fits without distortion */
}
</style>
