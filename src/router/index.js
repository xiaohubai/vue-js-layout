import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/layout/index.vue'
import { useUserStore } from '@/pinia/modules/user'
import { getUserInfo } from '@/api/user'
import { setUnauthorizedHandler } from '@/utils/request'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/login/index.vue'),
    meta: { public: true }
  },
  {
    path: '/',
    component: Layout,
    children: [
      {
        path: '',
        name: 'home',
        // meta.sidebar 置为 true 即在 main 内启用左侧边栏
        component: () => import('@/views/home/index.vue')
      },
      {
        // 放在 Layout 内，404 页同样带 header / footer
        path: ':pathMatch(.*)*',
        name: 'not-found',
        component: () => import('@/views/error/index.vue'),
        meta: { public: true }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

/**
 * 登录态探活：凭据是后端下发的 httpOnly cookie，前端读不到，
 * 只能用「能否拉到用户信息」来判断，结果缓存在 store 里。
 *
 * pending 用于并发去重：首屏可能同时触发多次导航（如带 redirect 的连续跳转），
 * 没有它会重复打同一个 /user/info。
 */
let pending = null

function ensureResolved(user) {
  if (user.resolved) return Promise.resolve()
  if (pending) return pending

  pending = getUserInfo()
    .then(info => user.setUserInfo(info))
    .catch(() => user.clearUserInfo())
    .finally(() => {
      pending = null
    })

  return pending
}

router.beforeEach(async to => {
  const user = useUserStore()

  // 登录页要知道登录态（已登录得送回首页）；其余公开页（如 404）不必等探活，省一次请求
  if (!to.meta.public || to.name === 'login') await ensureResolved(user)

  if (to.meta.public) {
    // 已登录还去登录页，直接送回首页
    return to.name === 'login' && user.isLoggedIn ? { name: 'home' } : true
  }
  return user.isLoggedIn ? true : { name: 'login', query: { redirect: to.fullPath } }
})

// 任意接口返回 401：清掉登录态并跳登录页，带上当前地址便于登录后回跳
setUnauthorizedHandler(() => {
  useUserStore().clearUserInfo()
  const current = router.currentRoute.value
  if (!current.meta.public) {
    router.replace({ name: 'login', query: { redirect: current.fullPath } })
  }
})

export default router
