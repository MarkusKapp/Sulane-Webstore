<!-- src/components/GreenButton.vue -->
<template>
    <router-link :to="to" class="green-button">
      <button>{{ label }}</button>
    </router-link>
</template>
  
<script>
  export default {
    name: "GreenButton",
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
  .green-button button {
    background-color: #1C5E3B;
    color: white;
    border: none;
    padding: 15px 25px;
    border-radius: 10px;
    font-size: 16px;
    cursor: pointer;
    text-decoration: none;
    font-family: "Maven Pro" sans-serif;
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
  }
  
  .green-button button:hover {
    background-color: #218838;
    transition: 0.4s;
  }
</style>
  