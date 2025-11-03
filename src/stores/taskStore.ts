import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { taskService } from '@/services/taskService'
import type { Task, CreateTaskDto, UpdateTaskDto, TaskStatus } from '@/types/task.types'

export const useTaskStore = defineStore('task', () => {
    // State
    const tasks = ref<Task[]>([])
    const loading = ref(false)
    const error = ref<string | null>(null)
    const currentFilter = ref<TaskStatus | undefined>(undefined)

    // Getters
    const filteredTasks = computed(() => {
        if (!currentFilter.value) return tasks.value
        return tasks.value.filter(task => task.status === currentFilter.value)
    })

    const taskCount = computed(() => tasks.value.length)

    const pendingCount = computed(() =>
        tasks.value.filter(task => task.status === 'pending').length
    )

    const inProgressCount = computed(() =>
        tasks.value.filter(task => task.status === 'in_progress').length
    )

    const completedCount = computed(() =>
        tasks.value.filter(task => task.status === 'completed').length
    )

    // Actions
    async function fetchTasks(status?: TaskStatus) {
        loading.value = true
        error.value = null
        try {
            tasks.value = await taskService.getAllTasks(status)
            currentFilter.value = status
        } catch (e) {
            error.value = e instanceof Error ? e.message : 'Error desconocido'
            console.error('Error fetching tasks:', e)
        } finally {
            loading.value = false
        }
    }

    async function createTask(taskData: CreateTaskDto) {
        loading.value = true
        error.value = null
        try {
            const newTask = await taskService.createTask(taskData)
            tasks.value.unshift(newTask)
            return newTask
        } catch (e) {
            error.value = e instanceof Error ? e.message : 'Error desconocido'
            console.error('Error creating task:', e)
            throw e
        } finally {
            loading.value = false
        }
    }

    async function updateTask(id: string, taskData: UpdateTaskDto) {
        loading.value = true
        error.value = null
        try {
            const updatedTask = await taskService.updateTask(id, taskData)
            const index = tasks.value.findIndex(task => task.id === id)
            if (index !== -1) {
                tasks.value[index] = updatedTask
            }
            return updatedTask
        } catch (e) {
            error.value = e instanceof Error ? e.message : 'Error desconocido'
            console.error('Error updating task:', e)
            throw e
        } finally {
            loading.value = false
        }
    }

    async function deleteTask(id: string) {
        loading.value = true
        error.value = null
        try {
            await taskService.deleteTask(id)
            tasks.value = tasks.value.filter(task => task.id !== id)
        } catch (e) {
            error.value = e instanceof Error ? e.message : 'Error desconocido'
            console.error('Error deleting task:', e)
            throw e
        } finally {
            loading.value = false
        }
    }

    function setFilter(status?: TaskStatus) {
        currentFilter.value = status
    }

    function clearError() {
        error.value = null
    }

    return {
        // State
        tasks,
        loading,
        error,
        currentFilter,
        // Getters
        filteredTasks,
        taskCount,
        pendingCount,
        inProgressCount,
        completedCount,
        // Actions
        fetchTasks,
        createTask,
        updateTask,
        deleteTask,
        setFilter,
        clearError
    }
})
