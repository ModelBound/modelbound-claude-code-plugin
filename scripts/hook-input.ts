/** The event Claude Code sends a hook, as JSON on stdin. Empty when there is none. */
export async function hookInput(): Promise<any> {
  if (process.stdin.isTTY) return {};
  let text = "";
  for await (const chunk of process.stdin) text += chunk;
  try { return JSON.parse(text || "{}"); } catch { return {}; }
}

/** Stops the tool call. Claude Code shows the reason from stderr when a hook exits with 2. */
export function block(reason: string): never {
  process.stderr.write(`ModelBound: ${reason}\n`);
  process.exit(2);
}
