<script setup lang="ts">
import BroneeriButton from '@/components/BroneeriButton.vue';
import SirviTeenuseidButton from '@/components/SirviTeenuseidButton.vue';
import CartItem from '@/components/Cart-Item.vue';
</script>
<template>
  <div class="Parent">
    <div class="Ostukorvfr">
      <div class="Pealkirjad">
        <h2 class="title2">Teenus</h2>
        <h2 class="Ostukorv">Broneeringu aeg</h2>
        <h2 class="Ostukorv">Hind</h2>
      </div>
    <div class="CartItem"><CartItem label="CartItem" to="/" /></div>
    <div class="CartItem"><CartItem label="CartItem" to="/" /></div>
    <div class="CartItem"><CartItem label="CartItem" to="/" /></div>
    
      <div class="Navigatsioon">
        <div class="Broneeri-nupp"><BroneeriButton label="Broneeri" to="/" /></div>
        <div class="SirviTeenuseid-nupp"><SirviTeenuseidButton label="Sirvi teenuseid" to="/" /></div>
      </div>
  </div>
  </div>
</template>

<style scoped>
.Parent {
  display: flex;
  justify-content: center;
}
.Ostukorvfr {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-radius: 0px 0px 42px 42px; 
  background: #041824;
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
  width: 75%;
  min-height: 500px;
  height: 100%;
  flex-shrink: 0;
}
.Navigatsioon {
  flex-flow: row-reverse;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}
.Pealkirjad {
  padding: 0px 120px 0px 50px;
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
</style>