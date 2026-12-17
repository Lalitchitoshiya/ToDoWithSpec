## Round 2 (5 agents in parallel) — stories for epics 1–5

### Tasks 2–6: Stories for one epic each

| Task | Epic | Stories to write (titles from [design 13-backlog.md](../../../specs/2026-12-17-todo-with-sdd/13-backlog.md)) | Epic-specific ACs that must exist |
|---|---|---|---|
| 2 | identity | US-001, US-002, US-003 | email stored lowercase; duplicate email in any case → 409 `email_taken`; password 7 bytes → 400, 8 → ok, 73 → 400; login case-insensitive; unknown email and wrong password give the same 401 `invalid_credentials`; token valid 24 h (expired → 401); US-003 returns `id`, `email`, `created_at` |
| 3 | projects | US-010, US-011, US-012 | name trimmed, 1–100 (0/101 → 400); response has `owner {id,email}`, `access`, timestamps; new project `access` = `private`; US-011 lists owned **and** collaborating projects, cursor-paged, filter `?access=private\|shared`; rename/delete by collaborator → 403; delete cascades (todos gone) |
| 4 | collaboration | US-020, US-021, US-022, US-023 | add by email (case-insensitive); unknown email → 404 `user_not_found`; self → 409 `cannot_add_self`; existing → 409 `already_collaborator`; after first add `access` = `shared`, after last removal `private`; leave via `me`; owner leaving → 409 `owner_cannot_leave`; removed user then gets 404 on the project; US-023 (`type: cross-cutting`) lists every owner-only action → 403 for collaborators and every member action → allowed |
| 5 | todos | US-030 … US-035 | title 1–200, description ≤ 5000; default `status` `pending`; `created_by` set; status only `pending/in_progress/done` (other → 400); `checklist_done/total` present; list paging with `limit` 20 default / 100 max (101 → 400); each sort order; null `due_at` last for `due_at`, first for `-due_at`; cursor reused with different `sort` → 400 `invalid_cursor`; `q` case-insensitive over title and description; `due_before`/`due_after` |
| 6 | checklists | US-040, US-041, US-042 | text 1–500; new item gets the next `position`; check/uncheck; move item to position k → others renumbered `0..n-1`; position out of range → 400; todo `status` unchanged when all items done; delete renumbers remaining |

**Files (each task):** Create `specs/stories/<epic>/US-xxx-*.md` per [conventions/02-story-format.md](../conventions/02-story-format.md).

- [ ] **Step 1:** Read [design 03-product-scope.md](../../../specs/2026-12-17-todo-with-sdd/03-product-scope.md), [design 04-security.md](../../../specs/2026-12-17-todo-with-sdd/04-security.md) and [design 05-api-conventions.md](../../../specs/2026-12-17-todo-with-sdd/05-api-conventions.md) and conventions; write the story files. Include the Required ACs ([conventions/02-story-format.md](../conventions/02-story-format.md)) and every AC in the "must exist" column above, with concrete values.
- [ ] **Step 2:** `go tool task trace` → exits 0 (rule 1 only; features and operations are inactive).
- [ ] **Step 3:** Self-check: every AC is testable through HTTP alone; no AC contradicts the design (cite the decision id in Notes when a rule comes from it).
- [ ] **Step 4:** commit, PR `Closes #<issue>`, green CI, request owner review.

