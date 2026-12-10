# OntoAxis（元轴）工作流 RUNBOOK

> 状态：draft。本人确认一次即生效。
> 本文件说明 Stage 与 OpenSpec 怎么配合；规则真源是 `AGENTS.md` 和 `openspec/config.yaml`。
> 最后更新：2026-12-10

## 1. 文档职责

职责划分与真源表见 `AGENTS.md` §1。本文件只写操作步骤、确认点与常见错误；一份事实只维护一个地方，其他文档用链接引用。本仓库不维护阶段状态文件，也不跑门禁脚本。

## 2. 车道

| 车道 | 适用 | 产物 | 停点 |
| --- | --- | --- | --- |
| Fast Track | 行为不变：风格、文档、配置、行为等价的 bug 修复 | 普通提交 + 验证 | 无 |
| light-change（默认） | 一个能力、一个行为边界，无重叠在途 change，无新安全/数据边界 | `proposal.md` + delta spec（或 `skip_specs: true`）+ `tasks.md`；`design.md` 按需 | 归档前确认一次 |
| Stage-lite | 一次交付需 ≥2 个 change、跨域/跨能力、新增安全/数据/公共 API 边界、跨会话 | 一页 Stage brief + 每个 change 用 light 产物；迷你 change map 仅在重叠或并行时 | G0（brief）与 E（退出） |

**自动判级顺序（逐条问，命中即停）：**

1. 有可观察的行为变化吗？（API、权限、数据语义是否变化）没有 → Fast Track；行为等价的 bug 修复算「没有」。
2. 触到认证/授权、公共 API、数据语义、schema 迁移或安全边界吗？触到 → 至少 light-change，不走 Fast Track。
3. 命中任一条 → Stage-lite：一次交付需 ≥2 个 change；跨域或跨能力；新增第 2 步的边界；跨会话或跨周；本人明确要求 Stage。
4. 其余 → light-change。

两个独立判断不要混进主判级：brief 只在第 3 步命中时建；change map 见 §3。停点按风险不按车道（见 §4）。判级结果写一行 `Lane: <车道> / Why: <命中条件>`。

- **change**：一次可观察行为变化；归档后更新 `openspec/specs/`。
- **Stage-lite**：一次交付的范围、AC 与退出条件，只有一页 brief。
- 单个 change 不建 Stage；change 归档不等于交付退出。

## 3. 懒加载触发条件

建 Stage brief（Stage-lite）——至少满足一条：

- 一次交付需要 ≥2 个 change；
- 跨域或跨能力，或新增安全、数据、公共 API 边界；
- 跨会话或跨周，范围与 AC 放不进一次对话；
- 本人明确要求建 Stage。

边界判定：已有 capability 内新增端点，沿用现有鉴权与数据语义、不改对外契约的，不算新的安全/数据/公共 API 边界；对外新契约、新鉴权或授权路径、新数据语义、schema 迁移才算。拿不准先走轻车道，把问题写进 `proposal.md`。

建迷你 change map——至少满足一条：

- 两个在途 change 写同一目录或同一 capability；
- change 要并行执行（多个 agent 或 worktree）；
- 一个 change 必须等另一个。

没有 map 时的默认规则：写同一 capability 的 change 串行归档，两次归档之间跑 `openspec validate <change-name> --strict`。

## 4. 确认点

确认按风险触发，不按车道触发；其余流程不中断。

| 触发 | 怎么做 |
| --- | --- |
| 红线：生产/预发、真实数据或凭据、公网暴露、关闭鉴权、`GRANT`/`REVOKE`、新基础设施、不可逆 | 每次都停；先用 `check_env_level.py` 判级，脚本不构成授权 |
| 已确认的范围、AC 或车道发生变化 | 停下重新确认 |
| Stage-lite 开始（G0） | 给出 brief，等确认 |
| Stage-lite 退出（E） | 给出带证据的 AC 表，等确认 |
| 归档 | 归档前问一次；本人已说“实现并归档”则不问 |

用户请求本身要求实现时就是计划确认（“实现 X”“修 Y”）。只要求规划、调查或评审时，给出计划后等确认：产物存在不等于实施授权。

## 5. OpenSpec change 生命周期

