export type Status = 'not-started' | 'in-progress' | 'done'

export type Task = {
  id: string
  title: string
  description: string
  dueDate: string
  status: Status
  userId: string
}