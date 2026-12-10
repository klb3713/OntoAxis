# Tasks — web-quiet-desktop

> 任务按可独立验证的切片分组；未验证不得勾选。
> 2026-11-29：切片 1–2 完成（token/适配层/壳层/共享组件/全部既有页面/旧 CSS 清理）。

## 1. 基座与 token

- [x] 1.1 在 `web/src/styles/quiet/` 落地 token、components、interactions，并保留来源/许可注释；验证：文件审阅、`pnpm check`。
- [x] 1.2 将 `--oa-*` 迁移到 `--qd-*`，补齐 OntoAxis 适配值（14px 基准、13px 表格、12px 元信息、1440/224/184/64/360）；验证：`pnpm build`、1440/1280 截图。
- [x] 1.3 修正亮色 muted/success/danger/warning 对比度并记录计算；验证：对比度表（`docs/design/quiet-desktop-adoption.md`）。
- [x] 1.4 固定默认亮色（根元素 `data-theme="light"`），确认暗色 token 不自动生效；验证：深色系统模拟截图仍为亮色。

## 2. 壳层与共享组件

- [x] 2.1 迁移 AppLayout：QD 侧栏/顶栏、分组导航、运行模式徽标；保留路由与导航标签；验证：Playwright 六条核心路径。
- [x] 2.2 迁移 PageHeader，移除 eyebrow 与顶栏重复标题，确保每页单一 H1；验证：E2E 标题断言、截图。
- [x] 2.3 迁移 Modal：QD scrim/dialog、焦点陷阱、Esc、焦点归还；验证：`对话框焦点陷阱与关闭归还` E2E。
- [x] 2.4 迁移 Pagination 与 AsyncState（加载/空/错误）；验证：审批空态 E2E、现有 E2E 全绿。
- [x] 2.5 补窄屏导航规则（900/680px 断点）；验证：700/640 宽度截图，导航可用、表格横向滚动。

## 3. Projects 试点

- [x] 3.1 迁移 Projects 页到 QD 表格/列表、搜索、创建按钮、空态；验证：创建、搜索、分页 E2E。
- [x] 3.2 迁移创建项目对话框到 QD 表单控件；验证：成功创建 E2E、必填/重复标识路径。
- [x] 3.3 生成 Projects 1440/1280/700/640 截图与前后对比；验证：截图归档（`web/test-results/visual/`，未提交）。

## 4. 其余页面

- [x] 4.1 迁移 Ontology 页（对象类型/关系类型/属性表）；验证：创建对象类型/添加属性 E2E、截图。
- [x] 4.2 迁移对象浏览页（表格 + 检查器）；验证：对象选择/属性/JSON E2E、截图。
- [x] 4.3 迁移数据集页（列表 + 预览对话框）；验证：数据集预览 E2E、截图。
- [x] 4.4 迁移查询页（SQL 编辑器 + 结果表）；验证：保存/载入/执行/计划 E2E、截图。
- [x] 4.5 迁移审批页与登录页；验证：审批 4 条 E2E、登录/错误 E2E、截图。

## 5. 清理与证据

- [x] 5.1 删除旧 `styles.css` 样式与 `--oa-*` 桥；验证：`grep` 无 `--oa-`、构建、截图。
- [x] 5.2 全量 `pnpm check/test/build`、Playwright E2E；验证：命令输出（40/40、21/21）。
- [x] 5.3 更新 `docs/design/` 与 `AGENTS.md` 真源表；验证：文档审阅。
- [x] 5.4 运行 `openspec validate --all --strict`；验证：22/22 通过。
- [ ] 5.5 完成 S3-AC-05 全页面键盘/对比度人工走查，并把证据回填到 Stage 3 brief 的 AC 表；验证：走查记录与 brief AC 表一致（E 确认与归档另行进行）。

## 6. 主题与深色

- [x] 6.1 新增 `theme.ts` 与 `ThemeSelect`：`system/light/dark`、localStorage 持久化、`data-theme` 应用；验证：5 条 theme 单测。
- [x] 6.2 接入顶栏与登录页；`index.html` 预应用主题避免刷新闪烁；验证：登录页/顶栏主题 E2E、刷新持久化。
- [x] 6.3 深色验收：全部页面 1440/1280 截图；对比度 token 记录；验证：`theme-*` 截图。
- [x] 6.4 更新 Stage 3 AC、spec delta、design 与 Stage brief 的 AC 表；验证：`openspec validate --all --strict`。

## 证据（2026-11-29）

- `pnpm check`：通过。
- `pnpm test`：40/40（含 5 条主题单测）。
- `pnpm build`：通过（CSS 36.69 kB / gzip 7.52 kB）。
- `pnpm test:e2e`：21/21（含主题持久化/跟随系统/顶部切换）。
- `openspec validate --all --strict`：22/22。
- 截图：`web/test-results/visual/final-*-1440.png`、`final-*-1280.png`、`theme-light-*`、`theme-dark-*`、`final-ontology-modal-1440.png`、`final-datasets-preview-1440.png`。
- 未提交；未归档；Stage 3 brief 为 `in_progress`（G0 已确认，E 未确认）。
