# Stage {{STAGE_NUMBER}} Brief：{{STAGE_TITLE}}

> 日期：{{DATE}}　状态：draft
> 触发原因：{{TRIGGER}}（≥2 个 change / 跨边界 / 跨会话 / 用户要求）
> 依赖：{{DEPENDENCIES}}

## 1. 目的

{{PURPOSE}}

## 2. 范围

- 交付：{{DELIVERABLE_1}}；{{DELIVERABLE_2}}
- 不交付：{{NON_DELIVERY_1}}；{{NON_DELIVERY_2}}
- 上游契约未定时：写进 §5 并指定承接 change，不作为本 Stage 的启动前置。

## 3. 变更清单

| 变更 | 能力 | 说明 |
| --- | --- | --- |
| `{{CHANGE_1}}` | `{{CAPABILITY_1}}` | {{CHANGE_DESCRIPTION_1}} |

> 只有两个在途 change 写同一目录或同一 capability、或要并行执行时，才另建 `{{STAGE}}-change-map.md`（模板：`docs/workflow/templates/change-map.md`）。同一 capability 的 change 串行归档。

## 4. 验收条件

| 编号 | 验收条件 | 承载 change | 证据（归档时填） |
| --- | --- | --- | --- |
| S{{STAGE_NUMBER}}-AC-01 | {{AC_1}} | `{{CHANGE_1}}` | {{EVIDENCE_1}} |
| S{{STAGE_NUMBER}}-AC-02 | {{AC_2}} | `{{CHANGE_2}}` | {{EVIDENCE_2}} |

没有证据的 AC 只能写 `planned` 或 `not passed`，不能写 `verified`。

## 5. 开放决策

| 编号 | 问题 | 影响 | 处理 |
| --- | --- | --- | --- |
| S{{STAGE_NUMBER}}-D1 | {{OPEN_DECISION_1}} | {{DECISION_IMPACT_1}} | {{DECISION_HANDLING_1}} |

## 6. 退出条件

1. 必需 change 已归档；
2. 每条 AC 有证据，或标 `not passed`；
3. 本人确认。

## 7. 确认记录

- G0（范围与 AC）：{{G0_STATUS}}
- E（退出）：{{E_STATUS}}
