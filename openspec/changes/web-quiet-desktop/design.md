# Design — web-quiet-desktop

> 行为契约见 `specs/web-core-workbench/spec.md`；本文只记录实现决策、取舍与迁移路径。

## 1. 背景与约束

- `oa-web` 是 React 19 + Refine + TypeScript + Vite，现有样式以 `web/src/styles.css` 为主，并已有 `--oa-*` token 层。
- 设计输入是 `quiet-desktop-design-system/`：Magpie 风格的 framework-neutral CSS primitives，不是 React 组件库，也没有行为代码。
- Stage 3 默认亮色；暗色 token 保留，但不暴露切换。
- 路由、导航标签、认证与业务请求不变；不新增 IA 能力。

## 2. 关键决策

### D1：复制为应用内资产，不直接从 docs 引用

把 Quiet Desktop 的 token、组件 primitives、interactions 复制到 `web/src/styles/quiet/`，并保留来源/许可注释。原因：

- Vite 的开发服务器与生产构建不应依赖 `web/` 之外的 docs 目录；
- 应用需要本地适配（字号、布局、对比度），不能直接改上游参考包；
- 复制后可以在应用内做 scoped override，不污染 `quiet-desktop-design-system/` 原始包。

### D2：单一 token 真源，`--oa-*` 只做迁移桥

- `web/src/styles/quiet/tokens.css` 定义 `--qd-*`，是唯一色值/字号/间距/圆角真源。
- 迁移期曾以 `web/src/styles/tokens.css` 将 `--oa-*` 映射到 `--qd-*`；切片 2 已删除该桥与旧别名。
- 页面只使用 `--qd-*` 与 `qd-` 类；`web/src/styles.css` 仅保留 base/reset、`.page`/`.content`、`.brand-mark`、`.json-block` 等少量基础类。

### D3：OntoAxis 适配值

| 项 | Quiet Desktop 原值 | OntoAxis 采用 | 原因 |
| --- | --- | --- | --- |
| 基准字号 | 13px / 1.4 | 14px / 1.5 | 中英文数据界面可读性 |
| 表格 | 12px；表头 10.5px | 13px；表头 12px | 200 行数据与长标识符 |
| 元信息 | 11.5–12px | 12px；微标签 ≥11px | 中文最小可读字号 |
| 内容宽度 | 1200px | 1440px | 表格 + 检查器 |
| 侧栏 | 212 / 184px | 224 / 184px | 中文导航标签 |
| 顶栏 | 46px | 64px | 语言、用户、运行模式徽标 |
| 卡片圆角 | 12–14px | 12px | 保留 QD 视觉语言 |
| 控件圆角 | 6–8px | 6–8px | 保留 |
| 检查器 | 无 | 360px | 后续对象页复用 |

### D4：亮色对比度修正

Quiet Desktop 原始亮色 token 的部分小字对比度不足（按 WCAG 相对亮度计算）：

| Token | 原值 | 对比度 | 采用值 | 新对比度 |
| --- | --- | ---: | --- | ---: |
| `text-muted` | `#85858d` | 3.66 / 3.33 | `#5f6669` | 5.85 / 5.34 |
| `success` | `#189a58` | 3.62 / 3.22 | `#1f7a4d` | 5.32 / 4.6 |
| `danger` | `#d64545` | 4.38 / 3.74 | `#b3261e` | 6.54 / 5.6 |
| `warning` | `#b45309` | 5.02 / 4.46 | `#8a5a00` | 5.93 / 5.2 |

- `text-faint` 仅用于装饰/占位；输入框占位改用 `text-muted`。
- 暗色 token 保持 Quiet Desktop 原值（全部通过 4.5:1），但 Stage 3 不暴露暗色。

### D5：共享组件重建

- `PageHeader`：单一 H1 + 描述 + 动作；移除 eyebrow；使用 QD 标题/描述样式。
- `Modal`：QD scrim/dialog；补焦点陷阱、Esc 关闭、关闭后归还焦点；保留 `role="dialog"`、`aria-modal`、`aria-label`。
- `Pagination`：QD quiet button；保留现有文案与分页逻辑。
- `AsyncState`：加载/空/错误分别使用 QD skeleton/empty/notice 语义；错误保留重试入口与 `request_id` 文案。
- 旧 `.page-header`、`.modal-*`、`.state-block` 等类在页面迁移完成后删除。

### D6：迁移切片与回滚

1. token + 适配层（不改变 DOM；截图对比）；
2. 壳层 + 共享组件；
3. Projects 试点；
4. 其余页面逐页迁移；
5. 删除旧样式与旧变量。

- 每片保持 `pnpm check/test/build` 与 Playwright 绿色。
- 旧 CSS 在最后一片前保留，作为回滚面；回滚只需回退该片。
- 不在同一片同时改路由/业务逻辑与视觉，降低定位成本。

### D7：主题设置与深色模式

- 偏好值：`system`（默认）/ `light` / `dark`，存于 `localStorage` key `ontoaxis.web.theme`。
- `system` 不写 `data-theme`，由 Quiet Desktop 的 `@media (prefers-color-scheme: dark)` 生效；`light`/`dark` 写 `data-theme`，显式覆盖系统。
- `index.html` 在 CSS 加载前读取存储并应用主题，避免刷新时亮色闪烁；React 侧的 `theme.ts` 负责读取/持久化/应用。
- 顶栏与登录页复用 `ThemeSelect`；原生 `<select>` 保证键盘可达，焦点环由 `--qd-focus-ring` 提供。
- 深色 token 采用 Quiet Desktop 原值（对比度已计算通过），并保留 OntoAxis 的 data-type/info/code 扩展；深色纳入 Stage 3 验收，不再后置。

## 3. 备选方案

| 方案 | 结论 | 原因 |
| --- | --- | --- |
| 仅参考，不采用 | 不选 | 负责人已选择整包采用；仅参考无法解决双轨样式 |
| 原样引入 QD | 不选 | 13px 基准、1200px 宽、10.5px 表头不适合企业数据界面 |
| 混合：QD 壳层 + OA 数据页 | 不选为终态 | 会长期保留两套视觉语言；只作为迁移期临时状态 |
| QD + 适配层（本方案） | 采用 | 保留 QD 的安静表面与组件语言，同时满足数据密度与可访问性 |

## 4. 风险与缓解

| 风险 | 缓解 |
| --- | --- |
| 迁移期页面新旧混排 | 按页切片，每片截图对比；未迁移页使用 token 桥接保持基本一致 |
| QD CSS 与旧 CSS 选择器冲突 | `qd-` 命名空间隔离；旧样式最后删除；不改 QD 原始包 |
| 系统字体跨平台差异 | 显式 CJK 回退；在 macOS/Windows/Linux 至少各做一次截图或说明未验证 |
| 对比度回归 | token 值固定并在 design.md 记录；新增颜色先算对比度 |
| 焦点管理引入行为回归 | Modal 用例覆盖打开/关闭/焦点归还；Playwright 键盘路径 |
| 暗色系统意外启用 | 根元素固定 `data-theme="light"`；暗色后置 |

## 5. 验证

- `pnpm check`、`pnpm test`、`pnpm build`；
- Playwright E2E（现有 17 条 + 新增键盘/壳层用例）；
- 1440×900 与 1280×800 截图（亮色与深色）；
- 主题持久化、跟随系统与亮色覆盖系统的 E2E；
- 对比度计算记录（tokens + 实际页面）；
- `grep` 检查功能样式中无裸 hex、无第二套 token。
