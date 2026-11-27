#!/usr/bin/env bun
/**
 * Antigravity lifecycle hook dispatcher for the optional `aphrody` binary (Heretic audit hooks).
 * Falls back cleanly to a no-op response when `aphrody` is not installed on PATH.
 */
const event = process.argv[2] ?? "";
const bin = Bun.which("aphrody");

if (bin && event) {
  const proc = Bun.spawnSync([bin, "hook", event], {
    stdio: ["inherit", "inherit", "inherit"],
  });
  process.exit(proc.exitCode ?? 0);
}

switch (event) {
  case "session_start":
  case "session_end":
    console.log(JSON.stringify({ injectSteps: [] }));
    break;
  case "user_prompt_submit":
    console.log(JSON.stringify({ injectSteps: [], terminationBehavior: "" }));
    break;
  case "pre_tool_use":
  case "stop":
    console.log(JSON.stringify({ decision: "allow" }));
    break;
  default:
    console.log("{}");
    break;
}
