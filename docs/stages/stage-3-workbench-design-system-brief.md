# Stage 3 — 工作台设计系统与界面统一（draft）

> 状态：draft（2026-11-29；负责人已选择“路线 C：整包采用”，待正式评审）<br>
> 实施进度：2026-11-29 切片 1–3 已完成（token/适配层/壳层/共享组件/全部既有页面；旧 CSS 与 `--oa-*` 桥已删除；主题设置与深色验收）。本次实施依据负责人明确选择路线 C 与方案 B，不代表 Stage 已 approved 或可归档；Stage 3 报告、全页面人工键盘/对比度走查与正式评审待完成。<br>
> 阶段编号：S3<br>
> 负责人：klb3713<br>
> 最后更新：2026-11-29<br>
> 目标设计：[`ARCHITECTURE.md`](../../ARCHITECTURE.md) §10；设计输入：[`docs/design/`](../design/README.md) 与 [`quiet-desktop-design-system/`](../../quiet-desktop-design-system/README.md)<br>
> 上一阶段：Stage 2 已退出（`exited`，2026-11-28；见 [`stage-2-exit-report.md`](stage-2-exit-report.md)）

## 1. 目的

Stage 1 建立最小工作台，Stage 2 补齐真实运行时；但 `oa-web` 的界面仍是边做边加的样式集合：字号、间距、圆角、状态和组件各自为政，且缺少统一的可访问性基线。

Stage 3 的目标不是新增业务能力，而是把 **Quiet Desktop Design System** 作为 `oa-web` 的唯一视觉基座，完成壳层、共享组件和现有页面的迁移，使工作台在保持既有路由与业务行为的前提下具备：

- 一套 token 真源，而不是 `--qd-*` 与 `--oa-*` 两套；
- 一致、可读、可访问的页面壳层与状态；
- 可在后续 Stage 继续扩展的组件与页面规范。

## 2. 交付范围

### 2.1 必须交付

- **设计系统基座**：Quiet Desktop 的 token、组件 primitives、交互规则进入 `web/src/styles/quiet/`；保留来源与许可说明；只保留一个 token 真源。
- **OntoAxis 适配层**：面向企业 Web 与中英文数据界面的必要调整，包括 14px 基准字号、13px 表格、12px 元信息、1440px 内容宽度、224px 侧栏、64px 顶栏、360px 检查器；亮色主题对比度达到 WCAG 2.2 AA。
- **壳层**：侧栏分组导航、顶栏、页面标题与用户/语言区域；保留现有路由、导航标签和认证行为；移除顶栏与页头的重复标题。
- **共享组件**：PageHeader、Modal（含焦点管理）、Pagination、AsyncState（加载/空/错误）先完成迁移，供所有页面复用。
- **试点页**：Projects 页完成迁移，覆盖创建、搜索、分页、空态、错误态与表单校验。
- **其余页面**：Ontology、对象浏览、数据集、查询、审批、登录页按同一系统迁移；迁移完成后删除旧样式，不保留第二套视觉语言。
- **主题**：顶栏与登录页提供“跟随系统 / 亮色 / 深色”设置，选择持久化；深色下核心页面有对比度记录与 1440/1280 截图。
- **证据**：`pnpm check`、`pnpm test`、`pnpm build`、Playwright E2E；1440×900 与 1280×800 截图；键盘与对比度记录。

### 2.2 明确不交付

- 不新增业务模块、后端 API、权限模型或数据语义；
- 不新增对象类型 hub、项目切换器、图视图等 IA 能力（这些属于后续 change）；
- 不新增品牌主题或高对比度主题；深色是 Stage 3 的验收项，不是后置项；
- 不引入 React/Vue 之外的 UI 框架，不引入 Tailwind/shadcn/Radix 全量迁移；
- 不承诺移动端优先；只保证窄屏不溢出、导航可用；
- 不使用真实客户数据或生产环境做视觉验收。

## 3. 前置条件

1. 本 brief 经负责人评审并标记为 `approved`；
2. `web-quiet-desktop` change 的 proposal/design/tasks 通过评审；
3. 现有 `pnpm check/test/build` 与 Playwright E2E 基线为绿色；
4. 设计输入与来源说明已归档：`quiet-desktop-design-system/SOURCE_NOTES.md`；
5. 只使用合成 fixture 与本地 mock/http 模式。

## 4. Stage 验收标准（AC）

