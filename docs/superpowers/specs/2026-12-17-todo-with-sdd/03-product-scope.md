## 3. Product scope

| # | Decision |
|---|---|
| D1 | Users own **Projects**; projects contain **Todos** directly (no lists); todos contain **Checklist items**. No tags, comments or priority. |
| D2 | A project has one **owner** and any number of **collaborators**. |
| D3 | Collaborators read and write todos and checklist items. Only the owner renames or deletes the project and adds or removes collaborators. A collaborator can leave. The owner cannot leave (they delete the project instead). |
| D4 | The owner adds an existing user by email; no invitation flow. Unknown email → 404 `user_not_found`. Adding yourself or an existing collaborator → 409. |
| D5 | **Project fields:** `id`, `name` (1–100 chars, trimmed), `owner` (`{id, email}`), `access`, `created_at`, `updated_at`. |
| D6 | **`access` is derived, never stored:** `shared` when the project has ≥ 1 collaborator, otherwise `private`. Collaborators and todos are related tables, not project columns. |
| D7 | **Todo fields:** `id`, `title` (required, 1–200), `description` (optional, ≤ 5000), `status` (`pending` / `in_progress` / `done`, default `pending`), `due_at` (optional), `created_by`, `created_at`, `updated_at`, `checklist_done`, `checklist_total`. |
| D8 | **Checklist item fields:** `id`, `text` (1–500), `is_done`, `position`, `created_at`, `updated_at`. Checklist progress never changes todo status. |
| D9 | **Reorder:** `PATCH` an item with a new `position` (0-based); the other items are renumbered in the same transaction so positions stay `0..n-1`. |
| D10 | Hard delete with cascade: project → todos → checklist items; project → collaborator rows. |
| D11 | **User fields:** `id`, `email` (stored lowercase, unique), `created_at`. |
