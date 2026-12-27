---
disable-model-invocation: true
description: Is a skill safe to run unattended? Checks size, tools, limits and self-checks (offline, no account)
argument-hint: <skill file or folder>
allowed-tools: Bash(npx:*)
---

!`npx -y modelbound@latest harness "$ARGUMENTS"`

Summarize in two lines: whether the skill is ready, and each thing to fix with its one-line fix. Offer to apply the fixes.

<!-- Same as /mb:harness. Kept for people who already use it (mb harness). -->
