# landing — 今日热榜官方落地页

> 本分支（feat/landing）为 **orphan 分支**：只含落地页源码，与 main 等
> app 分支无共同历史（互不 merge）；应用源码见 `main` 分支，fork 自部署
> 也走 main。生产站 hot.baiwumm.com 由 EdgeOne Pages 按本分支构建托管。

纯静态单页（Next `output: "export"`），自带独立依赖（package.json，
pnpm 安装），产物 `out/` 由 EdgeOne Pages 托管（构建配置在仓库根
`edgeone.json`，仅本分支存在）。

- 技术栈：Next 16 + HeroUI 3.2.7 + Tailwind CSS 4，暗色单主题，无客户端交互 JS
- demo 入口走构建期环境变量 `NEXT_PUBLIC_DEMO_URL`（无 env 时兜底 Trae 实例），
  换托管只改 env 重部署
- 平台清单与主应用 `src/config/hot-list.tsx` 的 `hotItemsConfig` 同源手工维护
  （`src/config/platforms.ts`）
- 截图在 `public/screenshots/`，来自在线实例；界面大改时需重新截取替换

```bash
pnpm install --frozen-lockfile
pnpm run build   # 产出 out/
pnpm run dev     # 本地预览
```

> 依赖统一走 pnpm（锁定 pnpm-lock.yaml）：EdgeOne Pages 构建环境的 npm
> install 存在 `Invalid Version` 启动期失败（2026-11-30 实测），平台命令经
> `npx pnpm@12.11.2` 绕行（见仓库根 edgeone.json，与 token-usage landing
> 同款方案）。本地请使用 pnpm ≥ 10。
