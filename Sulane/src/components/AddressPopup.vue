<script setup>
import { ref } from 'vue';

// State for the popup visibility
const isPopupVisible = ref(false);

// State for the address input
const userAddress = ref('');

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
  console.log(`Address saved: ${userAddress.value}`);
  closePopup();
};
</script>

<template>
  <!-- Button to open the popup -->
  <button @click="openPopup" class="open-popup-btn">Enter Address</button>

  <!-- Popup Overlay -->
  <div v-if="isPopupVisible" class="popup-overlay">
    <!-- Popup Box -->
    <div class="popup-box">
      <h2>Enter Your Address</h2>
      <input
        type="text"
        v-model="userAddress"
        placeholder="Type your address here..."
        class="address-input"
      />
      <input
        type="text"
        v-model="userAddress"
        placeholder="Type your address here..."
        class="address-input"
      />
      <div class="popup-actions">
        <button @click="saveAddress" class="save-btn">Save</button>
        <button @click="closePopup" class="close-btn">Close</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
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
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  width: 90%;
  max-width: 400px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
  text-align: center;
}

.popup-box h2 {
  margin-bottom: 15px;
  font-size: 20px;
  color: #333;
}

.address-input {
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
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
  padding: 10px 15px;
  font-size: 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.save-btn {
  background: #09a4ec;
  color: #fff;
}

.save-btn:hover {
  background: #007bbd;
}

.close-btn {
  background: #ccc;
  color: #333;
}

.close-btn:hover {
  background: #aaa;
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
