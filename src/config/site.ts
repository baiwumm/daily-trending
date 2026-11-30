// 站点常量：CTA 与外链的单一来源。
// demo 实例地址走环境变量构建期注入（output: "export" 下 Next 在构建时内联，
// 产物为纯静态 HTML）——换托管只改 env 重部署；无 env 时兜底当前 Trae 实例。
export const DEMO_URL = process.env.NEXT_PUBLIC_DEMO_URL ?? 'https://daily-trending.traesite.cn'

export const REPO_URL = 'https://github.com/baiwumm/daily-trending'
export const ISSUES_URL = `${REPO_URL}/issues`
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`
export const AUTHOR_URL = 'https://baiwumm.com'

// 落地页部署域（与主应用 .env 的 NEXT_PUBLIC_APP_URL 一致），canonical/OG/sitemap 基准
export const SITE_URL = 'https://hot.baiwumm.com'
export const SITE_NAME = '今日热榜'
export const SITE_DESC =
  '看看全网都在聊什么——聚合微博、知乎、B 站、抖音、GitHub 等 47 个平台热榜的纯前端单页应用，无需登录，打开即看'
