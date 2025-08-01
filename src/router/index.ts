import { createRouter, createWebHistory } from 'vue-router'
import TaskPage from '@/views/TaskPage.vue'
import LoginPage from '@/views/LoginPage.vue'
import MainLayout from '@/layouts/MainLayout.vue'
import { useAuthStore } from '@/stores/authStore'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
  {
    path: '/login',
    component: LoginPage
  },
  {
    path: '/',
    redirect: '/tasks',
    component: MainLayout,
    children: [
      { path: 'tasks', component: TaskPage }
    ]
  }
]
})
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  if (to.path === '/tasks' && !authStore.user) {
    next('/login')
  } else {
    next()
  }
})

export default router
