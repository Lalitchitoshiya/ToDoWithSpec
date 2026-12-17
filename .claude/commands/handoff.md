---
description: Save a concise handoff summary of this session to .claude/handoff.md
---

Overwrite `.claude/handoff.md` with a handoff summary of this session so the next session (in any IDE or terminal) can pick up exactly where this one stops. Replace the whole file; do not append.

Keep it under 250 words, factual and specific. Use exactly this structure:

```markdown
# Session Handoff (manual)

_Saved <current date and time>_

## Current Goal
<one or two sentences: what we are trying to achieve and why>

## Completed & Modified Files
- <path relative to repo root> — <what changed>

## Key Decisions
- <decision> — <short reason>

## Exact Next Step
<the single concrete action to take next: file, function or command included>
```

Rules:
- List only files actually created or modified in this session.
- Mention anything left broken, unverified or half-done under Exact Next Step.
- No filler and no restating of this instruction.

After writing the file, reply with one line confirming it was saved.
