import {
  hookInput
} from "./chunk-LYV6H5IW.js";
import {
  isSkillFile
} from "./chunk-HARHG2NN.js";
import "./chunk-S5DLGVNZ.js";
import "./chunk-3W7TYMR3.js";
import {
  loadConfig
} from "./chunk-OO4VYGMW.js";

// scripts/post-edit-sync.ts
import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
var WATCH_PREFIXES = [".modelbound/", ".claude/", ".cursor/rules/", ".kiro/skills/", ".agents/skills/"];
function isWatchedSkillPath(filePath) {
  const norm = filePath.replace(/\\/g, "/");
  if (!WATCH_PREFIXES.some((p) => norm.includes(p)))
    return false;
  if (/\.json$/i.test(norm))
    return norm.includes(".modelbound/");
  return isSkillFile(norm) || /\.(md|mdc)$/i.test(norm);
}
async function main() {
  const cfg = await loadConfig();
  if (!cfg.apiKey || !cfg.hooks.autoSync)
    return;
  const path = (await hookInput())?.tool_input?.file_path;
  if (!path || !isWatchedSkillPath(path))
    return;
  const here = dirname(fileURLToPath(import.meta.url));
  const child = spawn(process.execPath, [join(here, "push-skill.js"), path], {
    detached: true,
    stdio: "ignore"
  });
  child.unref();
}
main().catch(() => {
});
