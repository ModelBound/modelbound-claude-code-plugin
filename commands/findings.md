---
disable-model-invocation: true
description: List safety and quality findings for a skill
tags: [mb]
argument-hint: list --skill <file|slug>
---

!`node ${CLAUDE_PLUGIN_ROOT}/dist/findings.js list --skill ${ARGUMENTS}`
