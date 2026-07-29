import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import { viteMockServe } from 'vite-plugin-mock'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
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
      // 配了前缀 + 目标后端的环境才挂反向代理（mock 模式由 mock 拦截，不挂）
      ...(env.VITE_SERVER_PREFIX_API && env.VITE_SERVER_API_URL
        ? {
            proxy: {
              [env.VITE_SERVER_PREFIX_API]: {
                target: env.VITE_SERVER_API_URL,
                changeOrigin: true,
                rewrite: path =>
                  path.replace(new RegExp('^' + env.VITE_SERVER_PREFIX_API), '')
              }
            }
          }
        : {})
    },
    build: {
      outDir: 'dist',
      chunkSizeWarningLimit: 2000
    },
    plugins: [
      vue(),
      tailwindcss(),
      viteMockServe({
        mockPath: 'mock',
        enable: mode === 'mock',
        logger: false
      })
    ]
  }
})