| AC | 验收标准 | 证据 |
| --- | --- | --- |
| S3-AC-01 | `oa-web` 只有一套设计 token 真源；页面不出现裸 hex 与第二套并行 token | `grep` 结果、`tokens.css` 审阅 |
| S3-AC-02 | 壳层使用统一侧栏/顶栏；现有六条核心路径与登录/审批路由、导航标签保持不变 | Playwright 导航用例、截图 |
| S3-AC-03 | PageHeader/Modal/Pagination/AsyncState 完成迁移，所有页面复用 | 代码审阅、组件用例 |
| S3-AC-04 | Projects 试点页功能不回归：创建、搜索、分页、空态、错误态、表单校验 | Playwright、截图 |
| S3-AC-05 | 亮色主题文字对比度达到 WCAG 2.2 AA；焦点可见；键盘可走通；`prefers-reduced-motion` 生效 | 对比度计算记录、键盘走查 |
| S3-AC-06 | Ontology、对象浏览、数据集、查询、审批、登录页完成迁移，旧样式删除 | 截图、代码审阅、E2E |
| S3-AC-07 | `pnpm check/test/build`、Playwright E2E 全绿；1440/1280 截图归档 | 命令输出、截图 |
| S3-AC-08 | 顶栏与登录页提供跟随系统/亮色/深色主题设置；选择持久化；深色下核心页面有对比度记录与 1440/1280 截图 | 主题 E2E、截图、对比度表 |

## 5. Change 清单

| Change | 能力/行为 | 负责目录 | 验收 |
| --- | --- | --- | --- |
| `web-quiet-desktop` | 设计系统基座、壳层、共享组件、现有页面视觉迁移 | `web/src/styles/`、`web/src/components/`、`web/src/features/` | S3-AC-01–07 |

本 Stage 只有一个 change，按切片实施；切片不等于 change 归档。

## 6. 实施顺序（切片）

1. 治理与基线：Stage 3 brief、change artifacts、截图基线；
2. token 与适配层：`web/src/styles/quiet/`、`--oa-*` 桥接、对比度修正；
3. 壳层与共享组件：AppLayout、PageHeader、Modal、Pagination、AsyncState；
4. Projects 试点；
5. 其余页面迁移；
6. 删除旧样式、全量证据、Stage 报告。

## 7. 安全、数据与证据

- 视觉验收只用 mock 模式与合成 fixture；不得把本地截图写成生产验收；
- 不引入外部字体/图片 CDN；不复制 Magpie logo、provider logo 或应用源码；
- 设计系统来源与许可见 `quiet-desktop-design-system/README.md` 与 `SOURCE_NOTES.md`；
- 所有 UI 行为变化走 change；不以 Fast Track 绕过评审；
- 证据分层：命令输出、E2E、截图、对比度/键盘记录；未验证项标 `planned`。

## 8. 退出条件

1. `web-quiet-desktop` 归档，S3-AC-01–08 有可复核证据；
2. 所有页面使用同一套壳层与组件，旧样式已删除；
3. 主题设置可用、持久化；深色核心页面有 1440/1280 截图与对比度记录；
4. `pnpm check/test/build`、Playwright E2E 全绿；
5. Stage 3 报告完成，文档同步（`docs/design/`、`README.md`、`AGENTS.md` 真源表）；
6. 负责人明确确认 Stage 3 退出。

## 9. 已确认决策

- 2026-11-29：负责人选择“路线 C：整包采用 Quiet Desktop”，接受其视觉方向与适配成本。
- 2026-11-29：负责人选择“方案 B：显式主题设置”，将深色模式正式纳入 Stage 3 并验收；默认 `跟随系统`，可选 `亮色` / `深色`。
- 主题：偏好持久化到 localStorage；显式选择覆盖系统外观；`跟随系统` 响应系统外观变化。
- 字体：采用系统字体栈 + 显式 CJK 回退；不引入 Web 字体 CDN。
- 路由与业务行为不变；IA 增强（项目切换器、对象类型 hub、图视图）不在本 Stage。

## 10. 关联文档

- [界面设计文档集](../design/README.md)
- [Quiet Desktop Design System README](../../quiet-desktop-design-system/README.md)
- [Quiet Desktop Source Notes](../../quiet-desktop-design-system/SOURCE_NOTES.md)
- [工作流 RUNBOOK](../workflow/RUNBOOK.md)
