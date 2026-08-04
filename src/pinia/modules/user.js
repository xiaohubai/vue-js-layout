import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

/**
 * 登录态以后端 cookie 为唯一凭据，前端不存也不读任何 token。
 * 因此这个 store 绝不做持久化：cookie 已经是持久层，再存一份只会带来不一致和 XSS 暴露面。
 * 是否已登录由「能否拉到用户信息」决定，由路由守卫在首次进入时探活并写入这里。
 */
export const useUserStore = defineStore('user', () => {
  const userInfo = ref(null)
  /** 是否已经确定过登录态（无论登录与否），守卫据此决定要不要探活 */
  const resolved = ref(false)
  const isLoggedIn = computed(() => !!userInfo.value)

  function setUserInfo(info) {
    userInfo.value = info || null
    resolved.value = true
  }

  function clearUserInfo() {
    userInfo.value = null
    resolved.value = true
  }

  return { userInfo, resolved, isLoggedIn, setUserInfo, clearUserInfo }
})

export default useUserStore
