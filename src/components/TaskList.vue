<template>
  <div class="task-list">
    <div v-if="taskStore.loading" class="flex justify-center items-center py-8">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>

    <div
      v-else-if="taskStore.error"
      class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4"
      role="alert"
    >
      <div class="flex items-center justify-between">
        <div class="flex items-center">
          <svg
            class="w-5 h-5 mr-2"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            />
          </svg>
          <span>{{ taskStore.error }}</span>
        </div>
        <button
          @click="taskStore.clearError"
          class="text-red-700 hover:text-red-900"
        >
          ✕
        </button>
      </div>
    </div>

    <div
      v-else-if="taskStore.filteredTasks.length === 0"
      class="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300"
    >
      <svg
        class="mx-auto h-12 w-12 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
      <h3 class="mt-2 text-lg font-medium text-gray-900">No hay tareas</h3>
      <p class="mt-1 text-sm text-gray-500">
        Comienza creando una nueva tarea
      </p>
    </div>

    <div v-else class="space-y-3 sm:space-y-4">
      <div
        v-for="task in taskStore.filteredTasks"
        :key="task.id"
        class="group bg-white border-2 border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:shadow-2xl hover:border-indigo-300 transition-all duration-300 transform hover:-translate-y-1"
      >
        <div class="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-0">
          <div class="flex-1 w-full">
            <h3 class="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
              {{ task.title }}
            </h3>
            <p
              v-if="task.description"
              class="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed"
            >
              {{ task.description }}
            </p>
            <div class="mt-3 sm:mt-4 flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm">
              <span
                :class="getStatusClass(task.status)"
                class="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl font-bold text-xs sm:text-sm shadow-sm"
              >
                {{ getStatusLabel(task.status) }}
              </span>
              <span class="flex items-center gap-1 sm:gap-2 text-gray-500 text-xs sm:text-sm">
                <svg class="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {{ formatDate(task.createdAt) }}
              </span>
            </div>
          </div>

          <div class="flex gap-2 sm:gap-3 sm:ml-6 w-full sm:w-auto">
            <button
              @click="$emit('edit', task)"
              class="flex-1 sm:flex-none p-2 sm:p-3 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg sm:rounded-xl transition-all shadow-md hover:shadow-lg transform hover:scale-110"
              title="Editar"
            >
              <svg
                class="w-5 h-5 sm:w-6 sm:h-6 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
            <button
              @click="handleDelete(task.id)"
              class="flex-1 sm:flex-none p-2 sm:p-3 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg sm:rounded-xl transition-all shadow-md hover:shadow-lg transform hover:scale-110"
              title="Eliminar"
            >
              <svg
                class="w-5 h-5 sm:w-6 sm:h-6 mx-auto"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="taskStore.filteredTasks.length > 0"
      class="mt-4 text-center text-sm text-gray-600"
    >
      Mostrando {{ taskStore.filteredTasks.length }} de {{ taskStore.taskCount }} tareas
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTaskStore } from '@/stores/taskStore'
import { TaskStatus, type Task } from '@/types/task.types'

const taskStore = useTaskStore()

defineEmits<{
  edit: [task: Task]
}>()

const handleDelete = async (id: string) => {
  if (confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
    await taskStore.deleteTask(id)
  }
}

const getStatusClass = (status: TaskStatus): string => {
  const classes = {
    [TaskStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
    [TaskStatus.IN_PROGRESS]: 'bg-blue-100 text-blue-800',
    [TaskStatus.COMPLETED]: 'bg-green-100 text-green-800'
  }
  return classes[status]
}

const getStatusLabel = (status: TaskStatus): string => {
  const labels = {
    [TaskStatus.PENDING]: 'Pendiente',
    [TaskStatus.IN_PROGRESS]: 'En Progreso',
    [TaskStatus.COMPLETED]: 'Completada'
  }
  return labels[status]
}

const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date
  return new Intl.DateTimeFormat('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(d)
}
</script>

<style scoped>
.task-list {
  @apply w-full;
}
</style>
