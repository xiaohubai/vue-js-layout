import request from '@/utils/request'

export function login(data) {
  return request({ url: '/api/login', method: 'post', data })
}

export function getUserInfo() {
  return request({ url: '/api/user/getInfo', method: 'get' })
}
