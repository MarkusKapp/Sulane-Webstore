<script>
import Workerinfo from './Workerinfo.vue';
import WorkerContent from './WorkerContent.vue';
import WorkerExtras from './WorkerExtras.vue';
import dropdown from './dropdown.vue';
import Modal from './Modal.vue';
import AddToCart from '@/components/AddToCart.vue';
import { useCart } from '@/components/useCart';
import GreenButton from './GreenButton.vue';
export default {
    name: "WorkerFull",
    components: {
        Workerinfo,
        WorkerContent,
        WorkerExtras,
        Modal,
        dropdown,
        GreenButton
    },
    props: {
        worker_name: {
            type: String,
            required: true,
        },
        worker_picture: {
            type: String,
            required: true,
        },
        worker_title: {
            type: String,
            required: true,
        },
        worker_description: {
            type: String,
            required: true,
        },
        rating: {
            type: String,
            required: true,
        },
        tags: {
            type: String,
            required: true,
        },


    },
    data() {
        return {
            isModalVisible: false,
        }
    },
};
</script>
<template>
    <div class="grandparent">
        <div class="frame">
            <Workerinfo :worker_name="worker_name" :worker_picture="worker_picture" />
            <WorkerContent :worker_title="worker_title" :worker_description="worker_description" />
            <WorkerExtras :rating="rating" :tags="tags" />
        </div>
        <div class="popup">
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
                                    <stars :rating="5" />
                                </div>
                            </div>
                        </div>

                        <div class="actual-reviews">
                            <div class="gentleman1">
                                <img src="../assets/MARKUS.jpg" alt="Semu">
                                <div class="info">
                                    <p>wtf mina ju</p>
                                    <stars :rating="5" />
                                </div>
                            </div>
                        </div>

                        <div class="actual-reviews">
                            <div class="gentleman1">
                                <img src="../assets/KERT.jpg" alt="Semu">
                                <div class="info">
                                    <p>very cool very niice</p>
                                    <stars :rating="5" />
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
</template>
<style scoped>
.grandparent {
    padding-top: 4rem;
    padding-left: 4rem;
    padding-right: 4rem;
}

.frame {
    display: flex;
    background-color: #041824;
    border-radius: 7px;
}

@media (max-width: 1000px) {
    .grandparent {
        padding-top: 2rem;
        padding-left: 2rem;
        padding-right: 2rem;
    }
}
</style>