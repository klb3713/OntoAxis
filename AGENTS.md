# OntoAxis（元轴）协作规则

> 本文件由 `stage-openspec-init` 生成，状态：draft。本人确认一次即生效。
>
> 项目领域：企业级 Ontology 数据平台，围绕对象类型、对象实例、数据集、Pipeline 与查询提供统一的数据建模和探索能力。
> 最后更新：2026-12-10

## 1. 真源与读取顺序

开始工作前按顺序读取：

1. 本文件：硬约束、安全边界、禁止项。
2. `docs/workflow/RUNBOOK.md`：车道、确认点、change 生命周期、命令和常见错误。
3. `openspec/config.yaml`、`openspec/specs/`、`openspec/changes/`：行为契约与在途变更。
4. 当前 Stage brief（仅当交付触发懒加载条件时存在）：`docs/stages/`；Stage 1/2 已退出，Stage 3 见 `docs/stages/stage-3-workbench-design-system-brief.md`。
5. `ARCHITECTURE.md`（仓库根目录）：目标设计；目标设计不等于已实现。

| 主题 | 真源 |
| --- | --- |
| 当前行为契约 | `openspec/specs/`（归档后） |
| 在途行为变更 | `openspec/changes/` |
| 当前 Stage 范围 / AC / 退出条件 | `docs/stages/stage-<N>-*-brief.md`（仅触发懒加载时存在） |
| 目标架构与职责边界 | `ARCHITECTURE.md`（仓库根目录） |
| 界面设计与设计系统 | `docs/design/`、`web/src/styles/quiet/`、`quiet-desktop-design-system/` |
| 工作流与命令 | `docs/workflow/RUNBOOK.md` |
| 依赖版本治理 | `docs/workflow/DEPENDENCIES.md` + `deploy/deps/policy.yaml` / `lock.yaml` |
| 验证证据 | 报告、测试输出、运行记录；不写进规格冒充事实 |

本仓库不维护阶段状态文件：没有 `status.json`，没有生成的状态块，没有追溯矩阵，没有门禁运行器。

## 2. 车道

| 车道 | 适用 | 产物 | 停点 |
| --- | --- | --- | --- |
| Fast Track | 行为不变：风格、文档、配置、行为等价的 bug 修复 | 普通提交 + 验证 | 无 |
| light-change（默认） | 一个能力、一个行为边界，无重叠在途 change，无新安全/数据边界 | `proposal.md` + delta spec（或 `skip_specs: true`）+ `tasks.md`；`design.md` 按需 | 归档前确认一次 |
| Stage-lite | 一次交付需 ≥2 个 change、跨域/跨能力、新增安全/数据/公共 API 边界、跨会话 | 一页 Stage brief + 每个 change 用 light 产物；迷你 change map 仅在重叠或并行时 | G0（brief）与 E（退出） |

**自动判级顺序（逐条问，命中即停）：**

1. 有可观察的行为变化吗？没有 → Fast Track；行为等价的 bug 修复算「没有」。
2. 触到认证/授权、公共 API、数据语义、schema 迁移或安全边界吗？触到 → 至少 light-change，不走 Fast Track。
3. 命中任一条 → Stage-lite：一次交付需 ≥2 个 change；跨域或跨能力；新增第 2 步的边界；跨会话或跨周；本人明确要求 Stage。
4. 其余 → light-change。

两个独立判断不要混进主判级：brief 只在第 3 步命中时建；change map 只在两个在途 change 写同一目录/能力、并行执行或存在依赖时建。停点按风险不按车道（见 `docs/workflow/RUNBOOK.md` §4）。判级结果写一行 `Lane: <车道> / Why: <命中条件>`。

单个 change 不建 Stage。触发条件不成立就不建 brief、change map、状态文件或追溯矩阵。先轻后重没有代价，先重后轻要返工。车道定义与触发条件见 `docs/workflow/RUNBOOK.md` §2–§3。

## 3. 硬约束

