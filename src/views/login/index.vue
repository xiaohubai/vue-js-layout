<template>
  <div class="login">
    <div class="login-panel">
      <div class="login-left">
        <div class="login-logo">
          <img class="login-logo-img" :src="logo.img" />
          <span class="login-logo-name">{{ logo.name }}</span>
        </div>
        <el-form ref="formRef" :model="form" :rules="rules" class="login-form">
          <el-form-item prop="username">
            <el-input v-model="form.username" size="large" placeholder="请输入用户名" :prefix-icon="User" />
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              v-model="form.password"
              type="password"
              size="large"
              show-password
              placeholder="请输入密码"
              :prefix-icon="Lock"
              @keyup.enter="submit"
            />
          </el-form-item>
          <el-form-item prop="captcha">
            <div class="login-captcha">
              <el-input v-model="form.captcha" size="large" placeholder="请输入验证码" :prefix-icon="Key" />
              <img class="captcha-img" :src="captchaImg" alt="验证码" @click="getCaptcha" />
            </div>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" size="large" class="submit-btn" :loading="loading" @click="submit">
              登 录
            </el-button>
          </el-form-item>
        </el-form>
      </div>
      <div class="login-right" />
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { User, Lock, Key } from '@element-plus/icons-vue'
import { captcha as captchaApi } from '@/api/user'
import { useUserStore } from '@/pinia/modules/user'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const logo = {
  img: import.meta.env.VITE_LOGO_IMG,
  name: import.meta.env.VITE_LOGO_NAME
}

const formRef = ref()
const loading = ref(false)
const captchaImg = ref('')

const form = reactive({
  username: 'admin',
  password: '123456',
  captcha: '',
  captchaID: ''
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' }
  ],
  captcha: [
    { required: true, message: '请输入验证码', trigger: 'blur' },
    { len: 6, message: '验证码为 6 位', trigger: 'blur' }
  ]
}

const getCaptcha = async () => {
  const res = await captchaApi()
  if (res.code === 0) {
    captchaImg.value = res.data.picPath
    form.captchaID = res.data.captchaID
  }
}

const submit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) {
      getCaptcha()
      return
    }
    loading.value = true
    const ok = await userStore.login({ ...form })
    loading.value = false
    if (!ok) {
      getCaptcha()
      return
    }
    const redirect = route.query.redirect || '/dashboard'
    router.replace(redirect)
  })
}

onMounted(getCaptcha)
</script>

<style lang="scss" scoped>
.login {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: url('@/assets/login_background.jpg') center / cover no-repeat;

  .login-panel {
    display: flex;
    width: 900px;
    height: 520px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.9);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
    overflow: hidden;

    .login-left {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex: 1;
      padding: 60px 50px;

      .login-logo {
        display: flex;
        align-items: center;
        margin-bottom: 40px;

        .login-logo-img {
          width: 48px;
          height: 48px;
        }

        .login-logo-name {
          margin-left: 12px;
          font-size: 28px;
          font-weight: 600;
          color: #303133;
        }
      }

      .login-form {
        width: 100%;
        max-width: 360px;

        .login-captcha {
          display: flex;
          gap: 12px;
          width: 100%;

          .captcha-img {
            height: 40px;
            width: 120px;
            cursor: pointer;
            border-radius: 4px;
            background: #eee;
          }
        }

        .submit-btn {
          width: 100%;
        }
      }
    }

    .login-right {
      flex: 1;
      background: url('@/assets/login-right.svg') center / contain no-repeat;
    }
  }
}
</style>
