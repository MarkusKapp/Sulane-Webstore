<script setup>

import Signup from "@/components/Signup.vue";
import Login from "@/components/Login.vue";
import Logout from "@/components/Logout.vue";
import {onMounted, ref} from "vue";
import {onAuthStateChanged} from "firebase/auth";
import {auth} from "@/firebase.js";

// TODO: VAJA MUUTA NAVBARI VÄLIMUST SISSELOGITUD KASUTAJA JAOKS
// https://firebase.google.com/docs/web/setup#available-libraries
// Reactive state to track authentication
const isUserLoggedIn = ref(false);

onMounted(() => {
  // Check the user's authentication state
  onAuthStateChanged(auth, (user) => {
    isUserLoggedIn.value = !!user; // Set to true if user exists, otherwise false
  });
});
</script>


<template>
  <div id="auth-container">

  <Login id = "login-section" v-if="!isUserLoggedIn" />
  <Signup id = "signup-section" v-if="!isUserLoggedIn" />
  <Logout id = "logout-section" v-if="isUserLoggedIn" />

  </div>

</template>



<style scoped>

#auth-container {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  height: 100vh;
  //background: linear-gradient(to bottom, #1e3c72, #2a5298); /* Modern gradient background */
  color: #fff; /* Text color for better contrast */
}

#login-section,
#signup-section {
  background-color: rgba(9, 94, 134, 0.9); /* Semi-transparent effect */
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3); /* Deeper shadow for modern look */
  width: 35%; /* Adjust width for balanced layout */
  max-width: 400px; /* Prevent overly wide forms on large screens */
  color: #f0f0f0;
  text-align: center;
  transition: transform 0.3s ease-in-out;
}

#login-section:hover,
#signup-section:hover {
  transform: scale(1.05); /* Subtle zoom effect on hover */
}

form {
  display: flex;
  flex-direction: column;
}

h2 {
  text-align: center;
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
}

input {
  margin-bottom: 1.2rem;
  padding: 0.8rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  font-size: 1rem;
  background-color: rgba(255, 255, 255, 0.1); /* Subtle transparent input background */
  color: #fff;
}

input:focus {
  outline: none;
  border-color: #4ecdc4; /* Highlight color on focus */
  box-shadow: 0 0 10px rgba(78, 205, 196, 0.5);
}

#login_btn{
  background-color: #4ecdc4;
  color: white;
  padding: 0.8rem;
  font-size: 1rem;
  border: none;
  border-radius: 50px; /* Rounded shape */
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
}

#login_btn:hover {
  background-color: #3ab5a4;
  transform: translateY(-3px); /* Hover elevation effect */
}

#login_btn:active {
  transform: translateY(1px); /* Active state */
}

@media (max-width: 768px) {
  #login-section,
  #signup-section {
    width: 90%; /* Take full width on smaller screens */
    max-width: none;
  }
}



</style>
