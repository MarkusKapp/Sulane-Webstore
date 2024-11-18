<script>
import GreenButton from '@/components/GreenButton.vue';
import Modal from '@/components/Modal.vue';
import dropdown from '@/components/dropdown.vue';
import { ref } from 'vue';
import AddToCart from '@/components/AddToCart.vue';
import { useCart } from '@/components/useCart';

export default {
    name: 'teenused',
    components: {
      Modal,
      GreenButton,
      dropdown,
    },
    data() {
      return {
        boolean: true,
        isModalVisible: false,
        products: [
        { id: 1, name: "Maja koristus", price: 10 },
                { id: 2, name: "Aknapesu", price: 15 },
                { id: 3, name: "Beni koristus", price: 20 },
            ],
            object: {
                name: 'Vali teenus',
            },
            const :addToCart = (product) => {
                const currentCart = JSON.parse(sessionStorage.getItem('cart') || '[]');
                currentCart.push(product);
                sessionStorage.setItem('cart', JSON.stringify(currentCart));

                // Dispatch event to update cart count
                window.dispatchEvent(new Event('cart-updated'));
            },
            const :{ cart, removeFromCart, getTotal } = useCart(),

        };
    },
    methods: {
        methodToRunOnSelect(payload) {
            this.object = payload;
        },
      showModal() {
        this.isModalVisible = true;
      },
      closeModal() {
        this.isModalVisible = false;
      },
      handleOptionUpdate(payload) {
        this.selectedObject = payload;
    }
}
  };

</script>

<template>
    <div class="grandparent">
        <div class="parent">
            <div class="worker-info">
                <img src="..\assets\MARKUS.jpg" alt="worker" />
                <h2 class="title2">Worker McSulane</h2>
            </div>

            <div class="pulkparent">
                <div class="pikkpulk"></div>
            </div>

            <div class="content">
                <h2 class="title2">Job title</h2>
                <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                    ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in
                    reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                    pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                    culpa qui officia deserunt mollit anim id est laborum.
                </p>
            </div>

            <div class="pulkparent">
                <div class="pikkpulk"></div>
            </div>

            <div class="extras">
                <div class="stars">
                    <img class="star" src="../assets/star.svg" />
                    <img class="star" src="../assets/star.svg" />
                    <img class="star" src="../assets/star.svg" />
                    <img class="star" src="../assets/star.svg" />
                    <img class="star" src="../assets/star.svg" />
                </div>
                <p>
                    tags: Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                    minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat.
                </p>

                <!-- Cart display with CartItem component -->
                <div>

                    <div class="LisaOstukorviParent">
                        <p class="LisaOstukorvi" v-for="product in products" :key="product.id">
                            {{ product.name }} - ${{ product.price }}
                            <AddToCart @click="addToCart(product)" />
                        </p>
                        <div v-if="showPopup"
                            class="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded shadow-lg z-50 transition-all duration-300">
                            Item added to cart!
                        </div>
                        <div id="popup">
                            <Modal v-show="isModalVisible" @close="closeModal">
                                <template #header>
                                    <h2 class="title2">Broneeri</h2>
                                </template>

                                <template #body>
                                    <div class="valikud">
                                        <h2 class="title2">Vali teenus:</h2>
                                        <dropdown class="my-dropdown-toggle" :options="products" :selected="object"
                                            v-on:updateOption="methodToRunOnSelect" :placeholder="'Select an Item'"
                                            :closeOnOutsideClick="true">
                                        </dropdown>
                                        <h2 class="title2">Asukoht:</h2>
                                        <input class="vali-asukoht" v-model="asukoht" placeholder="Vali asukoht" />
                                    </div>

                                    <div class="pulkparent">
                                        <div class="pikkpulk"></div>
                                    </div>

                                    <div class="calendar">
                                        <h2 class="title2">Siia tuleb ilus kalender! W.I.P</h2>
                                    </div>

                                    <div class="pulkparent">
                                        <div class="pikkpulk"></div>
                                    </div>

                                    <div class="reviews">
                                        <div class="actual-reviews">
                                            <div class="gentleman1">
                                                <img src="../assets/stellongero.jpeg" alt="Semu">
                                                <div class="info">
                                                    <p>Koristab väga hästi!</p>
                                                    <div class="stars">
                                                        <img class="star" src="../assets/star.svg">
                                                        <img class="star" src="../assets/star.svg">
                                                        <img class="star" src="../assets/star.svg">
                                                        <img class="star" src="../assets/star.svg">
                                                        <img class="star" src="../assets/star.svg">
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </template>
                            </Modal>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.grandparent {
    padding-top: 4rem;
    padding-left: 4rem;
    padding-right: 4rem;
}
.parent {
    display: flex;
    background-color: #041824;
    border-radius: 7px;
}
.worker-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-left: 2rem;
    padding-right: 2rem;
    padding-top: 1rem;
    padding-bottom: 1rem;
    text-align: center;
}
.title2 {
    color: #62D095;
}
.worker-info img {
    width: 12rem;
    height: 16rem;
    object-fit: cover;
    border-radius: 7px;
}
.content {
    padding: 1rem;
    padding-left: 2rem;
    padding-right: 2rem;
}
.content .title2 {
    font-size: 2rem;
}
p {
    color: #F0F0F0;
    font-size: 1.1rem;

}
.pulkparent {
    display: flex;
    align-items: stretch;
    padding-top: 1rem;
    padding-bottom: 1rem;
}
.pikkpulk {
    background-color: #62D095;
    width: 4px;
    height: 100%;
    border-radius: 5px;
}
.extras {
    display: flex;
    width: 18rem;
    flex-direction: column;
    padding: 1rem;
    padding-left: 2rem;
    padding-right: 2rem;
    align-items: center;
    justify-content: space-evenly;
}
.stars {
    width: 100%;
    height: 3rem;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;
    
}
.star {
    width: 2rem;
    filter: invert(85%) sepia(15%) saturate(1308%) hue-rotate(88deg) brightness(86%) contrast(89%);
    object-fit: fill;
}
.LisaOstukorviParent {
  display: flex;
  flex-direction: column;
}
.v-enter-active,
.v-leave-active {
  transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>