---
disable-model-invocation: true
description: List versions of a skill (newest first)
argument-hint: <skill-file>
allowed-tools: Bash(npx:*)
---

Run: `npx -y modelbound versions --skill $ARGUMENTS`

Render the list as a table. If the user is about to restore one, suggest `/mb:diff` first.
