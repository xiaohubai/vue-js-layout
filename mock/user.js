// 本地 mock 接口示例：mock 模式下 vite-plugin-mock 拦截 /api/* 请求
// 页面里调用 request({ url: '/api/xxx' }) 即可拿到 mock 数据
export default [
  {
    url: '/api/login',
    method: 'post',
    response: () => {
      return { code: 0, data: { token: 'e8b1a2c4-6f3d-4a9e-9c7b-2d5f8a1e0b3c' } }
    }
  },
  {
    url: '/api/user/getInfo',
    method: 'get',
    response: () => {
      return { code: 0, data: { name: 'admin', role: 'admin' } }
    }
  }
]
