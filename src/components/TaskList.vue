<script setup>
import BaseButton from "./ui/BaseButton.vue";
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  statuses: {
    type: Array,
    required: true
  },
  tasks: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['delete-task', 'edit-task'])

const tasksByStatus = (statusId) => {
  return props.tasks.filter(task => task.status_id === statusId)
}

const handleDelete = (task) => {
  if (confirm(`Are you sure you want to delete "${task.title}"?`)) {
    emit('delete-task', task.id)
  }
}
const handleEdit = (task) => {
  emit('edit-task', task)
}
</script>
<template>
  <div class="kanban-board">
    <div
        v-for="status in props.statuses"
        :key="status.id"
        class="kanban-column"
    >
      <h3>{{ status.name }}</h3>

      <div class="kanban-tasks">
        <template v-if="tasksByStatus(status.id).length > 0">
          <div
              v-for="task in tasksByStatus(status.id)"
              :key="task.id"
              class="kanban-task"
          >
            <h4>{{ task.title }}</h4>
            <p>{{ task.description }}</p>
            <small>{{ task.start_date }} → {{ task.end_date }}</small>
            <div class="kanban-board-btn">
              <BaseButton btn-type="secondary" @click="handleEdit(task)">Edit</BaseButton>
              <BaseButton btn-type="danger" @click="handleDelete(task)">Delete</BaseButton>
            </div>
          </div>
        </template>
        <p v-else>Empty ...</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kanban-board {
  margin-top: 20px;
  display: flex;
  gap: 20px;
  max-height: 50vh;
  overflow-x: auto;

}

.kanban-column {
  flex: 1;
  min-width: 250px;
  background: #f8f9fa;
  border-radius: 10px;
  padding: 12px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}
.kanban-board-btn {
  margin: 10px 0 10px 0;
  button {
    margin: 0 10px;
  }
}

.kanban-column h3 {
  text-align: center;
  margin-bottom: 10px;
  color: #333;
}

.kanban-tasks {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.kanban-task {
  background: white;
  border-radius: 8px;
  padding: 10px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: 0.2s;
}

.kanban-task:hover {
  transform: scale(1.02);
}
</style>
