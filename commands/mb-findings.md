---
disable-model-invocation: true
description: List safety and quality findings for a skill
argument-hint: <skill-file>
allowed-tools: Bash(npx:*)
---

Run: `npx -y modelbound findings list --skill $ARGUMENTS`

Show each finding (blocking or warning) with stable keys for ignore/unignore.
