## Round 6 (5 agents in parallel) — OpenAPI paths for epics 1–5

### Tasks 15–19: Path files for one epic each (15 identity, 16 projects, 17 collaboration, 18 todos, 19 checklists)

**Files:** Modify only the epic's path files from [conventions/04-openapi-layout.md](../conventions/04-openapi-layout.md) (replacing `{}`); create `api/schemas/<epic>/*.yaml`. Then regenerate `api/bundled.yaml`.

**Interfaces:**
- Consumes: Task 13 components (`#/components/...` via `../components/*.yaml#/...` refs).
- Produces: operations with exactly the `operationId` and `x-story` values in [conventions/04-openapi-layout.md](../conventions/04-openapi-layout.md); request/response schemas matching the design field lists (D5, D7, D8, D11); list responses `{items, next_cursor}` with `next_cursor` nullable; every operation documents 401 (unless public) and, if project-scoped, 404, plus 400/403/409 where its stories' ACs need them.

| Task | Schemas to define (in `api/schemas/<epic>/`) | Notes |
|---|---|---|
| 15 | `SignUpRequest`, `LogInRequest`, `TokenResponse {access_token, token_type: Bearer, expires_in: 86400, user}`, `User` | signUp/logIn have `security: []` |
| 16 | `Project`, `ProjectCreate`, `ProjectUpdate`, `ProjectPage` | `access` enum `private\|shared`, readOnly; `listProjects` query `access` |
| 17 | `Collaborator {user: UserSummary, added_at}`, `CollaboratorAdd {email}`, `CollaboratorPage` | `removeCollaborator` uses `UserIdOrMe` |
| 18 | `Todo`, `TodoCreate`, `TodoUpdate`, `TodoPage`, `TodoStatus` | `listTodos` query `status`, `due_before`, `due_after`, `q`, `sort` enum `due_at, -due_at, created_at, -created_at` default `created_at`, `limit`, `cursor` |
| 19 | `ChecklistItem`, `ChecklistItemCreate`, `ChecklistItemUpdate {text?, is_done?, position?}`, `ChecklistItemList {items}` | checklist list is not paginated (bounded per todo) — *builder call; flag to owner in the PR if any AC implies paging* |

- [ ] **Step 1:** Write the path and schema files with examples for each request and 2xx response.
- [ ] **Step 2:** `go tool task bundle` then `go tool task lint` → 0 errors.
- [ ] **Step 3:** `go tool task trace` → 0 (operations active for this epic: every `api` story has an operation).
- [ ] **Step 4:** Cross-check every AC in the epic's stories against the spec: each status code and problem code an AC expects is documented on the right operation. List any mismatch in the PR description instead of silently changing a story.
- [ ] **Step 5:** commit (path files, schemas, `api/bundled.yaml`), PR, green CI, request owner review. If `api/bundled.yaml` conflicts with an already-merged sibling PR, rebase and re-run `go tool task bundle` — the file is generated.

**🛑 Gate 2 — owner reviews OpenAPI + DBML** together with stories and Gherkin. After approval, write Plan 2 (rounds 7–11) against the merged specs.
