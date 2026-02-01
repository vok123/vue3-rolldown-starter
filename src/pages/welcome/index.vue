<template>
  <div class="welcome-page">
    <div class="welcome-page-title">
      <h1>Welcome to the Welcome Page</h1>
      <Comp />
    </div>
  </div>
</template>

<script setup lang="ts">
import Comp from './components/Comp/index.vue';
</script>

<style lang="scss" scoped>
.welcome-page {
  display: flex;
  flex-direction: column;
  align-items: center;
}
</style>
