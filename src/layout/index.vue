<template>
  <div class="flex min-h-screen flex-col">
    <Header />
    <main class="flex-1 min-h-0">
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Header from '@/layout/components/Header.vue'
import Footer from '@/layout/components/Footer.vue'
</script>
