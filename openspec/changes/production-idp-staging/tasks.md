# Tasks: production-idp-staging

> 计划任务（2026-11-24）。全部未实施，未勾选。

## 1. TLS fallback IdP
- [ ] 1.1 非 localhost TLS issuer 启动并可登录
- [ ] 1.2 JWKS 轮换不停机验证

## 2. 真实 staging IdP
- [ ] 2.1 接入 staging issuer/audience/JWKS
- [ ] 2.2 claims 映射断言（tenant-id/org-ids/workspace-ids/realm-roles）

## 3. 负向与安全
- [ ] 3.1 六项负向 token 全部 401/403
- [ ] 3.2 IdP 安全评审复评并签核
- [ ] 3.3 证据归档，并在 Stage 2 brief AC 表的 S2-AC-10 行回填证据（保持「已移出 Stage 2」口径）

## 4. E2E 与验收（自 stage-2-integration 7.5 迁入）
- [ ] 4.1 执行 E2E-11：非本地 OIDC 登录 → web/API 调用 → claims（tenant-id/org-ids/workspace-ids/realm-roles）断言，证据归档
- [ ] 4.2 将 S2-AC-10 证据回填到 Stage 2 brief AC 表，并声明 Stage 2 退出不含该 AC
