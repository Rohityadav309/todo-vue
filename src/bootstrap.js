import { createApp } from "vue";
import App from "./App.vue";
import { createPinia } from "pinia";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import "./style.css";
let app = null;

export function mount(container) {
  app = createApp(App);

  app.use(createPinia());
  app.use(ElementPlus);

  app.mount(container);
}

export function unmount() {
  if (app) {
    app.unmount();
    app = null;
  }
}
