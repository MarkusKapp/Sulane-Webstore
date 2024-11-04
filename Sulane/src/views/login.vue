<script setup>

import mySignup from '../signup.js'

let src;
src = "../signup.js"


</script>

<template>
<div id="formContent">
      <form id="myForm">
        <p>Sign up</p>
        <input type="text" id="email" name="signup" placeholder="username" />
        <input type="password" id="password" name="signup" placeholder="password" />
        <input id="sign_up_btn" type="button" @click="mySignup" value="Sign up" />
      </form>
      <p id="error" class="error"></p>
    </div>

</template>
