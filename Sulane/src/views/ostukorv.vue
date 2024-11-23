<script setup lang="ts">
import BroneeriButton from '@/components/BroneeriButton.vue';
import SirviTeenuseidButton from '@/components/SirviTeenuseidButton.vue';
import CartItem from '@/components/Cart-Item.vue';
import AddToCart from '@/components/AddToCart.vue';
import { useCart } from '@/components/useCart';


const { cart, getTotal, removeFromCart } = useCart();
</script>

<template>
  <div class="Parent">
    <div class="Ostukorvfr" >
      <div class="Pealkirjad" >
        <h2 class="title2"  v-if="cart.length > 0">Teenus</h2>
        <h2 class="Broneeringu-Aeg"  v-if="cart.length > 0">Broneeringu aeg</h2>
        <h2 class="Ostukorv"  v-if="cart.length > 0">Hind</h2>
        
      </div>

      <img v-if="cart.length > 0" class="Bar" src="../assets/Full-width.svg" />

      <div v-if="cart.length > 0">
        <ul>
          <div v-for="(item, index) in cart" :key="index">
            <CartItem :item="item" :index="index" :removeFromCart="removeFromCart" />
          </div>
        </ul>
        
      </div>
      <p class="Empty" v-else>Sinu ostukorv on tühi 😞 </p>




      <div v-if="cart.length > 0" class="Total">
        <h3> Total: {{ getTotal() }} €</h3>
      </div>
      <div class="Navigatsioon">
        <div class="Broneeri-nupp">
          <BroneeriButton label="Broneeri" to="/" />
        </div>
        <div class="SirviTeenuseid-nupp">
          <SirviTeenuseidButton label="Sirvi teenuseid" to="/teenused" />
        </div>
      </div>
      <!-- ... rest of your template ... -->
    </div>
  </div>
</template>

<style scoped>

ul {
  padding-inline-start: 0px;
}
.Total {
  color: white;
  display: flex;
  justify-content: flex-end;  
  padding-right: 140px;
  font-family: "Maven Pro";
  font-size: 28px;
  font-weight: 400;
}
.Parent {
  display: flex;
  justify-content: center;
  flex-direction: row;
}
.Ostukorvfr {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  border-radius: 0px 0px 42px 42px; 
  background: #041824;
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
  width: 75%;
  height: 100%;
  flex-shrink: 0;
}
.Navigatsioon {
  padding-top: 100px;
  flex-flow: row-reverse;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}
.Pealkirjad {
  gap: 0px;
  padding: 0px 145px 0px 55px;
  display: flex;
  flex-flow: row;
  justify-content: space-between;
  caret-color: transparent;
  color: white;
  font-family: "MavenPro-Bold", sans-serif;
  font-size: 22px;
  font-weight: 600;
}

.a {
  background-color: #041824;
  caret-color: transparent;
}
.Kustuta {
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
.Kustuta:hover {
  padding: 5px;
  background-color: #1a86b8;
  transition: 0.4s;
}
.Broneeringu-Aeg {
  padding-right: 265px
}
.Bar {
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  width: 100%;
  overflow: 0px;
}
p {
  padding-left: 5px;
}
</style>