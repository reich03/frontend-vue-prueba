<template>
  <div class="task-form">
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label for="title" class="block text-sm font-medium text-gray-700 mb-1">
          Título <span class="text-red-500">*</span>
        </label>
        <input
          id="title"
          v-model="formData.title"
          type="text"
          placeholder="Ingresa el título de la tarea"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          :class="{ 'border-red-500': errors.title }"
          required
        />
        <p v-if="errors.title" class="mt-1 text-sm text-red-600">
          {{ errors.title }}
        </p>
      </div>

      <div>
        <label for="description" class="block text-sm font-medium text-gray-700 mb-1">
          Descripción <span class="text-gray-400 text-xs">(opcional)</span>
        </label>
        <textarea
          id="description"
          v-model="formData.description"
          rows="3"
          placeholder="Agrega una descripción detallada"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
        ></textarea>
      </div>

      <div>
        <label for="status" class="block text-sm font-medium text-gray-700 mb-1">
          Estado
        </label>
        <select
          id="status"
          v-model="formData.status"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
        >
          <option :value="TaskStatus.PENDING">Pendiente</option>
          <option :value="TaskStatus.IN_PROGRESS">En Progreso</option>
          <option :value="TaskStatus.COMPLETED">Completada</option>
        </select>
      </div>

      <div class="flex gap-3 pt-2">
        <button
          type="submit"
          :disabled="isSubmitting"
          class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="!isSubmitting">{{ isEditMode ? 'Actualizar' : 'Crear' }} Tarea</span>
          <span v-else class="flex items-center justify-center">
            <svg
              class="animate-spin h-5 w-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
              ></circle>
              <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Guardando...
          </span>
        </button>
        <button
          type="button"
          @click="handleCancel"
          :disabled="isSubmitting"
          class="px-6 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Cancelar
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import { useTaskStore } from '@/stores/taskStore'
import { TaskStatus, type Task, type CreateTaskDto } from '@/types/task.types'

interface Props {
  task?: Task | null
}

const props = defineProps<Props>()

const emit = defineEmits<{
  success: []
  cancel: []
}>()

const taskStore = useTaskStore()
const isSubmitting = ref(false)
const isEditMode = ref(false)

interface FormData {
  title: string
  description: string
  status: TaskStatus
}

const formData = reactive<FormData>({
  title: '',
  description: '',
  status: TaskStatus.PENDING
})

const errors = reactive({
  title: ''
})

// Watch for task prop changes (for edit mode)
watch(
  () => props.task,
  (newTask) => {
    if (newTask) {
      isEditMode.value = true
      formData.title = newTask.title
      formData.description = newTask.description || ''
      formData.status = newTask.status
    } else {
      isEditMode.value = false
      resetForm()
    }
  },
  { immediate: true }
)

const validateForm = (): boolean => {
  errors.title = ''

  if (!formData.title.trim()) {
    errors.title = 'El título es obligatorio'
    return false
  }

  if (formData.title.trim().length < 3) {
    errors.title = 'El título debe tener al menos 3 caracteres'
    return false
  }

  if (formData.title.length > 100) {
    errors.title = 'El título no puede exceder 100 caracteres'
    return false
  }

  return true
}

const handleSubmit = async () => {
  if (!validateForm()) return

  isSubmitting.value = true

  try {
    const taskData: CreateTaskDto = {
      title: formData.title.trim(),
      description: formData.description.trim() || undefined,
      status: formData.status
    }

    if (isEditMode.value && props.task) {
      await taskStore.updateTask(props.task.id, taskData)
    } else {
      await taskStore.createTask(taskData)
    }

    resetForm()
    emit('success')
  } catch (error) {
    console.error('Error al guardar la tarea:', error)
  } finally {
    isSubmitting.value = false
  }
}

const handleCancel = () => {
  resetForm()
  emit('cancel')
}

const resetForm = () => {
  formData.title = ''
  formData.description = ''
  formData.status = TaskStatus.PENDING
  errors.title = ''
  isEditMode.value = false
}

// Expose reset method for parent components
defineExpose({
  resetForm
})
</script>

<style scoped>
.task-form {
  @apply w-full;
}
</style>
