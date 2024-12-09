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
import { ref, onMounted } from 'vue';
import { getFirestore, collection, getDocs } from "firebase/firestore";

export default {
    name: 'teenused',
    components: {
        Modal,
        GreenButton,
        dropdown,
        AddToCart,
        Workerinfo,
        WorkerContent,
        WorkerExtras,
        WorkerFull
    },
    data() {
        return {
            isModalVisible: false,
            object: {
                name: 'Vali teenus',
            },
            showPopup: false,
        };
    },
    setup() {
        const cleaningProviders = ref([]);
        const db = getFirestore();
        const { cart, removeFromCart, getTotal } = useCart();

        // Fetch data from Firestore in onMounted lifecycle hook
        onMounted(async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "cleaningProviders"));
                cleaningProviders.value = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data(),
                }));
            } catch (error) {
                console.error("Error fetching cleaning providers:", error);
            }
        });

        // Return variables for use in the template
        return { cleaningProviders, cart, removeFromCart, getTotal };
    },
};
</script>

<template>
    <div v-for="provider in cleaningProviders">
        <WorkerFull
            :key="provider.id"
            :worker_name="provider.providerName"
            :worker_picture="'Sulane/src/assets/MARKUS.jpg'"
            :worker_title="provider.providerTitle"
            :worker_description="provider.providerIntroduction"
            :rating="provider.reviewScore"
            :tags="provider.providerTags"
            :serviceID="provider.serviceID"
            :servicePrice="provider.servicePrice"
            :serviceSubtype="provider.serviceSubtype"
            :reviewA="provider.reviewA"
            :reviewB="provider.reviewB"
            :reviewC="provider.reviewC"
            :lisainfo="provider.lisainfo"
        />
    </div>
</template>

<style scoped>
</style>
