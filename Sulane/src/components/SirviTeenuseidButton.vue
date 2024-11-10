<!-- src/components/SirviTeenuseidButton.vue -->
<template>
    <router-link :to="to" class="SirviTeenuseid-button">
      <button>{{ label }}</button>
    </router-link>
</template>
  
<script>
  export default {
    name: "SirviTeenuseidButton",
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
  .SirviTeenuseid-button button {
    caret-color: transparent;
    border-radius: 0px 0px 0px 42px;
    background-color: #095E86;
    color: white;
    border: none;
    display: inline-flex;
    height: 120px;
    width: 286px;
    justify-content: center;
    align-items: center;
    flex-shrink: 0;
    font-size: 32px;
    cursor: pointer;
    text-decoration: none;
    font-family: "Maven Pro" sans-serif;
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
  }
  
  .SirviTeenuseid-button button:hover {
    background-color: #1a86b8;
    transition: 0.4s;
  }
</style>
  