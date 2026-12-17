## 6. Persistence

| # | Decision |
|---|---|
| P1 | SQLite via `modernc.org/sqlite` (pure Go, no CGO). |
| P2 | WAL, `busy_timeout=5000`, `foreign_keys=ON`; one write connection and a pool of read connections. |
| P3 | **Schema pipeline (owner chose option A):** `db/schema.dbml` is the source of truth → `tools/dbml2sqlite` (a small Node script in the repo using the official `@dbml/core` parser; `dbml2sql` has no SQLite output, and its Postgres/MySQL output uses `ALTER TABLE … ADD FOREIGN KEY`, which SQLite rejects) → `db/schema.sql` (generated, foreign keys inline) → `atlas migrate diff --dir-format goose` writes the next migration into `db/migrations/` → `goose` applies it. Nobody writes migrations by hand. CI fails if `schema.sql` or the migrations are out of date with the DBML. The converter is written in round 7 together with the migration task. |
| P4 | `sqlc` (SQLite engine) reads `db/migrations/` as its schema. |
| P5 | Tables: `users`, `projects (owner_id)`, `project_collaborators (project_id, user_id, PK both)`, `todos (project_id, created_by)`, `checklist_items (todo_id, position)`. |
| P6 | **Indexes:** `todos(project_id, due_at, id)`, `todos(project_id, status, due_at, id)`, `todos(project_id, id)` (UUIDv7 order = creation order, so `created_at` sort uses `id`), `project_collaborators(user_id)`, `checklist_items(todo_id, position)` unique, `users(email)` unique. |
| P7 | Null `due_at` ordering is done in SQL with `(due_at IS NULL), due_at, id`; the index is still used for the non-null range. |
