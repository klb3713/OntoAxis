# Proposal

## Why

`oa-web` 的界面在 Stage 1/2 中按页面逐步堆叠，颜色、字号、圆角、状态和组件各自为政；现有 `--oa-*` 与旧变量并存，亮色主题的部分语义色也未达到 WCAG 2.2 AA。负责人已于 2026-11-29 选择“路线 C：整包采用 Quiet Desktop”，需要一次有边界的界面统一，而不是继续逐页打补丁。

## What Changes

- 引入 Quiet Desktop Design System 的 token、组件 primitives 与交互规则，放入 `web/src/styles/quiet/`，保留来源与许可说明。
- 建立 **单一 token 真源**：Quiet Desktop token 为主，`--oa-*` 作为迁移期桥接；最终删除旧变量与旧样式。
- 增加 OntoAxis 适配层：14px 基准字号、13px 表格、12px 元信息、1440px 内容宽度、224/184px 侧栏、64px 顶栏、360px 检查器；保留数据类型与状态语义 token。
- 增加“跟随系统 / 亮色 / 深色”主题设置，选择持久化；显式选择覆盖系统外观；深色主题纳入验收。
- **BREAKING（视觉）**：替换现有壳层、页面标题、按钮、表格、弹窗、分页与异步状态的视觉语言；路由、导航标签、认证与业务行为保持不变。
- 修正亮色主题对比度：muted、success、danger、warning 及状态底色上的小字达到 4.5:1。
- 迁移共享组件（PageHeader、Modal、Pagination、AsyncState）与全部现有页面；Projects 作为试点，其余页面随后迁移。
- 移除顶栏与页头的重复标题；壳层提供分组导航与单一页面 H1。

## Capabilities

### New Capabilities

（无）

### Modified Capabilities

- `web-core-workbench`：新增壳层/导航、可访问状态与亮色主题一致性的可观察行为要求；现有登录、项目、Ontology、对象、数据集、查询行为不变。

## Impact

- 代码：`web/src/styles/`、`web/src/components/`、`web/src/features/`、`web/src/main.tsx`；不涉及 `internal/` 或后端 API。
- 依赖：不新增运行时依赖；不引入 React/Vue 之外的框架；不引入 Tailwind/shadcn/Radix。
- 文档：`docs/stages/stage-3-workbench-design-system-brief.md`、`docs/design/`、`AGENTS.md` 真源表、OpenSpec capability。
- 测试：现有 Vitest/Playwright 必须保持绿色；新增主题持久化/跟随系统、键盘、对比度与明暗截图证据。
- 风险：迁移期页面视觉不一致；系统字体跨平台差异；旧 CSS 删除前存在双轨。

## Out of Scope

- 不新增业务模块、API、权限或数据语义。
- 不新增项目切换器、对象类型 hub、图视图等 IA 能力。
- 不默认启用暗色主题；保留 token，不暴露切换。
- 不做移动端优先，只保证窄屏可用、不溢出。
- 不使用真实客户数据或生产环境做验收。
