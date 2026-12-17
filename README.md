# ToDoWithSpec

A Go todo REST API built with **spec-driven development (SDD)**. Every feature starts as a user story, and each artifact below is derived from the one before it. CI checks that they stay in step: every story id (`US-xxx`) is traced through Gherkin tags, OpenAPI `x-story` and the code.

```
user stories + acceptance criteria → Gherkin → OpenAPI 3.0.3 → DBML → generated code (oapi-codegen, sqlc, migrations) → go-kit implementation → k6 load tests → Valkey cache → k6 again
```

| Layer | Folder | Status |
|---|---|---|
| User stories + acceptance criteria | `specs/stories/` | planned |
| Gherkin feature files | `features/` | planned |
| OpenAPI contract | `api/` | planned |
| Database schema (DBML → SQLite migrations) | `db/` | planned |
| Generated code (oapi-codegen models, sqlc) | `internal/api/gen`, `db/` | planned |
| go-kit implementation | `cmd/api`, `internal/` | planned |
| Observability (OpenTelemetry) | `deploy/observability/` | planned |
| Load tests (k6) | `loadtest/` | planned |
| Cache (Valkey) | `internal/` | planned |

> Status: specification phase. No features are implemented yet.

## Read more

- [Design decisions](specs/decisions/README.md): the approved design, one topic per file
- [Conventions](specs/conventions/): story format, Gherkin step vocabulary, OpenAPI layout, database rules
- [Plan 1: repo, tooling and specs](docs/superpowers/plans/2026-12-17-plan-1-repo-and-specs/README.md)
