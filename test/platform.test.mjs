import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import os from "node:os";
import path from "node:path";
import { after, test } from "node:test";

// The commands that use the platform, against a server that answers the way the real one does:
// for an account with a plan (a trial and older plans included), one without, a rejected key and an outage.
const NO_PLAN = "This uses the ModelBound platform, which needs a plan. Local checks work without an account. See https://modelbound.co/platform";
const ID = "11111111-1111-4111-8111-111111111111";
let account = "plan";
const server = createServer(async (req, res) => {
  let raw = "";
  for await (const chunk of req) raw += chunk;
  const { id, params } = JSON.parse(raw);
  const send = (status, value) => { res.writeHead(status, { "content-type": "application/json" }); res.end(JSON.stringify(value)); };
  if (account === "rejected") return send(401, { error: "invalid_token", error_description: "Invalid or revoked API key" });
  if (account === "outage") return send(503, { error: "temporarily_unavailable", error_description: "Account data is temporarily unavailable. Try again in a moment." });
  const refused = { error: "plan_required", message: NO_PLAN };
  if (account === "none") return send(200, { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: `[MCP_ERROR] plan_required: ${NO_PLAN}\nDO NOT write this response to disk` }], structuredContent: refused, isError: true } });
  const data = params.name === "list_skills" ? { skills: [{ id: ID, source_path: ".claude/skills/demo/SKILL.md" }] } : { skill_id: ID, body_md: "# From the cloud\n" };
  send(200, { jsonrpc: "2.0", id, result: { content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data } });
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
after(() => server.close());
const live = `http://127.0.0.1:${server.address().port}/mcp`;

const root = path.resolve(import.meta.dirname, "..");
const home = mkdtempSync(path.join(os.tmpdir(), "modelbound plugin platform "));
const apiKey = "mb_live_test_0000000000000000";
const config = path.join(home, ".modelbound/config.json");
const file = path.join(home, ".claude/skills/demo/SKILL.md");
const ORIGINAL = "---\nname: demo\ndescription: Use when testing.\n---\nMy own words.\n";
mkdirSync(path.dirname(config), { recursive: true });
mkdirSync(path.dirname(file), { recursive: true });
writeFileSync(path.join(home, ".modelbound/auth-cache.json"), JSON.stringify({ [createHash("sha256").update(apiKey).digest("hex")]: { fingerprint: "", validatedAt: Date.now(), valid: true } }));

function run(mcpUrl, script, ...args) {
  writeFileSync(config, JSON.stringify({ apiKey, mcpUrl }));
  writeFileSync(file, ORIGINAL);
  const child = spawn(process.execPath, [path.join(root, "dist", script), ...args], { cwd: home, env: { ...process.env, HOME: home, USERPROFILE: home, MODELBOUND_API_KEY: "" } });
  let out = "";
  child.stdout.on("data", (d) => (out += d));
  child.stderr.on("data", (d) => (out += d));
  return new Promise((done) => child.on("close", (status) => done({ status, out })));
}
const COMMANDS = [["sync-file.js", ".claude/skills/demo/SKILL.md"], ["push-skill.js", ".claude/skills/demo/SKILL.md"], ["sync-rules.js"]];

test("with a plan, saving and fetching skills work", async () => {
  account = "plan";
  for (const c of COMMANDS) { const r = await run(live, ...c); assert.equal(r.status, 0, `${c[0]}: ${r.out}`); }
  assert.equal(readFileSync(file, "utf8"), "# From the cloud\n");
});
for (const [state, says] of [["none", /^This uses the ModelBound platform, which needs a plan/m], ["rejected", /didn't accept your sign-in/], ["outage", /temporarily unavailable/]]) {
  test(`${state}: the reason is shown and the file is untouched`, async () => {
    account = state;
    for (const c of COMMANDS) {
      const r = await run(live, ...c);
      assert.equal(r.status, 1, c[0]);
      assert.match(r.out, says, c[0]);
      assert.doesNotMatch(r.out, /MCP_ERROR|Synced/);
      assert.equal(readFileSync(file, "utf8"), ORIGINAL);
    }
  });
}
test("no connection: says so and points to the checks that still work", async () => {
  for (const c of COMMANDS) {
    const r = await run("http://127.0.0.1:9/mcp", ...c);
    assert.equal(r.status, 1, c[0]);
    assert.match(r.out, /Couldn't reach ModelBound.*\/mb:flight-check/);
    assert.equal(readFileSync(file, "utf8"), ORIGINAL);
  }
});
test("without a plan the sign-in is kept and starting a session stays quiet", async () => {
  account = "none";
  const r = await run(live, "session-start.js");
  assert.equal(r.status, 0);
  assert.equal(r.out, "");
  assert.equal(JSON.parse(readFileSync(config, "utf8")).apiKey, apiKey);
});
