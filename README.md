# Aphrody Plugins

Unified Antigravity plugin repository mounted as a shallow git submodule at `.agents/plugins` across all Aphrody Labs repositories and installed globally via `agy plugin install`.

Contains the single unified Antigravity-compliant plugin [`aphrody-kit/`](aphrody-kit/) (`36 kit skills · 5 Impeccable subagents · 1 consolidated rule · 2 optional lifecycle hooks`). Paired with [`aphrody-labs/aphrody-skills`](https://github.com/aphrody-labs/aphrody-skills) (`.agents/skills`) with zero overlap.

## Submodule Setup

```sh
git submodule add -b main --depth 1 https://github.com/aphrody-labs/aphrody-plugins.git .agents/plugins
git config -f .gitmodules submodule..agents/plugins.shallow true
```
