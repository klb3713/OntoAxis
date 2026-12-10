# Traceability — web-quiet-desktop

> Stage AC 见 `docs/stages/stage-3-workbench-design-system-brief.md`。状态按 2026-11-29 切片 1–2 证据；未完成项不得标 `verified`。

| Stage AC | Requirement / Scenario | 证据 | 状态 |
| --- | --- | --- | --- |
| S3-AC-01 | 无对应行为 requirement；由 design D2 与 tasks 1.1–1.2 约束 | `grep` 无 `--oa-`；裸 hex 仅在 `quiet/tokens.css`；CSS 36.54 kB / gzip 7.50 kB；`pnpm build` | verified（slice 2） |
| S3-AC-02 | 统一壳层与页面标题 / 分组导航可达、页面标题唯一、窄屏导航可用 | Playwright 六条核心路径；1440/1280/700/640 截图 | verified（slice 2） |
| S3-AC-03 | 可访问的界面状态 / 错误与空态区分、键盘焦点可见 | Modal 焦点 E2E；审批空态 E2E；19/19 E2E | verified（slice 2） |
| S3-AC-04 | 现有 web-core-workbench 项目浏览/创建 scenarios + tasks 3.1–3.3 | 创建项目、搜索项目、分页 E2E；Projects 截图 | verified（slice 2） |
| S3-AC-05 | 可访问的界面状态 / 键盘焦点、减少动态、状态不只靠颜色；亮色主题 / 文字可读 | 对比度表；焦点 E2E；`prefers-reduced-motion` CSS | partial：token/壳层已修，未做全页面键盘与对比度人工走查（task 5.5） |
| S3-AC-06 | 统一壳层与页面标题 / 跨页面一致（配合 tasks 4.1–4.5） | 全部页面 19/19 E2E；1440/1280 截图；旧 CSS 删除 | verified（slice 2） |
| S3-AC-07 | 无对应行为 requirement；由 tasks 5.2 约束 | `pnpm check`、`pnpm test`（40/40）、`pnpm build`、Playwright E2E（21/21）、`openspec validate --all --strict`（22/22） | verified（slice 2，非 Stage 退出） |
| S3-AC-08 | 主题偏好与深色模式 / 深色偏好持久化、跟随系统、亮色覆盖系统 | 主题 E2E；5 条主题单测；`theme-light-*` / `theme-dark-*` 1440/1280 截图；对比度表 | verified（slice 3） |

## 说明

- S3-AC-01（单一 token 真源）是实现约束，不进入行为 spec；由 design.md D2 与任务 1.1–1.2 追溯。
- S3-AC-07（质量门）是证据要求，不进入行为 spec；由任务 5.2–5.4 追溯。
- S3-AC-05 仍为 partial：全页面键盘路径、焦点可见、对比度需人工走查；不得标 verified。
- Stage 3 报告、负责人评审与归档未完成（task 5.5）；当前不得声称 Stage 3 退出。
