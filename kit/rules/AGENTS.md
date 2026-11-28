# Aphrody Kit — Unified Workspace Rules

## Bun Upstream Boundary
- **Dual-Zone Boundary**: Apply upstream `oven-sh/bun` workflows (`bun bd`, JSC/FFI bindings, `test/` conventions) ONLY inside an upstream Bun checkout tree (`src/`, `packages/bun-*`, `test/`). Keep `crates/` pure-Rust with zero embedded JSC/WebKit/V8.
- **Build & Test**: Never invoke system `bun test` on C++/Rust Bun runtime changes; use `bun bd test <path>` without wrapping `bun bd` in a timeout. Never combine `-u/--update-snapshots` with `-t/--test-name-pattern`.
- **Formatting**: Always run `cargo fmt --all`, never bare `rustfmt`.
- **Review & Evidence**: Before editing upstream Bun user-facing APIs, Node/Web compat, perf paths, or platform code, load the `bun-review-best-practices` skill and consult its references.

## WebKit & JSC Upstream
- **WebKit Commit References**: Inside a WebKit checkout, reference commits by their `git-webkit find` identifier (`NNNNNN@main`) rather than raw SHA-1 hashes. Never invoke `git-webkit` via `python3`.
- **JSC / AOT Generated Sources**: Do not hand-edit generated files under `JavaScriptCore/DerivedSources/aot`; update source definitions (`aot/ir/AOTSchema.def` or `aot/builtins/*.builtins.ts`). Keep allocator and sanitizer flags synchronized with upstream conventions.
- **C++ Style & Smart Pointers**: Follow WebKit C++ style (`Ref`, `RefPtr`, `CheckedPtr`, `WeakPtr`) and load `webkit-best-practices` before changing WebKit/JSC C++ code.
- **Repository Boundary**: Keep WebKit/JSC strictly confined to upstream WebKit/JSC vendor trees; keep `crates/` pure-Rust.

## JetStream & Engine Benchmarking
- **Release Builds Only**: Never report JetStream or engine benchmark numbers from debug builds; build release binaries first (`bun run build:release`, `cargo build --profile dist` / `release-thin`).
- **Preloading & Decompression Parity**: Prepare/decompress benchmark suites before shell or browser runs and keep prefetching enabled unless debugging, so disk I/O does not skew scores.
- **Geometric Mean Scoring**: Aggregate JetStream sub-scores (`First`, `Worst`, `Average`) using geometric mean so multiplicative gains weigh equally across suites.
- **Engine Parity Reporting**: Pair JS/Wasm JetStream runs with `bun run bench:engines` and report median, p95, and sample count.

## Unsafe Rust & Zerocopy
- Before writing or reviewing `unsafe` Rust, transmutes, pointer casts, or `zerocopy` derivations, load the `unsafe-rust` and `zerocopy-review` skills and document every soundness invariant.
