import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import { createApp } from 'vue'
import App from '@/App.vue'
import router from '@/router'
import pinia from '@/pinia'

import '@/style.css'

const app = createApp(App)
app.use(pinia)
app.use(router)
app.mount('#app')
