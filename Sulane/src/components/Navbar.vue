<template>
  <div class="navbar-default">
    <router-link :to="{name: 'avaleht'}">
        <div class="frame-28">
          <div class="farmer-1">
            <img class="group" src="../assets/farmer 1.svg" />
          </div>
          <div class="sulane">SULANE</div>
          <div class="navbar-pulk"></div>
        </div>
      </router-link>


    <div class="frame-38">
      <router-link :to="{ name: 'avaleht' }"><img class="cart-large-minimalistic-1"
            src="../assets/cart-large-minimalistic 1.svg" /></router-link>
        
        <div class="navbar-pulk2"></div>
        <router-link :to="{ name: 'avaleht' }"><img class="user-1" src="../assets/user 1.svg" /> </router-link>
        <div class="navbar-pulk2"></div>
        <router-link :to="{ name: 'avaleht' }"><img class="help-circle" src="../assets/help circle.svg" /> </router-link>
        
    </div>
  </div>

</template>

<style scoped>
.navbar-default,
.navbar-default * {
  box-sizing: border-box;
}
.navbar-default {
  background: #09a4ec;
  border-radius: 0px 0px 20px 20px;
  padding: 0px 362px 0px 362px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  position: relative;
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
  overflow: hidden;
}
.frame-28 {
  flex-shrink: 0;
  width: 318px;
  height: 111px;
  position: relative;
  overflow: hidden;
}
.farmer-1 {
  width: 75px;
  height: 75px;
  position: absolute;
  left: 16px;
  top: 18px;
  overflow: hidden;
}
.group {
  width: 89.02%;
  height: 100%;
  position: absolute;
  right: 5.49%;
  left: 5.49%;
  bottom: 0%;
  top: 0%;
  overflow: visible;
}
.sulane {
  color: #ffffff;
  text-align: left;
  font-family: "MavenPro-Bold", sans-serif;
  font-size: 45px;
  font-weight: 700;
  position: absolute;
  left: 118px;
  top: 28px;
  width: 180px;
  height: 56px;
}
.navbar-pulk {
  background: #ffffff;
  border-radius: 6px;
  width: 4px;
  height: 75px;
  position: absolute;
  left: 103px;
  top: 18px;
  overflow: hidden;
}
.frame-38 {
  display: flex;
  flex-direction: row;
  gap: 26px;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  position: relative;
}
.cart-large-minimalistic-1 {
  display: flex;
  flex-direction: row;
  gap: 18px;
  row-gap: 8px;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  align-content: center;
  flex-shrink: 0;
  width: 71.38px;
  height: auto;
  position: relative;
  overflow: visible;
}
.navbar-pulk2 {
  background: #ffffff00;
  border-radius: 6px;
  flex-shrink: 0;
  width: 4px;
  height: 75px;
  position: relative;
  overflow: hidden;
}
.user-1 {
  flex-shrink: 0;
  width: 75px;
  height: 75px;
  position: relative;
  overflow: visible;
}
.help-circle {
  flex-shrink: 0;
  width: 73px;
  height: 73px;
  position: relative;
  overflow: visible;
}

</style>
