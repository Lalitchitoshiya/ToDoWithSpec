## Round 5 (2 agents in parallel, with Task 13)

### Task 14: DBML schema

**Files:** Create `db/schema.dbml`.

- [ ] **Step 1:** Write tables per design P5 and [conventions/05-database.md](../conventions/05-database.md): `users(id pk, email unique, password_hash, created_at)`, `projects(id pk, owner_id → users.id, name, created_at, updated_at)`, `project_collaborators(project_id → projects.id on delete cascade, user_id → users.id on delete cascade, created_at, pk(project_id,user_id))`, `todos(id pk, project_id → projects.id on delete cascade, created_by → users.id, title, description null, status default 'pending', due_at null, created_at, updated_at)`, `checklist_items(id pk, todo_id → todos.id on delete cascade, text, is_done default 0, position, created_at, updated_at)`. Indexes exactly as design P6 (`todos(project_id, due_at, id)`, `todos(project_id, status, due_at, id)`, `todos(project_id, id)`, `project_collaborators(user_id)`, unique `checklist_items(todo_id, position)`, unique `users(email)`). Add a `Note` on `todos.due_at` explaining null ordering (P7) and on `projects` that `access` is derived (D6). Add `Note` on each table naming its stories.
- [ ] **Step 2:** `npm run dbml:check` → exits 0.
- [ ] **Step 3:** commit, PR, green CI, request owner review.

