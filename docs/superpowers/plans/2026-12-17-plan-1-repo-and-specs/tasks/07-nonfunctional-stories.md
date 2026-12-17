## Round 3 (1 agent + owner gate)

### Task 7: Epic 6 stories and story issues

**Files:** Create `specs/stories/nonfunctional/US-050-*.md … US-053-*.md`.

- [ ] **Step 1:** Write US-050 (`api`: `/healthz` 200 always while the process runs; `/readyz` 200 when DB reachable, 503 problem otherwise; no auth), US-051 (`non-functional`: k6 scenarios and thresholds from V4, report contents), US-052 (`non-functional`: cache rules C-1…C-5 as ACs, including "removed collaborator loses access within 30 s" and "Valkey down → requests still succeed"), US-053 (`non-functional`: O1–O7 as ACs, including "no telemetry endpoint configured → app runs, no errors" and "passwords, tokens, emails never appear in logs or span attributes").
- [ ] **Step 2:** `go tool task trace` → 0.
- [ ] **Step 3:** commit, PR, green CI, request owner review.
- [ ] **Step 4 (after owner merges round 2 and this PR): create story issues** — for every story file, `gh issue create --label story --title "US-xxx <title>" --body-file <story file>`; then add a line `issue: #<n>` to each story's front matter and open one PR `docs: link stories to issues`.

**🛑 Gate 1 — owner reviews all stories.** Round 4 starts only after the owner says the stories are approved. Changes requested here are made on the story files before any Gherkin is written.

