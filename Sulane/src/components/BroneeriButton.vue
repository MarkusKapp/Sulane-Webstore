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
@media screen and (max-width: 850px) {
  .Broneeri-button button {
    width: 170px !important;
    height: 70px !important;
    font-size: 28px !important;
    border-radius: 42px 0px 42px 0px !important;
  }
}

  .Broneeri-button button {
    caret-color: transparent;
    border-radius: 37px 0px 37px 0px;
    margin: 5px;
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
  }
  
  .Broneeri-button button:hover {
    background-color: #218838;
    transition: 0.4s;
  }
</style>
  