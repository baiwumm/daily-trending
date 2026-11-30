# 贡献指南

感谢愿意花时间改进 今日热榜（daily-trending）。提 PR 前请先读这一页，以及 [`AGENTS.md`](./AGENTS.md) 里的项目约定。

## 环境要求

- Node.js 22（Next.js 16 最低要求 20.9；CI 与上游健康巡检工作流使用 22）
- pnpm（版本由 `package.json` 的 `packageManager` 字段锁定，本项目**仅支持 pnpm**）

## 本地启动

```bash
pnpm install
pnpm dev      # http://localhost:3000
```

`.env` 已随仓库提交（全部为 `NEXT_PUBLIC_*` 公开变量），克隆后无需额外配置即可启动。本地调试与代理排查见 [`docs/development.md`](./docs/development.md)。

## 提交前必须通过

```bash
pnpm lint          # eslint
pnpm typecheck     # next typegen && tsc --noEmit
pnpm build         # 生产构建（内含类型检查）
```

CI 会在 push main 与所有 PR 上跑同一组命令（`.github/workflows/ci.yml`）。

## 提交信息

使用 Conventional Commits + 中文描述（`feat` / `fix` / `perf` / `chore` / `refactor` / `style` / `docs` / `ci`），参考 `git log`。

会话中有 AI 参与时，按 `ai-commit-trailer` skill 追加 trailer 块，要点见 [`AGENTS.md`](./AGENTS.md) 的「AI 参与的提交」一节；提交前须通过该 skill 的 `check`（exit 0）。纯人工改动不加任何 AI trailer。

## 代码约定（摘要）

完整清单见 [`AGENTS.md`](./AGENTS.md) 与 [`docs/development.md`](./docs/development.md)，最常踩的几条：

- `hotItemsConfig` 的 value 即路由路径：新增/改名时 `src/app/api/<value>/` 两处同步，改完本地请求一次验证
- 上游请求一律走 `src/lib/request.ts` 的 `fetchJson` / `fetchText`（UA、15s 超时、revalidate 已统一处理），不要绕过
- `IResponse` 契约与 `successResponse` / `errorResponse` 语义是前端全局依赖，保持原样；确需改动先开 issue 讨论
- UI 一律用 HeroUI 组件 + Tailwind utility；写 HeroUI v3 API 前先读 `.agents/skills/heroui-react`
- 私密变量只进 `.env.local`（已 gitignore）；任何情况下不提交密钥

## 报告问题

- 可复现的缺陷 → [Bug report](https://github.com/baiwumm/daily-trending/issues/new?template=bug_report.yml)
- 使用与部署问题 → [Discussions Q&A](https://github.com/baiwumm/daily-trending/discussions/categories/q-a)
- 安全问题 → 走私密报告，见 [`SECURITY.md`](./SECURITY.md)

## PR 流程

1. 开 issue 或 discussion 说明要解决的问题（小的文档/拼写修正可直接提 PR）
2. 一个 PR 只做一件事，避免夹带无关重构
3. 填完 PR 模板里的验证结果，尤其是 lint / tsc / build 的实际输出
4. CI 全绿后由维护者合并
