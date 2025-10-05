/// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '@/services/auth'

// ✅ Páginas públicas y privadas existentes
import Home from '@/paginas/home.vue'
import Inventario from '@/paginas/inventario.vue'
import Reportes from '@/paginas/Reportes.vue'
import Login from '@/paginas/login.vue'
import Register from '@/paginas/register.vue'
import Carrito from '@/paginas/carrito.vue'
import Acerca from '@/paginas/acerca.vue'
import Privado from '@/paginas/privado.vue'
import Perfil from '@/paginas/perfil.vue'
import Terminos from "@/paginas/Terminos.vue"

// ✅ Páginas del administrador
const AdminHome = () => import('@/paginas/Admin/AdminLogin.vue')
const AdminProductos = () => import('@/paginas/Admin/Productos.vue')
const AdminBodegas = () => import('@/paginas/Admin/Bodegas.vue')
const AdminLogin = () => import('@/paginas/Admin/AdminLogin.vue')
const ProductDetail = () => import('@/paginas/producto-detalle.vue')

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL || '/'),
  routes: [
    // 🌐 Rutas públicas y de usuario
    { path: '/', name: 'home', component: Home },
    { path: '/inventario', name: 'inventario', component: Inventario, meta: { requiresAuth: true } },
    { path: '/reportes', name: 'reportes', component: Reportes, meta: { requiresAuth: true } },
    { path: '/login', name: 'login', component: Login },
    { path: '/register', name: 'register', component: Register },
    { path: '/privado', name: 'privado', component: Privado, meta: { requiresAuth: true } },
    { path: '/perfil', name: 'perfil', component: Perfil, meta: { requiresAuth: true } },
    { path: '/carrito', name: 'carrito', component: Carrito },
    { path: '/acerca', name: 'acerca', component: Acerca },
    { path: '/terminos', name: 'terminos', component: Terminos },
    { path: '/productos/:id', name: 'product-detail', component: ProductDetail },

    // 🔒 Rutas del panel de administración
    { path: '/admin/login', name: 'admin-login', component: AdminLogin },

    {
      path: '/admin',
      name: 'admin-home',
      component: AdminHome,
      meta: { requiresAdmin: true }
    },
    {
      path: '/admin/productos',
      name: 'admin-productos',
      component: AdminProductos,
      meta: { requiresAdmin: true }
    },
    {
      path: '/admin/bodegas',
      name: 'admin-bodegas',
      component: AdminBodegas,
      meta: { requiresAdmin: true }
    },

    // 🚧 Ruta por defecto
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

// ✅ Middleware global de autenticación
router.beforeEach((to) => {
  const auth = useAuth()

  // 🔹 Si la ruta es del panel admin → verificar login del admin
  if (to.meta?.requiresAdmin) {
    const adminToken = localStorage.getItem('admin_token')
    if (!adminToken) {
      return { name: 'admin-login', query: { redirect: to.fullPath } }
    }
    return true
  }

  // 🔹 Si la ruta requiere autenticación normal
  if (to.meta?.requiresAuth) {
    try {
      if (auth?.isAuth) return true
    } catch (_) {}

    const isAuth = !!localStorage.getItem('access_token')
    if (!isAuth) {
      return { name: 'login', query: { redirect: to.fullPath } }
    }
  }

  return true
})

export default router
