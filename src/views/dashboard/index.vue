<template>
  <div class="dashboard">
    <el-card shadow="never">
      <div class="welcome">
        <el-icon class="welcome-icon"><HomeFilled /></el-icon>
        <div class="welcome-text">
          <h2>欢迎使用 Vue Layout</h2>
          <p>这是一个基础脚手架，请在此添加你的业务内容。</p>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { HomeFilled } from '@element-plus/icons-vue'
</script>

<style lang="scss" scoped>
.dashboard {
  .welcome {
    display: flex;
    align-items: center;

    .welcome-icon {
      font-size: 48px;
      color: #409eff;
      margin-right: 20px;
    }

    .welcome-text {
      h2 {
        margin: 0 0 8px;
        font-size: 22px;
        color: #303133;
      }

      p {
        margin: 0;
        color: #909399;
      }
    }
  }
}
</style>
