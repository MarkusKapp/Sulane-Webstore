import { createRouter, createWebHistory } from 'vue-router'
import avaleht from '@/components/toootsijale_toopakkujale.vue'
import ostukorv from "@/views/ostukorv.vue";
import abi from "@/views/abi.vue";
import login from "@/views/login.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'avaleht',
      component: avaleht
    },
    {
      path: '/ostukorv',
      name: 'ostukorv',
      component: ostukorv
    },
    {
      path: '/login',
      name: 'login',
      component: login
    },
    {
      path: '/abi',
      name: 'abi',
      component: abi
    },

  ]
})

export default router
