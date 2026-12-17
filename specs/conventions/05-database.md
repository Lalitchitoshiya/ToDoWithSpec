# 5. Database conventions

IDs are `TEXT` (UUIDv7); timestamps `TEXT` in fixed-width UTC `YYYY-MM-DDTHH:MM:SS.sssZ` so string order equals time order (needed for `(due_at, id)` keyset paging); booleans `INTEGER` 0/1; table and column names snake_case.
