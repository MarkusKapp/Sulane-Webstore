<script setup lang="ts">
import BroneeriButton from '@/components/BroneeriButton.vue';
import SirviTeenuseidButton from '@/components/SirviTeenuseidButton.vue';
import CartItem from '@/components/Cart-Item.vue';
import AddToCart from '@/components/AddToCart.vue';
import { useCart } from '@/components/useCart';

const { cart, removeFromCart, getTotal } = useCart();
</script>

<template>
  <div class="Parent">
    <div class="Ostukorvfr">
      <div class="Pealkirjad">
        <h2 class="title2">Teenus</h2>
        <h2 class="Broneeringu-Aeg">Broneeringu aeg</h2>
        <h2 class="Ostukorv">Hind</h2>
      </div>

      <img class="Bar" src="../assets/Full-width.svg" />

      <div v-if="cart.length > 0">
        <ul>
          <li v-for="(item, index) in cart" :key="index">
            <CartItem
              :item="item"
              :index="index"
              :removeFromCart="removeFromCart"
            />
          </div>
        </ul>
      </div>
      <p v-else>Your cart is empty.</p>

      <div class="Total">
        <h3>Total: €{{ getTotal() }}</h3>
      </div>

      <img class="Bar" src="../assets/Full-width.svg" />
      <!-- ... rest of your template ... -->
    </div>
  </div>
</template>