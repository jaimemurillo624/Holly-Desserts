import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/HomeView.vue'),
    meta: { title: 'Inicio – Holly Desserts' }
  },
  {
    path: '/productos',
    name: 'Productos',
    component: () => import('@/views/ProductosView.vue'),
    meta: { title: 'Productos – Holly Desserts' }
  },
  {
    path: '/nosotros',
    name: 'Nosotros',
    component: () => import('@/views/NosotrosView.vue'),
    meta: { title: 'Nosotros – Holly Desserts' }
  },
  {
    path: '/contacto',
    name: 'Contacto',
    component: () => import('@/views/ContactoView.vue'),
    meta: { title: 'Contacto – Holly Desserts' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title || 'Holly Desserts'
})

export default router