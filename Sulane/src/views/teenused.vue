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
        arrayOfObjects: [
        { id: 1, name: 'Lihtkoristus - 3 dollar' },
        { id: 2, name: 'Põhjalikum koristus - 6 dollar' },
        { id: 3, name: 'Süvakoristus - 100 dollar' }
          ],
          object: {
              name: 'Vali teenus',
            }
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
                <h2 class="title2">Luksuslik kodukoristus</h2>
                <p>
                    🌟 Puhtus, mis rõõmustab! 🌟
                    Kas igapäevased toimetused võtavad kogu aja, ja koristamine jääb viimasele kohale? Usalda meid –
                    professionaalne kodukoristusteenus aitab hoida Sinu kodu laitmatult puhtana! Olgu tegemist
                    sügavpuhastuse, iganädalase hoolduskoristuse või erilise sündmuse eelse koristusega – meie
                    hoolitseme kõige eest. Loo endale rohkem vaba aega ja naudi säravat kodu, mis on alati valmis
                    külalisi vastu võtma! Broneeri juba täna ja koge erinevust! 🧹✨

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
                <p class="tags">Märksõnad: kodukoristus, professionaalne koristusteenus, sügavpuhastus, iganädalane
                    koristus, särav kodu,
                    vaba aeg, hoolduskoristus, kodu puhtus, koristusabi, kvaliteetne teenus</p>
                <button type="button" class="btn" @click="showModal">
                    Broneeri
                </button>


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
    <div id="popup">
        <Modal v-show="isModalVisible" @close="closeModal">
            <template #header>
                <h2 class="title2">Broneeri</h2>
            </template>

            <template #body>
                <div class="valikud">
                    <h2 class="title2">Vali teenus:</h2>
                    <dropdown class="my-dropdown-toggle" :options="arrayOfObjects" :selected="object"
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

                    <div class="actual-reviews">
                        <div class="gentleman1">
                            <img src="../assets/MARKUS.jpg" alt="Semu">
                            <div class="info">
                                <p>midaaaa see olen mina ju</p>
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

                    <div class="actual-reviews">
                        <div class="gentleman1">
                            <img src="../assets/KERT.jpg" alt="Semu">
                            <div class="info">
                                <p>very cool very niice</p>
                                <div class="stars">
                                    <img class="star" src="../assets/star.svg">
                                    <img class="star" src="../assets/star.svg">
                                    <img class="star" src="../assets/star.svg">
                                    <img class="star" src="../assets/star.svg">
                                    <img class="star" src="../assets/star.svg">
                                </div>
                            </div>
                        </div>
                        <GreenButton label="Broneeri" to="/ostukorv" />
                    </div>
                </div>
            </template>

            <template #footer>
                <p>Lisainfo! lisainfo? lisainfo. blablabla, lisainfo!</p>
            </template>
        </Modal>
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

.gentleman1 {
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

.info .star {
    width: 2rem;
    height: 2rem;
}

.reviews {
    padding: 1rem;
}

.reviews p {
    margin-top: 0rem;
    margin-bottom: 0.3rem;
    margin-left: 0.2rem;
    font-size: large;
}

.calendar {
    padding-left: 1rem;
    padding-right: 1rem;
}

.valikud {
    padding-left: 1rem;
    padding-right: 1rem;
}

.vali-asukoht {
    border-radius: 5px;
    background: #F0F0F0;
    font-family: "Maven Pro";
    height: 2rem;
    width: 14.5rem;
    font-size: 1rem;
}

.actual-reviews {
    display: flex;
    flex-direction: column;
    align-items: center;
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

</style>