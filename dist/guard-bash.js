import {
  block,
  hookInput
} from "./chunk-LYV6H5IW.js";
import {
  loadConfig
} from "./chunk-OO4VYGMW.js";

// scripts/guard-bash.ts
async function main() {
  const cfg = await loadConfig();
  if (!cfg.hooks.bashGuard)
    return;
  const cmd = (await hookInput())?.tool_input?.command ?? "";
  for (const pattern of cfg.hooks.bashDenylist) {
    if (new RegExp(pattern).test(cmd))
      block(`this command is on the blocked list (${pattern}). Ask the user to run it themselves if they want it.`);
  }
}
main().catch(() => {
});
