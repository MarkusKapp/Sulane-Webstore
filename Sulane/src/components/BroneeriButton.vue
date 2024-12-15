<script setup>
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { ref } from 'vue';
import { useRouter } from 'vue-router'; // Import router for navigation
import { getFirestore, doc, setDoc } from 'firebase/firestore'; // Import Firestore methods
import { useCart } from '@/components/useCart';
const { cart } = useCart(); // Access the cart from your composable

// Initialize router and Firestore
const router = useRouter();
const db = getFirestore();
const auth = getAuth();

// State for popup visibility and address
const isPopupVisible = ref(false);
const isLoggedIn = ref(false);
const address = ref({
  county: '',
  postcode: '',
  street: '',
  buildingNumber: '',
  city: '',
  phoneNumber: '',
  additionalInfo: '',
});
// Check authentication state on component mount
onAuthStateChanged(auth, (user) => {
  isLoggedIn.value = !!user;
});

// Combined method to send email and save address
const sendEmailAndSaveAddress = async () => {
  // Validate address fields
  if (!validateAddressFields()) {
    alert('Palun täida kõik aadressi read.');
    return;
  }

  // You might want to get the currently logged-in user
  const user = auth.currentUser;

  if (!user) {
    alert('Palun logi sisse enne broneerimist.');
    return;
  }

  try {
    // Step 1: Save address to Firestore
    await saveAddressToFirestore(user.uid);

    // Prepare request payload
    const payload = {
      address: address.value,   // Address data
      cart,                    // Include cart data here
    };

    // Step 2: Send email
    const response = await fetch('http://localhost:5000/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${await user.getIdToken()}`,
      },
      body: JSON.stringify({
        address: address.value, // Include address in the request body
      }),
    });

    if (response.ok) {
      const data = await response.json();
      alert('Email sent successfully!');
      console.log('Response:', data);
      closePopup();

      // Navigate to confirmation page
      router.push({ name: 'BronKinnitus' });
    } else {
      const errorData = await response.json();
      alert(`Failed to send email: ${errorData.message}`);
    }
  } catch (error) {
    console.error('Error processing booking:', error);
    alert('An error occurred while processing your booking.');
  }
};


// Method to save address to Firestore
const saveAddressToFirestore = async (userId) => {
  try {
    // Create a document in a 'bookings' collection with the user's ID
    const bookingRef = doc(db, 'bookings', userId);
    await setDoc(bookingRef, {
      ...address.value,
      createdAt: new Date(), // Optional: add timestamp
      userId: userId
    });
    console.log('Address saved successfully');
  } catch (error) {
    console.error('Error saving address:', error);
    throw error; // Re-throw to be caught by parent try-catch
  }
};

// Existing validation and popup methods remain the same
const validateAddressFields = () => {
  const requiredFields = ['county', 'city', 'postcode', 'street', 'buildingNumber', 'phoneNumber'];
  return requiredFields.every(field => address.value[field].trim() !== '');
};

const openPopup = () => {
  if (!isLoggedIn.value) {
    alert('Palun logi sisse enne broneerimist.');
    // Redirect to login page if not logged in
    router.push({ name: 'login' });
    return;
  }
  isPopupVisible.value = true;
};

const closePopup = () => {
  isPopupVisible.value = false;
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
        <input id="county" type="text" v-model="address.county" placeholder="Sisesta maakond" />
      </div>
      <div class="input-group">
        <label for="city">Linn</label>
        <input id="city" type="text" v-model="address.city" placeholder="Sisesta linn" />
      </div>
      <div class="input-group">
        <label for="postcode">Postiindeks</label>
        <input id="postcode" type="text" v-model="address.postcode" placeholder="Sisesta postiindeks" />
      </div>
      <div class="input-group">
        <label for="street">Tänav</label>
        <input id="street" type="text" v-model="address.street" placeholder="Sisesta tänav" />
      </div>
      <div class="input-group">
        <label for="buildingNumber">Maja number</label>
        <input id="buildingNumber" type="text" v-model="address.buildingNumber" placeholder="Sisesta maja number" />
      </div>
      <div class="input-group">
        <label for="phoneNumber">Telefoninumber</label>
        <input id="phoneNumber" type="text" v-model="address.phoneNumber" placeholder="Sisesta telefoninumber" />
      </div>
      <div class="input-group">
        <label for="additionalInfo">Lisa informatsioon</label>
        <input id="additionalInfo" v-model="address.additionalInfo"
          placeholder="Lisa täpsemaid juhiseid või informatsiooni" rows="3"></input>
      </div>

      <div class="popup-actions">
        <button @click="closePopup" class="close-btn">Sulge</button>
        <button @click="sendEmailAndSaveAddress" id="sendEmailButton" class="Broneeri">
          Broneeri
        </button>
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
  border-color: rgb(62, 68, 70) !important;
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

.Broneeri,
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

.Broneeri {
  cursor: pointer;
  text-decoration: none;
  background: #1C5E3B;
}

.Broneeri:hover {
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