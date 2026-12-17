## 5. API conventions (OpenAPI 3.0.3)

| # | Decision |
|---|---|
| A1 | Base path `/api/v1`. |
| A2 | IDs are UUIDv7 strings. |
| A3 | Timestamps RFC 3339 UTC. |
| A4 | **Cursor pagination:** `?limit=` (default 20, max 100) `&cursor=` → `{ items, next_cursor }`. The cursor is opaque base64url JSON holding the sort key **and** the `id`, e.g. `{"s":"due_at","v":"2026-12-20T00:00:00Z","id":"…"}`. Paging uses a strict keyset comparison `(sort_value, id) > (v, id)`. A cursor used with a different `sort` → 400. |
| A5 | **Todo filters and sort:** `status`, `due_before`, `due_after`, `q` (case-insensitive substring of title or description), `sort = due_at \| -due_at \| created_at \| -created_at` (default `created_at`). Todos without `due_at` sort **last** for `due_at` and **first** for `-due_at` (null treated as +∞). |
| A6 | Errors: RFC 9457 `application/problem+json` with `code` and per-field `errors[]`. |
| A7 | Updates use `PATCH` with partial JSON. |
| A8 | Nested resources: `/projects/{projectId}/todos/{todoId}/checklist/{itemId}`, `/projects/{projectId}/collaborators/{userId}`. Leaving: `DELETE /projects/{projectId}/collaborators/me`. |
| A9 | Root `api/openapi.yaml` with `$ref`s to `api/paths/*.yaml` and `api/schemas/*.yaml`, bundled with Redocly CLI (`api/bundled.yaml`) for codegen. One file per path keeps parallel work conflict-free. |
| A10 | Each operation carries `x-story: US-xxx`. |
