import type { Task } from "@/types"

// src/services/taskService.ts
const TASKS_PREFIX = 'tasks_'

export const getTasksForUser = (userId: string): Task[] => {
  const raw = localStorage.getItem(`${TASKS_PREFIX}${userId}`)
  return raw ? JSON.parse(raw) : []
}

export const saveTasksForUser = (userId: string, tasks: Task[]) => {
  localStorage.setItem(`${TASKS_PREFIX}${userId}`, JSON.stringify(tasks))
}
