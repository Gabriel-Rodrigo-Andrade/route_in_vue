import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { isAuthenticated } from '../auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Home - Routes in Vue' },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: { title: 'About - Routes in Vue' },
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
      meta: { title: 'Dashboard - Routes in Vue', requiresAuth: true },
    },
    {
      path: '/produto/:id',
      name: 'product',
      component: () => import('../views/ProductView.vue'),
      meta: { title: 'Produto - Routes in Vue' },
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue'),
      meta: { title: 'Login - Routes in Vue' },
    },
  ],
})

router.beforeEach((to, from, next) => {
  const defaultTitle = 'Routes in Vue' // fallback
  const title = to.meta && to.meta.title ? to.meta.title : defaultTitle
  if (typeof document !== 'undefined') {
    document.title = title
  }

  const requiresAuth = to.matched.some((record) => record.meta && record.meta.requiresAuth)
  if (requiresAuth && !isAuthenticated()) {
    next({ name: 'login', query: { redirect: to.fullPath } })
    return
  }

  next()
})

export default router
