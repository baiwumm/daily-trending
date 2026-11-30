# Product Marketing Context — 今日热榜（daily-trending）

> 本文件是 seo-audit / schema / ai-seo / product-marketing 等技能的共享语境文件。
> 内容与仓库事实保持同步：平台清单以 `src/config/hot-list.tsx`（hotItemsConfig）为唯一真源。

## 产品是什么

今日热榜（daily-trending）：聚合微博、知乎、B 站、抖音、GitHub 等 47 个中文互联网平台热榜的单页应用。纯聚合前端——无数据库、无用户系统、无自建后端；数据由 Next.js Route Handlers（`src/app/api/<platform>/route.ts`）在服务端抓取各平台上游接口，统一映射为 `HotListItem[]` 返回客户端渲染。

- 开源协议：MIT；仓库 <https://github.com/baiwumm/daily-trending>
- 官方站点：<https://hot.baiwumm.com>（现为项目落地页；完整应用可一键自部署）
- 在线体验：<https://daily-trending.traesite.cn>
- 开放 API：`GET /api/<value>` 返回统一 `IResponse` 契约（见 README）

## 受众

1. **终端用户**：想一页看完全网热点的中文互联网用户（内容消费者）
2. **自部署者 / 开发者**：fork 后部署到 Vercel / EdgeOne Pages / 自托管的开发者；以及消费开放 API 做二开的人
3. **贡献者**：新增平台数据源、改进界面的开源贡献者

## 核心 SEO 关键词

- 品类词：今日热榜、全网热榜、热榜聚合、热搜榜
- 平台词（高意图，「平台名 + 热榜」）：微博热榜、知乎热榜、B站热榜、抖音热榜、百度热搜、GitHub Trending 等——对应 47 个 `/hot/[platform]` 静态落地页
- 长尾：XX 热榜多久更新 / XX 热搜排名依据 / 热榜聚合网站

## 差异点（E-E-A-T 支点）

- 一页聚合 47 个平台，按分类分节 + 锚点导航，免装多个 App
- 服务端缓存窗口约 30 分钟 + 手动强刷拿实时数据，「xx 前更新」真实标注
- 开源、可自部署、开放 API 契约稳定（`IResponse`）

## 语气与语言

全站简体中文；文案直给、不堆砌修饰词；技术文档中文为主、术语保留英文原词。

## 注意事项

- `NEXT_PUBLIC_APP_DESC`（短口号）驱动 Header 副标题与 og 图排版；SEO 长描述走独立字段，勿混用
- 生产部署形态会变（落地页 / 完整 app），对外描述以本文件与 README 为准
