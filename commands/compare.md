---
disable-model-invocation: true
description: Compare two skill versions
tags: [mb]
argument-hint: --skill <file> [--from latest] [--to current]
---

!`node ${CLAUDE_PLUGIN_ROOT}/dist/compare.js --skill ${ARGUMENTS}`