1. **分类**：按 §2 选车道，一句话说清为什么。
2. **命名**：OpenSpec 不校验 change 目录名，创建前先按约定命名：

   | 类型 | 目录名 | 例子 |
   | --- | --- | --- |
   | 能力/行为 change | `<领域>-<对象>`，kebab-case | `quality-item-catalog`、`remote-quality-execution` |
   | 不产生 capability 的支撑 change（环境、工具、纯治理） | `<领域>-<用途>` | `dev-environment-bootstrap` |
   | 只做删除的 change | `<领域>-<对象>-cleanup` | `legacy-import-cleanup` |

   名字描述行为边界，不写类名、文件路径、AC 编号。change 名与 capability 名可以相同或不同，在 `proposal.md` 说明映射。已存在的 change 不为统一而重命名，会断引用。删除面与新建面不写进同一个 change。

3. **创建**：

```bash
openspec new change <change-name>
openspec instructions proposal --change <change-name>
openspec instructions specs --change <change-name>
openspec instructions tasks --change <change-name>
openspec instructions design --change <change-name>   # 只在有跨切面决策时
```

4. **写 artifacts**：

- `proposal.md`：五行就够——改什么、不做什么、关键约束、一行可验证的验收、capability；“为什么现在做”和影响不明显时再补；OpenSpec 2.1.0 不校验 proposal 的小节，模板标题可省；空的小节直接删掉，不写 N/A；
- `specs/<capability>/spec.md`：ADDED/MODIFIED/REMOVED Requirements；每条 requirement 用 SHALL/MUST，至少一个 WHEN/THEN scenario；主规格已写明行为时用 `skip_specs: true` 并写理由；
- `tasks.md`：按依赖顺序的可独立验证任务，每条写验证方式；五条以内放一个 `##` 组，编号 `- [ ] 1.1 …`；不写负责人、期限或 SLA；
- `design.md`：只在有跨切面/数据/接口/依赖/迁移决策时写。

不产出：追溯矩阵、状态文件、波次门、每个 change 的证据目录（真实数据 AC 需要时除外）。Stage-lite 的 AC → change → 证据写在 brief 的 AC 表。

5. **计划检查**：几行说明车道、产物、不做什么、开放问题、`openspec validate <change-name> --strict` 结果；请求已授权实现则直接继续。
6. **实施**：按 tasks 依赖顺序；验证通过才勾选；覆盖成功、无效输入和关键拒绝路径；真实数据、合成夹具、本地测试分开；不删断言、不扩大 skip；有迷你 map 时只写自己负责的目录，共享文件交给主写 change；实现暴露规格冲突时停下改规格。改动任何镜像 tag/digest 后必须 `make deps-lock` 并提交 `deploy/deps/lock.yaml`，`make deps-check` 通过才算完成（规则见 `docs/workflow/DEPENDENCIES.md`）。
7. **归档**：

```bash
openspec validate <change-name> --strict
openspec status --change <change-name>
openspec archive <change-name>
```

归档只验当前 change；`openspec validate --all --strict` 留给 Stage-lite 退出（E）与定期全量体检。

归档前确认：tasks 完成或写明延后理由；证据是真实命令输出，真实数据 AC 有证据或标 `not passed`；主规格更新一致；Stage-lite 的 AC 行有证据；写同一 capability 的另一个 change 已归档或本 change 等待。归档前问一次（已授权则不问）。归档不等于交付退出。

## 6. Stage-lite 生命周期

一页 brief（模板 `docs/workflow/templates/stage-brief.md`）写：目的、交付与不交付、变更清单、AC 表（编号 | 验收条件 | 承载 change | 证据）、开放决策、退出条件、确认记录。不生成 Stage 状态报告，除非本人要求。

1. **G0**：给出 brief，等确认后开始。
2. **推进**：每个 change 按 §5 走；归档时把证据填进 AC 表对应行。
3. **E**：先跑 `openspec validate --all --strict`；必需 change 已归档、每条 AC 有证据或标 `not passed`、本人确认；在 brief 记一行 `E: confirmed <date>`。

## 7. 安全与数据门禁

认证/授权、真实数据、秘密、未签核阈值与生产操作的硬约束见 `AGENTS.md` §6，这里不重复。

### 7.1 服务启停分级（唯一真源）

先判级再执行；命中红线即停，禁止“先启动后补确认”。判级由脚本机械执行，不靠记忆：

```bash
python3 scripts/governance/check_env_level.py --help   # 查看参数
python3 scripts/governance/check_env_level.py --command "<命令>" --env dev --target local --data synthetic
```

