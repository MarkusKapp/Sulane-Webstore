import { createRouter, createWebHistory } from 'vue-router'
import ostukorv from '@/views/ostukorv.vue';
import login from '@/views/login.vue';
import abi from '@/views/abi.vue'
import avaleht from '@/views/avaleht.vue';
import teenused from '@/views/teenused.vue';
import BroneeriKinnitus from '@/views/BronKinnitatud.vue';


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/BroneeringuKinnitus",
      name: "BronKinnitus",
      component: BroneeriKinnitus
    },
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
    {
      path: '/teenused',
      name: 'teenused',
      component: teenused
    },
  ]
})

export default router
