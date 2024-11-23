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
  <header :class="{ 'navbarfr': scrollPosition }">
    <div class="navbar">
      <router-link :to="{ name: 'avaleht' }">
        <div class="avaleht">
          <div class="farmer">
            <img src="../assets/farmer 1.svg" />
          </div>
          <img class="pulk" src="../assets/Navbar pulk.svg" />
          <div class="sulane">SULANE</div>
        </div>
      </router-link>



      <div v-show="!mobile" class="nupud">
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
      <nav v-show="!mobile" role="navigation">
        <div id="menuToggle">
          <!--
    A fake / hidden checkbox is used as click reciever,
    so you can use the :checked selector on it.
    -->
          <input type="checkbox" id="menuCheckbox" />

          <!--
    Some spans to act as a hamburger.
  
    -->

          <span></span>
          <span></span>
          <span></span>

          <!--
    Too bad the menu has to be inside of the button
    but hey, it's pure CSS magic.
    -->

          <div id="menu">
            <!-- 
      We can use a label here to close upon click (when doing same page navigation), this
      does require a slight bit of JS.
      -->
      
      <router-link :to="{ name: 'ostukorv' }">
              <div class="cart-container">
                <div v-if="cartItemCount > 0" class="cart-badge">{{ cartItemCount }}</div>
                

                <img class="cart" src="../assets/cart-large-minimalistic 1.svg" />
              </div>
            </router-link>



            <img class="pulk2" src="../assets/Navbar pulk.svg" />
            <router-link :to="{ name: 'login' }"><img class="user" src="../assets/user 1.svg" /> </router-link>
            <img class="pulk2" src="../assets/Navbar pulk.svg" />
            <router-link :to="{ name: 'abi' }"><img class="help" src="../assets/help circle.svg" /> </router-link>


          </div>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>

.pulk2 {
  transform: rotate(-90deg);
}

#navigation {
  display: flex;

}

body {
  margin: 0;
  padding: 0;

  /* make it look decent enough */
  background: #232323;
  color: #cdcdcd;
  font-family: "Avenir Next", "Avenir", sans-serif;
}

main {
  width: calc(100% - 240px);
  max-width: 680px;
  margin: 100px auto;
}

p {
  font-size: 18px;
  line-height: 28px;
}

* {
  scroll-behavior: smooth;
}

/* Menu code starts here */

#menuToggle {
  justify-content: space-between;
  display: flex;
  align-items: center;
  flex-direction: column;
  /* You can also use relative/absolute here if you want to stay on the top */
  position: relative;
  -webkit-user-select: none;
  user-select: none;
}

#menuToggle a {
  text-decoration: none;
  color: #232323;
  transition: color 0.3s ease;
}


#menuToggle input {
  display: block;
  width: 40px;
  height: 32px;
  position: absolute;
  top: -7px;
  left: -5px;
  cursor: pointer;
  opacity: 0;
  /* hide this */
  z-index: 2;
  /* and place it over the hamburger */
  -webkit-touch-callout: none;
}

/*
 * Just a quick hamburger
 */
#menuToggle span {
  display: block;
  width: 32px;
  height: 4px;
  margin-bottom: 5px;
  position: relative;
  background: #cdcdcd;
  border-radius: 3px;
  z-index: 1;
  transform-origin: 4px -1px;
  transition: transform 0.5s cubic-bezier(0.77, 0.2, 0.05, 1.0);
  background: 0.5s cubic-bezier(0.77, 0.2, 0.05, 1.0);
  opacity: 0.55s ease;
}

#menuToggle span:first-child {
  transform-origin: 0% 0%;
}

#menuToggle span:nth-last-child(2) {
  transform-origin: 0% 100%;
}

/* 
 * Transform all the slices of hamburger
 * into a crossmark.
 */
#menuToggle input:checked~span {
  opacity: 1;
  transform: translate(7px, 0px) rotate(45deg);
  background: #232323;
}

/*
 * But let's hide the middle one.
 */
#menuToggle input:checked~span:nth-last-child(3) {
  opacity: 0;
  transform: rotate(0deg) scale(0.2, 0.2);
}

/*
 * Ohyeah and the last one should go the other direction
 */
#menuToggle input:checked~span:nth-last-child(2) {
  transform: translate(7px, 0px) rotate(-45deg);
}

/*
 * Make this absolute positioned
 * at the top left of the screen
 */
#menuToggle input:checked~#menu {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: fixed;
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
  gap: 0px;
  justify-content: flex-end;
}

#menu {
  display: relative;
  top: 60px;
  display: none;
  position: fixed;
  padding-top: 50px;
  padding-bottom: 8px;
  border-radius: 0px 0px 24px 24px;
  overflow-y: auto;
  background: #09a4ec;
  list-style-type: none;
  -webkit-font-smoothing: antialiased;
  /* to stop flickering of text in safari */
}



/*
 * And let's slide it in from the left
 */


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
  background-color: hsla(249, 100%, 37%, 0.2);
  /* Using your green color theme */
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
  border: 2px solid #09a4ec;
  /* Makes badge stand out from navbar */
}
</style>
