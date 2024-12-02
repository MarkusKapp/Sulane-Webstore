<script setup>
import { ref } from 'vue';

// State for popup visibility
const isPopupVisible = ref(false);

// State for different address fields
const address = ref({
  county: '',
  postcode: '',
  street: '',
  buildingNumber: '',
  city: '',
  phoneNumber: '',
  additionalInfo: '',
});

// Method to open the popup
const openPopup = () => {
  isPopupVisible.value = true;
};

// Method to close the popup
const closePopup = () => {
  isPopupVisible.value = false;
};

// Method to handle address save
const saveAddress = () => {
  console.log('Address saved:', address.value);
  // You can process or send the address to a server here
  closePopup();
};
</script>

<template>
  <!-- Button to open the popup -->
  <button @click="openPopup" class="Broneeri-button">Broneeri</button>

   <!-- Popup Overlay -->
   <div v-if="isPopupVisible" class="popup-overlay">
    <!-- Popup Box -->
    <div class="popup-box">
      <h2>Sisesta aadress</h2>

      <!-- Input fields for each address part -->
      <div class="input-group">
        <label for="county">Maakond</label>
        <input
          id="county"
          type="text"
          v-model="address.county"
          placeholder="Sisesta maakond"
        />
      </div>
      <div class="input-group">
        <label for="city">Linn</label>
        <input
          id="city"
          type="text"
          v-model="address.city"
          placeholder="Sisesta linn"
        />
      </div>
      <div class="input-group">
        <label for="postcode">Postiindeks</label>
        <input
          id="postcode"
          type="text"
          v-model="address.postcode"
          placeholder="Sisesta postiindeks"
        />
      </div>
      <div class="input-group">
        <label for="street">Tänav</label>
        <input
          id="street"
          type="text"
          v-model="address.street"
          placeholder="Sisesta tänav"
        />
      </div>
      <div class="input-group">
        <label for="buildingNumber">Maja number</label>
        <input
          id="buildingNumber"
          type="text"
          v-model="address.buildingNumber"
          placeholder="Sisesta maja number"
        />
      </div>
      <div class="input-group">
        <label for="phoneNumber">Telefoninumber</label>
        <input
          id="phoneNumber"
          type="text"
          v-model="address.phoneNumber"
          placeholder="Sisesta telefoninumber"
        />
      </div>
      <div class="input-group">
        <label  for="additionalInfo">Lisa informatsioon</label>
        <input
          id="additionalInfo"
          v-model="address.additionalInfo"
          placeholder="Lisa täpsemaid juhiseid või informatsiooni"
          rows="3"
        ></input>
      </div>

      <div class="popup-actions">
        <button @click="closePopup" class="close-btn">Sulge</button>
        <router-link :to="{ name: 'BronKinnitus' }"@click="saveAddress" class="save-btn">Broneeri</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>


@media screen and (max-width: 850px) {
  .Broneeri-button {
    width: 170px !important;
    height: 70px !important;
    font-size: 28px !important;
  }
}
.Broneeri-button {
  caret-color: transparent;
  border-radius: 37px 0px 37px 0px;
  margin: 5px;
  background-color: #1C5E3B;
  color: white;
  border: none;
  display: inline-flex;
  width: 286px;
  height: 120px;
  justify-content: center;
  align-items: center;
  font-size: 32px;
  cursor: pointer;
  text-decoration: none;
}

.Broneeri-button:hover {
  background-color: #218838;
  transition: 0.4s;
}
  /* Popup overlay to dim the background */
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

/* Popup box styles */
.popup-box {
  font-size: 1.5rem;
  background-color: rgb(3, 19, 29);
  border-radius: 8px;
  padding: 20px;
  width: 90%;
  max-width: 400px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
  text-align: center;
}

.popup-box h2 {
  color: #62D095;
  margin-bottom: 15px;
  font-size: 24px;
}

.input-group {
  
  width: 95%;
  margin-bottom: 15px;
  text-align: left;
}

.input-group label {
  color: #f0f0f0 !important;
  display: block;
  margin-bottom: 5px;

  color: #333;
  font-size: 16px;
    font-weight: 400;
    color: #FFF;
    font-family: "Maven Pro";
}

.input-group input {
  
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 16px;
}

.popup-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.save-btn,
.close-btn {
  caret-color: transparent;
  padding: 10px 15px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 20px;
  font-weight: 400;
  color: #FFF;
  font-family: Arial;
}

.save-btn {
  cursor: pointer;
  text-decoration: none;
  background: #1C5E3B;
}

.save-btn:hover {
  background-color: #218838;
  transition: 0.4s;
}

.close-btn {
  background: #095E86;
  color: #ffffff;
  font-family: Arial;
}

.close-btn:hover {
  background-color: #1a86b8;
  transition: 0.4s;
}

.open-popup-btn {
  padding: 10px 15px;
  font-size: 16px;
  border: none;
  border-radius: 4px;
  background: #09a4ec;
  color: #fff;
  cursor: pointer;
}

.open-popup-btn:hover {
  background: #007bbd;
}
</style>
  