# Stage 3 Brief：工作台设计系统与界面统一

日期：2026-11-29；状态：`in_progress`（G0 已确认「路线 C：整包采用」与「方案 B：显式主题设置」，E 未确认）
触发原因：界面统一跨 change、跨会话，涉及多页面共享壳层与组件；under `stage-change-workflow` 需 Stage-lite brief。
前置：Stage 2 已 `exited`（2026-11-28，见 [`stage-2-exit-report.md`](stage-2-exit-report.md)）。
目标设计：[`ARCHITECTURE.md`](../../ARCHITECTURE.md) §10；输入：[`docs/design/`](../design/README.md)、[`quiet-desktop-design-system/`](../../quiet-desktop-design-system/README.md)。

## 1. 目的

Stage 1 建工作台、Stage 2 补运行时，但 `oa-web` 样式是边做边加的集合，缺统一可访问性基线。本 Stage 不新增业务能力，把 Quiet Desktop Design System 作为 `oa-web` 唯一视觉基座：一套 token 真源、统一可读可访问的页面壳层与状态、可扩展的组件规范。

## 2. 交付与不交付

交付：token/组件 primitives 进入 `web/src/styles/quiet/`（只留一个 token 真源）；14px/13px/12px 字号、1440px 内容宽度、224px 侧栏、64px 顶栏的适配；侧栏分组导航 + 顶栏 + 页头 + 用户/语言区；PageHeader、Modal（含焦点管理）、Pagination、AsyncState；Projects 试点（创建/搜索/分页/空态/错误态/校验）；Ontology、对象、数据集、查询、审批、登录页迁移并删除旧样式；跟随系统/亮色/深色主题（localStorage 持久化）；`pnpm check/test/build`、Playwright E2E、1440/1280 截图、对比度/键盘记录。
不交付：新业务模块/API/权限/数据语义；对象类型 hub、项目切换器、图视图等 IA；新品牌/高对比度主题；新 UI 框架或 Tailwind/shadcn/Radix 全量迁移；移动端优先；真实客户数据或生产环境验收。

## 3. Change 清单

| Change | 能力 | 覆盖 AC |
| --- | --- | --- |
| [`web-quiet-desktop`](../../openspec/changes/web-quiet-desktop/) | 设计基座、壳层、共享组件、全页面视觉迁移与主题 | S3-AC-01–08 |

本 Stage 只有一个 change，按切片实施；切片不等于 change 归档。

## 4. 验收条件（AC）

| AC | 验收条件 | 承载 change | 证据（归档时填） |
| --- | --- | --- | --- |
| S3-AC-01 | 只有一套 token 真源；无裸 hex、无第二套并行 token | `web-quiet-desktop` | `grep` 无 `--oa-`、裸 hex 仅在 `quiet/tokens.css`；CSS 36.54 kB / gzip 7.50 kB；`pnpm build`（slice 2） |
| S3-AC-02 | 统一壳层；六条核心路径与登录/审批路由、导航标签不变 | `web-quiet-desktop` | Playwright 六条核心路径；1440/1280/700/640 截图（slice 2） |
| S3-AC-03 | PageHeader/Modal/Pagination/AsyncState 完成迁移并复用 | `web-quiet-desktop` | Modal 焦点 E2E、审批空态 E2E、19/19 E2E（slice 2） |
| S3-AC-04 | Projects 试点不回归：创建/搜索/分页/空态/错误态/校验 | `web-quiet-desktop` | 创建/搜索/分页 E2E、Projects 截图（slice 2） |
| S3-AC-05 | 亮色对比度达 WCAG 2.2 AA；焦点可见、键盘可走通、`prefers-reduced-motion` 生效 | `web-quiet-desktop` | 对比度表、焦点 E2E、`prefers-reduced-motion` CSS；**partial**：token/壳层已修，全页面键盘与人工走查待 task 5.5，不得标 passed |
| S3-AC-06 | 其余页面完成迁移、旧样式删除 | `web-quiet-desktop` | 全页面 19/19 E2E、1440/1280 截图、旧 CSS 删除（slice 2） |
| S3-AC-07 | `pnpm check/test/build`、E2E 全绿，截图归档 | `web-quiet-desktop` | `pnpm check`、`pnpm test` 40/40、`pnpm build`、Playwright 21/21、`openspec validate --all --strict` 22/22（slice 2，非 Stage 退出） |
| S3-AC-08 | 跟随系统/亮色/深色设置持久化；深色核心页面有对比度与 1440/1280 截图 | `web-quiet-desktop` | 主题 E2E、5 条单测、`theme-light-*`/`theme-dark-*` 截图、对比度表（slice 3） |

S3-AC-01/07 是实现约束与证据要求，不写行为 spec；由 `design.md` D2 与 tasks 1.1–1.2、5.2–5.4 承载。

## 5. 开放决策

- S3-AC-05 的全页面键盘路径、焦点可见与对比度人工走查（task 5.5）——`web-quiet-desktop` 完成后 E 才能确认。
- 对象类型 hub / 项目切换器 / 图视图属后续 change，不在本 Stage；上游契约未定时不冻结下游交付。

## 6. 退出条件

`web-quiet-desktop` 归档；S3-AC-01–08 有可复核证据（S3-AC-05 除外须完成人工走查）；`pnpm check/test/build`、E2E 全绿；主题可用且持久化；文档同步（`docs/design/`、`README.md`、`AGENTS.md` 真源表）；负责人确认 E。

## 7. 确认记录

| 门 | 结果 |
| --- | --- |
| G0 | 2026-11-29 负责人 klb3713 确认路线 C（整包采用 Quiet Desktop）与方案 B（显式主题设置，深色纳入验收）；字体为系统字体栈 + CJK 回退，不引 Web 字体 CDN。 |
| E | 未确认：S3-AC-05 人工走查、Stage 3 报告与归档待完成。 |

## 8. 关联文档

[界面设计](../design/README.md) · [Quiet Desktop README](../../quiet-desktop-design-system/README.md) · [Source Notes](../../quiet-desktop-design-system/SOURCE_NOTES.md) · [RUNBOOK](../workflow/RUNBOOK.md)
