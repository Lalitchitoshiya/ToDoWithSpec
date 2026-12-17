# ToDoWithSpec — Design

Date: 2026-12-17 · Status: **approved by owner 2026-12-17** · Supersedes: `Temp/reference.md`

A Go todo API built spec-first in the public repo `ToDoWithSpec`. Each file below holds one topic. Decisions keep their ids (D1, S3, A4 …) so they can be cited from stories, PRs and plans.

| File | Topic | Decision ids |
|---|---|---|
| [01-intent.md](01-intent.md) | why, pipeline, goals, non-goals, anti-goals | — |
| [02-approach.md](02-approach.md) | approaches considered; layer by layer chosen | — |
| [03-product-scope.md](03-product-scope.md) | users, projects, collaborators, todos, checklists | D1–D11 |
| [04-security.md](04-security.md) | JWT, passwords, 404 vs 403 | S1–S6 |
| [05-api-conventions.md](05-api-conventions.md) | OpenAPI, ids, paging, filters, errors | A1–A10 |
| [06-persistence.md](06-persistence.md) | SQLite, DBML → Atlas → goose pipeline, indexes | P1–P7 |
| [07-architecture.md](07-architecture.md) | go-kit layers, layout, config, tools | C1–C5 |
| [08-cache.md](08-cache.md) | Valkey cache-aside, ACL TTL risk | C-1–C-5 |
| [09-observability.md](09-observability.md) | OpenTelemetry traces, metrics, logs, operationId traceability | O1–O7 |
| [10-verification.md](10-verification.md) | godog, contract tests, traceability, k6, CI | V1–V6 |
| [11-process.md](11-process.md) | repo, labels, issues, parallel rule, models, merging | R1–R6 |
| [12-rounds.md](12-rounds.md) | rounds 0–13 and spec review gates | — |
| [13-backlog.md](13-backlog.md) | epics and user stories | US-001–US-053 |
| [14-left-to-builder.md](14-left-to-builder.md) | what the builder decides | — |
