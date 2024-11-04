<script setup>
import Navbar from "./components/Navbar.vue"

</script>

<template>
  <div class="app">
    <Navbar/>
    <main>
      <router-view />
    </main>
  </div>
</template>

<style scoped>
#app {
  font-family: "Maven Pro", sans-serif;
  text-align: center;
  color: #1C5E3B;
}
</style>
