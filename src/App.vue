<script setup>
import { RouterLink, RouterView } from 'vue-router'
import HelloWorld from './components/HelloWorld.vue'
import TopBar from './components/TopBar.vue'
</script>

<template>
  <TopBar />
  <main class="bg-zinc-50 min-h-screen">
    <RouterView />
  </main>
</template>