| 级别 | 适用 | 前置条件 | 确认与事后 |
| --- | --- | --- | --- |
| L1 直接执行 | 本地进程/容器，dev/test 环境，合成数据，无真实凭据，不对外暴露，未命中任何红线 | 只绑 localhost；合成数据；用完即拆；不得作为真实数据验收证据 | 无需确认；需要留痕时把命令、时间、退出码记在 task 备注；只有真实数据 AC 需要时才建 change 的 `evidence/` |
| L2 逐次确认 | 生产/预发、真实数据或真实凭据、权限或基础设施变更、不可逆操作、公网暴露、关闭鉴权、`GRANT`/`REVOKE` | 先停止并说明目的/环境/数据/影响面 | 每次重新请求确认；按批准范围执行；证据记在 task 备注或 brief 的 AC 行，真实数据 AC 才建 change 的 `evidence/` |

红线清单（命中任意一条即 L2）：生产或预发环境、真实数据或真实凭据、公网暴露、关闭鉴权、`GRANT`/`REVOKE`、新基础设施、不可逆操作。

判定顺序：先查红线，命中即停并确认；未命中且环境为 dev/test、数据为合成即 L1。§8 的命令清单只表示命令形态，**不等于自动 L1**。分级只放宽本地启停，不放宽 change 实施授权、归档、交付退出或真实数据验收。

## 8. 常用命令

工具链：OpenSpec 2.1.0（global npm，命令前缀 `openspec`）、Node.js >=22.20.0；治理脚本需要 Python 3.9+（仅标准库）。

```bash
# 编译、测试、静态检查
make build
make test
make test-race
make lint
make vet

# 契约与生成
make proto-lint
make proto-breaking
make generate
make generate-check

# 依赖版本治理（改动镜像 tag/digest 后必须锁并提交 deploy/deps/lock.yaml）
make deps-lock
make deps-check
make deps-audit
make deps-test           # deps 工具回归测试（离线）
make deps-resolve        # 联网解析 tag→digest（Helm 回填前用）
make deps-actions-check  # 校验 Actions 引用钉 commit SHA

# 全栈本地启动（合成数据 / 受控 runner；启动前按 §7.1 判级）
docker compose -f deploy/compose/compose.yaml up -d --build
scripts/smoke-foundation.sh
docker compose -f deploy/compose/compose.yaml down -v

# 前端
cd web && pnpm install --frozen-lockfile && pnpm check && pnpm test && pnpm build

# OpenSpec
openspec list
openspec list --specs
openspec validate <change-name> --strict
openspec status --change <change-name>

# 环境判级
python3 scripts/governance/check_env_level.py --command "<命令>"
python3 scripts/governance/check_env_level.py --self-test
```

## 9. 常见错误

| 错误 | 后果 | 正确做法 |
| --- | --- | --- |
| 把 Stage brief 写成行为规格 | 与 capability spec 双真源 | Stage 只写范围/AC/退出；行为放 change |
| 用 `openspec archive` 代替交付退出 | 把变更完成误读为交付验收 | 归档与退出分开 |
| 用 `openspec status` 判断已确认 | 未确认的变更被当成批准 | 看 brief 的确认记录与用户对话 |
| 复制旧模板或旧脚本 | 产生第二套流程 | 用 `openspec new change` + `instructions` |
| 一个 change 塞整个交付 | 无法独立验证/归档 | 按行为边界拆 change |
| 单个 change 也建 Stage 文档 | 流程成本高于收益 | 触发条件不成立就不建 |
| 并行 change 各自改 lockfile/聚合配置 | 合并冲突，构建长期红 | 迷你 change map 指定主写 change 统一更新 |
| 为了让检查通过删断言或扩大 skip | 检查形同虚设 | 修实现或修规格，不改判定 |
| 用合成数据证明真实数据 | 证据造假 | 合成夹具只做自动化；真实验收另记 |
| 未签核阈值直接判定合格 | 业务结论无依据 | 只输出技术结果或 `NOT_EVALUATED` |
| 为了本地演示关闭鉴权 | 安全边界失效 | 用受控测试上下文，不对外暴露 |
| 改了镜像 tag 不更新 `deploy/deps/lock.yaml` | 版本漂移，`deps-check` 失败 | `make deps-lock` 后一起提交，规则见 `docs/workflow/DEPENDENCIES.md` |
| 给 p0 组件开 Renovate 自动合并 | 引擎 breaking 静默进入主干 | `platform-p0` 规则保持 `automerge: false` |

## 10. 治理脚本

只保留环境判级 `scripts/governance/check_env_level.py`，用法与退出码见 `scripts/governance/README.md`。没有状态生成器、状态校验器或门禁运行器。
