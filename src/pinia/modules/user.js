import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

// 登录态：token + 用户信息打平存同一个对象，持久化由 pinia-plugin-persistedstate 处理
export const useUserStore = defineStore(
  'user',
  () => {
    const userInfo = ref(null)
    const isLoggedIn = computed(() => !!userInfo.value?.token)

    function setUserInfo(info) {
      userInfo.value = info || null
    }

    function clearUserInfo() {
      userInfo.value = null
    }

    return { userInfo, isLoggedIn, setUserInfo, clearUserInfo }
  },
  {
    persist: true
  }
)

export default useUserStore
