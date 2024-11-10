<!-- src/components/BroneeriButton.vue -->
<template>
    <router-link :to="to" class="Broneeri-button">
      <button>{{ label }}</button>
    </router-link>
</template>
  
<script>
  export default {
    name: "BroneeriButton",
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
  .Broneeri-button button {
    caret-color: transparent;
    border-radius: 0px 0px 42px 0px;
    background-color: #1C5E3B;
    color: white;
    border: none;
    display: inline-flex;
    width: 286px;
    height: 120px;
    justify-content: center;
    align-items: center;
    font-size: 32px;
    cursor: pointer;
    text-decoration: none;
    font-family: "Maven Pro" sans-serif;
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
  }
  
  .Broneeri-button button:hover {
    background-color: #218838;
    transition: 0.4s;
  }
</style>
  