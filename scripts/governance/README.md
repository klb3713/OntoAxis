# 治理脚本

`scripts/governance/` 只保留一个脚本：环境分级。门禁和阶段状态不再由脚本维护。

## check_env_level.py

判定当前操作属于 L1 还是 L2，返回退出码，不修改任何文件，也不批准任何操作。

```bash
python3 scripts/governance/check_env_level.py --command "start local postgres" --env dev --target local --data synthetic
python3 scripts/governance/check_env_level.py --command "apply schema migration on prod" --env prod --data real
python3 scripts/governance/check_env_level.py --self-test
```

| 退出码 | 含义 | Agent 怎么做 |
| --- | --- | --- |
| 0 | L1（本地开发操作） | 可以继续，仍要遵守 `RUNBOOK.md` §7.1 |
| 2 | L2（红线：生产、真实数据、凭据、对外暴露、关闭认证、GRANT/REVOKE、新增基础设施、不可逆） | 停止，说明理由，等用户明确批准 |
| 3 | 参数或用法错误 | 修正命令后重跑。注意：argparse 自己的用法错误也返回 2，输出里没有 `[L2]` 行时按用法错误处理，不要当成红线 |

判定依据是操作本身，不是代码路径：只要操作会触碰真实数据、真实凭据、对外可访问的端点或不可逆动作，就按 L2 处理。脚本的输出是建议，用户批准才是授权。

## 目录约定

```
scripts/governance/
└── check_env_level.py
```

仓库里不需要状态生成器、状态校验器或门禁运行器。change 的完成度看 `openspec status --change <name>`，交付的验收证据写在 Stage brief 的 AC 表里。
