## 7. Code and architecture

| # | Decision |
|---|---|
| C1 | oapi-codegen generates **models only** (`internal/api/gen`); go-kit does transport. |
| C2 | Layers: `service` (business logic) → `endpoint` (+ auth and logging middleware) → `transport/http` (decode/encode with the generated types). |
| C3 | Layout: `cmd/api`, `internal/{auth,user,project,todo,checklist,platform}`, `api/`, `db/`, `specs/`, `features/`, `loadtest/`, `deploy/observability/`, `tools/`. |
| C4 | Config from env (12-factor): `HTTP_ADDR`, `DB_PATH`, `JWT_SECRET`, `VALKEY_ADDR` (optional; empty disables the cache), plus the `OTEL_*` variables in O5. |
| C5 | Go 1.27 (the installed toolchain). Tools are pinned in `go.mod` `tool` directives where they are Go tools (oapi-codegen, sqlc, goose, godog); Node tools (Redocly, `@dbml/core`) via `package.json`; Atlas and k6 as documented binaries; Docker for Valkey and the observability stack. |
