import { defineStore } from 'pinia'
import { login as loginApi, getUserInfo } from '@/api/user'

export const useUserStore = defineStore('user', {
  state: () => ({
    token: '',
    userInfo: {}
  }),
  persist: true,
  actions: {
    async login(form) {
      const res = await loginApi(form)
      if (res.code === 0) {
        this.token = res.data.token
        this.userInfo = res.data
        return true
      }
      return false
    },
    async fetchUserInfo() {
      const res = await getUserInfo()
      if (res.code === 0) {
        this.userInfo = res.data
        return true
      }
      return false
    },
    setUserInfo(data) {
      this.userInfo = { ...this.userInfo, ...data }
    },
    logout() {
      this.token = ''
      this.userInfo = {}
      localStorage.clear()
      sessionStorage.clear()
    }
  }
})
