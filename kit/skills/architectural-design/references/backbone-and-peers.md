# Architectural Design — Cross-Cutting Backbone and Fixed Peers

## Cross-Cutting Backbone

### A. Premise Status, Probing Spectrum, and Separable-`blocked` Isolation

- **Premise status** (linked to dependent clauses and candidates): **`PROBED`**
  (`confirmed` or `falsified` by primary authoritative evidence) vs.
  **`unverified`** (`open`, `stale`, or `blocked`). Premises testing contract
  satisfiability or separating surviving paradigms are **discriminating**
  (unprobeable ones resolve to `blocked`). Non-discriminating unmeasured
  estimates and external hypotheses calibrate inline and pass to Stage 4 as
  conditionalized context without blocking convergence.
- **Probing spectrum** (leverage per cost; under Peer Degradation Law):
  (1) optional read-only `corpus-navigate` under explicit `CORPUS.md` — verify
  pinned revisions, applicability, and scope boundaries against live ground
  first; (2) bounded single-step primary check (code/spec read, minimal
  isolated reproducer, or scratch type/API skeleton optionally composing
  `robust-code`); (3) multi-step adaptive inquiry via `research-wheel` with an
  explicit caller charter (`exploration posture`, `continuation horizon`).
- **Separable-`blocked` axis isolation:** When a discriminating premise is
  `blocked` (on entry or via a mid-run `open -> blocked` flip):
  - *Inseparable* (blocks the core structural choice): Terminal-Halt
    Short-Circuit to a Stage 5 Diagnostic Brief.
  - *Separable* (remaining **core contract** is coherent and independent of the
    `blocked` axis, with zero `blocked` core premises): do not deadlock or
    silently drop the axis. Excise the blocked axis from the core contract
    (retaining both positive obligations and exclusions), resolve any remaining
    `open`/`stale` core premises to `PROBED` in Stage 3 (routing to
    *Inseparable* above if a core premise itself resolves to `blocked`), pass
    the excised boundary and blocked premise to Stage 4 as conditionalized
    context, privately cap overall stopping at `bounded stop`, and preserve
    full `(C+, C-)` plus the axis's unblocking check in Stage 5 Partition 3.

### B. Dependency Invalidation, Reopening, and Loop Controls

Convergence claims rest on `(active contract, PROBED premises, adjudicated
candidates)`. Eliminated candidates record **absolute disqualification**
(violated contract or `PROBED: falsified` premise) or **comparative dominance**
(dominated by a named winner).

- **Invalidate** dependent convergence claims (marking downstream artifacts
  stale/superseded) on: (1) structural contract change (including a
  `provisional` addition invalidating warm convergence or excising a blocked
  axis); (2) premise change (`confirmed <-> falsified` flip, first-time
  `unverified -> PROBED: falsified` relied on by an active candidate or
  dominating winner, or `PROBED -> stale` downgrade); (3) addition of an
  unadjudicated viable competing or contrasting candidate; or (4) concrete
  falsifying or discrepancy witness against the winner (audited model-layer
  warm finding, Stage 2 audit violation, unaccepted `superset-taxed boundary`,
  or Stage 5 concretization discrepancy).
- **Reopen and preserve:** Reopen an absolutely disqualified candidate once
  zero recorded disqualifiers remain active; reopen a comparatively dominated
  candidate when its winner falls or changes shift comparative burden. Retain
  unaffected `PROBED` (`confirmed` and `falsified`) facts without cold restart.
  Resolving a verified strictly plumbing-invariant (or human-accepted
  unified-plumbing) boundary or setting a settled runtime knob's shipped
  default triggers **zero** structural invalidation.
- **Loop controls:**
  - *Terminal-Halt Short-Circuit:* Jump directly to Stage 5 (zero blocked
    downstream calls or extra cycles) on missing ground, non-interactive
    blocking contract deficit, unresolvable/accepted contradiction, human
    pause, inseparable `blocked` premise, exhausted peer fallback, unrepairable
    peer stop, Non-Thrash block while unconverged, or outer-loop budget cap.
    *(Still run Stage 2's strictly read-only audit with zero peer calls/cycles
    before emitting any Qualified Partial Spec from an unaudited Stage 4
    candidate.)*
  - *Outer-Loop Budget Cap:* Bound `2 <-> 3 <-> 4 <-> 5` cycles and inline
    single-step probes proportionally to scope; hitting the cap triggers
    Terminal-Halt Short-Circuit.
  - *Non-Thrash Guard:* Never re-invoke Stage 4 **convergence** unless at least
    one changed since the prior convergence call: active contract (clauses or
    core scope), `PROBED`/downgraded facts, **at most one `open -> blocked`
    flip per discriminating premise** (for separable core re-scoping), active
    viable candidates, a new falsifying/concretization witness against the
    winner, or a newly recorded Stage 2 Trigger 3 disposition (human cliff
    reaffirmation, explicit unified-plumbing acceptance once per boundary, or
    non-interactive confirmed-cliff preservation once per cliff) in peer-native
    framing. *(The one-time transition from clean-room `Discovery-only`
    settling basin contrast into initial Stage 4 convergence is never blocked.)*

