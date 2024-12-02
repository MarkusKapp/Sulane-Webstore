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
            console.log("Button clicked, showModal called")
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
    <div class="wrapper"></div>
    <div>
        <WorkerFull
  :worker_name="'Bigboy Sulane'"
  :worker_picture="'Sulane\src\assets\MARKUS.jpg'"
  :worker_title="'✨ Puhtus ja kord Sinu kodus – Sulase hoolitseva käe all! ✨'"
  :worker_description="'Unista kodust, mis särab nagu uus, ja lase Sulane need unistused teoks teha! Professionaalne ja usaldusväärne kodukoristus tagab, et iga nurk saab hoolikalt puhtaks. Säästa aega ja naudi muretut meelerahu – Sulane toob Sinu koju värskuse ja korra, mida oled oodanud.'"
  :rating="'4'"
  :tags="'Märksõnad: kodukoristus, professionaalne koristusteenus, sügavpuhastus, iganädalane koristus, särav kodu, vaba aeg, hoolduskoristus, kodu puhtus, koristusabi, kvaliteetne teenus'"
/>
    </div>
</template>

<style scoped>
</style>