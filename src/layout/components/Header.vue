<template>
  <header class="sticky top-0 z-10 h-16 border-b border-hairline bg-canvas">
    <div class="relative flex h-full items-center px-6">
      <div class="flex items-center">
        <img :src="logo" alt="logo" class="h-6 w-6" />
        <span class="ml-2 font-display text-lg text-ink">{{ logoName }}</span>
      </div>
      <nav class="absolute left-1/2 flex -translate-x-1/2 gap-6">
        <a
          v-for="item in navItems"
          :key="item"
          class="cursor-pointer text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          {{ item }}
        </a>
      </nav>
      <div class="ml-auto flex items-center gap-4">
        <a class="cursor-pointer text-sm font-medium text-ink">登录</a>
        <button
          type="button"
          class="flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-on-primary transition hover:bg-primary-active"
        >
          Try Claude
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import logo from '@/assets/logo.svg'

const navItems = ['大模型', '价格']
const logoName = import.meta.env.VITE_LOGO_NAME
</script>
