import {
  block,
  hookInput
} from "./chunk-LYV6H5IW.js";
import {
  loadConfig
} from "./chunk-OO4VYGMW.js";

// scripts/guard-webfetch.ts
var PRIVATE_RE = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.|169\.254\.)/;
async function main() {
  const cfg = await loadConfig();
  if (!cfg.hooks.webFetchGuard)
    return;
  const url = (await hookInput())?.tool_input?.url ?? "";
  if (!URL.canParse(url))
    return;
  const host = new URL(url).hostname;
  if (PRIVATE_RE.test(host))
    block(`${host} is a private address.`);
  if (cfg.hooks.webFetchAllowlist.length && !cfg.hooks.webFetchAllowlist.includes(host))
    block(`${host} is not on your list of allowed sites.`);
}
main().catch(() => {
});
