<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { useTaskStore } from '@/stores/taskStore'
import type { Task } from '@/types'

const props = defineProps<{
  modelValue: boolean
  task: Task | null
}>()

const emit = defineEmits(['update:modelValue'])

const taskStore = useTaskStore()

const localTask = ref<Omit<Task, 'id' | 'userId'>>({
  title: '',
  description: '',
  dueDate: '',
  status: 'not-started'
})

const isEdit = computed(() => !!props.task)

const resetForm = () => {
  localTask.value = {
    title: '',
    description: '',
    dueDate: '',
    status: 'not-started'
  }
}

watch(
  () => props.task,
  (task) => {
    if (task) {
      localTask.value = {
        title: task.title,
        description: task.description,
        dueDate: task.dueDate,
        status: task.status
      }
    } else {
      resetForm()
    }
  },
  { immediate: true }
)

const onSubmit = () => {
  if (isEdit.value && props.task) {
    taskStore.updateTask(props.task.id, localTask.value)
  } else {
    taskStore.addTask(localTask.value)
  }
  emit('update:modelValue', false)
  resetForm()
}

</script>

<template>
  <q-dialog v-model="props.modelValue">
    <q-card style="min-width: 400px">
      <q-card-section>
        <div class="text-h6">{{ isEdit ? 'Edit Task' : 'New Task' }}</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="onSubmit" class="q-gutter-md">
          <q-input
            v-model="localTask.title"
            label="Title *"
            filled
            :rules="[val => !!val || 'Required']"
          />

          <q-input
            v-model="localTask.description"
            label="Description *"
            filled
            type="textarea"
            :rules="[val => !!val || 'Required']"
          />

          <q-input
            v-model="localTask.dueDate"
            label="Due Date *"
            type="date"
            filled
            mask="####-##-##"
            hint="YYYY-MM-DD"
            :rules="[val => !!val || 'Required']"
          />

          <q-select
            v-model="localTask.status"
            :options="['not-started', 'in-progress', 'done']"
            label="Status *"
            filled
            :rules="[val => !!val || 'Required']"
          />

          <div class="row justify-end q-gutter-sm">
            <q-btn label="Cancel" flat @click="emit('update:modelValue', false)" />
            <q-btn label="Save" type="submit" color="primary" />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>
