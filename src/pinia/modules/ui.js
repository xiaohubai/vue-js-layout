import { defineStore } from 'pinia'
import { ref } from 'vue'

/**
 * 界面偏好：只放「刷新后应该记住、且丢了也不影响正确性」的状态，
 * 例如侧边栏折叠、表格列显隐、每页条数、列表筛选草稿。
 * 凭据、用户身份一律不许进来（见 [[user]] store 的说明）。
 */
export const useUiStore = defineStore(
  'ui',
  () => {
    const sidebarCollapsed = ref(false)

    function toggleSidebar() {
      sidebarCollapsed.value = !sidebarCollapsed.value
    }

    return { sidebarCollapsed, toggleSidebar }
  },
  // 整个 store 写入 localStorage，key 为 'ui'；新增偏好字段无需改这里
  { persist: true }
)

export default useUiStore
