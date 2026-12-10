# OntoAxis 界面设计（docs/design）

> 状态：draft（更新 2026-11-29；Stage 3 draft，负责人已选择“路线 C：整包采用 Quiet Desktop”）
> 范围：`web/` 的界面语言、信息架构与设计系统；不改变后端 API、权限模型或数据语义。
> 本目录不是实现证据。未落入代码并经截图/测试验证之前，任何内容都只能表述为“提案”。

## 文档

| 文件 | 回答的问题 | 状态 |
| --- | --- | --- |
| [brief.md](brief.md) | 为谁设计、三个核心任务、原则与非目标 | draft（仍有效） |
| [information-architecture.md](information-architecture.md) | 导航、对象类型 hub、路由、关键流程、页面清单 | draft（仍有效） |
| [quiet-desktop-adoption.md](quiet-desktop-adoption.md) | 当前视觉基座、token 真源、适配与迁移进度 | active |
| [visual-direction.md](visual-direction.md) | 原“坐标轴 / 规格表”方向 | **已被取代（历史）** |
| [tokens.md](tokens.md) | 原 `--oa-*` token 方案 | **已被取代（历史）** |

## 阅读顺序

1. **brief**：先确认用户与任务。
2. **IA**：确认“对象类型是导航脊柱”与路由契约。
3. **quiet-desktop-adoption**：当前设计系统、token 真源与迁移规则。
4. **visual-direction / tokens**：仅作历史参考，不再作为实施依据。

## 与现有真源的关系

- 产品范围与 AC：`docs/stages/stage-*-brief.md`；当前为 [Stage 3 brief](../stages/stage-3-workbench-design-system-brief.md)（draft）。
- 目标架构与前端技术选型：`ARCHITECTURE.md` §10
- 当前行为契约：`openspec/specs/`
- 在途变更：`openspec/changes/web-quiet-desktop/`
- 工作流与门禁：`docs/workflow/RUNBOOK.md`

本目录只定义界面设计，不替代以上任何真源。若与 Stage brief 或主规格冲突，以它们为准，并回来修正本目录。

## 变更流程

1. 本目录内容变更走文档评审，不触代码门禁。
2. 界面行为变化按 `web-quiet-desktop` change 处理，不用 Fast Track 绕过评审。
3. 代码实现必须带：状态覆盖、键盘/焦点检查、Playwright 截图证据。
4. 纯 token 等价重构（截图不变）可走 Fast Track；一旦改变页面结构或交互，按 change 处理。

## 当前边界

- 本文档覆盖已经存在的 7 个路由（项目、Ontology、对象浏览、数据集、查询、审批、登录）与它们的壳层。
- Pipeline、连接器、访问策略、图视图等规划能力只在 IA 中标注为“规划”，不视为已实现。
- Stage 3 提供跟随系统 / 亮色 / 深色主题设置；默认跟随系统，选择持久化。
- 设计系统来源：[quiet-desktop-design-system](../../quiet-desktop-design-system/README.md)（Magpie-derived，MIT；无品牌资产）。

## 实施进度

| 日期 | 范围 | 状态 | 验证 |
| --- | --- | --- | --- |
| 2026-11-25 | token v0.1：新增 `web/src/styles/tokens.css`，旧变量映射到 token；无 DOM/路由变更 | 已被 2026-11-29 取代 | 历史记录 |
| 2026-11-29 | Stage 3 / `web-quiet-desktop` 切片 1–3：Quiet Desktop token、适配层、壳层、共享组件、全部既有页面迁移、旧 CSS/`--oa-*` 桥删除、主题设置与深色验收 | 已落地，未提交 | `pnpm check/test/build`、Playwright E2E 21/21、单元 40/40、OpenSpec 22/22、明暗 1440/1280 截图；CSS 36.69 kB / gzip 7.52 kB |

切片细节、对比度与剩余事项见 [quiet-desktop-adoption.md](quiet-desktop-adoption.md) 与 [tasks.md](../../openspec/changes/web-quiet-desktop/tasks.md)。
