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
<div class="Cart-item-parent">
  <div class="Cart-Item">
    <div class="Start">
      <img class="CartTag" src="../assets/CartTag.svg" />
      <div class="Teenus">
        <div class="title2">{{ item.name }}
          <div class="inimene">
            <h2 class="rate">✩{{ item.rating }}</h2>
          <h2 class="rate2">{{ item.title }}</h2>
        </div>
        </div>
      
    
    <h2 class="Aeg">{{item.selectedDate}}</h2>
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

</div>
</template>


<style scoped>
.Aeg {
  display: flex;
  align-items: center;
  margin: 0;
}
.inimene {
  display: flex;
  flex-direction: row-reverse;
  gap: 10px;
}
.rate2 {
  margin: 0;
}
.rate {
  padding: 0;
  margin: 0;
  color:#62D095;
}
@media (max-width: 850px) {
  .Teenus {
    gap: 0px !important;
    display: flex;
    flex-direction: column !important;
  }
}
@media (max-width: 850px) {
  .inimene {
    flex-direction: column-reverse;
  }
}
@media (max-width: 850px) {
  .Cart-Item {
    display: inline-flex;
    flex-direction: row !important;
    min-height: 13rem !important;
    align-items: flex-start !important;
    justify-content: center
  }
}
@media (max-width: 850px) {
  .HindJaDelete {
    flex-direction: column-reverse !important;
    gap: 70px!important;
  }
}


.button {
  outline: none;
  background-color: transparent;
}

.Start {
  display: flex;
  flex-direction: row;
  gap: 10px;
  align-items: flex-start;
}

.CartTag {
  padding-bottom: 60px;
}
.Cart-item-parent {
  padding-left: 10px;
  padding-right: 10px

}
.Cart-Item {
  min-height: 5rem;
  border-bottom: 3px solid #62D095;
  flex-direction: row;
  caret-color: transparent;
  display: flex;
  height: 88px;
  padding: var(--Space-300, 14px) 10px;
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
  align-items: center;
  display: inline-flex;
  flex-direction: row;
}

.DeleteCartItem:hover {
  border-radius: 20px 20px 20px 20px;
  padding: 5px;
  background-color: #1a86b8;
  transition: 0.3s;
}

.Teenus {
  gap: 20px;
  color: #FFF;
  font-family: "Maven Pro";
  font-size: 28px;
  font-weight: 400;
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  margin-top: 0px;
  margin-bottom: 0px;
  color: white;
}

.HindJaDelete {
  align-items: center;
  justify-content: space-between;
  display: inline-flex;
  flex-direction: row;
  gap: 50px;
}
</style>
