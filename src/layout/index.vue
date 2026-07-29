<template>
  <el-container class="layout">
    <el-header class="layout-header">
      <AppHeader />
    </el-header>
    <el-main class="layout-main">
      <router-view />
    </el-main>
    <el-footer class="layout-footer">
      <AppFooter />
    </el-footer>
  </el-container>
</template>

<script setup>
import AppHeader from '@/layout/components/AppHeader.vue'
import AppFooter from '@/layout/components/AppFooter.vue'
</script>

<style lang="scss" scoped>
.layout {
  height: 100vh;

  .layout-header {
    height: 60px;
    padding: 0;
  }

  .layout-main {
    flex: 1;
    padding: 16px;
    background: #f0f2f5;
    overflow: auto;
  }

  .layout-footer {
    height: 40px;
    padding: 0;
    background: #fff;
    border-top: 1px solid #eee;
  }
}
</style>
