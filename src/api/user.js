import service from '@/utils/request'

export const login = (data) =>
  service({ url: '/v1/login', method: 'post', data })

export const captcha = () =>
  service({ url: '/v1/captcha', method: 'get' })

export const getUserInfo = () =>
  service({ url: '/v1/get/userInfo', method: 'get' })

export const updateUserInfo = (data) =>
  service({ url: '/v1/update/userInfo', method: 'post', data })

export const updatePassword = (data) =>
  service({ url: '/v1/update/password', method: 'post', data })