### C. Persistence, Compaction, Timeout, and Delegation Hygiene

- **Adaptive checkpoints:** Stay compact in context on narrow runs or without
  authorized scratch (never write unauthorized paths). On multi-wave or
  interruption-prone runs with authorized scratch, persist checkpoints before
  major handoffs (target baseline + revision, full `(C+, C-)` and any active
  core scope with `provisional` tags, premise statuses/dependencies, candidates
  and eliminations, cliff/audit dispositions, open policy values, basin-contrast
  settlement state, outer-loop cycle / Non-Thrash history including spent
  `open -> blocked` flips, and in-flight probe/peer handoff and expected output
  paths). Keep unexposed peer-owned blind-holdout bodies out of shared
  checkpoints readable by candidate contexts (store only non-revealing
  metadata). Never claim prose enforces permissions the host does not enforce;
  calibrate host isolation limits honestly in Stage 5.
- **Compaction and timeout recovery:** After compaction, restart, or resume,
  reread this `SKILL.md` **and** inspect live checkpoint state before acting
  (re-checking live target files if external edits may have occurred). **A
  timeout or dropped call does not prove failure:** inspect live scratch/disk
  outputs before retrying any timed-out probe or peer, then apply Backbone B
  invalidation only to affected dependents if recovered evidence changed a
  premise.
- **Delegation packets:** Verify on disk that every referenced input path
  exists and is readable before delegating. Always co-transmit the
  **Authoritative Target Baseline** (exact path/revision + controlling
  normative docs) with **both sides of the active contract scope** (full
  `(C+, C-)`, or the excised core contract's positive obligations and
  exclusions — never positive clauses without exclusions), all `PROBED`
  (confirmed + falsified) and conditionalized premises, and peer-agnostic,
  **candidate-neutral** `boundary cases / discovery witnesses` (target-domain
  failure conditions/invariants scrubbed of omitted or competing proposals'
  mechanisms). Split large writes across sequential chunks when output limits
  apply.

## Fixed Peers and Degradation

Obtain peers via the host's supported mechanism or an explicitly supplied
package (reusing any already loaded); never assume hardcoded sibling paths.
Compose strictly through native public interfaces — never alter contracts,
fabricate an unavailable peer's protocol from memory, or simulate multi-step
inquiry via unbounded ad-hoc loops. When a needed peer is unavailable, execute
only its valid native subset below, name every unperformed duty, and cap
affected claims at `bounded stop`.

| Peer / Capability | Route Directly (Do Not Activate Here) | Compose When Active | Valid Native Fallback |
| :--- | :--- | :--- | :--- |
| **`model-refinement`** | Bounded refinement under a settled, grounded contract. | Stage 4: bounded single-axis refinement. | Direct comparative/counterexample check; name gap and cap at `bounded stop` whenever Stage 4 refinement is required. |
| **`swarm-model-refinement`** | High-ambiguity or blind-holdout refinement under a settled, grounded contract (escalate here only on contract/ground blockers). | Stage 4: multi-axis, high-ambiguity, or isolated refinement. | Fall back to `model-refinement` if installed; name unperformed multi-agent/isolation duties and cap at `bounded stop` whenever swarm refinement was warranted. |
| **`research-wheel`** | Pure empirical, formal, or root-cause investigation with no design spec. | Stages 1/3: multi-step adaptive inquiry. | Bounded single-step primary checks only (never unbounded ad-hoc loops); resolve unprobeable multi-step **discriminating** premises to `blocked` (`bounded stop`), leaving non-discriminating ones `unverified`. |
| **`corpus-navigate` & `reference-research`** | Standalone lookup (`corpus-navigate`), or `reference-corpus/1` authoring/publication (`reference-research`). | Stages 1/3: optional read-only `corpus-navigate` lookup; never invoke `reference-research` publication. | Proceed without lookup (note known unconsulted corpus). |
| **`robust-code`** | Routine implementation, code-level invariant craft, or code review of a settled design. | Stages 1/3: optional disposable scratch type/API check. | Run direct isolated compiler/typecheck if toolchain exists (missing peer does not block; missing toolchain marks premise `blocked`). |
| **`reader-oriented-explanation` & `clear-writing`** | Pure prose or explanation editing of a clean, settled spec. | Stage 5: optional prose and reader-context pass over projected partitions. | Enforce Stage 5 purity/calibration directly; disclose absent writing peers in companion handoff / Partition 3 (does not negate convergence). |
| **Build stewardship & executive supervision** | Multi-week build ownership or explicitly invoked multi-workstream supervision (invoke here only for a bounded pre-implementation spec phase). | External caller / downstream handoff only (accept scoped brief, return calibrated spec + open decisions with zero implementation authority). | Deliver calibrated spec or handoff directly to the human/caller under pre-implementation authority bounds. |
| **Skill engineering & frozen ecosystem studies** | Authoring/packaging skills or running frozen ecosystem population studies. | None (route directly; never activate here). | Route directly to the owning capability. |
