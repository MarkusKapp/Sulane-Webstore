<script>
import Modal from './Modal.vue';
import stars from './stars.vue';
import dropdown from './dropdown.vue';
import GreenButton from './GreenButton.vue';
import VueCtkDateTimePicker from 'vue-ctk-date-time-picker';
import 'vue-ctk-date-time-picker/dist/vue-ctk-date-time-picker.css';
import { useCart } from '@/components/useCart';
export default {
    name: "WorkerExtras",
    components: {
        VueCtkDateTimePicker,
        stars,
        Modal,
        dropdown,
        GreenButton
    },
    props: {
        rating: {
            type: String,
            required: true,
        },
        tags: {
            type: String,
            required: true,
        },
        serviceID: {
            type: Array,
            required: true,
        },
        servicePrice: {
            type: Array,
            required: true,
        },
        serviceSubtype: {
            type: Array,
            required: true,
        },
        worker_name: {
            type: String,
            required: true,
        },
        reviewA: {
            type: Array,
            required: true,
        },
        reviewB: {
            type: Array,
            required: true,
        },
        reviewC: {
            type: Array,
            required: true,
        },
        lisainfo: {
            type: String,
            required: true,
        },
    },
    data() {
        return {
            showPopup: false,
            isModalVisible: false,
            products: [
                { id: this.serviceID[0], name: this.serviceSubtype[0], price: this.servicePrice[0], title: this.worker_name, rating: this.rating },
                { id: this.serviceID[1], name: this.serviceSubtype[1], price: this.servicePrice[1], title: this.worker_name, rating: this.rating },
                { id: this.serviceID[2], name: this.serviceSubtype[2], price: this.servicePrice[2], title: this.worker_name, rating: this.rating },
            ],
            object: {
                name: 'Vali teenus',
            },
            yourValue: null
        }
    },
    methods: {
        addToCart(product) {
            const currentCart = JSON.parse(sessionStorage.getItem('cart') || '[]');
            currentCart.push(product);
            sessionStorage.setItem('cart', JSON.stringify(currentCart));
            window.dispatchEvent(new Event('cart-updated'));
            this.showPopup = true;

            // Hide the popup after a short delay
            setTimeout(() => {
                this.showPopup = false;
            }, 1000);
          },
        methodToRunOnSelect(product) {
            this.object = product;
        },
        handleOptionUpdate(product) {
            this.selectedObject = product;
        },
        sendtocart(product) {
            const selectedProduct = this.object;
    const selectedDate = this.yourValue;

    if (selectedProduct.id && selectedProduct.name && selectedProduct.price && selectedProduct.title && selectedProduct.rating && selectedDate) {
        // Create a new object containing both the product details and the selected date/time
        const productWithDate = {
            ...selectedProduct, // Spread the product object
            selectedDate, // Add the selected date/time
        };

        // Send the combined object to the cart
        this.addToCart(productWithDate);
    } else {
        alert('Please select a valid service and a date.');
    }
        },
        methodToHandleUpdateOption(selectedProduct) {
    // Handle the selected product
    console.log('Selected Product:', selectedProduct);
  },
        showModal() {
            console.log("Button clicked, showModal called")
            this.isModalVisible = true;
        },
        closeModal() {
            console.log("Button clicked, closeModal called")
            this.isModalVisible = false;
        },
        submitSelection() {
        if (!this.object || !this.yourValue) {
            alert('Please select a service and a date.');
            return;
        }
        console.log("Selected Object:", this.object);
        console.log("Selected Date:", this.yourValue);
        this.$emit('submitSelection', { selectedObject: this.object, selectedDate: this.yourValue });
        this.closeModal();
    }
},
setup() {
    const { cart, removeFromCart, getTotal } = useCart();
    return { cart, removeFromCart, getTotal };
  },
};
</script>
<template>
    <div class="parent">
        <div class="reviews">
                    <div class="actual-reviews">
                        <div class="gentleman1">
                            <img src="../assets/stellongero.jpeg" alt="Semu">
                            <div class="info">
                                <p>{{ reviewA[0] }}</p>
                                <stars :rating="reviewA[1]" />
                            </div>
                        </div>
                    </div>

                    <div class="actual-reviews">
                        <div class="gentleman1">
                            <img src="../assets/MARKUS.jpg" alt="Semu">
                            <div class="info">
                                <p>{{reviewB[0]}}</p>
                                <stars :rating="reviewB[1]" />
                            </div>
                        </div>
                    </div>

                    <div class="actual-reviews">
                        <div class="gentleman1">
                            <img src="../assets/KERT.jpg" alt="Semu">
                            <div class="info">
                                <p>{{ reviewC[0] }}</p>
                                <stars :rating="reviewC[1]" />
                            </div>
                        </div>
                    </div>

                </div>
        <button type="button" class="btn" @click="showModal">
            Broneeri
        </button>

        <Modal v-show="isModalVisible" @close="closeModal">
            <template #header>
                <h2 class="title2">Broneeri</h2>
            </template>

            <template #body>
                <div class="valikud">
                    <h2 class="title2">Vali teenus:</h2>
                    <dropdown :options="products" :selected="object" :closeOnOutsideClick="true" @updateOption="methodToRunOnSelect">
                    </dropdown>
                    <div>
                        <h2 v-show="showPopup" v-on:updateOption="methodToRunOnSelect">Lisatud ostukorvi!</h2>
                    </div>
                </div>

                <div class="calendar">
                    <h2 class="title2">Vali kuupäev ja kellaaeg.</h2>
                    <VueCtkDateTimePicker v-model="yourValue" format="DD.MM.YYYY hh:mm a" label="Vali kuupäev ja kellaaeg" minute-interval="15" color="#1C5E3B"
                    button-color="#62D095" no-header="False" no-button-now="True" noClearButton="True" dark="True" first-day-of-week="1"/>
                </div>

                <div class="reviews">
                    <div class="actual-reviews">
                        <div class="gentleman1">
                            <img src="../assets/stellongero.jpeg" alt="Semu">
                            <div class="info">
                                <p>{{ reviewA[0] }}</p>
                                <stars :rating="reviewA[1]" />
                            </div>
                        </div>
                    </div>

                    <div class="actual-reviews">
                        <div class="gentleman1">
                            <img src="../assets/MARKUS.jpg" alt="Semu">
                            <div class="info">
                                <p>{{reviewB[0]}}</p>
                                <stars :rating="reviewB[1]" />
                            </div>
                        </div>
                    </div>

                    <div class="actual-reviews">
                        <div class="gentleman1">
                            <img src="../assets/KERT.jpg" alt="Semu">
                            <div class="info">
                                <p>{{ reviewC[0] }}</p>
                                <stars :rating="reviewC[1]" />
                            </div>
                        </div>
                    </div>
                    <button class="btn" :selected="object" @click="sendtocart">Broneeri</button>
                </div>
            </template>

            <template #footer>
                <p>{{lisainfo}}</p>
            </template>
        </Modal>
    </div>
