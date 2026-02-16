
<script setup>
import { createUserWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { getErrorMessage } from "@/utils/ErrorMessagesEstonian.js";
import { auth } from "@/firebase.js";
import { onMounted, ref } from "vue";

// Reactive state to track authentication
const isUserLoggedIn = ref(false);

onMounted(() => {
  // Check the user's authentication state
  onAuthStateChanged(auth, (user) => {
    isUserLoggedIn.value = !!user; // Set to true if user exists, otherwise false
  });
});

function mySignup() {
  const email = document.getElementById("signup_email").value.trim();
  const password = document.getElementById("signup_password").value.trim();
  const errorElement = document.getElementById("signup_error");
  const successElement = document.getElementById("signup_success");

  createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        console.log("Kasutaja registreeritud:", user);
        successElement.textContent = "Kasutaja registreerimine õnnestus!";
        successElement.style.color = "green";
        errorElement.textContent = ""; // Clear previous error
      })
      .catch((error) => {
        errorElement.textContent = getErrorMessage(error.code);
        errorElement.style.color = "red";
        successElement.textContent = ""; // Clear previous success
      });
}
</script>

<template>
  <div id="signup" class="signup-section">
    <form v-if="!isUserLoggedIn" id="signup_form">
      <p class="signup-text">Registreeri kasutajaks</p>
      <input
          type="text"
          id="signup_email"
          name="signup"
          placeholder="Meiliaadress"
      />
      <input
          type="password"
          id="signup_password"
          name="signup"
          placeholder="Parool"
      />
      <input
          id="sign_up_btn"
          type="button"
          @click="mySignup"
          value="Loo kasutaja"
      />
    </form>
    <p id="signup_error" class="error-message"></p>
    <p id="signup_success" class="success-message"></p>
  </div>
</template>

<style scoped>
/* General styling */
body {
  background-color: #090806; /* Background color */
  color: #ffffff; /* Text color */
}

.signup-section {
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

.signup-text {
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

input::placeholder {
  color: #708090; /* Grayish accent for placeholders */
}

input:hover{
  background-color: #bff5da;

}

#sign_up_btn {
  background-color: #09a4ec; /* Primary color */
  color: #ffffff;
  border: none;
  padding: 0.8rem;
  font-size: 1rem;
  border-radius: 50px;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.2s;
}

#sign_up_btn:hover {
  background-color: #62d095; /* Accent color */
  transform: scale(1.05);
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
