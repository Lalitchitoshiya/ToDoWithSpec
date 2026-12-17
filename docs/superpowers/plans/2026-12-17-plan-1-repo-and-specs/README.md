# Plan 1 — Repo, Tooling and Specs (rounds 0–6) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create the public `ToDoWithSpec` repo, its tooling and CI, and the complete spec set (stories + acceptance criteria, Gherkin, OpenAPI, DBML) up to spec review gate 2.

**Architecture:** Layer by layer ([design 02-approach.md](../../specs/2026-12-17-todo-with-sdd/02-approach.md)). Each round contains only tasks that don't depend on each other; up to 5 agents run per round, each on its own branch and worktree, each closing one GitHub task issue with one PR. The owner merges every PR; the next round branches from `main` after the owner has merged the current round. A Go tool, `tracecheck`, keeps every layer traceable to story ids and is the "test" for the spec tasks.

**Tech Stack:** Go 1.27, go-task (`go tool task`), Node (Redocly CLI, `@dbml/core`), GitHub Actions, `gh` CLI, cucumber gherkin parser, `gopkg.in/yaml.v3`.

**Spec:** [docs/superpowers/specs/2026-12-17-todo-with-sdd/](../../specs/2026-12-17-todo-with-sdd/README.md) (approved). An executor reads this README, its own task file, the conventions files it links to, and the design files it cites.

Plans 2 (rounds 7–11, codegen and implementation) and 3 (rounds 12–13, load and cache) are written after gate 2, against the merged specs.

## Global Constraints

- Repo: `github.com/Lalitchitoshiya/ToDoWithSpec`, **public**; Go module path `github.com/Lalitchitoshiya/ToDoWithSpec`.
- Go 1.27; every command must run identically on Windows, macOS and Linux (no bash-only scripts in tooling; use Go or Node).
- Execution agents: **Sonnet 5.5**; at most **5** agents at a time; one agent = one task = one branch `task/<issue#>-<slug>` = one PR whose body says `Closes #<issue#>`.
- Agents **never merge**; the owner reviews and merges every PR. CI must be green before asking for review.
- OpenAPI **3.0.3**; base path `/api/v1`; IDs UUIDv7; timestamps RFC 3339 UTC.
- Every artifact carries its story id: story file `US-xxx`, Gherkin tag `@US-xxx` and `@US-xxx-ACn`, OpenAPI `x-story: [US-xxx, …]`.
- Labels: `story`, `spec`, `gherkin`, `openapi`, `dbml`, `codegen`, `impl`, `loadtest`, `cache`, `infra`.
- Commits end with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` (Sonnet agents use their own model name); PR bodies end with `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.

## Review Focus

1. **Unauthenticated or expired token** on any protected operation → 401 problem. Every `api` story must have an AC for it (Tasks 2–6, checked in Task 7 review list).
2. **A user who is not a member** asks for a project, todo or checklist item → **404**, never 403 or 200. Every project-scoped story must have this AC (Tasks 3–6).
3. **Boundary lengths:** name 100/101 chars, title 200/201, description 5000/5001, checklist text 500/501, whitespace-only strings (trimmed → empty → 400). ACs must state both sides of each limit (Tasks 3, 5, 6).
4. **Paging with null `due_at`** and a **cursor reused with a different `sort`** (→ 400) — US-031/US-035 ACs (Task 5).
5. **Email case:** signing up `Alice@Example.test` when `alice@example.test` exists → 409; login is case-insensitive (Task 2).

---

## Files in this plan

**Conventions** (copied to `specs/conventions/` in Task 0; every agent follows them):

| File | Contents |
|---|---|
| [conventions/01-epics-and-ids.md](conventions/01-epics-and-ids.md) | epics, folder names, story id ranges |
| [conventions/02-story-format.md](conventions/02-story-format.md) | story file template, story types, required ACs |
| [conventions/03-gherkin-steps.md](conventions/03-gherkin-steps.md) | feature file rules and the fixed step vocabulary |
| [conventions/04-openapi-layout.md](conventions/04-openapi-layout.md) | path files, operationIds, x-story, owners, shared components, problem codes |
| [conventions/05-database.md](conventions/05-database.md) | id, timestamp and naming rules |

**Tasks** (one file per round or per task group):

| Round | File | Tasks | Agents |
|---|---|---|---|
| 0 | [tasks/00-bootstrap.md](tasks/00-bootstrap.md) | 0: repo, labels, issues | orchestrator |
| 1 | [tasks/01-tooling.md](tasks/01-tooling.md) | 1: tooling, CI, tracecheck | 1 |
| 2 | [tasks/02-06-stories.md](tasks/02-06-stories.md) | 2–6: stories for epics 1–5 | 5 |
| 3 | [tasks/07-nonfunctional-stories.md](tasks/07-nonfunctional-stories.md) | 7: epic 6 stories, story issues · 🛑 gate 1 | 1 |
| 4 | [tasks/08-12-gherkin.md](tasks/08-12-gherkin.md) | 8–12: Gherkin for epics 1–5 | 5 |
| 5 | [tasks/13-openapi-root.md](tasks/13-openapi-root.md) · [tasks/14-dbml.md](tasks/14-dbml.md) | 13: OpenAPI root ‖ 14: DBML | 2 |
| 6 | [tasks/15-19-openapi-paths.md](tasks/15-19-openapi-paths.md) | 15–19: OpenAPI paths for epics 1–5 · 🛑 gate 2 | 5 |
