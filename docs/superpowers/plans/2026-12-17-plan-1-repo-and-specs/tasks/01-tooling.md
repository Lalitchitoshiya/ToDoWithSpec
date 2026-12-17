## Round 1 (1 agent)

### Task 1: Tooling, CI and `tracecheck`

**Files:**
- Create: `go.mod`, `Taskfile.yml`, `package.json`, `.github/workflows/ci.yml`, `tools/dbml-check.mjs`
- Create: `tools/tracecheck/main.go`, `tools/tracecheck/check.go`, `tools/tracecheck/check_test.go`, `tools/tracecheck/testdata/{ok,missing_feature,missing_ac,bad_tag,missing_op,unknown_story}/…`

**Interfaces:**
- Produces: `go tool task trace` (bundles the OpenAPI spec if `api/openapi.yaml` exists, then runs tracecheck); `go tool task lint` (Redocly lint, skipped if no `api/openapi.yaml`); `go tool task bundle` → `api/bundled.yaml`; `npm run dbml:check` (parses `db/schema.dbml` if present); `go tool task ci` (vet, test, trace, lint, dbml:check). CI runs `go tool task ci` on push and PR.
- Produces (Go): `package tracecheck` with `func Run(root string) []Problem` and `type Problem struct{ File, Msg string }`; `main` prints problems and exits 1 if any.

**tracecheck rules** (activation keeps parallel layer work green):
1. Every `specs/stories/**/US-*.md` has valid front matter; `id` matches the filename; ids unique; `epic` and `type` are from [conventions/01-epics-and-ids.md](../conventions/01-epics-and-ids.md) and [conventions/02-story-format.md](../conventions/02-story-format.md); `## Story` and `## Acceptance criteria` exist with ≥1 `**US-xxx-ACn**` line.
2. **Features** — active for an epic once `features/<epic>/` exists: every `api`/`cross-cutting` story of that epic has ≥1 scenario tagged `@US-xxx`, and every AC id has ≥1 scenario tagged `@US-xxx-ACn`. Everywhere: every `@US-…` tag names an existing story/AC; every `.feature` file parses.
3. **Operations** — active for an epic once `api/bundled.yaml` has an operation whose `x-story` contains a story of that epic: every `api` story of that epic appears in some `x-story`. Everywhere: every operation has `operationId` and a non-empty `x-story` list of existing story ids.

- [ ] **Step 1: Write failing table tests** in `check_test.go`, one per fixture:

```go
func TestRun(t *testing.T) {
	cases := map[string][]string{ // fixture dir -> substrings expected in problems (empty = no problems)
		"ok":              nil,
		"missing_feature": {"US-002: no scenario"},
		"missing_ac":      {"US-001-AC2: no scenario"},
		"bad_tag":         {"unknown story US-999"},
		"missing_op":      {"US-002: no operation"},
		"unknown_story":   {"x-story references unknown US-777"},
	}
	// for each: problems := Run("testdata/"+dir); assert len==0 for ok, else each substring found in some Problem.Msg
}
```
Fixtures are minimal: one epic (`identity`), two stories, features and a tiny `api/bundled.yaml` as each case needs; `missing_feature` has `features/identity/` present but no `@US-002` scenario; `ok` additionally contains a story of epic `projects` with **no** features dir and no operation (proves activation).

- [ ] **Step 2:** `go test ./tools/tracecheck/...` → FAIL (`Run` undefined).
- [ ] **Step 3: Implement `Run`** using `gopkg.in/yaml.v3` for front matter and the bundled spec (walk `paths.*.{get,post,patch,delete,put}`), and the official cucumber gherkin Go parser (latest major) for features.
- [ ] **Step 4:** `go test ./tools/tracecheck/...` → PASS.
- [ ] **Step 5: Tooling files.** `go.mod` with `go 1.27` and `tool github.com/go-task/task/v3/cmd/task`; `package.json` devDependencies `@redocly/cli`, `@dbml/core` and scripts `bundle` (`redocly bundle api/openapi.yaml -o api/bundled.yaml`), `lint` (`redocly lint api/openapi.yaml`), `dbml:check` (`node tools/dbml-check.mjs`, exits 0 when `db/schema.dbml` is absent, 1 on parse error with the message). CI: `actions/setup-go` (1.27), `actions/setup-node` (LTS), `npm ci`, `go tool task ci`.
- [ ] **Step 6:** `go tool task ci` locally → exits 0 on the repo as it stands (no stories yet).
- [ ] **Step 7:** commit, push branch, `gh pr create` with `Closes #<issue>`; wait for green CI; request owner review.

