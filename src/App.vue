<template>
  <div style="max-width: 600px; margin: 40px auto">
    <h1>To-Do List</h1>
    <el-input
      v-model="newTask"
      placeholder="Enter new task"
      style="margin-bottom: 10px"
      @keyup.enter="addTask"
    />

    <el-button type="primary" @click="addTask"> Add Task </el-button>
    <TodoItem v-for="task in store.tasks" :key="task.id" :task="task" />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useTodoStore } from "./stores/todoStore";
import TodoItem from "./components/TodoItem.vue";

const newTask = ref("");
const store = useTodoStore();

function addTask() {
  store.addTask(newTask.value);
  newTask.value = "";
}
</script>

<style></style>
