<template>
  <div class="app-header">
    <!-- 左侧：Logo + 顶部导航菜单 -->
    <div class="app-header-left">
      <div class="logo">
        <img class="logo-img" :src="logo.img" alt="logo" />
        <span class="logo-name">{{ logo.name }}</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        mode="horizontal"
        router
        class="top-menu"
      >
        <el-menu-item index="/dashboard">
          <el-icon><HomeFilled /></el-icon>
          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/person">
          <el-icon><User /></el-icon>
          <span>用户中心</span>
        </el-menu-item>
      </el-menu>
    </div>

    <!-- 右侧：用户下拉 -->
    <div class="app-header-right">
      <el-dropdown @command="handleCommand">
        <div class="user">
          <img v-if="userInfo.avatar" class="avatar" :src="userInfo.avatar" :alt="userInfo.nickName" />
          <span class="nick-name">{{ userInfo.nickName || '未登录' }}</span>
          <el-icon><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="person" :icon="User">个人信息</el-dropdown-item>
            <el-dropdown-item command="logout" :icon="SwitchButton" divided>登出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { User, SwitchButton, HomeFilled, ArrowDown } from '@element-plus/icons-vue'
import { useUserStore } from '@/pinia/modules/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const { userInfo } = storeToRefs(userStore)

const logo = {
  img: import.meta.env.VITE_LOGO_IMG,
  name: import.meta.env.VITE_LOGO_NAME
}

const activeMenu = computed(() => '/' + (route.path.split('/')[1] || 'dashboard'))

const handleCommand = (command) => {
  if (command === 'person') {
    router.push({ name: 'person' })
  } else if (command === 'logout') {
    userStore.logout()
    router.push({ name: 'login', replace: true })
  }
}
</script>

<style lang="scss" scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 20px;
  background: #fff;
  border-bottom: 1px solid #eee;

  .app-header-left {
    display: flex;
    align-items: center;
    height: 100%;

    .logo {
      display: flex;
      align-items: center;
      margin-right: 24px;

      .logo-img {
        width: 32px;
        height: 32px;
      }

      .logo-name {
        margin-left: 8px;
        font-size: 18px;
        font-weight: 600;
        color: #303133;
      }
    }

    .top-menu {
      border-bottom: none;
    }
  }

  .app-header-right {
    .user {
      display: flex;
      align-items: center;
      cursor: pointer;

      .avatar {
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 1px dashed #827d7d;
      }

      .nick-name {
        margin: 0 6px 0 10px;
        font-size: 14px;
        color: #303133;
      }
    }
  }
}
</style>
