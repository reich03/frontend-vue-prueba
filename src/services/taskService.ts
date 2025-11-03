import type { Task, CreateTaskDto, UpdateTaskDto, ApiResponse, TaskStatus } from '@/types/task.types'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

class TaskService {
    private baseUrl = `${API_URL}/api/tasks`

    async getAllTasks(status?: TaskStatus): Promise<Task[]> {
        const url = status ? `${this.baseUrl}?status=${status}` : this.baseUrl
        const response = await fetch(url)

        if (!response.ok) {
            throw new Error('Error al obtener las tareas')
        }

        const result: ApiResponse<Task[]> = await response.json()
        return result.data
    }

    async getTaskById(id: string): Promise<Task> {
        const response = await fetch(`${this.baseUrl}/${id}`)

        if (!response.ok) {
            throw new Error('Error al obtener la tarea')
        }

        const result: ApiResponse<Task> = await response.json()
        return result.data
    }

    async createTask(taskData: CreateTaskDto): Promise<Task> {
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        })

        if (!response.ok) {
            const error = await response.json()
            throw new Error(error.message || 'Error al crear la tarea')
        }

        const result: ApiResponse<Task> = await response.json()
        return result.data
    }

    async updateTask(id: string, taskData: UpdateTaskDto): Promise<Task> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        })

        if (!response.ok) {
            const error = await response.json()
            throw new Error(error.message || 'Error al actualizar la tarea')
        }

        const result: ApiResponse<Task> = await response.json()
        return result.data
    }

    async deleteTask(id: string): Promise<void> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'DELETE'
        })

        if (!response.ok) {
            const error = await response.json()
            throw new Error(error.message || 'Error al eliminar la tarea')
        }
    }
}

export const taskService = new TaskService()
