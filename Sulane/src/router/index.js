import { createRouter, createWebHistory } from 'vue-router'
import avaleht from '../views/avaleht.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'avaleht',
      component: avaleht
    },
  ]
})

export default router
