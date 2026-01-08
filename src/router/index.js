import { createRouter, createWebHistory } from 'vue-router'
import EmployeeLogin from '../components/EmployeeLogin.vue'
import MenuPage from '../components/MenuPage.vue'
import ProcessMaster from '../components/ProcessMaster.vue'
import MaterialMaster from '../components/MaterialMaster.vue'
import PackageMaster  from '../components/PackageMaster.vue'

const routes = [
  {
    path: '/',
    name: 'Login',
    component: EmployeeLogin
  },
  {
    path: '/menu',
    name: 'Menu',
    component: MenuPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/processmaster',
    name: 'ProcessMaster',
    component: ProcessMaster,
    meta: { requiresAuth: true }
  },
  {
    path: '/materialmaster',
    name: 'MaterialMaster',
    component: MaterialMaster,
    meta: { requiresAuth: true }
  },
  {
    path: '/packagemaster',
    name: 'PackageMaster',
    component: PackageMaster,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 🔐 ROUTE GUARD
router.beforeEach((to, from, next) => {
  const isLogin = localStorage.getItem('isLogin') === 'true'
  const isLocalhost =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1'

  if (to.meta.requiresAuth && !isLogin && !isLocalhost) {
    next({ name: 'Login' }) // ❌ ไม่ผ่าน → กลับหน้า Login
  } else {
    next() // ✅ ผ่าน
  }
})

export default router
