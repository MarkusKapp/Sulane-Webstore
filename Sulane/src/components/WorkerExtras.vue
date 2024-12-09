<script>
import Modal from './Modal.vue';
import stars from './stars.vue';
import dropdown from './dropdown.vue';
import GreenButton from './GreenButton.vue';
export default {
    name: "WorkerExtras",
    components: {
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
        }
    },
    methods: {
        methodToRunOnSelect(product) {
            this.object = product;
        },
        handleOptionUpdate(product) {
            this.selectedObject = product;
        },
        showModal() {
            console.log("Button clicked, showModal called")
            this.isModalVisible = true;
        },
        closeModal() {
            console.log("Button clicked, closeModal called")
            this.isModalVisible = false;
        }
    }
};
</script>
<template>
    <div class="parent">
        <div class="star">
            <stars :rating="rating" />
        </div>
        <p class="tags">{{ tags }}</p>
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
                    <GreenButton label="Broneeri" to="/ostukorv" />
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

.reviews {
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