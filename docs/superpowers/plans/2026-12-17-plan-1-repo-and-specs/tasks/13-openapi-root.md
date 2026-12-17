## Round 5 (2 agents in parallel)

### Task 13: OpenAPI root, shared components, health paths

**Files:**
- Create: `api/openapi.yaml`, `api/components/{parameters,responses,schemas,security}.yaml`, `api/paths/healthz.yaml`, `api/paths/readyz.yaml`, stub files `{}` for every other path file in [conventions/04-openapi-layout.md](../conventions/04-openapi-layout.md), `redocly.yaml`
- Modify: `.github/workflows/ci.yml` only if `lint` needs extra setup

**Interfaces:**
- Produces: the root lists **all 13 paths** from [conventions/04-openapi-layout.md](../conventions/04-openapi-layout.md) with `$ref` to their files, so round 6 tasks never touch the root; global `security: [bearerAuth: []]`; health paths set `security: []`; components named exactly as in [conventions/04-openapi-layout.md](../conventions/04-openapi-layout.md). `Problem` = RFC 9457 fields (`type`, `title`, `status`, `detail`, `instance`) + `code` (string, required) + `errors` (array of `FieldError {field, message}`), media type `application/problem+json`.

- [ ] **Step 1:** Write the files. `redocly.yaml` extends `recommended`; rule `operation-4xx-response: error`; the stub path items (empty) must not fail lint (adjust rule `no-empty-servers`/`path-declaration-must-exist` only if Redocly flags `{}`; document any rule change in a comment).
- [ ] **Step 2:** `go tool task lint` → 0 errors; `go tool task bundle` → `api/bundled.yaml` written; `go tool task trace` → 0 (operations active for epic `nonfunctional`: US-050 covered).
- [ ] **Step 3:** commit (including `api/bundled.yaml`), PR, green CI, request owner review.
