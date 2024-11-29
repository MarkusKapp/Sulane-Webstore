<script>

export default {
  name: 'navbar',
  data() {
    return {
      scrollPosition: null,
      mobile: null,
      mobileNav: null,
      windowWidth: null,
    };
  },
  created() {
    window.addEventListener('resize', this.checkScreen);
    this.checkScreen();
  },
  methods: {
  toggleMobileNav() {
    this.mobileNav = !this.mobileNav;
  },
  closeMobileNav() {
    this.mobileNav = false;
  },


    checkScreen() {
      this.windowWidth = window.innerWidth;
      if (this.windowWidth <= 850) {
        this.mobile = true;
        return;
      }
      this.mobile = false;
      this.mobileNav = false;
      return;
    }
  }
};
</script>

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
      <nav v-show="mobile" class="mobile-nav" role="navigation">
        <div id="menuToggle">
          <input type="checkbox" id="menuCheckbox" :checked="mobileNav" @change="toggleMobileNav" />

          <span></span>
          <span></span>
          <span></span>

          <div id="menu" class="menu-container">
            <router-link :to="{ name: 'ostukorv' }" @click="closeMobileNav">
              <div class="cart-container">
                <div v-if="cartItemCount > 0" class="cart-badge">{{ cartItemCount }}</div>
                <img class="cart" src="../assets/cart-large-minimalistic 1.svg" />
              </div>
            </router-link>

            <div class="pulkparent">
              <div class="pikkpulk"></div>
            </div>
            <router-link :to="{ name: 'login' }" @click="closeMobileNav">
              <img class="user" src="../assets/user 1.svg" />
            </router-link>
            <div class="pulkparent">
              <div class="pikkpulk"></div>
            </div>
            <router-link :to="{ name: 'abi' }" @click="closeMobileNav">
              <img class="help" src="../assets/help circle.svg" />
            </router-link>
          </div>
        </div>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.mobile-nav {
  margin-left: auto;
  padding-right: 10px;
}

.navbarfr {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;

}

.pulkparent {
  transform: rotate(-90deg);
  position: relative;
  left: 45%;
  transform: translateX(-50%);
  background-color: White;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: 1.5px;
  padding-bottom: 1.5px;
  width: 85%;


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

/* Menu slide-in animation */

#menuToggle {
  justify-content: space-between;
  display: flex;
  align-items: center;
  flex-direction: column;
  position: relative;
  -webkit-user-select: none;
  user-select: none;
  z-index: 1000;
}

#menuToggle span {
  display: block;
  width: 32px;
  height: 4px;
  margin-bottom: 5px;
  position: relative;
  background: #ffffff;
  border-radius: 3px;
  z-index: 1;
  transform-origin: 4px 0px;
  transition: transform 0.3s ease-in-out,
              opacity 0.3s ease-in-out,
              background-color 0.3s ease-in-out;
}

.menu-container {
  position: fixed;
  top: 80px;
  right: 0;
  background: #09a4ec;
  border-radius: 0 0 24px 24px;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  transform: translateX(100%);
  opacity: 0;
  transition: transform 0.3s ease-in-out,
              opacity 0.3s ease-in-out;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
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
  z-index: 2;
}
#menuToggle input:checked ~ .menu-container {
  transform: translateX(0);
  opacity: 1;
}
/* 
 * Transform all the slices of hamburger
 * into a crossmark.
 */
#menuToggle input:checked~span {
  opacity: 1;
  transform:  rotate(45deg) translate(1px, -1px);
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
  transform:  rotate(-45deg) translate(0px, -1px);
}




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

@media (max-width: 850px) {
  .navbar {
    gap: 10px;
    padding-left: 0;
    padding-right: 20px;
    padding-top: 0;
    padding-bottom: 0;
  }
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
}

.cart-badge {
  position: absolute;
  top: -8px;
  right: -5px;
  background-color: hsla(249, 100%, 37%, 0.2);
  /* Using your green color theme */
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 12px;
  min-width: 12px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "MavenPro-Bold", sans-serif;
  font-weight: bold;

  /* Makes badge stand out from navbar */
}
</style>
