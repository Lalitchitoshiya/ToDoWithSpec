## Round 4 (5 agents in parallel) — Gherkin for epics 1–5

### Tasks 8–12: Feature files for one epic each (8 identity, 9 projects, 10 collaboration, 11 todos, 12 checklists)

**Files:** Create `features/<epic>/US-xxx-*.feature`, one per story of the epic.

- [ ] **Step 1:** For every AC of every story in the epic, write ≥1 scenario tagged with its AC id, using only the [conventions/03-gherkin-steps.md](../conventions/03-gherkin-steps.md) step vocabulary. Boundary ACs get one scenario per side of the limit (Scenario Outline with Examples is fine).
- [ ] **Step 2:** `go tool task trace` → 0 (features now active for this epic: every story and AC covered, every tag valid, files parse).
- [ ] **Step 3:** Self-check: no step outside the vocabulary (search the files for `Given|When|Then|And` lines and compare against [conventions/03-gherkin-steps.md](../conventions/03-gherkin-steps.md)); no scenario depends on another scenario's data.
- [ ] **Step 4:** commit, PR, green CI, request owner review.

