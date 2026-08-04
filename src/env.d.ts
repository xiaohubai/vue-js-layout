/**
 * import.meta.env 的类型声明。项目是 JS，不做类型检查，
 * 但 VS Code / WebStorm 会读这个文件给出补全和提示。
 * 新增 VITE_ 变量时同步加在这里，同时别忘了改三个 .env 文件。
 */
interface ImportMetaEnv {
  /** 站点名，用于 title、header、footer */
  readonly VITE_APP_NAME: string
  /** 请求 baseURL 前缀，默认 /api */
  readonly VITE_SERVER_PREFIX_API: string
  /** 开发代理目标；mock 模式下不配置，代理不挂载 */
  readonly VITE_SERVER_API_URL?: string
  /** 请求超时毫秒数，默认 15000 */
  readonly VITE_API_TIMEOUT: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
