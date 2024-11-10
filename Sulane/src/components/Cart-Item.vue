<script>
  export default {
    name: "CartItem",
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
    <div class="Cart-Item">
        <img class="DeleteCartItem" src="../assets/User x.svg" />
    </div>
</template>


<style>

.Cart-Item {
    caret-color: transparent;
    display: flex;
    height: 88px;
    padding: var(--Space-300, 12px) 10px;
    justify-content: flex-end;
    align-items: center;
    gap: 30px;
    flex-shrink: 0;
    border-top: 2px solid #ffffff;
    border-bottom: 2px solid #ffffff;
}
.DeleteCartItem {
    padding: 5px;
    background-color: transparent;
    height: 56px;
    width: 56px;
    caret-color: transparent;
    gap: 5px;
    align-items: center;
    display: inline-flex;
    flex-direction: row;
}
.DeleteCartItem:hover {
    padding: 5px;
    background-color: #1a86b8;
    transition: 0.4s;
}
</style>
