export enum TaskStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed'
}

export interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  createdAt: Date
  updatedAt: Date
}

export interface CreateTaskDto {
  title: string
  description?: string
  status?: TaskStatus
}

export interface UpdateTaskDto {
  title?: string
  description?: string
  status?: TaskStatus
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  count?: number
}

export interface ApiError {
  success: false
  message: string
  errors?: Array<{
    field: string
    message: string
  }>
}
