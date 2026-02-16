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