</template>

<style scoped>
.parent {
    display: flex;
    width: 20rem;
    flex-direction: column;
    padding: 1rem;
    padding-left: 2rem;
    padding-right: 2rem;
    align-items: space-between;
    justify-content: space-between;
    text-align: justify;
    text-justify: inter-word;
}

.tags {
    padding: 1rem;
}

p {
    font-size: 1.1rem;
}

.btn {
    background-color: #1C5E3B;
    color: white;
    border: none;
    padding: 15px 25px;
    border-radius: 10px;
    font-size: 16px;
    cursor: pointer;
    text-decoration: none;
    font-family: "Maven Pro" sans-serif;
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
}

.btn:hover {
    background-color: #218838;
    transition: 0.4s;
}

.star {
    display: flex;
    justify-content: space-around;
}

.title2 {
    color: #62D095;
}

.calendar {
    padding-left: 1rem;
    padding-right: 1rem;
    position: relative;
    min-height: 20rem;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.calendar p {
    color: black;
}

.calendar::after,
.calendar::before {
    content: "";
    position: absolute;
    top: 1rem;
    height: 90%;
    width: 4px;
    background-color: #62D095;
    border-radius: 7px;
}

.calendar::before {
    left: 0;
}

.calendar::after {
    right: 0;
}

@media (max-width: 1000px) {

    .calendar::after,
    .calendar::before {
        width: 0;
    }

    .calendar {
        border-bottom: 4px solid #62D095;
        border-top: 4px solid #62D095;
        max-height: 15rem;
        min-height: 10rem;
    }

    .reviews {
        min-height: 20rem;
    }
}

.valikud {
    padding-left: 1rem;
    padding-right: 1rem;
    min-height: 13rem;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.reviews {
    gap: 15px;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items: center;
}

.reviews p {
    margin-top: 0rem;
    margin-bottom: 0.3rem;
    margin-left: 0.2rem;
    font-size: large;
}

.actual-reviews {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-left: 1rem;
}

.gentleman1 {
    caret-color: transparent;
    object-fit: cover;
    border-radius: 7px;
    display: flex;
    justify-content: center;
}

.gentleman1 img {
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 4rem;
}

.info {
    display: flex;
    flex-direction: column;
    align-items: left;
    padding-left: 0.5rem;
}

.info p {
    max-width: 15rem;
}
</style>