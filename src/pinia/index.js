import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

const pinia = createPinia()

// 只有显式声明 persist 的 store 才会落 localStorage，见 modules/ui.js。
// 用户/登录态 store 不开持久化：凭据只在 cookie 里，见 modules/user.js。
pinia.use(piniaPluginPersistedstate)

export default pinia
