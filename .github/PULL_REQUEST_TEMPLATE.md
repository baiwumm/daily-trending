## 变更说明

<!-- 一句话说明「为什么改」，以及改前改后的行为差异 -->

Closes #

## 涉及范围

- [ ] 页面与路由（`src/app`）
- [ ] 组件（`src/components`）
- [ ] 数据层与接口（`src/lib`、`src/app/api`、`src/config`）
- [ ] SEO / 元信息 / 结构化数据
- [ ] 仅仓库级（`docs/`、`.github/`、根配置）

## 一致性与契约检查

- [ ] 若改 `hotItemsConfig`：value 即路由路径，`src/app/api/<value>/` 两处已同步，且本地已请求一次验证
- [ ] 若改上游抓取：走 `src/lib/request.ts` 的 `fetchJson` / `fetchText`，未绕过统一 UA 与超时
- [ ] 未破坏 `IResponse` 契约与 `successResponse` / `errorResponse` 语义
- [ ] 若改 metadata：标题主词与页面 h1 一致，canonical 与 sitemap 指向同一 URL
- [ ] 行为变化已回写对应文档（architecture / development / add-hotlist）

## 验证结果

<!-- 填实际跑过的命令与结果；未跑的项写明原因 -->

- 本地 `pnpm lint`：
- 本地 `npx tsc --noEmit`：
- 本地 `pnpm build`：

## 截图 / 录屏

<!-- UI 变更必填；无视觉变化可删除本节 -->
