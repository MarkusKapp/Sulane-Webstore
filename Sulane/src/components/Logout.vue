<script setup>

import {onAuthStateChanged, signOut} from "firebase/auth";
import {auth} from "@/firebase.js";
import {useAuth} from "@/utils/UseAuth.js";
import {onMounted, ref} from "vue";

// Track the user's authentication state
//const { isUserLoggedIn, userEmail } = useAuth();

// Reactive state to track authentication
const isUserLoggedIn = ref(false);

onMounted(() => {
  // Check the user's authentication state
  onAuthStateChanged(auth, (user) => {
    isUserLoggedIn.value = !!user; // Set to true if user exists, otherwise false
  });
});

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
  <h1 style="color: #1C5E3B" >Oled sisse logitud!</h1>

  <button
      v-if="isUserLoggedIn"
      id="logout_btn"
      @click="handleLogout"
      style="background-color: red; color: white; border: none; padding: 10px 20px;
      cursor: pointer; border-radius: 5px;">
    Logi välja
  </button>
  <p id="logout_error" class="error"></p>
  <p id="logout_success"></p> <!-- Success message for saignup -->

</template>