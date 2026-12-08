import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import DishList from '../views/DishList.vue'
import Cart from '../views/Cart.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/dish', component: DishList },
  { path: '/cart', component: Cart }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router