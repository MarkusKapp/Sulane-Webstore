<script>


export default {
  name: "CartItem",
  props: {
    item: {
      type: Object,
      required: true,
    },
    index: {
      type: Number,
      required: true,
    },
    removeFromCart: {
      type: Function,
      required: true,
    },
  },
  methods: {
    handleRemove() {
      this.removeFromCart(this.index);
    },
  }
};
</script>

<template>

  <div class="Cart-Item">
    <div class="Start">
      <img class="CartTag" src="../assets/CartTag.svg" />
      <div class="Teenus">
        <div class="title2">{{ item.name }}</div>

      </div>

    </div>
    <!-- Button to remove item from cart -->
    <div class="HindJaDelete">
      <div class="Teenus">{{ item.price }} €</div>
      <div class="button">
        <button @click="handleRemove">
          <img class="DeleteCartItem" src="../assets/User x.svg" />
        </button>
      </div>
    </div>

  </div>
  <div class="pulkparent">
    <div class="pikkpulk"></div>
  </div>

</template>


<style scoped>

.pulkparent {
  position: relative; 
left: 50%;
transform: translateX(-50%);
  background-color: White;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 2px;
  padding-bottom: 2px;
  width: 97%;
  padding-left: 1rem;

}

.pikkpulk {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80%;
  height: 1px;
  border-radius: 0px;
}

.bars {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 3.3px;
  align-items: center;
  width: 100%;
  overflow: 0px;
}

.bar {
  display: flex;
  flex-direction: row;
}

.button {
  outline: none;
  background-color: transparent;
}

.Start {
  display: flex;
  flex-direction: row;
  gap: 20px;
}

.CartTag {
  padding-bottom: 60px;
}

.Cart-Item {
  caret-color: transparent;
  display: flex;
  height: 88px;
  padding: var(--Space-300, 12px) 10px;
  justify-content: space-between;
  align-items: center;
  gap: 30px;
  flex-shrink: 0;
  padding-left: 1rem;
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

.Teenus {
  color: #FFF;
  font-family: "Maven Pro";
  font-size: 28px;
  font-weight: 400;
  display: flex;
  flex-direction: row;
  margin-top: 0px;
  margin-bottom: 0px;
  color: white;
}

.HindJaDelete {
  align-items: center;
  display: inline-flex;
  flex-direction: row;
  gap: 50px;
}
</style>
