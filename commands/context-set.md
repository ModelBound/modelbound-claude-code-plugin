---
disable-model-invocation: true
description: Set workspace context for repo-scoped skill operations
tags: [mb]
argument-hint: [--repo org/repo] [--path .]
---

!`node ${CLAUDE_PLUGIN_ROOT}/dist/context-set.js ${ARGUMENTS}`
