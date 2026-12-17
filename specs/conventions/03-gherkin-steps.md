# 3. Gherkin

`features/<epic>/US-xxx-<kebab-title>.feature`. Feature tagged `@US-xxx`; each scenario tagged with the AC id(s) it proves, e.g. `@US-030-AC2`. Use **only** the step vocabulary below (step code is written once in plan 2, round 8). JSON bodies use doc strings. Placeholders `{name}` are replaced by remembered values. Every response is automatically validated against the OpenAPI contract, so scenarios don't assert schema shape.

| Step | Meaning |
|---|---|
| `Given a registered user "<alias>"` | signs up `<alias>@example.test` / password `Passw0rd!`, logs in, stores token and `{<alias>.id}` |
| `Given I am "<alias>"` / `Given I am not logged in` / `Given I use an expired token` | selects the auth header for following requests |
| `Given "<alias>" owns a project "<name>"` | creates it, remembers `{project.<name>}` |
| `Given "<alias>" is a collaborator on "<name>"` | owner adds alias as collaborator |
| `Given a todo "<title>" in "<project>"` (optional `with due date "<RFC3339>"`, `with status "<status>"`) | creates it, remembers `{todo.<title>}` |
| `Given a checklist item "<text>" on todo "<title>"` | creates it, remembers `{item.<text>}` |
| `When I send "<METHOD>" to "<path>"` (optionally `with body:` + doc string) | path is relative to `/api/v1` unless it starts with `/healthz` or `/readyz` |
| `Then the response status is <code>` | |
| `Then the response field "<path>" is "<value>"` / `is <number>` / `is true\|false\|null` / `is absent` | `<path>` uses gjson syntax (`items.0.title`) |
| `Then the response field "<path>" has <n> entries` | |
| `Then the response is a problem with code "<code>"` | checks `application/problem+json` and `code` |
| `Then the response field "<path>" lists "<a>", "<b>", …` | order-sensitive list of values (for sort tests) |
| `And I remember the response field "<path>" as "<name>"` | |
