// PreToolUse(Bash) hook. Block denylisted bash patterns; log attempts.
// Reads the tool-call payload from stdin per Claude Code hook protocol.
import { loadConfig } from "./config.js";
import { block, hookInput } from "./hook-input.js";

async function main() {
  const cfg = await loadConfig();
  if (!cfg.hooks.bashGuard) return;
  const cmd: string = (await hookInput())?.tool_input?.command ?? "";
  for (const pattern of cfg.hooks.bashDenylist) {
    if (new RegExp(pattern).test(cmd)) block(`this command is on the blocked list (${pattern}). Ask the user to run it themselves if they want it.`);
  }
}

main().catch(() => { /* a broken guard must not stop work */ });
