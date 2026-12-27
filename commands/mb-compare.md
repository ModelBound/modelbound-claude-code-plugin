---
disable-model-invocation: true
description: Compare two skill versions
argument-hint: <skill-file> [--from latest] [--to current]
allowed-tools: Bash(npx:*)
---

Run: `npx -y modelbound compare --skill $ARGUMENTS`

Summarize differences. Note: may return Unauthorized until backend fix deploys.
