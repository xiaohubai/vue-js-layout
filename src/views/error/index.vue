<template>
  <div class="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-canvas text-center">
    <p class="text-base text-muted">页面走丢了</p>
    <RouterLink to="/" class="text-primary underline-offset-4 hover:underline">
      返回首页
    </RouterLink>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
