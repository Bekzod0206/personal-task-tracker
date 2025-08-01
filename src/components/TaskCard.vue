<!-- TaskCard.vue -->
<template>
  <q-card
    class="q-pa-sm task-card"
    :class="isDark ? 'bg-grey-9' : 'bg-white'"
    bordered
    @click="emit('edit')"
  >
    <h6 class="text-bold title-text">{{ task.title }}</h6>
    <p class="text-caption descr-text">{{ task.description }}</p>
    <span class="text-caption text-grey date-text">{{ task.dueDate }}</span>
  </q-card>
</template>

<script setup lang="ts">
import type { Task } from '@/types';
import { Dark } from 'quasar'
import { computed } from 'vue';

const isDark = computed(() => Dark.isActive)

defineProps<{ task: Task }>()
const emit = defineEmits<{
  (e: 'edit'): void
}>()
</script>
<style scoped>
.task-card {
  cursor: pointer;
}
.title-text {
  margin: 0;
  text-transform: capitalize;
}
.descr-text {
  font-size: 0.9rem;
}
</style>