---
disable-model-invocation: true
description: Show diff between two skill versions
tags: [mb]
argument-hint: <skill-id> [from-version] [to-version]
---

Show a diff between two versions of a skill. Defaults to latest vs current.

!`node ${CLAUDE_PLUGIN_ROOT}/dist/diff.js ${ARGUMENTS}`
