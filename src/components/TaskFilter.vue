<template>
  <div class="task-filter">
    <div class="grid grid-cols-2 lg:flex lg:flex-wrap gap-2 sm:gap-3">
      <button
        @click="handleFilter(undefined)"
        :class="[
          'px-3 py-2 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm transition-all transform hover:scale-105 shadow-lg',
          !currentFilter
            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-indigo-300'
            : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-indigo-400 hover:shadow-xl',
        ]"
      >
        <span class="hidden sm:inline">🎯 </span>Todas
        <span
          class="ml-1 sm:ml-2 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white/20 rounded-full text-xs font-bold"
        >
          {{ taskStore.taskCount }}
        </span>
      </button>

      <button
        @click="handleFilter(TaskStatus.PENDING)"
        :class="[
          'px-3 py-2 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm transition-all transform hover:scale-105 shadow-lg',
          currentFilter === TaskStatus.PENDING
            ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-yellow-300'
            : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-yellow-400 hover:shadow-xl',
        ]"
      >
        <span class="hidden sm:inline">⏳ </span>Pendientes
        <span
          class="ml-1 sm:ml-2 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white/20 rounded-full text-xs font-bold"
        >
          {{ taskStore.pendingCount }}
        </span>
      </button>

      <button
        @click="handleFilter(TaskStatus.IN_PROGRESS)"
        :class="[
          'px-3 py-2 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm transition-all transform hover:scale-105 shadow-lg',
          currentFilter === TaskStatus.IN_PROGRESS
            ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-blue-300'
            : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-blue-400 hover:shadow-xl',
        ]"
      >
        <span class="hidden sm:inline">🚀 </span>Progreso
        <span
          class="ml-1 sm:ml-2 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white/20 rounded-full text-xs font-bold"
        >
          {{ taskStore.inProgressCount }}
        </span>
      </button>

      <button
        @click="handleFilter(TaskStatus.COMPLETED)"
        :class="[
          'px-3 py-2 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm transition-all transform hover:scale-105 shadow-lg col-span-2 lg:col-span-1',
          currentFilter === TaskStatus.COMPLETED
            ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-green-300'
            : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-green-400 hover:shadow-xl',
        ]"
      >
        <span class="hidden sm:inline">✅ </span>Completadas
        <span
          class="ml-1 sm:ml-2 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-white/20 rounded-full text-xs font-bold"
        >
          {{ taskStore.completedCount }}
        </span>
      </button>
    </div>

    <div
      v-if="currentFilter"
      class="mt-4 sm:mt-6 p-3 sm:p-4 bg-indigo-50 rounded-lg sm:rounded-xl border-2 border-indigo-200"
    >
      <span class="text-indigo-900 font-bold text-sm sm:text-base">Filtrando por:</span>
      <span class="ml-2 text-indigo-700 font-bold text-base sm:text-lg">{{
        getFilterLabel(currentFilter)
      }}</span>
      <button
        @click="handleFilter(undefined)"
        class="mt-2 sm:mt-0 sm:ml-4 w-full sm:w-auto px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-sm transition-all shadow-md hover:shadow-lg"
      >
        🔄 Limpiar filtro
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useTaskStore } from "@/stores/taskStore";
import { TaskStatus } from "@/types/task.types";

const taskStore = useTaskStore();

const currentFilter = computed(() => taskStore.currentFilter);

const handleFilter = async (status?: TaskStatus) => {
  taskStore.setFilter(status);
  await taskStore.fetchTasks(status);
};

const getFilterLabel = (status: TaskStatus): string => {
  const labels = {
    [TaskStatus.PENDING]: "Pendientes",
    [TaskStatus.IN_PROGRESS]: "En Progreso",
    [TaskStatus.COMPLETED]: "Completadas",
  };
  return labels[status];
};
</script>

<style scoped>
.task-filter {
  @apply w-full;
}
</style>
