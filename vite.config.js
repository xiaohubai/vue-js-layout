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
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        // shadcn-vue 官方注册表生成的组件仍从 lucide-vue-next 导入图标，
        // 而该包已废弃并更名为 @lucide/vue（导出的图标名一致），此处做重定向。
        'lucide-vue-next': '@lucide/vue'
      }
    },
    server: {
      port: Number(env.VITE_WEB_PORT) || 8080,
      host: true,
      // 配了前缀 + 目标后端的环境才挂反向代理（mock 模式由 mock 拦截，不挂）。
      // 不做 rewrite：与生产环境由网关按 /api 前缀转发的行为保持一致。
      ...(env.VITE_SERVER_PREFIX_API && env.VITE_SERVER_API_URL
        ? {
            proxy: {
              [env.VITE_SERVER_PREFIX_API]: {
                target: env.VITE_SERVER_API_URL,
                changeOrigin: true
              }
            }
          }
        : {})
    },
    build: {
      outDir: 'dist',
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          // 框架层单独成 chunk，业务代码改动不会让用户重下框架。
          // 用函数形式：Vite 8 底层 rolldown 不支持对象形式的 manualChunks。
          manualChunks(id) {
            if (/node_modules\/(\.pnpm\/)?(vue|vue-router|pinia)[@/]/.test(id)) {
              return 'vue'
            }
          }
        }
      }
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
