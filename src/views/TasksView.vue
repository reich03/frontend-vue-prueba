<template>
  <div class="tasks-view min-h-screen py-6 px-3 sm:py-12 sm:px-6 lg:px-8">
    <div class="max-w-7xl mx-auto">
      <div class="mb-6 sm:mb-10 text-center">
        <div class="inline-block mb-3 sm:mb-4">
          <div
            class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-xl sm:rounded-2xl shadow-lg transform hover:scale-105 transition-transform"
          >
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
              Task Manager
            </h1>
          </div>
        </div>
        <p class="text-base sm:text-xl text-gray-600 font-medium px-4">
          Organiza tus tareas
        </p>

        <div class="mt-4 sm:mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 px-2">
          <div
            class="bg-white rounded-lg sm:rounded-xl shadow-md px-4 py-3 sm:px-6 border-l-4 border-indigo-500"
          >
            <div class="text-2xl sm:text-3xl font-bold text-indigo-600">
              {{ taskStore.taskCount }}
            </div>
            <div class="text-xs sm:text-sm text-gray-600 font-medium">Total</div>
          </div>
          <div
            class="bg-white rounded-lg sm:rounded-xl shadow-md px-4 py-3 sm:px-6 border-l-4 border-yellow-500"
          >
            <div class="text-2xl sm:text-3xl font-bold text-yellow-600">
              {{ taskStore.pendingCount }}
            </div>
            <div class="text-xs sm:text-sm text-gray-600 font-medium">Pendientes</div>
          </div>
          <div
            class="bg-white rounded-lg sm:rounded-xl shadow-md px-4 py-3 sm:px-6 border-l-4 border-blue-500"
          >
            <div class="text-2xl sm:text-3xl font-bold text-blue-600">
              {{ taskStore.inProgressCount }}
            </div>
            <div class="text-xs sm:text-sm text-gray-600 font-medium">En Progreso</div>
          </div>
          <div
            class="bg-white rounded-lg sm:rounded-xl shadow-md px-4 py-3 sm:px-6 border-l-4 border-green-500"
          >
            <div class="text-2xl sm:text-3xl font-bold text-green-600">
              {{ taskStore.completedCount }}
            </div>
            <div class="text-xs sm:text-sm text-gray-600 font-medium">Completadas</div>
          </div>
        </div>
      </div>

      <div
        class="bg-white/70 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8 hover:shadow-2xl transition-shadow"
      >
        <div
          class="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3"
        >
          <h2
            class="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2 sm:gap-3"
          >
            <span class="text-3xl">{{ isEditing ? "✏️" : "➕" }}</span>
            {{ isEditing ? "Editar Tarea" : "Crear Nueva Tarea" }}
          </h2>
          <button
            v-if="!showForm"
            @click="showForm = true"
            class="w-full sm:w-auto bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl shadow-lg transform hover:scale-105 transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
          >
            <svg
              class="w-5 h-5 sm:w-6 sm:h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
            Nueva Tarea
          </button>
        </div>

        <TaskForm
          v-if="showForm"
          :task="selectedTask"
          @success="handleFormSuccess"
          @cancel="handleFormCancel"
        />
      </div>

      <div
        class="bg-white/70 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8"
      >
        <h2
          class="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3"
        >
          <span class="text-2xl sm:text-3xl">🔍</span>
          Filtrar Tareas
        </h2>
        <TaskFilter />
      </div>

      <div
        class="bg-white/70 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-xl border border-gray-200 p-4 sm:p-6 lg:p-8"
      >
        <div
          class="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-3"
        >
          <h2
            class="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2 sm:gap-3"
          >
            <span class="text-2xl sm:text-3xl">📝</span>
            Mis Tareas
          </h2>
          <button
            @click="refreshTasks"
            :disabled="taskStore.loading"
            class="w-full sm:w-auto bg-indigo-100 hover:bg-indigo-200 text-indigo-700 font-bold px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg text-sm sm:text-base"
          >
            <svg
              class="w-4 h-4 sm:w-5 sm:h-5"
              :class="{ 'animate-spin': taskStore.loading }"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Actualizar
          </button>
        </div>

        <TaskList @edit="handleEdit" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useTaskStore } from "@/stores/taskStore";
import TaskForm from "@/components/TaskForm.vue";
import TaskList from "@/components/TaskList.vue";
import TaskFilter from "@/components/TaskFilter.vue";
import type { Task } from "@/types/task.types";

const taskStore = useTaskStore();
const showForm = ref(false);
const selectedTask = ref<Task | null>(null);
const isEditing = ref(false);

onMounted(async () => {
  await taskStore.fetchTasks();
});

const handleFormSuccess = () => {
  showForm.value = false;
  selectedTask.value = null;
  isEditing.value = false;
};

const handleFormCancel = () => {
  showForm.value = false;
  selectedTask.value = null;
  isEditing.value = false;
};

const handleEdit = (task: Task) => {
  selectedTask.value = task;
  isEditing.value = true;
  showForm.value = true;
  // Scroll to form
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const refreshTasks = async () => {
  await taskStore.fetchTasks(taskStore.currentFilter);
};
</script>

<style scoped>
.tasks-view {
  @apply w-full;
}
</style>
