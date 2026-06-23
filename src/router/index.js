import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/home.vue'
import Api from '../views/api.vue'
import Review from '../views/review.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/api', name: 'api', component: Api },
  { path: '/review', name: 'review', component: Review }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
