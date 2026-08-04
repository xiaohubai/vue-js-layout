<template>
  <router-view />
  <!-- 全局提示出口：request.js 的拦截器与业务代码都通过 vue-sonner 的 toast() 往这里推 -->
  <Toaster position="top-center" :duration="3000" />
</template>

<script setup>
import { Toaster } from '@/components/ui/sonner'
</script>
