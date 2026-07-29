<template>
  <div class="error">
    <div class="inner">
      <img src="@/assets/notFound.png" alt="404" />
      <p>抱歉，你访问的页面不存在</p>
      <el-button type="primary" @click="goHome">返回首页</el-button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const goHome = () => router.push({ name: 'dashboard' })
</script>

<style lang="scss" scoped>
.error {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: #f4f4f4;

  .inner {
    text-align: center;

    img {
      width: 360px;
    }

    p {
      margin: 16px 0 24px;
      font-size: 20px;
      color: #606266;
    }
  }
}
</style>
