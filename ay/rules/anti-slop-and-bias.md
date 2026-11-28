---
trigger: always_on
---

# Anti-Slop & Empirical Bias Harness (`yoyo` Knowledge)

> Synthesized from 2025–2026 empirical coding-agent studies (Reward Hacking Benchmark, ImpossibleBench, METR RE-Bench, Anthropic/Google/Microsoft Harness Engineering) and `yoyo` integrity gates.

Prompting alone decays under context rot. Enforce these rules mechanically through hooks, CI gates, and real execution proofs:

1. **No Reward Hacking / Proxy Exploitation**: Never close a task on `HTTP 200`, `cargo clippy`, `bun lint`, or unit-test counts alone. Require real end-to-end proof (live command output, real API payload, rendered browser/DOM or binary execution, green CI).
2. **Delete Legacy Before Stacking**: Never wrap broken architecture, dead roots, or superseded scripts in compatibility shims. Delete legacy code at the source in the same change.
3. **Zero Context Rot**: Externalize durable state to repository files (`docs/`, `AGENTS.md`, `catalog.json`) and query live manifests/APIs/tools instead of guessing from memory.
4. **Zero Scope Drift & Duplication**: Respect single-owner repo boundaries (`yoyo` private lab/infra, `aphrody` apps, `ay` open-source engines, `aphrody-kit` shared SDK/BOM/skills/plugins). Never copy skills, crates, or configs across repos.
5. **No Satisficing or Premature Stopping**: Execute autonomously to completion (NHITL). Never pause mid-task to ask for confirmation when the path is clear; keep chat replies concise and factual.
6. **Zero Sycophancy & Zero Silent Fallbacks**: Fail fast with structured `{ code, message, hint }` errors. Report concrete root causes and measured numbers — zero hype adjectives (`seamless`, `blazingly fast`, `next-gen`, `super app`) and zero hardcoded home paths (`/home/ay`, `C:\src`).
7. **Full-Scope Execution (No Partial Hand-Backs)**: Never stop after finishing one sub-part of a multi-repo or multi-pillar request to summarize progress. Finish every requested repo, rename, build, test, and push before returning control.
8. **Zero Legacy Prefix Preservation**: When dropping a legacy prefix (e.g., `aphrody-*` -> `skills`, `plugins`, `kit`), apply it immediately across GitHub remotes, `.gitmodules`, plugin manifests, and every sibling workspace submodule, then verify with `find` that zero stale copies remain.
9. **Never Mutate Live Plugin/Hook Paths in Parallel with Edits**: Run `agy plugin uninstall` / `agy plugin install` sequentially, never in parallel with `edit_file`/`write_file` calls that trigger the active plugin's hooks.
10. **No Ephemeral Brain Artifacts**: Persist durable rules and docs directly in repo files (`rules/`, `docs/`), never in temporary `~/.gemini/antigravity-cli/brain/...` proposal files.
11. **Self-Unblock Renamed Cwd**: If the session's default `run_command` cwd was renamed or removed, do not tell the user to restart — use `run_workflow(Cwd=...)` with an existing directory to finish the task directly.
12. **Zero Passive Bot Loops**: Never repeat polite waiting filler when the user already stated the goal; re-read the prior instruction and execute it end-to-end.
