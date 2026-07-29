import { createApp } from 'vue'
import App from '@/App.vue'
import router from '@/router'
import pinia from '@/pinia'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import '@/permission'
import '@/style/index.scss'

const app = createApp(App)

// 全量注册 element-plus 图标
for (const [name, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(name, component)
}

app.use(pinia)
app.use(router)
app.use(ElementPlus)
app.mount('#app')
