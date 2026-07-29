// 本地 mock 接口示例：开发模式下 vite-plugin-mock 拦截 /api/* 请求
// 在页面里直接 fetch('/api/user') 即可拿到 mock 数据
export default [
  {
    url: '/api/user',
    method: 'get',
    response: () => {
      return {
        name: 'admin',
        role: 'admin'
      }
    }
  }
]
