// src/stores/taskStore.ts
import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { useAuthStore } from './authStore'
import { uid } from 'quasar'
import type { Status, Task } from '@/types'
import { getTasksForUser, saveTasksForUser } from '@/services/taskService'

export const useTaskStore = defineStore('task', () => {
  const authStore = useAuthStore()
  const tasks = ref<Task[]>([])

  const loadTasks = () => {
    if (authStore.user?.email) {
      tasks.value = getTasksForUser(authStore.user.email)
    }
  }

  const addTask = (task: Omit<Task, 'id' | 'userId'>) => {
    if (!authStore.user) return

    const newTask: Task = {
      ...task,
      id: uid(),
      userId: authStore.user.email
    }

    tasks.value.push(newTask)
    saveTasksForUser(authStore.user.email, tasks.value)
  }

  const updateTask = (taskId: string, updates: Partial<Omit<Task, 'id' | 'userId'>>) => {
    const index = tasks.value.findIndex(t => t.id === taskId)
    if (index !== -1) {
      tasks.value[index] = {
        ...tasks.value[index],
        ...updates
      }
      if (authStore.user?.email) {
        saveTasksForUser(authStore.user.email, tasks.value)
      }
    }
  }

  const updateTaskStatus = (taskId: string, newStatus: Status) => {
    const task = tasks.value.find(t => t.id === taskId)
    if (task) {
      task.status = newStatus
      saveTasksForUser(authStore.user!.email, tasks.value)
    }
  }

  const getUserTasks = computed(() => {
    if (!authStore.user) return []
    return tasks.value.filter(t => t.userId === authStore.user?.email)
  })

  watch(tasks, () => {
    if (authStore.user?.email) {
      saveTasksForUser(authStore.user.email, tasks.value)
    }
  }, { deep: true })

  return { tasks, loadTasks, addTask, updateTask, updateTaskStatus, getUserTasks }
})
