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
@media screen and (max-width: 850px) {
  .SirviTeenuseid-button button {
    width: 170px !important;
    height: 70px !important;
    font-size: 28px !important;
    border-radius: 0px 42px 0px 42px !important;
  }
}
  .SirviTeenuseid-button button {
    caret-color: transparent;
    border-radius: 0px 42px 0px 42px;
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
  }
  
  .SirviTeenuseid-button button:hover {
    background-color: #1a86b8;
    transition: 0.4s;
  }
</style>
  