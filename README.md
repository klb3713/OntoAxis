# OntoAxis（元轴）

OntoAxis 是面向企业的 Ontology 数据平台，围绕对象类型、对象实例、数据集、Pipeline 与查询提供统一的数据建模和探索能力。

当前仓库已完成 **Stage 1：Core 一次性构建**（`exited`，2026-11-22）。九个业务模块、单进程 `ontoaxis-core`、OIDC/Keycloak、Trino、`oa-web` 与 Compose 本地闭环已落地。

**Stage 2：真实运行时与生产入口** 已退出（`exited`，2026-11-28）。**Stage 3：工作台设计系统** 按 `web-quiet-desktop` change 实施中（G0 已确认，E 未确认）；一页 brief 见 [`stage-3-workbench-design-system-brief.md`](docs/stages/stage-3-workbench-design-system-brief.md)。

## 设计收益

- 自研 Go 代码目标控制在 **2–4 万行**；
- 运行中的自研后端服务只有 **1 个**（`oa-core`），另有两个自研部署单元 `oa-edge` 与 `oa-web`；
- 身份、授权、网关、CDC、数据湖、SQL、对象存储由成熟 OSS 承担；
- `proto/` 与五平面设计保持稳定，代码更少、边界更清晰、部署更可控。

## 目录

- [`ARCHITECTURE.md`](ARCHITECTURE.md)：目标架构设计与关键决策（设计真源）
- [`SPEC.md`](SPEC.md)：平台基座的模块、配置、错误与迁移约定
- [`AGENTS.md`](AGENTS.md)：协作规则、命令与安全边界
- [`CLAUDE.md`](CLAUDE.md)：Claude Code 入口
- [`docs/stages/stage-1-ontoaxis-core-brief.md`](docs/stages/stage-1-ontoaxis-core-brief.md)：Stage 1 范围与 AC（exited）
- [`docs/stages/stage-2-ontoaxis-runtime-brief.md`](docs/stages/stage-2-ontoaxis-runtime-brief.md)：Stage 2 范围与 AC（exited）
- [`docs/stages/stage-3-workbench-design-system-brief.md`](docs/stages/stage-3-workbench-design-system-brief.md)：Stage 3 范围与 AC（一页，G0 已确认）
- [`docs/design/README.md`](docs/design/README.md)：界面设计与 Quiet Desktop 采用记录
- [`quiet-desktop-design-system/README.md`](quiet-desktop-design-system/README.md)：设计系统参考包与来源说明
- [`docs/workflow/RUNBOOK.md`](docs/workflow/RUNBOOK.md)：Stage 与 OpenSpec 工作流
- [`openspec/config.yaml`](openspec/config.yaml)：OpenSpec 项目上下文与 artifact 规则

## 本地启动

```sh
docker compose -f deploy/compose/compose.yaml up -d --build
curl -fsS http://127.0.0.1:18080/healthz
curl -fsS http://127.0.0.1:18080/readyz
curl -fsS http://127.0.0.1:19090/metrics | head
open http://127.0.0.1:18082/   # oa-web；Keycloak 登录 admin / admin123
# 可选 oa-edge（Traefik）入口：make edge-generate && docker compose -f deploy/compose/compose.yaml --profile edge up -d --build
docker compose -f deploy/compose/compose.yaml down -v
```

如本机端口被占用，可通过 `ONTOAXIS_CORE_HOST_PORT` / `ONTOAXIS_METRICS_HOST_PORT` / `ONTOAXIS_POSTGRES_HOST_PORT` / `ONTOAXIS_KEYCLOAK_HOST_PORT` / `ONTOAXIS_TRINO_HOST_PORT` / `ONTOAXIS_WEB_HOST_PORT` / `ONTOAXIS_SEARCH_WORKER_PORT`（search profile 的搜索 worker 宿主端口，默认 18088） 覆盖 Compose 宿主端口。

## 开发

```sh
go build ./...
go test ./...
go test -race ./...
gofmt -w cmd internal
```

平台基座细节见 [`SPEC.md`](SPEC.md) 与 [`docs/getting-started/local-development.md`](docs/getting-started/local-development.md)。

## 开发流程

1. **Fast Track**：行为不变的小修（风格、文档、配置、行为等价 bug 修复），普通提交 + 验证。
2. **light-change（默认）**：一个能力、一个行为边界的变更，走 OpenSpec `proposal.md` + delta spec + `tasks.md`；归档前确认一次，归档用 `openspec validate <change-name> --strict`。
3. **Stage-lite**：一次交付需 ≥2 个 change、跨域/跨能力、新增安全/数据/公共 API 边界或跨会话时，才写一页 Stage brief（G0）并在退出时确认 E；证据写在 brief 的 AC 表。没有状态文件、追溯矩阵或门禁运行器。
4. 红线（生产/预发、真实数据或凭据、公网暴露、关闭鉴权、`GRANT`/`REVOKE`、新基础设施、不可逆操作）每次都停并逐次确认；本地启停先跑 `python3 scripts/governance/check_env_level.py` 判级。
5. 车道判级、确认点与命令见 [`docs/workflow/RUNBOOK.md`](docs/workflow/RUNBOOK.md)；规则见 [`AGENTS.md`](AGENTS.md)。`openspec validate --all --strict` 留给 Stage-lite 退出（E）与定期体检。
