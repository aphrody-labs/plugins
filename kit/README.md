# Aphrody Kit — Unified Antigravity Plugin

Single Antigravity-compliant plugin merging all Aphrody Labs kits, Impeccable subagents, consolidated rules, and lifecycle hooks. Designed to be mounted as a git submodule at `.agents/plugins` alongside `aphrody-labs/aphrody-skills` at `.agents/skills`.

## Merged Sources

| Source | Contents Merged |
| :--- | :--- |
| `bun-upstream-kit` | 11 `oven-sh/bun` skills, Bun boundary rules, and `bun-upstream-guards` hooks |
| `webkit-upstream-kit` | 8 WebKit & JavaScriptCore skills and C++/AOT rules |
| `jetstream-benchmark-kit` | 2 JetStream & RAMification skills and benchmarking rules |
| `zerocopy-upstream-kit` | 15 `google/zerocopy` & `joshlf/skills` skills (commit `0024fa5b6a12`) |
| `heretic` | `heretic-audit` lifecycle hooks (`hooks/heretic-hook.ts`) |
| `impeccable` subagents | 5 Impeccable review, documentation, and asset subagents (`agents/`) |

## Optional Components

- **Lifecycle hooks (`hooks.json`)**: `bun-upstream-guards` and `heretic-audit` ship with `"enabled": false` to avoid per-tool overhead outside Bun/Heretic checkouts.
- **Heretic / Aphrody MCP server**: Once the native `aphrody` binary is installed on `PATH`, register it with `agy mcp add aphrody -- aphrody mcp --stdio`.

## Validation & Global Install

```sh
agy plugin validate .agents/plugins/aphrody-kit --strict
agy plugin install .agents/plugins/aphrody-kit
```
