<script setup lang="ts">
import { useTaskStore } from '@/stores/taskStore'
import type { Status, Task } from '@/types'
import { computed, ref } from 'vue'
import { VueDraggableNext } from 'vue-draggable-next'
import TaskCard from '@/components/TaskCard.vue'
import { useQuasar } from 'quasar'
import TaskFormModal from '@/components/TaskFormModal.vue'
import { Dark } from 'quasar'

const isDark = computed(() => Dark.isActive)
const $q = useQuasar()
const taskStore = useTaskStore()

const statuses: Status[] = ['not-started', 'in-progress', 'done']
const sortOrder = ref<'asc' | 'desc'>('asc')
const filterStatus = ref<Status | 'all'>('all')
const showModal = ref(false)
const selectedTask = ref<Task | null>(null)

const statusLabels: Record<string, string> = {
  'not-started': 'Not Started',
  'in-progress': 'In Progress',
  'done': 'Done'
}

const itemsPerPage = 5
const pageByStatus = ref<Record<Status, number>>({
  'not-started': 1,
  'in-progress': 1,
  'done': 1
})


const sortedFilteredTasks = computed(() => {
  const map: Record<Status, Task[]> = {
    'not-started': [],
    'in-progress': [],
    'done': []
  }

  taskStore.getUserTasks.forEach(task => {
    if (filterStatus.value === 'all' || task.status === filterStatus.value) {
      map[task.status].push(task)
    }
  })

  for (const status of statuses) {
    map[status].sort((a, b) => {
      const dateA = new Date(a.dueDate).getTime()
      const dateB = new Date(b.dueDate).getTime()
      return sortOrder.value === 'asc' ? dateA - dateB : dateB - dateA
    })
  }

  return map
})


const onDrop = (status: Status, newList: Task[]) => {
  newList.forEach(task => {
    taskStore.updateTaskStatus(task.id, status)
  })
}

const openModal = (task: Task | null = null) => {
  selectedTask.value = task
  showModal.value = true
}

const paginatedTasks = computed(() => {
  const result: Record<Status, Task[]> = {
    'not-started': [],
    'in-progress': [],
    'done': []
  }

  for (const status of statuses) {
    const tasks = sortedFilteredTasks.value[status]
    const page = pageByStatus.value[status]
    const start = (page - 1) * itemsPerPage
    const end = start + itemsPerPage
    result[status] = tasks.slice(start, end)
  }

  return result
})


</script>

<template>
  <div class="parent-tasks-wrapper">
    <div class="q-gutter-md row items-center q-mb-md">
      <q-btn color="primary" label="Add Task" @click="() => openModal()" />

      <q-select v-model="sortOrder" :options="['asc', 'desc']" label="Sort by Due Date" style="width: 200px" />

      <q-select
        v-model="filterStatus"
        :options="['all', ...statuses]"
        option-label="label"
        label="Filter by Status"
        style="width: 200px"
      />
    </div>

    <div class="content-wrapper">
      <div
        v-for="status in statuses"
        :key="status"
        class="col column q-pa-sm status-section"
        :class="isDark ? 'bg-grey-10' : 'bg-grey-2'"
      >
        <div>
          <div class="text-bold text-center text-subtitle1 q-mb-sm">
            {{ statusLabels[status] }}
          </div>
          <q-separator class="seperator" />
          <VueDraggableNext
            :list="paginatedTasks[status]"
            group="tasks"
            class="q-gutter-sm"
            item-key="id"
            @change="() => onDrop(status, paginatedTasks[status])"
          >
            <div
              v-for="element in paginatedTasks[status]"
              :key="element?.id"
            >
              <TaskCard :task="element" @edit="openModal(element)" />
            </div>
          </VueDraggableNext>
        </div>

        <q-pagination
          v-model="pageByStatus[status]"
          :max="Math.ceil(sortedFilteredTasks[status].length / itemsPerPage)"
          size="sm"
          direction-links
          class="q-mt-sm"
        />

      </div>
    </div>

    <TaskFormModal v-model="showModal" :task="selectedTask" />
  </div>
</template>

<style scoped>
.parent-tasks-wrapper {
  height: 100%;
}
.content-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 10px;
  height: 90%;
  padding-block: 20px;
  min-width: 900px;
  overflow: auto;
}
.status-section {
  border-radius: 15px;
  justify-content: space-between;
}
.seperator {
  margin: 10px 0;
}
</style>
