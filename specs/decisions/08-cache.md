## 8. Cache (owner chose option B)

| # | Decision |
|---|---|
| C-1 | Valkey, cache-aside, for (a) todo list pages and (b) the "can user U access project P, and with what role" check. |
| C-2 | Access entries: key `acl:{project}:{user}`, TTL **30 s**. Deleted **after** the DB commit on collaborator remove, leave and project delete. If that delete fails, log it; the TTL bounds stale access to 30 s. **This risk is accepted.** |
| C-3 | List pages: key includes a per-project version counter `todos:ver:{project}`, which is `INCR`ed on every todo or checklist write; old keys are never read again and expire (TTL 5 min). |
| C-4 | Valkey errors never fail a request: reads fall back to SQLite. |
| C-5 | Cache is added **after** the baseline k6 run, so before/after is measurable. |
