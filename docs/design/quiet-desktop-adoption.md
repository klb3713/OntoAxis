# Quiet Desktop 采用记录（oa-web）

> 状态：active（2026-11-29；Stage 3 draft，`web-quiet-desktop` change）
> 上游：[Stage 3 brief](../stages/stage-3-workbench-design-system-brief.md)
> 变更：[web-quiet-desktop](../../openspec/changes/web-quiet-desktop/proposal.md)
> 视觉来源：[quiet-desktop-design-system](../../quiet-desktop-design-system/README.md)（Magpie-derived，MIT）

## 1. 结论

负责人于 2026-11-29 选择“路线 C：整包采用”。`oa-web` 以 Quiet Desktop 作为视觉基座，但做企业 Web 与中英文数据界面的必要适配；路由、导航标签、认证与业务行为不变。

## 2. 文件与真源

| 文件 | 角色 |
| --- | --- |
| `web/src/styles/quiet/tokens.css` | **唯一色值/字号/间距/圆角真源**（`--qd-*`） |
| `web/src/styles/quiet/components.css` | Quiet Desktop primitives 的应用内副本（`qd-` 类） |
| `web/src/styles/quiet/interactions.css` | 动效、焦点、reduced-motion |
| `web/src/styles/quiet/ontoaxis.css` | OntoAxis 适配层（字号、布局、表格、搜索、状态、窄屏） |
| `web/src/styles.css` | 仅保留 base/reset、`.page`/`.content`、`.brand-mark`、`.json-block` 等页面级基础类 |
| `web/src/theme/theme.ts` | 主题偏好读取/持久化/应用（`system` 默认） |
| `web/src/components/ThemeSelect.tsx` | 顶栏与登录页共用的主题选择器 |

规则：

- 功能样式中不写裸 hex；新颜色/尺寸先加到 `quiet/tokens.css`。
- `--oa-*` 迁移桥已于 2026-11-29 删除；页面只使用 `--qd-*` 与 `qd-` 类。
- 主题偏好 key 为 `ontoaxis.web.theme`；`system` 不写 `data-theme`，显式 `light`/`dark` 才写；`index.html` 在 CSS 前预应用，避免刷新闪烁。
- 不直接修改 `quiet-desktop-design-system/` 原始包；应用内适配写在 `web/src/styles/quiet/`。
- 不直接修改 `quiet-desktop-design-system/` 原始包；应用内适配写在 `web/src/styles/quiet/`。
- 不复制 Magpie logo、provider logo 或应用源码；来源与许可见原包 README/SOURCE_NOTES。

## 3. OntoAxis 适配（相对上游）

| 项 | 上游 | 采用 | 原因 |
| --- | --- | --- | --- |
| 基准字号 | 13px / 1.4 | 14px / 1.5 | 中英文数据界面可读性 |
| 表格 | 12px；表头 10.5px | 13px；表头 12px | 200 行数据、长标识符 |
| 元信息 | 11.5–12px | 12px；微标签 ≥11px | 中文最小可读字号 |
| 内容宽度 | 1200px | 1440px | 表格 + 检查器 |
| 侧栏 | 212 / 184px | 224 / 184px | 中文导航标签 |
| 顶栏 | 46px | 64px | 语言、用户、运行模式徽标 |
| 圆角 | 卡片 12–14；控件 6–8 | 同上游 | 保留 Quiet Desktop 语言 |
| 主题 | 亮/暗 | 跟随系统 / 亮色 / 深色；默认跟随系统 | 显式选择写入 `data-theme`；`system` 移除属性，交给 `prefers-color-scheme` |

### 对比度修正（亮色）

| Token | 上游 | 上游对比度 | 采用 | 新对比度 |
| --- | --- | ---: | --- | ---: |
| `text-muted` | `#85858d` | 3.66 / 3.33 | `#5f6669` | 5.85 / 5.34 |
| `text-faint` | `#b9b9c2` | 1.95 | `#6f7672` | 4.7（占位仍用 muted） |
| `success` | `#189a58` | 3.62 / 3.22 | `#1f7a4d` | 5.32 / 4.6 |
| `danger` | `#d64545` | 4.38 / 3.74 | `#b3261e` | 6.54 / 5.6 |
| `warning` | `#b45309` | 5.02 / 4.46 | `#8a5a00` | 5.93 / 5.2 |

暗色 token 保留上游值（均通过 4.5:1），但 Stage 3 不暴露。

## 4. 迁移进度（2026-11-29）

| 范围 | 状态 | 证据 |
| --- | --- | --- |
| token + 适配层 + 对比度 | 完成 | `pnpm check/build`、对比度表、深色系统截图仍为亮色 |
| 壳层（侧栏/顶栏/分组导航/单一 H1） | 完成 | Playwright 六条核心路径、1440/1280/700/640 截图 |
| PageHeader / Modal / Pagination / AsyncState | 完成 | 焦点陷阱 E2E、审批空态 E2E |
| Projects 试点 | 完成 | 创建/搜索/分页/空态 E2E、截图 |
| Ontology / 对象浏览 / 数据集 / 查询 / 审批 / 登录 | 完成 | 21/21 E2E、1440/1280 截图、QD 表格/表单/标签页 |
| 主题设置与深色 | 完成 | 主题 E2E、5 条单测、`theme-light-*` / `theme-dark-*` 1440/1280 截图 |
| 旧 CSS / `--oa-*` 桥删除 | 完成 | `grep` 无 `--oa-`；CSS 36.69 kB / gzip 7.52 kB |

剩余：Stage 3 正式评审/退出、全页面键盘与对比度人工走查。完成前不得声称“Stage 3 已退出”。

## 5. Agent 使用规则

- 新页面优先使用 `qd-` 类与 `--qd-*` token；不要重写一套新类。
- 表格/表单/状态先从 `web/src/styles/quiet/` 复用，再写页面级样式。
- 每次改共享组件，至少检查一个页面、一个模态和 1440/700 两个宽度。
- 不把 `quiet-desktop-design-system/` 当作应用运行时依赖；它只是上游参考包。
- 任何视觉/交互行为变化走 Stage 3 / `web-quiet-desktop` change，不按 Fast Track 处理。
