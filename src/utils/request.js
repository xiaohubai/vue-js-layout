import axios from 'axios'
import { toast } from 'vue-sonner'

const service = axios.create({
  baseURL: import.meta.env.VITE_SERVER_PREFIX_API || '/api',
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 15000,
  withCredentials: true // 凭据走 cookie，请求默认携带
})

/**
 * 401 的善后动作（清登录态、跳登录页）由 router 层注册进来。
 * 这样 request.js 不必 import router / pinia，避免 router → api → request → router 的循环依赖，
 * 也不再隐式依赖 main.js 里 pinia 与 router 的安装顺序。
 */
let onUnauthorized = null

export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler
}

/**
 * 统一失败反馈：业务码非 0 与网络/HTTP 错误都会弹一次 toast，调用方只需管成功分支。
 * 需要自行接管提示（如表单内联报错）时传 skipErrorToast: true。
 * 401 不弹：那是登录态问题，交给 onUnauthorized 跳转，弹提示只会和跳转叠在一起。
 */
function notify(config, message, status) {
  if (config?.skipErrorToast || status === 401) return
  toast.error(message)
}

// 约定后端响应体为 { code, msg, data }，code 为 0 表示成功
service.interceptors.response.use(
  res => {
    const body = res.data
    if (body?.code === 0) return body.data
    const message = body?.msg || '请求失败'
    notify(res.config, message)
    return Promise.reject(Object.assign(new Error(message), { code: body?.code }))
  },
  err => {
    const status = err.response?.status
    // skipAuthRedirect：调用方自行处理 401（如路由守卫的登录态探活），避免与守卫重复跳转
    if (status === 401 && !err.config?.skipAuthRedirect) {
      onUnauthorized?.()
    }
    const message = err.message || '网络异常'
    notify(err.config, message, status)
    return Promise.reject(Object.assign(new Error(message), { status }))
  }
)

export default service
