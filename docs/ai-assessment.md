# AI 开发状态评估

- 最近评估日期：2026-11-28
- 项目栈：前端 React 19 + Refine 5 + TypeScript + Vite（CSS-first）；后端 Go + Connect RPC（`proto/ontoaxis/v1`）
- 流程：Standard Flow（判定依据：完整的“前端体验与设计系统”会跨多个页面/模块，改变全局 IA、组件约定与界面行为，不属于 ≤1 小时且行为不变的小修）

## 能力域状态

| 层 | 能力域 | 状态 | 依据（evidence） |
|---|---|---|---|
| 底座 | 0 上下文与约束 | 🟢 | `AGENTS.md`、`docs/workflow/RUNBOOK.md` 提供可执行规则、Stage/change 门禁与命令；`Makefile` 有 build/test/lint/vet/proto-lint/generate-check；`openspec --version` = 2.1.0，`node --version` = v26.13.1（满足 ≥22.20.0）。`AGENTS.md`/RUNBOOK 自身状态仍为 draft，但内容可执行、未见治理矛盾。 |
| 底座 | 2a 全局 UX 骨架 | 🟡 | `docs/design/information-architecture.md`（draft，2026-11-25）已有目标 IA、对象类型 hub、项目切换器、导航分组、路由契约、10 类状态契约与 P0–P3 迁移顺序；但 `web/src/App.tsx` 仍是 6 个平级 CRUD 路由，`AppLayout.tsx` 无项目切换器/分组，且 IA 的 Q1/Q4/Q5 等关键取舍未定稿。 |
| 底座 | 3 UI 设计系统 | 🟡 | `web/src/styles/tokens.css`（162 行）已落三层 token，`docs/design/tokens.md` 有完整 token/对比度草案；但 `web/src/styles/` 只有 `tokens.css`，没有 base/components 层；`web/src/components/` 只有 `PageHeader/Pagination/Modal/AsyncState/AppLayout`，无 Button/Table/Tabs/Inspector/Toast 等组件约定；`web/src/styles.css` 仍有 6 处硬编码 `rgba(...)`；反 AI-slop 规则只在设计文档，未写入 `AGENTS.md`；无 Storybook/视觉基线。 |
| 底座 | 4a 契约规范 | 🟢 | `proto/buf.yaml` 启用 STANDARD lint 与 FILE breaking；`proto/buf.gen.yaml` 固定生成 Go/Connect/OpenAPI/ES TypeScript 到 `web/src/generated`；`make generate-check` 检查生成物未提交变更，proto 与生成物在版本控制中。 |
| 循环 | 1 需求与规格 | 🟡 | `docs/design/brief.md` 已有 J1–J4、设计原则与成功标准，但仅为 draft；没有 `docs/stages/stage-3-*` brief/AC/change map，也没有对应的活跃 OpenSpec change；`docs/design/README.md` 明确“实施前需负责人决定新建 Stage 3 或在 Stage 2 扩展”。 |
| 循环 | 2b 局部 UX | 🟡 | IA 已有页面清单、对象类型 hub tab、路由与 10 类状态契约，但尚未拆成按页面/按 change 的交互规格与验收；当前页面仍为 6 个平级 CRUD 页面，空/错/403/降级等状态未统一实现。 |
| 循环 | 4b 契约实例 | 🟡 | `web/src/api/types.ts` 注释明确当前是手写 typed client 契约基线，待 `oa-contracts` 生成 OpenAPI/TS 客户端后替换；`web/src/api/rest-data-provider.ts:20-29` 因 proto 无 `google.api.http` 注解而手写 `RESOURCE_PATHS`；`web/src` 中未发现对 `web/src/generated` 的引用。已知债务，尚未到“前后端各写各的”不可验证程度。 |
| 循环 | 5 并行实现 | 🟢 | `web/package.json` 有 `check`/`test`/`test:e2e`；`pnpm check` 通过，`pnpm test` 6 个文件 35/35 通过；`Makefile` 提供后端 build/test/test-race/vet/lint；前端 mock 模式与后端测试可独立跑通。 |
| 循环 | 6 验证闭环 | 🟡 | `web/playwright.config.ts` 只有 chromium、无 screenshot/visual diff；`web/e2e` 只有行为 smoke/审批用例，无 `toHaveScreenshot`；`.github/workflows/ci.yml` 的 frontend job 只跑 check/build/test，Playwright 在单独的 `fullstack-e2e.yml`；无 Lighthouse/bundle budget。 |
| 循环 | 7 加固交付 | 🟢 | `.github/workflows/ci.yml` 有 lint/test/build 卡口；`docs/stages/stage-2-change-batch-review.md` 等有 change 评审记录；`openspec/changes/archive/` 与 Stage exit report 提供归档/退出追溯；`AGENTS.md` 规定不自动批准/归档/宣布完成。 |

