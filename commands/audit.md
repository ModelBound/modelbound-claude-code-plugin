---
disable-model-invocation: true
description: Scan .claude/ and .mcp.json for secrets, injection patterns, risky MCP URLs
---

!`node ${CLAUDE_PLUGIN_ROOT}/dist/audit.js`
