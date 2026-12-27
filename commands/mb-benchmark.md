---
disable-model-invocation: true
description: Benchmark latency suite for a skill
argument-hint: <skill-file>
allowed-tools: Bash(npx:*)
---

Run: `npx -y modelbound benchmark --skill $ARGUMENTS`

Summarize latency metrics. Note: may return Unauthorized until backend _actor fix deploys (see docs/BACKEND-BLOCKERS.md).
