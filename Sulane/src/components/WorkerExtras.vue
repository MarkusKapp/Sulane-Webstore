<script>
import stars from './stars.vue';
export default {
    name: "WorkerExtras",
    components: {
        stars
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
    },
    data() {
        return {
            isModalVisible: false,
        }
    },
    methods: {
        showModal() {
            this.isModalVisible = true;
        },
        closeModal() {
            this.isModalVisible = true;
        }
    }
};
</script>
<template>
    <div class="parent">
        <stars :rating="rating"/>
        <p class="tags">{{ tags }}</p>
        <button type="button" class="btn" @click="showModal">
            Broneeri
        </button>
    </div>
</template>
<style scoped>
.parent {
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
.star {
    width: 2rem;
    filter: invert(85%) sepia(15%) saturate(1308%) hue-rotate(88deg) brightness(86%) contrast(89%);
    object-fit: fill;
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
</style>