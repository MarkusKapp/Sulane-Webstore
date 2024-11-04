import { createRouter, createWebHistory } from 'vue-router'
import avaleht from '@/components/toootsijale_toopakkujale.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'avaleht',
      component: avaleht
    }
  ]
})

export default router
