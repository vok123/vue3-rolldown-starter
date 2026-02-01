import '@unocss/reset/normalize.css';
import { createApp } from 'vue';
import './style.css';
import 'virtual:uno.css';
import App from './App.vue';
import 'element-plus/theme-chalk/src/message.scss';
import 'element-plus/theme-chalk/src/message-box.scss';
import 'element-plus/theme-chalk/src/overlay.scss';
import { routes } from 'vue-router/auto-routes';
import { createRouter, createWebHistory } from 'vue-router';
import 'element-plus/dist/index.css';
import { createPinia } from 'pinia';

const router = createRouter({
  history: createWebHistory(),
  routes,
});

const pinia = createPinia();

createApp(App).use(router).use(pinia).mount('#app');
