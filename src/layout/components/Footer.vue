<template>
  <footer class="shrink-0 border-t border-border bg-background">
    <div
      class="app-container flex h-14 items-center justify-center text-sm text-muted-foreground"
    >
      © {{ year }} {{ appName }}
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
const appName = import.meta.env.VITE_APP_NAME
</script>
