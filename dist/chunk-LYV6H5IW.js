// scripts/hook-input.ts
async function hookInput() {
  if (process.stdin.isTTY)
    return {};
  let text = "";
  for await (const chunk of process.stdin)
    text += chunk;
  try {
    return JSON.parse(text || "{}");
  } catch {
    return {};
  }
}
function block(reason) {
  process.stderr.write(`ModelBound: ${reason}
`);
  process.exit(2);
}

export {
  hookInput,
  block
};
