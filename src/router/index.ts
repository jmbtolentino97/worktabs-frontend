import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import Layout from '@/layouts/AppLayout.vue'
import LoginPage from '@/pages/LoginPage.vue'
import DashboardPage from '@/pages/DashboardPage.vue'
import ScreenshotsPage from '@/pages/ScreenshotsPage.vue'
import ReportsPage from '@/pages/ReportsPage.vue'
import TimesheetsPage from '@/pages/TimesheetsPage.vue'
import ManagePage from '@/pages/ManagePage.vue'
import { get } from '@/services/api/user'
import { useToast } from 'vue-toastification'

const routes = [
  {
    path: '/',
    redirect: '/login',
    component: Layout,
    beforeEnter: async (_to, _from, next) => {
      const toast = useToast()
      const toastId = toast.info('Loading...', {
        timeout: 0,
        closeButton: false,
        closeOnClick: false,
      })
      try {
        await get()
        next()
      } catch {
        next('/login')
      } finally {
        toast.dismiss(toastId)
      }
    },
    children: [
      { path: 'dashboard', name: 'Dashboard', component: DashboardPage },
      { path: 'screenshots', name: 'Screenshots', component: ScreenshotsPage },
      { path: 'reports', name: 'Reports', component: ReportsPage },
      { path: 'timesheets', name: 'Timesheets', component: TimesheetsPage },
      { path: 'manage', name: 'Manage', component: ManagePage },
    ],
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginPage,
  },
] as RouteRecordRaw[]

const router = createRouter({
  history: createWebHistory(),
  routes,
})
export default router
