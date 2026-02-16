<script>
    export default {
    name: "WorkerInfo",
    props: {
      worker_name: {
        type: String,
        required: true,
      },
      worker_picture: {
        type: String,
        required: true,
      },
    },
    };
</script>
<template>
    <div class="parent">
        <div class="kena_pilt">
            <img :src="worker_picture" alt="worker" />
        </div>
        <div class="nimi">
            <h2> {{ worker_name }}</h2>
        </div>
    </div>
</template>
<style scoped>
.parent {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-left: 2rem;
    padding-right: 2rem;
    padding-top: 1rem;
    padding-bottom: 1rem;
    text-align: center;
    min-width: 15rem;
}
.kena_pilt img {
    caret-color: transparent;
    width: 12rem;
    height: 16rem;
    object-fit: cover;
    border-radius: 7px;
}

h2 {
    color: #62D095;
}
@media (max-width: 1000px) {
    .parent {
        min-height: 20rem;
    }
}
</style>