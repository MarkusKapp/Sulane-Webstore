<script>
export default {
    name: "WorkerContent",
    props: {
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
};
</script>
<template>
    <div class="parent">
        <h2> {{ worker_title }}</h2>
        <p> {{ worker_description }}</p>
    </div>
</template>
<style scoped>
h2 {
    color: #62D095;
}

.parent {
    display: flex;
    flex-direction: column;
    padding: 1rem;
    padding-left: 2rem;
    padding-right: 2rem;
    text-align: justify;
    text-justify: inter-word;
    position: relative;
}

p {
    color: #F0F0F0;
    font-size: 1.1rem;
}
.parent {
    padding: 1rem;
    padding-left: 2rem;
    padding-right: 2rem;
    text-align: justify;
    text-justify: inter-word;
    position: relative;
}

.parent:after, .parent::before {
    content: "";
    position: absolute;
    top: 1rem;
    height: 90%;
    width: 4px;
    background-color: #62D095;
    border-radius: 7px;
}

.parent::before {
    left: 0;
}

.parent::after {
    right: 0;
}

.parent .title2 {
    font-size: 2rem;
}

@media (max-width: 1000px) {
    .parent::after, .parent::before {
        width: 0;
    }

    .parent {
        border-bottom: 4px solid #62D095;
        border-top: 4px solid #62D095;
    }
}
</style>