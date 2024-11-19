<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const cartItemCount = ref(0);

// Function to update cart count from SessionStorage
const updateCartCount = () => {
  const cartData = sessionStorage.getItem('cart');
  cartItemCount.value = cartData ? JSON.parse(cartData).length : 0;
};

// Custom event handler for cart updates
const handleCartUpdate = () => {
  updateCartCount();
};

onMounted(() => {
  // Initial count update
  updateCartCount();

  // Add custom event listener
  window.addEventListener('cart-updated', handleCartUpdate);
});

onUnmounted(() => {
  // Clean up event listener
  window.removeEventListener('cart-updated', handleCartUpdate);
});
</script>

<template>
  <div class="navbar">
    <router-link :to="{name: 'avaleht'}">
        <div class="avaleht">
          <div class="farmer">
            <img src="../assets/farmer 1.svg" />
          </div>
          <img class="pulk" src="../assets/Navbar pulk.svg" />
          <div class="sulane">SULANE</div>

        </div>
      </router-link>


    <div class="nupud">
      <router-link :to="{ name: 'ostukorv' }">
      <div class="cart-container">
        
        <span v-if="cartItemCount > 0" class="cart-badge">{{ cartItemCount }}</span>
   
      <img class="cart" src="../assets/cart-large-minimalistic 1.svg" />
    </div>
      </router-link>
      
    
    
      <img class="pulk" src="../assets/Navbar pulk.svg" />
      <router-link :to="{ name: 'login' }"><img class="user" src="../assets/user 1.svg" /> </router-link>
      <img class="pulk" src="../assets/Navbar pulk.svg" />
      <router-link :to="{ name: 'abi' }"><img class="help" src="../assets/help circle.svg" /> </router-link>
        
    </div>
  </div>

</template>

<style scoped>
a {
    padding: 10px;
    transition: 0.4s;
    text-decoration: none;
}
a :hover {
  border: 10px;
}
.navbar {
  caret-color: transparent;
  background: #09a4ec;
  border-radius: 0px 0px 20px 20px;
  padding: 6px 10%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
}
.avaleht {
  gap: 16px;
  display: flex;
  flex-direction: row;
  align-items: center;
}

.sulane {
  color: white;
  font-family: "MavenPro-Bold", sans-serif;
  font-size: 45px;
  font-weight: 700;
}
.nupud {
  gap: 5px;
  align-items: center;
  display: flex;
  flex-direction: row;
}
.cart-container {
  position: relative;
  display: inline-block;
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: 5px;
  background-color: hsla(249, 100%, 37%, 0.2); /* Using your green color theme */
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 12px;
  min-width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "MavenPro-Bold", sans-serif;
  font-weight: bold;
  border: 2px solid #09a4ec; /* Makes badge stand out from navbar */
}
</style>
