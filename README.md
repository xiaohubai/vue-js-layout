# vue-layout

基于 Vue 3 + Vite 的前端脚手架骨架，仅保留整体布局架构（header / main / footer），无页面、无样式、无图片，待自行设计。

## 技术栈

Vue 3 (`<script setup>`, JavaScript) · Vite · vue-router · pinia · shadcn-vue（Reka UI + Tailwind CSS v4 + @lucide/vue）· vite-plugin-mock

## 目录结构

```
src/
  layout/       布局骨架 (AppHeader / main / AppFooter)
  lib/          cn 工具
  pinia/        状态管理
  router/       静态路由
  views/        页面（Home 占位）
  style.css     全局样式（Tailwind 入口 + shadcn 设计令牌）
  main.js       应用入口
mock/          本地 mock 接口（仅 mock 模式生效）
```

## 环境与脚本

三个 Vite mode 对应三个环境，mock 只在 mock 模式开启：

| 命令 | mode | 环境 | mock | env 文件 |
|---|---|---|---|---|
| `pnpm dev` | development | 测试环境 | 关 | `.env.development` |
| `pnpm mock` | mock | mock 环境 | 开 | `.env.mock` |
| `pnpm build` | production | 线上环境 | 关 | `.env.production` |
| `pnpm preview` | — | 预览构建产物 | 关 | — |

## 添加 shadcn-vue 组件

```bash
pnpm dlx shadcn-vue@latest add button
```

## Mock

`pnpm mock` 下，`vite-plugin-mock` 自动拦截 `/api/*` 请求，由 `mock/` 下的模块响应。`pnpm dev` / `pnpm build` 不含 mock。

页面里直接 `fetch('/api/user')` 即可拿到 mock 数据。新增接口在 `mock/` 下加文件：

```js
export default [
  { url: '/api/user', method: 'get', response: () => ({ name: 'admin' }) }
]
```

## Request

`src/utils/request.js` 基于 axios 封装：baseURL 与 timeout 从 env 读、请求带 cookie、统一业务码。

```js
import request from '@/utils/request'

// 成功直接拿到 data；失败 reject
const user = await request({ url: '/api/user', method: 'get' })
```

- baseURL 取 `VITE_API_BASE_URL`，留空走相对路径（mock 模式由 `vite-plugin-mock` 拦截，dev 模式走 vite 代理）。
- 请求默认带 cookie（`withCredentials: true`）。
- 响应结构假设 `{ code, message, data }`，`code === 0` 为成功，其余按业务错误 reject；按真实后端约定调整 `src/utils/request.js`。

## 登录与路由

- `/login` 登录页（全屏，无全局 header/footer）；`/` 首页（需登录）；其余未匹配跳 error 页。
- 登录态存于 `src/pinia/modules/user.js`（localStorage 持久化），路由守卫读 `isLoggedIn`：未登录跳 `/login`，已登录访问 `/login` 跳 `/`。
- mock 账号：`admin` / `123456`（仅 mock 模式生效，`mock/user.js` 的 `/api/login`）。
- 首页：左侧栏（新对话 + 历史 + 底部圆形头像）+ 右侧对话区（输入框，本地 mock 假回复）。
