import request from '@/utils/request'

/**
 * 拉取当前登录用户信息，凭据为 cookie；未登录时后端应返回 401。
 * skipAuthRedirect：401 由路由守卫决定去向，拦截器不再重复跳转。
 * skipErrorToast：这是探活，失败属于正常分支（未登录），不该弹错误提示。
 */
export function getUserInfo() {
  return request({
    url: '/user/info',
    method: 'get',
    skipAuthRedirect: true,
    skipErrorToast: true
  })
}
