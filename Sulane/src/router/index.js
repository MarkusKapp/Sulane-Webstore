import { createRouter, createWebHistory } from 'vue-router'
import ostukorv from '@/views/ostukorv.vue';
import login from '@/views/login.vue';
import abi from '@/views/abi.vue'
import Avaleht from '@/views/avaleht.vue';


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'avaleht',
      component: Avaleht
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
