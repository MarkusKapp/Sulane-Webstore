<script setup>

import {createUserWithEmailAndPassword, onAuthStateChanged} from "firebase/auth";
import { getErrorMessage } from "@/utils/errorMessages.js";
import {auth} from "@/firebase.js";
import {onMounted, ref} from "vue";

// Reactive state to track authentication
const isUserLoggedIn = ref(false);

onMounted(() => {
  // Check the user's authentication state
  onAuthStateChanged(auth, (user) => {
    isUserLoggedIn.value = !!user; // Set to true if user exists, otherwise false
  });
});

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



</script>




<template>

  <div id="signup">
    <form  v-if="!isUserLoggedIn" id="myForm">
      <p style="color: whitesmoke;">Registreeri kasutajaks</p>
      <input type="text" id="signup_email" name="signup" placeholder="Meiliaadress" />
      <input type="password" id="signup_password" name="signup" placeholder="Parool" />
      <input id="sign_up_btn" type="button" @click="mySignup" value="Loo kasutaja" />
    </form>
    <p id="signup_error" class="error"></p>
    <p id="signup_success"></p> <!-- Success message for logout -->
  </div>

</template>

<style>

#sign_up_btn:hover {
  background-color:  #218838;
  transform: scale(1.05);
}

input {
  margin-bottom: 1rem;
  padding: 0.8rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
}

</style>