<script>
import GreenButton from '@/components/GreenButton.vue';
import Modal from '@/components/Modal.vue';
import dropdown from '@/components/dropdown.vue';
import AddToCart from '@/components/AddToCart.vue';
import { useCart } from '@/components/useCart';
import Workerinfo from '@/components/Workerinfo.vue';
import WorkerContent from '@/components/WorkerContent.vue';
import WorkerExtras from '@/components/WorkerExtras.vue';
import WorkerFull from '@/components/WorkerFull.vue';

export default {
    name: 'teenused',
    components: {
        Modal,
        GreenButton,
        dropdown,
        AddToCart, // Make sure you add this component here
        Workerinfo,
        WorkerContent,
        WorkerExtras,
        WorkerFull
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
            showPopup: false,


        };
    },
    methods: {
        methodToRunOnSelect(product) {
            this.object = product;
        },
        showModal() {
            this.isModalVisible = true;
        },
        closeModal() {
            this.isModalVisible = false;
        },
        handleOptionUpdate(product) {
            this.selectedObject = product;
        },
    },
    setup() {
        const { cart, removeFromCart, getTotal } = useCart();
        return { cart, removeFromCart, getTotal };
    },
};
</script>

<template>
    <div class="grandparent">
        <div class="parent">
            <div class="worker-info">
                <img src="..\assets\MARKUS.jpg" alt="worker" />
                <h2 class="title2">Worker McSulane</h2>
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

                <div id="popup">
                    <Modal v-show="isModalVisible" @close="closeModal">
                        <template #header>
                            <h2 class="title2">Broneeri</h2>
                        </template>

                        <template #body>
                            <div class="valikud">
                                <h2 class="title2">Vali teenus:</h2>
                                <dropdown :options="products" :selected="object">
                                </dropdown>
                                <div>
                                    <h2 v-show="showPopup" v-on:updateOption="methodToRunOnSelect"> asdadasdasdasda</h2>
                                </div>
                            </div>

                            <div class="calendar">
                                <h2 class="title2">Siia tuleb ilus kalender! W.I.P</h2>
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
                                            <p>wtf mina ju</p>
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
            </div>
        </div>
    </div>
    <div>
        <WorkerFull
  :worker_name="'Bigboy Sulane'"
  :worker_picture="'../assets/stellongero.jpeg'"
  :worker_title="'✨ Puhtus ja kord Sinu kodus – Sulase hoolitseva käe all! ✨'"
  :worker_description="'Unista kodust, mis särab nagu uus, ja lase Sulane need unistused teoks teha! ...'"
  :rating="'4'"
  :tags="'Märksõnad: kodukoristus, professionaalne koristusteenus, ...'"
/>
    </div>
</template>

<style scoped>
.lolmao {
    display: flex;
    background-color: #041824;
    border-radius: 7px;
}

.grandparent {
    padding-top: 4rem;
    padding-left: 4rem;
    padding-right: 4rem;
}

@media (max-width: 1000px) {
    .grandparent {
        padding-top: 2rem;
        padding-left: 2rem;
        padding-right: 2rem;
    }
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

@media (max-width: 1000px) {
    .worker-info {
        min-height: 20rem;
    }
}

.content {
    padding: 1rem;
    padding-left: 2rem;
    padding-right: 2rem;
    text-align: justify;
    text-justify: inter-word;
    position: relative;
}

.content::after,
.content::before {
    content: "";
    position: absolute;
    top: 1rem;
    height: 90%;
    width: 4px;
    background-color: #62D095;
    border-radius: 7px;
}

.content::before {
    left: 0;
}

.content::after {
    right: 0;
}

.content .title2 {
    font-size: 2rem;
}

@media (max-width: 1000px) {

    .content::after,
    .content::before {
        width: 0;
    }

    .content {
        border-bottom: 4px solid #62D095;
        border-top: 4px solid #62D095;
    }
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
    text-align: justify;
    text-justify: inter-word;
}

.tags {
    padding: 1rem;
}

.stars {
    width: 100%;
    height: 3rem;
    display: flex;
    flex-direction: row;
    justify-content: flex-start;

}

@media (max-width: 1000px) {
    .extras .star {
        padding-left: 1rem;
        padding-right: 1rem;
    }

    .extras .stars {
        justify-content: center;
    }
}

.star {
    width: 2rem;
    filter: invert(85%) sepia(15%) saturate(1308%) hue-rotate(88deg) brightness(86%) contrast(89%);
    object-fit: fill;
}

.LisaOstukorviParent {
    font-family: "Maven Pro";
    font-size: 28px;
    font-weight: 400;
    color: #F0F0F0;
    font-size: 1.1rem;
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

.info p {
    max-width: 15rem;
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
    position: relative;
    min-height: 20rem;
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


.actual-reviews {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-left: 1rem;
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

.v-enter-active,
.v-leave-active {

    transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
    opacity: 0;
}

.PopupAddedToCart {
    color: #62D095;
    transition: 0.4s;
}

@media (max-width: 1000px) {
    .pikkpulk {
        height: 4px;
        width: 100%;
    }

    .pulkparent {
        padding-top: 0rem;
        padding-bottom: 0rem;
        padding-left: 1rem;
        padding-right: 1rem;
    }

    .extras {
        width: 80%;
        padding-left: 1rem;
        padding-right: 1rem;
    }

    .parent {
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
    }

    .worker-info {
        border-bottom: #62D095;
        height: 4px;

    }
}
</style>