## 已知缺口（agent 必读）

- 用户已确认（2026-11-28，用户陈述）：按**独立 Stage 3**推进，且 Stage 2 正式退出后再启动；不得把 Stage 2 写成 exited。
- 用户已确认（2026-11-28，用户陈述）：`docs/design` 是唯一设计源，由 klb3713 最终拍板；当前 5 份设计文档全部是 draft，实施前需升为 approved。
- 用户已确认（2026-11-28，用户陈述）：已有外部用户研究，稍后补记录；在记录补入 `docs/design/brief.md` 前，该文件“目前没有用户研究记录”仍是仓库事实，不能把假设写成已验证。
- Stage 2 退出报告仍为 `exit candidate pending owner confirmation`：S2-AC-05 未通过，E2E-05/06/09 的 Compose 侧仍有部分项；2026-11-28 负责人已决定 Compose-only 到正式发布，S2-AC-08 整条移出并由 `delivery-runtime-acceptance` 承接。
- 设计约束：React 19 + Refine + TypeScript + Vite、CSS-first；Radix 可选，shadcn/Tailwind 需单独决策；WCAG 2.2 AA；en/zh；v1 不做暗色模式/移动端。
- 前端契约仍有手写适配层，`oa-contracts` 尚未开 change；任何新增页面/路由（项目 URL、数据集详情、对象类型 hub）都要先补契约，不要直接写页面。
- 视觉验证尚未建立：Playwright 有行为 E2E，但没有截图基线/视觉 diff；性能预算（Lighthouse/bundle size）也未在 CI 检查。
- `AGENTS.md` 没有指向 `docs/ai-assessment.md` 的“AI 开发状态”指针；用户 2026-11-28 明确暂不添加。

## 行动项（按优先级）

1. 底座 2a/3：用 `grilling` 逐条定 IA 的 Q1/Q4/Q5 等取舍，用 `frontend-design` + `theme-factory` + `web-design-guidelines` 把 token v0.1 扩成组件层、状态与无障碍约定，并把 anti-slop 规则写入 `AGENTS.md` → 预期产物：`docs/design` approved、组件/token 规范、可执行的视觉基线计划。
2. 循环 1：Stage 2 正式退出后，用 `stage-change-workflow` 建 Stage 3 brief、change map 与 change proposals（建议拆 `web-design-foundation`、`web-ia-shell`、`web-core-pages-refresh`、`web-contract-gap`、`stage-3-ui-integration`）→ 预期产物：可评审的 Stage 3 计划与 AC。
3. 循环 4b：在 Stage 3 内开 `oa-contracts`（或等价 change），把 `web/src/api/types.ts` 与 `rest-data-provider.ts` 换成从 OpenAPI/Connect 生成的客户端与适配层 → 预期产物：生成 TS client、路径单一事实来源、前后端同源契约。
4. 循环 6：引入 DevLens MCP 或 PageLens + Playwright `toHaveScreenshot`，并把 Lighthouse/bundle budget 接入 CI → 预期产物：视觉回归基线、性能预算门禁。
5. 底座 0：`AGENTS.md` 暂无“AI 开发状态”指针；用户 2026-11-28 明确暂不添加，后续如需要再补 → 预期产物：可选，不阻塞当前 Stage 3。

## 推荐 skills

- 0 上下文与约束：`writing-for-agents`（把设计/反 slop 约束写成 agent 可执行规则）；可选 `stage-project-bootstrap`（治理文档从 draft 升 approved 的审计）。
- 1 / 2a / 2b：`grilling`（拷问 IA/需求取舍）。
- 3 UI 设计系统：`frontend-design`、`theme-factory`、`web-design-guidelines`、`ui-ux-pro-max`（按需）。
- 4a/4b：`stage-change-workflow`（开 `oa-contracts` change 并走归档门）。
- 5/6/7：`stage-change-workflow`、Playwright、DevLens MCP 或 PageLens、Lighthouse。
- 全流程治理：`stage-change-workflow`（Stage 3 brief/change 实施/归档/Stage exit 两道门）。

## 评估历史

- 2026-11-28：首次评估；底座 0/4a 🟢，2a/3 🟡；循环 5/7 🟢，1/2b/4b/6 🟡；结论：可作为独立 Stage 3，但须在 Stage 2 正式退出后启动，先补设计基线、契约实例与视觉验证闭环。
