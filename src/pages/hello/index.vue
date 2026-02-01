<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <ElButton type="success" @click="updateCount">count is {{ count }}</ElButton>
    <p>
      Edit
      <code>pages/hello/index.vue</code> to test HMR
    </p>
  </div>

  <p>
    Check out
    <a href="https://vuejs.org/guide/quick-start.html#local" target="_blank">create-vue</a>, the official Vue
    + Vite starter
  </p>
  <p>
    Learn more about IDE Support for Vue in the
    <a href="https://vuejs.org/guide/scaling-up/tooling.html#ide-support" target="_blank"
      >Vue Docs Scaling up Guide</a
    >.
  </p>
  <p>
    The project uses <a href="https://oxc.rs/" target="_blank">oxlint</a> and
    <a href="https://oxc.rs/docs/guide/usage/formatter.html" target="_blank">oxfmt</a> to check and format the
    code.
  </p>
  <p>Uses <a href="https://rolldown.rs/" target="_blank">rolldown</a> as the faster compiler.</p>
  <p class="read-the-docs">Click on the Vite and Vue logos to learn more</p>
</template>

<script setup lang="ts">
import { ElButton } from 'element-plus';
import { useStore } from '@/store/index';

defineProps<{ msg: string }>();

const store = useStore();

const count = computed(() => store.count);

const updateCount = () => {
  store.increment();
};
</script>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
