<template>
  <aside
    :class="[
      'shrink-0 border-r border-sidebar-border bg-sidebar text-sm text-sidebar-foreground transition-[width] duration-200',
      collapsed ? 'w-16' : 'w-56'
    ]"
  >
    <div class="flex h-full flex-col">
      <!-- 菜单待开发 -->
      <div class="min-h-0 flex-1 overflow-y-auto px-4 py-6">
        <span v-if="!collapsed">待开发</span>
      </div>

      <div class="border-t border-sidebar-border p-2">
        <button
          type="button"
          class="flex h-8 w-full items-center justify-center rounded-md text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          :aria-label="collapsed ? '展开侧边栏' : '收起侧边栏'"
          @click="ui.toggleSidebar()"
        >
          <PanelLeftIcon class="size-4" :class="collapsed && 'rotate-180'" />
        </button>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { PanelLeftIcon } from '@lucide/vue'
import { useUiStore } from '@/pinia/modules/ui'

// 折叠状态存在 ui store 里并持久化，刷新后保持
const ui = useUiStore()
const collapsed = computed(() => ui.sidebarCollapsed)
</script>
