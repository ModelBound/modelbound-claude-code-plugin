// PreToolUse(WebFetch) hook. Block private IPs and non-allow-listed hosts.
import { loadConfig } from "./config.js";
import { block, hookInput } from "./hook-input.js";

const PRIVATE_RE = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.|169\.254\.)/;

async function main() {
  const cfg = await loadConfig();
  if (!cfg.hooks.webFetchGuard) return;
  const url: string = (await hookInput())?.tool_input?.url ?? "";
  if (!URL.canParse(url)) return;
  const host = new URL(url).hostname;
  if (PRIVATE_RE.test(host)) block(`${host} is a private address.`);
  if (cfg.hooks.webFetchAllowlist.length && !cfg.hooks.webFetchAllowlist.includes(host)) block(`${host} is not on your list of allowed sites.`);
}

main().catch(() => { /* a broken guard must not stop work */ });
