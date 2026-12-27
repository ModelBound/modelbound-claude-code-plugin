---
disable-model-invocation: true
description: Run skill tests (resolves file path to repo-linked UUID)
tags: [mb]
argument-hint: <skill-file|slug>
---

!`node ${CLAUDE_PLUGIN_ROOT}/dist/test.js ${ARGUMENTS}`
