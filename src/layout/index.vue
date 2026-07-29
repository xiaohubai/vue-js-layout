<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />
    <main class="flex-1">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from '@/layout/components/AppHeader.vue'
import AppFooter from '@/layout/components/AppFooter.vue'
</script>
