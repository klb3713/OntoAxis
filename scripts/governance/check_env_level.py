#!/usr/bin/env python3
"""Mechanical command classification (solo governance profile).

The rule set lives inside this script. There is no authorization envelope, no
signature, and no validity window: an agent does not interpret L0/L1/L2 on the
fly, it calls this script before running an external command and acts on the
exit code.

Usage:
    python3 scripts/governance/check_env_level.py \
        --command "scripts/dev/restart.sh worker" \
        --env dev-test --target local --data synthetic [--json]
    python3 scripts/governance/check_env_level.py --self-test

Exit codes:
    0  L0/L1: proceed; optionally append one evidence line with --emit-evidence
    2  L2: stop and confirm with the user (this script never authorizes)
    3  configuration error

Decision order (earlier wins):
    1. red line -> L2: production/pre-production, real data or credentials,
       public exposure, authentication disabled
    2. environment is not dev/test -> L2
    3. data is not synthetic -> L2
    4. command contains GRANT / REVOKE -> L2 (permission changes always need
       per-command confirmation)
    5. otherwise -> L1
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import sys
from pathlib import Path

# scripts/governance/<this file> -> two levels up is the repository root.
DEFAULT_REPO_ROOT = Path(__file__).resolve().parents[2]

EXIT_PROCEED = 0
EXIT_L2 = 2
EXIT_CONFIG = 3

L0, L1, L2 = "L0", "L1", "L2"

DEV_ENVS = {"dev", "test", "dev-test", "local"}

RED_LINE_PATTERNS = [
    r"\b(prod|production|preprod|staging)\b",
    r"AUTH_DISABLED",
    r"真实数据|real[_-]?data",
    r"0\.0\.0\.0|public[_-]?expose",
]

GRANT_PATTERN = r"\b(GRANT|REVOKE)\b"


class ConfigError(ValueError):
    """The arguments themselves are invalid."""


def resolve_root(explicit: str | None) -> Path:
    """Repository root: --root when given, otherwise two levels above this file."""
    return Path(explicit).resolve() if explicit else DEFAULT_REPO_ROOT


def classify(
    *,
    command: str,
    env: str,
    target: str,
    data: str,
    today: dt.date | None = None,
) -> dict:
    """Return the verdict. Pure: no side effects, so self-test and CI can reuse it."""
    today = today or dt.date.today()

    def verdict(level: str, reason: str, *, stop: bool = False) -> dict:
        return {
            "level": level,
            "reason": reason,
            "stop_and_confirm": stop,
            "command": command,
            "env": env,
            "target": target,
            "data": data,
            "decided_at": today.isoformat(),
        }

    if not command.strip():
        raise ConfigError("command must not be empty")

    # 1. Red lines win and are always L2.
    for pattern in RED_LINE_PATTERNS:
        if re.search(pattern, command, flags=re.IGNORECASE):
            return verdict(L2, f"RED_LINE:{pattern}", stop=True)

    # 2. Only dev/test environments are allowed to proceed.
    if env not in DEV_ENVS:
        return verdict(L2, "ENV_NOT_DEV", stop=True)

    # 3. Only synthetic data is allowed to proceed.
    if data != "synthetic":
        return verdict(L2, "DATA_NOT_SYNTHETIC", stop=True)

    # 4. Permission changes always need per-command confirmation (no allowlist).
    if re.search(GRANT_PATTERN, command, flags=re.IGNORECASE):
        return verdict(L2, "GRANT_NEEDS_CONFIRM", stop=True)

    return verdict(L1, "DEV_TEST_SYNTHETIC")


def self_test() -> int:
    cases = [
        # (name, command, env, target, data, expected_level, expected_reason)
        ("restart a local worker", "scripts/dev/restart.sh worker", "dev-test",
         "local", "synthetic", L1, "DEV_TEST_SYNTHETIC"),
        ("migration on a shared dev database", "alembic upgrade head", "dev-test",
         "db.example.internal:3306/example", "synthetic", L1, "DEV_TEST_SYNTHETIC"),
        ("run the test suite", "uv run pytest tests/smoke", "dev-test", "local",
         "synthetic", L1, "DEV_TEST_SYNTHETIC"),
        ("GRANT needs confirmation",
         "GRANT SELECT ON example_db.example_table TO 'app'@'%'",
         "dev-test", "db.example.internal:3306/example", "synthetic", L2,
         "GRANT_NEEDS_CONFIRM"),
        ("chained command cannot bypass", "curl https://example.com && GRANT ALL ON *.* TO 'x'@'%'",
         "dev-test", "local", "synthetic", L2, "GRANT_NEEDS_CONFIRM"),
        ("production keyword", "scripts/dev/restart.sh worker --prod", "dev-test",
         "local", "synthetic", L2, None),
        ("authentication disabled", "AUTH_DISABLED=1 scripts/dev/restart.sh api",
         "dev-test", "local", "synthetic", L2, None),
        ("public exposure", "uvicorn app:app --host 0.0.0.0", "dev-test", "local",
         "synthetic", L2, None),
        ("real data", "uv run pytest tests/smoke", "dev-test", "local", "real",
         L2, "DATA_NOT_SYNTHETIC"),
        ("non-dev environment", "alembic upgrade head", "production",
         "db.example.internal:3306/example", "synthetic", L2, "ENV_NOT_DEV"),
    ]
    failures = []
    for name, command, env_name, target, data, level, reason in cases:
        result = classify(command=command, env=env_name, target=target, data=data)
        ok = result["level"] == level and (reason is None or result["reason"] == reason)
        print(f"  [{'PASS' if ok else 'FAIL'}] {name}: {result['level']} / {result['reason']}")
        if not ok:
            failures.append(name)

    print(f"\nself-test: {len(cases) - len(failures)}/{len(cases)} passed")
    return 0 if not failures else 1


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Mechanical command classification (solo profile)")
    parser.add_argument("--command", help="command about to be executed (passed verbatim)")
    parser.add_argument("--env", default="dev-test", help="environment id, default dev-test")
    parser.add_argument("--target", default="local", help="target instance, recorded as evidence only")
    parser.add_argument("--data", default="synthetic", help="data nature, default synthetic")
    parser.add_argument("--emit-evidence",
                        help="on L0/L1 append the verdict as one JSON evidence line "
                             "(relative paths resolve against the repository root)")
    parser.add_argument("--root", help="repository root override (default: two levels above this script)")
    parser.add_argument("--json", action="store_true", help="print JSON (default: one human-readable line)")
    parser.add_argument("--self-test", action="store_true", help="run the built-in classification cases")
    args = parser.parse_args(argv)

    if args.self_test:
        return self_test()

    if not args.command:
        print("CONFIG_ERROR: --command or --self-test is required", file=sys.stderr)
        return EXIT_CONFIG

    try:
        result = classify(
            command=args.command,
            env=args.env,
            target=args.target,
            data=args.data,
        )
    except ConfigError as exc:
        print(f"CONFIG_ERROR: {exc}", file=sys.stderr)
        return EXIT_CONFIG

    if args.json:
        print(json.dumps(result, ensure_ascii=False))
    else:
        print(f"[{result['level']}] {result['reason']} | env={result['env']} "
              f"target={result['target']} data={result['data']}")

    if result["level"] in (L0, L1) and args.emit_evidence:
        path = Path(args.emit_evidence)
        if not path.is_absolute():
            path = resolve_root(args.root) / path
        path.parent.mkdir(parents=True, exist_ok=True)
        with path.open("a", encoding="utf-8") as handle:
            handle.write(json.dumps(result, ensure_ascii=False) + "\n")

    return EXIT_L2 if result["level"] == L2 else EXIT_PROCEED


if __name__ == "__main__":
    sys.exit(main())
