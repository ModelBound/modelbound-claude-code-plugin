---
disable-model-invocation: true
description: Push/sync a local skill file to cloud (repo-linked UUID)
argument-hint: <path>
---

Syncs via `sync_skill_from_ide` — returns a repo-linked skill UUID, not a global slug.

!`node ${CLAUDE_PLUGIN_ROOT}/dist/push-skill.js ${ARGUMENTS}`
