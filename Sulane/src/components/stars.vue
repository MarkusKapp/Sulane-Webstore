<template>
    <div class="rating">
        <svg
            v-for="(star, index) in starRatings"
            :key="index"
            class="star"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            :fill="star === 'filled' ? '#62D095' : 'none'"
            stroke="#62D095"
            stroke-width="2"
        >
            <path
                d="M12 .587l3.668 7.431L24 9.748l-6 5.853 1.416 8.243L12 18.896l-7.416 3.948L6 15.601 0 9.748l8.332-1.73L12 .587z"
            />
        </svg>
    </div>
</template>

<script>
export default {
    props: {
        rating: {
            type: String,
            required: true,
        },
    },
    computed: {
        starRatings() {
            // Round the rating up to fill full stars.
            const filledStars = Math.ceil(parseFloat(this.rating));
            return Array(5)
                .fill()
                .map((_, index) => (index < filledStars ? 'filled' : 'empty'));
        },
    },
};
</script>

<style scoped>
.rating {
    display: flex;
    gap: 0.75rem;
}

.star {
    width: 2rem;
    height: 2rem;
}
</style>
