import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue')
  },
  {
    path: '/list',
    name: 'DataList',
    component: () => import('../views/DataList.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
