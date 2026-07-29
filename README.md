# vue-layout

基于 Vue 3 + Vite 的前端脚手架，顶部导航布局，内置登录/登出、首页、用户中心、错误页与可开关的本地 mock。

## 技术栈

Vue 3 (`<script setup>`) · Vite · vue-router · pinia · element-plus · axios · SCSS · vite-plugin-mock

## 目录结构

```
src/
  api/          接口定义
  assets/       静态资源
  layout/       顶部导航布局 (header / main / footer)
  pinia/        状态管理
  router/       静态路由
  style/        全局样式
  utils/        请求封装
  views/        页面 (login / dashboard / person / error)
mock/           本地 mock 数据
```

## 开始

```bash
pnpm install
pnpm dev          # 默认开启 mock
pnpm mock         # 纯 mock 模式（端口 8080）
pnpm build
```

## mock 开关

通过 `.env.development` 中的 `VITE_USE_MOCK` 控制：

- `true`：使用本地 `mock/` 数据
- `false`：请求经 vite proxy 转发到 `VITE_SERVER_API_URL` 真实后端

默认登录账号：`admin` / `123456`
