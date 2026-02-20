<template>
  <div class="app-container">
    <router-view v-slot="{ Component, route }">
      <transition name="page-fade" mode="out-in">
        <component :is="Component" :key="route.path" />
      </transition>
    </router-view>
  </div>
</template>

<script setup>
// App config goes here if needed
</script>

<style>
/* App specific overrides if any */
</style>
