<!-- src/components/BlueButton.vue -->
<template>
    <router-link :to="to" class="blue-button">
      <button>{{ label }}</button>
    </router-link>
</template>
  
<script>
  export default {
    name: "BlueButton",
    props: {
      label: {
        type: String,
        required: true,
      },
      to: {
        type: String,
        required: true,
      }
    }
  };
</script>
  
<style scoped>
  .blue-button button {
    background-color: #095E86;
    color: white;
    border: none;
    padding: 15px 25px;
    border-radius: 10px;
    font-size: 16px;
    cursor: pointer;
    text-decoration: none;
    font-family: "Maven Pro" sans-serif;
  }
  
  .blue-button button:hover {
    background-color: #1a86b8;
    transition: 0.4s;
  }
</style>
  