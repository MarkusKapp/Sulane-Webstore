
<script>

  export default {
    name: "AddToCart",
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

<template>
  <button class="AddToCart">Lisa Ostukorvi</button>
</template>

<style scoped>
  .AddToCart {
    background-color: #095E86;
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
  
  .AddToCart:hover {
    background-color: #1a86b8;
    transition: 0.4s;
  }
</style>