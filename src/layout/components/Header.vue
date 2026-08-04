<template>
  <header
    class="sticky top-0 z-30 h-14 shrink-0 border-b border-border bg-background"
  >
    <div class="app-container flex h-full items-center justify-between gap-6">
      <RouterLink to="/" class="text-sm font-semibold text-foreground">
        {{ appName }}
      </RouterLink>

      <nav class="flex items-center gap-1">
        <!-- 导航项待补充 -->
      </nav>

      <div class="flex items-center gap-2">
        <!-- 用户区待补充 -->
      </div>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const appName = import.meta.env.VITE_APP_NAME
</script>
