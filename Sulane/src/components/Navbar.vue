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
      <router-link :to="{ name: 'ostukorv' }"><img class="cart" src="../assets/cart-large-minimalistic 1.svg" /></router-link>
      <img class="pulk" src="../assets/Navbar pulk.svg" />
      <router-link :to="{ name: 'login' }"><img class="user" src="../assets/user 1.svg" /> </router-link>
      <img class="pulk" src="../assets/Navbar pulk.svg" />
      <router-link :to="{ name: 'abi' }"><img class="help" src="../assets/help circle.svg" /> </router-link>
        
    </div>
  </div>

</template>

<style scoped>
a:hover {
    border-width: 16px;
    border-radius: 20px;
    background-color: hsla(249, 100%, 37%, 0.2);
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
</style>
