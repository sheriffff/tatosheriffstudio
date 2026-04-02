import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/obra', name: 'work', component: () => import('../views/WorkView.vue') },
    { path: '/exposiciones', name: 'exhibitions', component: () => import('../views/ExhibitionsView.vue') },
    { path: '/sobre-mi', name: 'about', component: () => import('../views/AboutView.vue') },
    { path: '/contacto', name: 'contact', component: () => import('../views/ContactView.vue') },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
