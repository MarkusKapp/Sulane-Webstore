<script>
import Workerinfo from './Workerinfo.vue';
import WorkerContent from './WorkerContent.vue';
import WorkerExtras from './WorkerExtras.vue';
export default {
    name: "WorkerFull",
    components: {
        Workerinfo,
        WorkerContent,
        WorkerExtras,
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
};
</script>
<template>
    <div class="grandparent">
        <div class="frame">
            <Workerinfo :worker_name="worker_name" :worker_picture="worker_picture" />
            <WorkerContent :worker_title="worker_title" :worker_description="worker_description" />
            <WorkerExtras :rating="rating" :tags="tags" />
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
    min-height: 20rem;
    max-height: 30rem;
    justify-content: space-evenly;
}


@media (max-width: 1000px) {
    .grandparent {
        padding-top: 2rem;
        padding-left: 2rem;
        padding-right: 2rem;
    }

    .frame {
        max-height: 200rem;
        flex-direction: column;
        align-items: center;
    }
}
</style>