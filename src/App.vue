<template>
  <ElConfigProvider>
    <div class="text-center mt-32">
      <div class="flex gap-24 justify-center">
        <a href="https://vite.dev" target="_blank">
          <img src="/vite.svg" class="logo" alt="Vite logo" />
        </a>
        +
        <a href="https://vuejs.org/" target="_blank">
          <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
        </a>
      </div>
      <div class="flex gap-12 justify-center">
        <RouterLink to="/hello">Hello</RouterLink>
        <RouterLink to="/welcome">Welcome</RouterLink>
      </div>
      <RouterView />
    </div>
  </ElConfigProvider>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import { ElConfigProvider } from 'element-plus';
</script>

<style lang="scss">
.logo {
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
