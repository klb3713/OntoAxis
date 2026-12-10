# Stage {{STAGE_NUMBER}} Change Map（迷你）：{{STAGE_TITLE}}

> 日期：{{DATE}}　归属：`docs/stages/stage-{{STAGE_NUMBER}}-<slice>-brief.md`
> 只在两个在途 change 写同一目录或同一 capability、或要并行执行时创建。这里不记录状态：任务进度看 `openspec status --change <name>`。

## 1. 变更清单

| Change | Capability | depends_on | 负责目录 | 归档顺序 |
| --- | --- | --- | --- | --- |
| `{{CHANGE_A}}` | `{{CAPABILITY_A}}` | — | `{{DIR_A}}` | 1 |
| `{{CHANGE_B}}` | `{{CAPABILITY_B}}` | `{{CHANGE_A}}` | `{{DIR_B}}` | 2 |

- `Change` 与 `openspec/changes/<name>/` 目录名逐字一致；`depends_on` 只写“允许开始”的前置 change。
- “负责目录”是该 change 独占写的路径；改别的 change 的目录前，先在 brief §5 记一条。
- 同一 capability 的 change 必须串行归档，两次归档之间跑 `openspec validate <change-name> --strict`。

## 2. 共享文件

| 路径 | 主写 change | 其他 change 怎么做 |
| --- | --- | --- |
| `{{SHARED_PATH_1}}` | `{{OWNER_1}}` | 只交自己的片段，由主写 change 合入 |

## 3. 并行提示

- 可以同时开工：{{PARALLEL_SET}}
- 必须等待：{{WAIT_SET}}
- 停止条件：需要改共享文件、需要扩大范围、发现规格冲突、命中红线。
