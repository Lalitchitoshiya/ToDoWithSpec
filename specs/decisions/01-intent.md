## 1. Intent

Build a Go todo API **spec-first** (spec-driven development, SDD) in a public GitHub repo, `ToDoWithSpec`. The repo is a showcase of the SDD pipeline (assumed, not confirmed by the owner): every artifact is derived from the one before it, and CI shows that they stay in step.

```
user stories + acceptance criteria → Gherkin → OpenAPI 3.0.3 → DBML → generated code (oapi-codegen models, sqlc, migrations) → go-kit implementation → k6 load tests → Valkey cache → k6 again
```

### Goals
- A complete, consistent spec set before any feature code is written.
- Every artifact traces back to a story id (`US-xxx`).
- A working API whose Gherkin scenarios pass against the real server.
- A measured before/after effect of caching under k6.

### Non-goals
- No UI, no refresh tokens, no invitations, no tags, comments, priorities or rate limiting.
- No deployment or hosting; it runs locally and in CI.

### Anti-goals (failure even if it works)
- Code that has no spec behind it, or specs that the code silently diverges from.
- A cache that can show data to someone who has lost access, beyond the accepted 30-second window (C-2).
- Agents running in parallel on tasks that depend on each other.
