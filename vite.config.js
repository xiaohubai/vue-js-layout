import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteMockServe } from 'vite-plugin-mock'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const useMock = env.VITE_USE_MOCK === 'true'

  return {
    base: env.VITE_BASE_NAME || '/',
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url))
      }
    },
    server: {
      port: Number(env.VITE_WEB_PORT) || 8001,
      host: true,
      // 关闭 mock 时，将接口前缀代理到真实后端
      proxy: {
        [env.VITE_API_BASE || '/api']: {
          target: env.VITE_SERVER_API_URL || 'http://127.0.0.1:8000',
          changeOrigin: true,
          rewrite: (path) => path.replace(new RegExp('^' + (env.VITE_API_BASE || '/api')), '')
        }
      }
    },
    build: {
      outDir: 'dist',
      chunkSizeWarningLimit: 2000
    },
    css: {
      preprocessorOptions: {
        scss: { api: 'modern-compiler' }
      }
    },
    plugins: [
      vue(),
      viteMockServe({
        mockPath: 'mock',
        enable: useMock,
        logger: true,
        watchFiles: true
      })
    ]
  }
})
