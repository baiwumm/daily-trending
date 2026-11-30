# 开发约定与环境

> **何时读**：写任何代码前。代码风格、命名、注释、提交规范、环境变量与本地调试注意事项都在这里。

---

## 代码风格

- **格式化**：Prettier 负责，以 `prettier/prettier`（warn）接入 ESLint；`.prettierrc` 锁定单引号、无分号、`endOfLine: auto`、printWidth 120（延续项目原有风格基线）。
- **Lint 规则**：项目自定义规则均为 warn（`no-console`、未用变量 `_` 前缀豁免等）；`eslint-plugin-react-hooks` v7 的 React Compiler 规则（`purity` / `refs` / `set-state-in-effect` / `set-state-in-render` / `immutability` 等）为 **error**，不得用 `eslint-disable` 绕过：
  - 不在渲染期写 ref 或改 state；需要跟随 prop / 外部 store 事件重置或捕获状态时，用 React 官方「渲染期按 prev 调整」模式（见 `HotSearch`、`HotCard` 的 `prevXxx` 写法），不要在 effect 内同步 `setState`
  - effect 的同步执行期不要触发带同步 `setState` 的请求；自动请求统一经 `useRequest` 的 `scheduleAuto`（`setTimeout`）调度，事件路径才允许即时 loading 反馈
  - `useMemo` / `useCallback` 依赖保持完整（`use-memo` / `preserve-manual-memoization`）；TanStack Virtual 触发的 `incompatible-library` warn 属已知基线，勿新增抑制注释
- **import 顺序**（`import/order`，warn）：type → builtin → external → internal → parent/sibling/index，组间保留空行。
- **JSX props 排序**（`react/jsx-sort-props`，warn）：保留字最先 → shorthand 其次 → 其余字母序 → 回调最后。
- **JSX 自闭合**：`react/self-closing-comp` 强制自闭合。
- **语句空行**（`padding-line-between-statements`）：`return` 前必须空行，声明语句与其他语句之间空行。
- 写完代码先 `pnpm lint:fix` 适配规则。

## 命名与路径

- **命名**：组件目录 PascalCase + `index.tsx`；hooks 文件 `use-xxx.ts`；store 文件 `useXxxStore.ts`；其余文件/变量 camelCase 或 kebab-case。
- **路径别名**：`@/*` → `src/*`，`#/*` → 项目根目录。

## 注释与文案

- 中文 JSDoc；源码文件保留文件头描述注释惯例，说明放在「为什么」而非「做了什么」。
- 全站中文注释与文案。

## 提交规范

- Conventional Commits + 中文描述（`feat:` / `fix:` / `perf:` / `chore:` / `refactor:` / `style:` / `docs:` / `ci:`），参考 `git log`。
- 主干开发，分支 `main`；发版流程见 [release.md](./release.md)。
- 会话中有 AI 参与时，正文后空一行追加连续 trailer 块，写法以 `ai-commit-trailer` skill 为唯一规范（要点见 `AGENTS.md`「AI 参与的提交」，提交前须通过该 skill 的 `check`）：

  ```text
  Co-authored-by: ZCode <noreply@zcode.ai>
  Assisted-by: ZCode:GLM-5.3-Flash
  ```

  - `Co-authored-by` 是 GitHub 唯一解析的 AI 署名 trailer（驱动多作者展示、贡献者列表与贡献计数），只写产品名 + registry 邮箱，模型名不得写进姓名
  - `Assisted-by` 仅作披露（GitHub 不解析），格式为 `host:model`
  - 身份按实际运行本次会话的产品匹配该 skill 的 `references/agents.json`；纯人工改动不加任何 AI trailer

## UI 规范

- 一律使用 HeroUI 组件与 Tailwind 工具类。
- 写 HeroUI v3 API 前先读 `.agents/skills/heroui-react` Skill，**不凭记忆写 API**（本地完整文档在 `.heroui-docs/react`，工具生成、已 gitignore、勿手工编辑）。

## 环境与依赖

- **`.env` 已提交到仓库**（`.gitignore` 以 `!.env` 反选纳入版本控制），全部为 `NEXT_PUBLIC_*` 公开变量：站点名称/描述/URL、ICP/公安备案号、百度/Google/Clarity 统计 ID。作者展示信息不进环境变量：由 `src/lib/author.ts` 从 package.json 仓库地址取 GitHub 用户名，并从 GitHub 账户拉取 bio 与头像（缓存一天）。`layout.tsx` 的 metadata 在构建期内联读取这些值——缺失时构建不报错，但站点标题/描述/统计 ID 为空。
- **新私密变量走 `.env.local`**（`.env.*` 被 ignore），命名大写下划线；服务端专用变量不加 `NEXT_PUBLIC_` 前缀。禁止提交 `.env.local` 或任何私密密钥。
- 缓存窗口变量：`NEXT_PUBLIC_HOT_CACHE_SECONDS` 覆盖**服务端**缓存窗口（60~3600 秒，代码默认 300，仓库 `.env` 已设 1800；越界收敛到边界值，非法值回退默认）。该窗口同时决定 CDN `s-maxage`、Next `revalidate` 与搜索索引过期口径，是上游请求量与边缘函数调用量的主要杠杆；客户端刷新冷却另由常量 `CLIENT_COOLDOWN_SECONDS`（固定 300 秒）控制，两者刻意解耦——放大服务端窗口不影响手动强刷拿最新数据。改动前须一并评估（定义见 [architecture.md](./architecture.md) 架构要点）。
- **无数据库、无后端服务**；唯一外部依赖是各平台上游接口（反爬与抓取规范见 [add-hotlist.md](./add-hotlist.md)）。
- **overrides 统一写在 `pnpm-workspace.yaml`**（pnpm 11 不再读取 package.json 内嵌的 `pnpm` 字段）：`@adobe/react-spectrum@3.47.3` 为 HeroUI 依赖兼容固定项，升级 HeroUI 时一并评估；其余条目用于把 Dependabot 告警涉及的传递依赖钉到已修补版本（`minimatch@10.x` 等带主版本选择器，只命中对应大版本，不误伤共存旧链）。
- **依赖更新**：Dependabot 每周一 09:00（Asia/Shanghai）提 PR——npm minor/patch 与 github-actions 各自分组，TypeScript major 暂忽略、留人工评估。合并前跑 `pnpm lint` + `pnpm typecheck` + `pnpm build`；Next/HeroUI/React 大版本仍按硬性规则先沟通。
- 新增依赖需克制：能用原生 API / 现有能力实现的不引库；引入前说明理由。
- `pnpm dev` / `pnpm build` 无需任何上游密钥；上游接口不可达只影响榜单数据，不阻塞构建。

## 生成物与本地调试

- `.heroui-docs/`、`next-env.d.ts`、`.next/` 为工具/构建生成，勿手工编辑、勿提交。
- **线上部署在 EdgeOne Makers**：脚本/curl 直连 `hot.baiwumm.com/api/*` 不会被挑战页拦截，但响应可能命中缓存返回旧数据（URL 加 `?t=` 绕过）；服务端巡检与反复接口调试仍建议走本地构建服务（`pnpm build && pnpm start` 后访问 `127.0.0.1:3000`），避免高频回源触发上游风控。
- README 的 Next 徽章为发版钩子自动同步，机制见 [release.md](./release.md)。
