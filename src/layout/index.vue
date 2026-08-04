<template>
  <div class="flex min-h-screen flex-col bg-background">
    <AppHeader />

    <!-- main：默认单栏；路由 meta.sidebar 为 true 时左侧挂侧边栏 -->
    <main class="flex min-h-0 flex-1">
      <AppSidebar v-if="hasSidebar" />
      <div class="min-w-0 flex-1">
        <div :class="hasSidebar ? 'px-6 py-6' : 'app-container py-6'">
          <router-view />
        </div>
      </div>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/layout/components/Header.vue'
import AppSidebar from '@/layout/components/Sidebar.vue'
import AppFooter from '@/layout/components/Footer.vue'

const route = useRoute()
const hasSidebar = computed(() => route.meta.sidebar === true)
</script>
