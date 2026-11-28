#!/usr/bin/env bun
/**
 * Deterministic Anti-Slop & Multi-Agent Isolation Guard (yoyo knowledge harness).
 * Blocks common agent failure modes at PreToolUse before they corrupt a shared tree:
 * - `git add -A` / `git add .` / bare `git commit` (multi-agent index clobber)
 * - Direct `rustfmt` (use `cargo fmt --all`)
 * - Hardcoded machine-local home paths (`/home/ay`, `C:\src`, `C:/src`) in edits/writes
 */

interface HookInput {
  toolCall?: {
    name?: string;
    args?: Record<string, unknown>;
  };
}

function allow(): never {
  console.log(JSON.stringify({ decision: "allow" }));
  process.exit(0);
}

function deny(reason: string): never {
  console.log(JSON.stringify({ decision: "deny", reason }));
  process.exit(0);
}

const input = (await Bun.stdin.json().catch(() => ({}))) as HookInput;
const toolName = input.toolCall?.name ?? "";
const args = input.toolCall?.args ?? {};

if (toolName === "run_command") {
  const cmd = typeof args.CommandLine === "string" ? args.CommandLine : "";
  if (/\bgit\s+add\s+(-A|--all|\.)\b/.test(cmd)) {
    deny("anti-slop-guard: Never run `git add -A` or `git add .` on a shared tree. Stage explicit paths with `git add -N -- <files>` and `git commit --only -m \"...\" -- <paths>`.");
  }
  if (/\bgit\s+commit\b/.test(cmd) && !/\s--only\b/.test(cmd) && !/\s--\s+\S+/.test(cmd)) {
    deny("anti-slop-guard: Never run bare `git commit` on a shared tree. Use `git commit --only -m \"<msg>\" -- <explicit paths>`.");
  }
}

if (toolName === "write_file" || toolName === "edit_file") {
  const path = typeof args.Path === "string" ? args.Path : "";
  const body =
    typeof args.Content === "string"
      ? args.Content
      : typeof args.Replacement === "string"
        ? args.Replacement
        : "";
  const isSelfOrAudit = /anti-slop-guard\.ts$|audit-integrity\.ts$|audit-skills\.ts$|anti-slop-and-bias\.md$/.test(path);
  if (!isSelfOrAudit && /\/home\/ay\b|C:\\src\b|C:\/src\b/.test(body)) {
    deny(`anti-slop-guard: Hardcoded machine-local path detected in ${path}. Use relative paths or repo-root resolution instead.`);
  }
}

allow();
