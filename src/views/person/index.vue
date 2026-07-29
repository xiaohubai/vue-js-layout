<template>
  <el-row :gutter="20">
    <!-- 左侧：用户信息展示 -->
    <el-col :span="8">
      <el-card shadow="never">
        <div class="avatar" :style="{ backgroundImage: `url(${form.avatar})` }" />
        <div class="desc">
          <span class="nick-name">{{ form.nickName }}</span>
          <span class="role-name">（{{ form.roleName }}）</span>
          <p class="motto">{{ form.motto }}</p>
        </div>
        <div class="info-list">
          <p><el-icon><User /></el-icon> {{ form.userName }}</p>
          <p><el-icon><Calendar /></el-icon> {{ form.birth }}</p>
          <p><el-icon><Phone /></el-icon> {{ form.phone }}</p>
          <p><el-icon><ChatDotRound /></el-icon> {{ form.wechat }}</p>
          <p><el-icon><Message /></el-icon> {{ form.email }}</p>
          <p><el-icon><CircleCheck /></el-icon> {{ stateText }}</p>
        </div>
      </el-card>
    </el-col>

    <!-- 右侧：信息编辑 + 修改密码 -->
    <el-col :span="16">
      <el-card shadow="never">
        <template #header>编辑资料</template>
        <el-form :model="form" label-width="80px">
          <el-form-item label="昵称">
            <el-input v-model="form.nickName" />
          </el-form-item>
          <el-form-item label="出生日期">
            <el-date-picker v-model="form.birth" type="date" format="YYYY-MM-DD" value-format="YYYY-MM-DD" />
          </el-form-item>
          <el-form-item label="手机号">
            <el-input v-model="form.phone" />
          </el-form-item>
          <el-form-item label="微信">
            <el-input v-model="form.wechat" />
          </el-form-item>
          <el-form-item label="邮箱">
            <el-input v-model="form.email" />
          </el-form-item>
          <el-form-item label="座右铭">
            <el-input v-model="form.motto" type="textarea" />
          </el-form-item>
          <el-form-item label="密码">
            <el-button type="primary" plain @click="openPwdDialog">修改密码</el-button>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="onSubmit">保 存</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </el-col>
  </el-row>

  <!-- 修改密码弹窗 -->
  <el-dialog v-model="pwdDialogVisible" title="修改密码" width="420px">
    <el-form ref="pwdFormRef" :model="pwdForm" :rules="pwdRules" label-width="100px">
      <el-form-item label="当前密码" prop="oldPwd">
        <el-input v-model="pwdForm.oldPwd" type="password" show-password />
      </el-form-item>
      <el-form-item label="新密码" prop="newPwd">
        <el-input v-model="pwdForm.newPwd" type="password" show-password />
      </el-form-item>
      <el-form-item label="确认密码" prop="newPwdAgain">
        <el-input v-model="pwdForm.newPwdAgain" type="password" show-password />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="pwdDialogVisible = false">取 消</el-button>
      <el-button type="primary" @click="submitPwd">确 定</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { User, Calendar, Phone, ChatDotRound, Message, CircleCheck } from '@element-plus/icons-vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '@/pinia/modules/user'
import { getUserInfo, updateUserInfo, updatePassword } from '@/api/user'

const userStore = useUserStore()
const { userInfo } = storeToRefs(userStore)

// 用户状态文本映射（替代原 dict 字典）
const STATE_TEXT = { 0: '正常', 1: '禁用' }

const defaultForm = () => ({
  UID: '',
  userName: '',
  nickName: '',
  birth: '',
  avatar: '',
  roleName: '',
  phone: '',
  wechat: '',
  email: '',
  motto: '',
  state: 0
})

const form = ref(defaultForm())
const stateText = computed(() => STATE_TEXT[form.value.state] ?? '未知')

const getData = async () => {
  const res = await getUserInfo()
  if (res.code === 0) {
    form.value = { ...defaultForm(), ...res.data }
  } else {
    ElMessage.error('获取用户信息失败：' + res.msg)
  }
}

const onSubmit = async () => {
  const res = await updateUserInfo({
    UID: form.value.UID,
    nickName: form.value.nickName,
    birth: form.value.birth,
    phone: form.value.phone,
    wechat: form.value.wechat,
    email: form.value.email,
    motto: form.value.motto
  })
  if (res.code === 0) {
    userStore.setUserInfo(res.data || form.value)
    ElMessage.success('保存成功')
    getData()
  } else {
    ElMessage.error('保存失败：' + res.msg)
  }
}

// 修改密码
const pwdFormRef = ref()
const pwdDialogVisible = ref(false)
const pwdForm = reactive({ oldPwd: '', newPwd: '', newPwdAgain: '' })

const pwdRules = {
  oldPwd: [{ required: true, message: '请输入当前密码', trigger: 'blur' }],
  newPwd: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '密码至少 6 位', trigger: 'blur' }
  ],
  newPwdAgain: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    {
      validator: (_rule, value, callback) => {
        if (value !== pwdForm.newPwd) callback(new Error('两次密码不一致'))
        else callback()
      },
      trigger: 'blur'
    }
  ]
}

const openPwdDialog = () => {
  Object.assign(pwdForm, { oldPwd: '', newPwd: '', newPwdAgain: '' })
  pwdDialogVisible.value = true
}

const submitPwd = async () => {
  if (!pwdFormRef.value) return
  await pwdFormRef.value.validate(async (valid) => {
    if (!valid) return
    const res = await updatePassword({
      UID: form.value.UID,
      oldPassword: pwdForm.oldPwd,
      newPassword: pwdForm.newPwd
    })
    if (res.code === 0) {
      ElMessage.success('密码修改成功，请重新登录')
      pwdDialogVisible.value = false
      userStore.logout()
      location.reload()
    } else {
      ElMessage.error(res.msg || '修改失败')
    }
  })
}

getData()
</script>

<style lang="scss" scoped>
.avatar {
  width: 100px;
  height: 100px;
  margin: 0 auto;
  border-radius: 50%;
  background: #eee center / cover no-repeat;
}

.desc {
  margin: 16px 0;
  text-align: center;

  .nick-name {
    font-size: 18px;
    font-weight: 600;
  }

  .role-name {
    font-size: 12px;
    color: #909399;
  }

  .motto {
    margin: 8px 0 0;
    color: #999;
  }
}

.info-list {
  p {
    display: flex;
    align-items: center;
    margin: 10px 0;
    color: #606266;

    .el-icon {
      margin-right: 8px;
    }
  }
}
</style>
