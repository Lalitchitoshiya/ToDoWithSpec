# 2. Story file format

`specs/stories/<epic>/US-xxx-<kebab-title>.md`:

```markdown
---
id: US-030
epic: todos
type: api            # api | cross-cutting | non-functional
title: Create a todo in a project
depends_on: [US-010]
---
## Story
As a project member, I want to create a todo in a project, so that …

## Acceptance criteria
- **US-030-AC1** Given …, when …, then …
- **US-030-AC2** …

## Notes
(optional: decisions referenced, e.g. D7, A6)
```
`type`: `api` stories must end up with ≥1 OpenAPI operation and ≥1 scenario; `cross-cutting` (US-023) needs scenarios but no own operation; `non-functional` (US-051, US-052, US-053) needs neither. US-050 is `api`.

**Required ACs:** every `api` story whose operations need a token has an AC "no or expired token → 401 `unauthorized`". Every project-scoped story has an AC "caller is not a member → 404 `not_found`". Every validated field has ACs for both sides of its limit.
