---
disable-model-invocation: true
description: Run skill tests
argument-hint: <skill-file>
allowed-tools: Bash(npx:*)
---

Run: `npx -y modelbound test run --skill $ARGUMENTS`

Report results. If no test cases exist, suggest `modelbound test create` or `modelbound test seed`.
