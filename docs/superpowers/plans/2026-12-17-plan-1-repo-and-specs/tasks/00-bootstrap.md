## Round 0 (orchestrator, no agent)

### Task 0: Create the public repo, conventions, labels and task issues

**Files:**
- Create: `.gitignore`, `README.md`, `specs/decisions/` (copy of the design folder), `specs/conventions/`
- Keep: `.claude/` (hooks, commands, settings), `docs/superpowers/**`
- Exclude via `.gitignore`: `Temp/`, `.claude/handoff.md`, `.claude/settings.local.json`, `node_modules/`, `*.db`, `*.db-*`, `/bin/`

**Interfaces:**
- Produces: `specs/conventions/01-epics-and-ids.md` … `05-database.md` — the contract every later agent follows; `specs/decisions/` — the approved design; GitHub issues for every task in rounds 1–6, labelled per the issue table.

- [x] **Step 1: Copy the specs into the repo layout**: `docs/superpowers/plans/2026-12-17-plan-1-repo-and-specs/conventions/*.md` → `specs/conventions/`, and `docs/superpowers/specs/2026-12-17-todo-with-sdd/*.md` → `specs/decisions/`. Copy unchanged; the `docs/superpowers` originals stay as the planning record.
- [x] **Step 2: Write `README.md`**: one paragraph on what the repo is (a Go todo API built spec-first), the pipeline line from [design 01-intent.md](../../../specs/2026-12-17-todo-with-sdd/01-intent.md), a table "Layer → folder → status" (all `planned`), and links to `specs/decisions/` (copy of the design folder) and `specs/conventions/`.
- [x] **Step 3: Initialise and publish**

```bash
git init -b main
git add -A
git commit -m "chore: bootstrap repo with design, conventions and README"
gh repo create ToDoWithSpec --public --source . --push --description "Go todo API built with spec-driven development"
```
Expected: `gh repo view ToDoWithSpec --json visibility` prints `"visibility":"PUBLIC"`.

- [x] **Step 4: Create labels** — `gh label create <name> --force` for each label in Global Constraints.
- [x] **Step 5: Create one issue per task in rounds 1–6** using the issue table below (`gh issue create --title … --label … --body "Plan: docs/superpowers/plans/2026-12-17-plan-1-repo-and-specs/tasks/<task file>"`). Record the issue numbers in the issue table in this file and commit (`docs: record task issue numbers`).

#### Issue table

Created 2026-12-17 in `Lalitchitoshiya/ToDoWithSpec`: **issue number = task number** (#1–#19; tasks 8–12 and 15–19 have one issue each).

| Task | Round | Title | Labels |
|---|---|---|---|
| 1 | 1 | Tooling, CI and tracecheck | infra |
| 2 | 2 | Stories: Epic 1 Identity | spec, story |
| 3 | 2 | Stories: Epic 2 Projects | spec, story |
| 4 | 2 | Stories: Epic 3 Collaboration | spec, story |
| 5 | 2 | Stories: Epic 4 Todos | spec, story |
| 6 | 2 | Stories: Epic 5 Checklists | spec, story |
| 7 | 3 | Stories: Epic 6 Non-functional + story issues | spec, story |
| 8–12 | 4 | Gherkin: Epic 1 … Epic 5 (one issue each) | spec, gherkin |
| 13 | 5 | OpenAPI: root, shared schemas, health paths | spec, openapi |
| 14 | 5 | DBML schema | spec, dbml |
| 15–19 | 6 | OpenAPI paths: Epic 1 … Epic 5 (one issue each) | spec, openapi |
