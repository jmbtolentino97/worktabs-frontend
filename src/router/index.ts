import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/layouts/AppLayout.vue'
import LoginPage from '@/pages/LoginPage.vue'
import DashboardPage from '@/pages/DashboardPage.vue'
import ScreenshotsPage from '@/pages/ScreenshotsPage.vue'
import ReportsPage from '@/pages/ReportsPage.vue'
import TimesheetsPage from '@/pages/TimesheetsPage.vue'
import ManagePage from '@/pages/ManagePage.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    children: [
      { path: 'login', name: 'Login', component: LoginPage },
      { path: 'dashboard', name: 'Dashboard', component: DashboardPage },
      { path: 'screenshots', name: 'Screenshots', component: ScreenshotsPage },
      { path: 'reports', name: 'Reports', component: ReportsPage },
      { path: 'timesheets', name: 'Timesheets', component: TimesheetsPage },
      { path: 'manage', name: 'Manage', component: ManagePage },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})
export default router
