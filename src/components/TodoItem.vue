<template>
  <el-card class="task-card" shadow="never">
    <div class="task-row">
      <div class="left">
        <el-checkbox
          :model-value="task.done"
          @change="store.toggleTask(task.id)"
          size="large"
        />
        <span v-if="!editing" :class="['task-text', { done: task.done }]">
          {{ task.text }}
        </span>
        <el-input
          v-else
          v-model="editedText"
          size="small"
          class="edit-input"
          @keyup.enter="saveEdit"
          @blur="saveEdit"
          autofocus
        />
      </div>
      <div class="actions">
        <el-button size="small" type="primary" plain @click="startEdit">
          Edit
        </el-button>

        <el-button
          type="danger"
          size="small"
          plain
          @click="store.removeTask(task.id)"
        >
          Delete
        </el-button>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { ref } from "vue";
import { useTodoStore } from "../stores/todoStore";

const props = defineProps({
  task: Object,
});

const store = useTodoStore();

const editing = ref(false);
const editedText = ref("");

function startEdit() {
  editing.value = true;
  editedText.value = props.task.text;
}

function saveEdit() {
  if (!editedText.value.trim()) return;

  props.task.text = editedText.value;
  editing.value = false;
}
</script>

<style scoped>
.task-card {
  margin-top: 14px;
  border-radius: 14px;
  background: #ffffff;
  border: 1px solid #e9edf3;
  transition: all 0.2s ease;
}
.task-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 22px rgba(0, 0, 0, 0.06);
}

.task-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.task-text {
  font-size: 15px;
  font-weight: 500;
  color: #2c3e50;
  transition: 0.2s;
}

.task-text.done {
  text-decoration: line-through;
  color: #9aa0a6;
}

.edit-input {
  width: 100%;
}

.actions {
  display: flex;
  gap: 8px;
}
</style>
