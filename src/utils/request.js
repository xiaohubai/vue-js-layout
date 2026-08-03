import axios from 'axios'
import router from '@/router'
import { useUserStore } from '@/pinia/modules/user'

const service = axios.create({
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 15000,
  withCredentials: true // 请求默认带 cookie
})

service.interceptors.response.use(
  res => {
    const body = res.data
    if (body.code === 0) return body.data
    return Promise.reject({ message: '网络异常', status: body.code })
  },
  err => {
    const status = err.response?.status
    if (status === 401) {
      useUserStore().clearUserInfo()
      router.push('/login')
    }
    return Promise.reject({ message: '网络异常', status })
  }
)

export default service


