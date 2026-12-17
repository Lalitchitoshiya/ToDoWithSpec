## 12. Layers and rounds

| Round | Layer | Tasks (parallel within the round) |
|---|---|---|
| 0 | Repo | create the public repo, README (explains the SDD flow), `.gitignore`, labels, this design folder as `specs/decisions/` |
| 1 | Tooling | Go module, tool pins, Makefile/`task` targets, CI skeleton, traceability script (1 agent) |
| 2 | Stories + AC | one agent per epic, epics 1–5 (5 agents) |
| 3 | Stories + AC | epic 6 (1 agent) — plus spec review gate 1 |
| 4 | Gherkin | one agent per epic, epics 1–5 (5 agents) |
| 5 | OpenAPI shared schemas + DBML | `api/schemas/*` + root (1 agent) ‖ `db/schema.dbml` (1 agent) — independent |
| 6 | OpenAPI paths | one agent per epic, epics 1–5 (5 agents) — spec review gate 2 |
| 7 | Codegen | oapi-codegen models ‖ dbml→schema.sql→Atlas migration + sqlc queries (2 agents) |
| 8 | Impl: platform + identity + test harness | config, DB, JWT middleware, errors, users; **telemetry setup** (OTel SDK init, otelhttp, otelsql, endpoint span middleware, slog request log, request id, HTTP metrics); **shared generic godog steps** (send request, check status, check JSON field, remember value) and the kin-openapi contract-test wrapper (1 agent) |
| 9 | Impl: projects | includes the **shared access-check component** (`project.Access(user, project) → role or not-found`) that rounds 10–11 use (1 agent) |
| 10 | Impl: collaboration ‖ todos | (2 agents) |
| 11 | Impl: checklists ‖ health/readiness ‖ observability stack | checklists; health; Compose stack (collector, Jaeger, Prometheus, Grafana) + provisioned dashboard (3 agents) |
| 12 | Load baseline | k6 scenarios + baseline report with dashboard numbers (1 agent) |
| 13 | Cache | Valkey with cache spans and cache metrics (1 agent), then k6 rerun and before/after report |

**Spec review gates** pause execution for the owner to review: after the stories (round 3) and after the OpenAPI + DBML (round 6).