- 红线永远 L2，命中即停并逐次确认：生产/预发、真实数据或真实凭据、公网暴露、关闭鉴权、`GRANT`/`REVOKE`、新基础设施、不可逆操作。
- 判级由脚本机械执行，不靠记忆：`python3 scripts/governance/check_env_level.py`（规则见 `docs/workflow/RUNBOOK.md` §7.1）。
- 确认点按风险触发，不按车道触发；其余流程不中断（见 `docs/workflow/RUNBOOK.md` §4）。
- 用户请求本身要求实现时就是计划确认；只要求规划、调查或评审时，产物存在不等于实施授权。
- 不自动批准设计、不自动归档 change、不自动 commit、不宣布交付退出；不为通过检查删除断言或扩大 skip。
- 删除面与新建面不写进同一个 change（删除单独走 `*-cleanup`）。
- 上游契约未定时写进 brief 的开放决策并指定承接 change，不作为启动前置。
- 改动任何镜像 tag/digest 后必须 `make deps-lock` 并提交 `deploy/deps/lock.yaml`，`make deps-check` 通过才算完成（规则见 `docs/workflow/DEPENDENCIES.md`）。

## 4. Fast Track

仅用于行为不变、无 API/权限/数据语义变化的小修。要求：

- 有明确的最小 diff；
- 有测试或可复核的验证；
- 提交说明写清目的、范围、验证和剩余风险；
- 不借 Fast Track 绕过迁移、安全边界或交付范围。

## 5. 常用命令

OpenSpec 安装方式：global npm，命令前缀 `openspec`。安装/开发/测试/检查/构建与 OpenSpec 的命令清单只维护在 `docs/workflow/RUNBOOK.md` §8；命令必须来自仓库真实配置。环境判级：

```bash
python3 scripts/governance/check_env_level.py --command "<命令>"
```

## 6. 安全与数据

- 认证/授权默认 fail-closed；不引入默认 Principal、`AUTH_DISABLED` 或伪造身份。
- 未注册业务路由保持 `404`；健康端点不是匿名业务入口。
- 真实数据只在授权环境使用；记录来源、用途、哈希/范围（如适用）和清理方式。
- 合成夹具、模板页、本地测试通过不得写成真实数据/生产验收。
- 未签核阈值/规则只能输出技术结果，不能判定业务“合格”。
- 不提交 `.env`、token、数据库口令、客户数据或生产连接信息；日志/错误详情不泄露秘密。
- 启停服务/容器/数据库/Worker 前先用 `check_env_level.py` 判级（规则见 `docs/workflow/RUNBOOK.md` §7.1）；命中 L2 即停并逐次确认。先判级后执行，不留“先启动后补确认”。

## 7. 代码风格

- 遵循仓库现有语言/框架规范；新增依赖先说明用途和替代方案。
- 类型、错误和边界要显式；不吞异常，不伪造成功。
- 新增功能与缺陷修复带测试，覆盖成功、无效输入和关键拒绝路径。
- 不通过删除断言、扩大 skip 或默认放行来让检查通过。

## 8. 技能

技能是操作助手，不是规则、授权或状态真源：

- `stage-openspec-init`：从零/治理不完整项目建立 Stage + OpenSpec 骨架。
- `stage-project-bootstrap`：审计/修复已有治理，不负责从零初始化。
- `stage-change-workflow`：判断车道，生成 artifacts，走确认点。

其他技能按需加载；不得用技能输出替代本文件或 OpenSpec 规格。

## 9. 禁止

- 不创建 `openspec/templates/`，不使用本地 OpenSpec 复制/包装脚本。
- 不自动批准 Stage、自动归档 change、自动 commit 或自动宣布完成。
- 不伪造 AC、证据、测试结果、认证、坐标、阈值或上游成功。
- 不覆盖用户改动；不把模板、草案或目录存在当成已实现。
- 不把 Stage AC 编号写进长期 capability 名称。
- 不新建阶段状态文件、状态生成脚本或门禁运行器；不维护追溯矩阵。
