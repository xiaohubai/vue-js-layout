import { createApp } from 'vue'
import App from '@/App.vue'
import router from '@/router'
import pinia from '@/pinia'

import '@/style.css'
// vue-sonner 自带样式，shadcn-vue 注册表不会帮你引；漏掉它 toast 会渲染但完全不可见
import 'vue-sonner/style.css'

const app = createApp(App)
app.use(pinia) // 必须在 router 之前：守卫里会用到 store
app.use(router)

// 等首次导航（含登录态探活）完成再挂载：期间 index.html 里的 #app-loading 保持可见，
// 既不白屏，也不会出现登录页一闪而过。
router.isReady().then(() => app.mount('#app'))
