import { defineStore } from "pinia";

export const useTodoStore = defineStore("todo", {
  state: () => ({
    tasks: JSON.parse(localStorage.getItem("tasks") || "[]"),
  }),

  actions: {
    saveToStorage() {
      localStorage.setItem("tasks", JSON.stringify(this.tasks));
    },

    addTask(text) {
      if (!text.trim()) return;

      this.tasks.push({
        id: Date.now(),
        text,
        done: false,
      });

      this.saveToStorage();
    },

    removeTask(id) {
      this.tasks = this.tasks.filter((t) => t.id !== id);
      this.saveToStorage();
    },

    toggleTask(id) {
      const task = this.tasks.find((t) => t.id === id);
      if (task) task.done = !task.done;
      this.saveToStorage();
    },
  },
});
