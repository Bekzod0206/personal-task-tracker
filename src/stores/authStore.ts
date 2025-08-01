// src/stores/authStore.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useTaskStore } from './taskStore'

const STORAGE_KEY = 'task_user'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<{ name: string; email: string } | null>(null)

  const login = (name: string, email: string) => {
    user.value = { name, email }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user.value))
  }

  const logout = () => {
    user.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  const isAuthenticated = () => !!user.value

  const loadUserFromStorage = () => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      user.value = JSON.parse(raw)
      useTaskStore().loadTasks()
    }
  }

  return {
    user,
    login,
    logout,
    isAuthenticated,
    loadUserFromStorage
  }
})
