## 2. Approach (chosen: layer by layer)

| Option | Summary | Verdict |
|---|---|---|
| A. Vertical slice per story | each story goes through every layer before the next | not chosen |
| **B. Layer by layer** | all stories → all Gherkin → full OpenAPI + DBML → codegen → implementation → load → cache | **chosen by owner**: the whole spec is consistent before code exists |
| C. Spec per epic, code per story | one big spec PR per epic | not chosen |

The cost of B: nothing runs until late, and a spec mistake found in implementation means a change in every layer above it. The spec review gates ([12-rounds.md](12-rounds.md)) exist to catch that early.
