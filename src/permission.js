import router from '@/router'
import { useUserStore } from '@/pinia/modules/user'

// 登录页白名单：无需 token 即可访问
const whiteList = ['login', 'notFound']

router.beforeEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · Vue Layout` : 'Vue Layout'

  const userStore = useUserStore()
  const hasToken = !!userStore.token

  if (whiteList.includes(to.name)) {
    // 已登录访问登录页，重定向到首页
    return hasToken && to.name === 'login' ? { name: 'dashboard' } : true
  }

  // 需要登录但未登录，跳转登录页并记录来源
  if (!hasToken) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }

  return true
})

export default router
