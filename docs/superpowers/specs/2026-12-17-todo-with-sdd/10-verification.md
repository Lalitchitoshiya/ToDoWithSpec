## 9. Verification

| # | Decision |
|---|---|
| V1 | Gherkin run with **godog** against the real HTTP server on a temporary SQLite file per scenario. |
| V2 | Contract tests validate every request and response against `api/bundled.yaml` with `kin-openapi`. |
| V3 | Traceability: `US-xxx` → feature tag `@US-xxx` → OpenAPI `x-story` → GitHub issue. A CI script fails if an API story has no feature file or no operation. Stories marked `type: non-functional` in their front matter (US-051, US-052, US-053) are exempt; US-050 has endpoints and is checked. *(builder call)* |
| V4 | k6 scenarios: login, list todos (read-heavy), create/update mix. Thresholds: error rate < 1 %; p95 < 200 ms for all except **login p95 < 500 ms** (bcrypt). Thresholds are **reported, not blocking**: a miss is recorded in the report and does not stop round 13. Baseline and cached runs use the same machine, same seed data and same script, run locally, so the numbers are comparable. *(builder call)* |
| V6 | Godog step definitions are generic HTTP/JSON steps written once (round 8); feature files per epic reuse them, so epic work never edits shared step code. *(builder call)* |
| V5 | CI (GitHub Actions): lint the OpenAPI spec, check that the generated files are current, `go vet`, unit tests, godog, traceability check. k6 runs on demand, not on every push. |
