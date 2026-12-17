## 10. Repo, issues and process

| # | Decision |
|---|---|
| R1 | Public GitHub repo `ToDoWithSpec` under the owner's account, created first, from this folder. |
| R2 | Labels: `story`, `spec`, `gherkin`, `openapi`, `dbml`, `codegen`, `impl`, `loadtest`, `cache`, `infra`. |
| R3 | One **story issue** per `US-xxx` (body = story + acceptance criteria, label `story`), created in layer L1. One **task issue** per layer × epic, which links its story issues. Each task issue is closed by one PR. |
| R4 | **Execution rule:** tasks run in rounds. A round only contains tasks that don't depend on each other; **at most 5 agents** at a time; the next round starts when the current one is merged. |
| R6 | **Merging:** agents open PRs (green CI required) but **never merge**. The owner reviews and merges **every** PR; each round ends with a wait for the owner. Rounds 3 and 6 additionally carry the full spec review. |
| R5 | Models: brainstorming and planning on **Opus 5.5 (medium effort)**; execution agents on **Sonnet 5.5**. |
