# Swarm Model Refinement — Role Priors and Calibrated Handoff

## 3. Role priors (inputs strictly per Access Matrix)

- **`Steward` (Blind Holdout Author):** Before candidate exposure (pre-Round-1,
  warm-entry, or mid-run replenishment), drafts `Partition 1` covering **all**
  checkable $C^+$/$C^-$ clauses upfront—plus virgin reserve `Partition 2` when
  multi-pass repair is plausible—with concrete negative controls where
  practical, assigning shared `body_group` IDs whenever cases share a scenario
  body and returning a scenario-free `(case_id, clauses, body_group)` manifest
  (plus `.sealed` paths in `sealed-file` mode).
- **Round-1 `Architects` (`Draft → Self-Counterexample Check → Subtractive
  Prune`):** `α` (*Clean-Room Minimalist*, omitting $M_0$ when `[1]` suffices,
  else zero-base assumption-survival minimization over $M_0$); `β`
  (*Shared-Backbone Unifier*, one genuine common rule and variation model
  without taxing narrower paths); `γ` (*Incumbent / Primitive Baseline*,
  defending `no change` or surgical fixes on brownfield targets, or building a
  zero-novel-abstraction baseline $P_\gamma$ from target primitives on
  greenfield targets); optional `δ` (*Representation Rethink*, challenging
  data-flow, state, barrier, or phase boundaries).
- **Audit Critics (Shared Audit Packet, Opposing Priors):**
  - `Adversary` (*Sufficiency & Audit*): tests `(M_0, M_k)` (or $M_k$ vs.
    $P_\gamma$ on greenfield) against literal definitions, quantifiers, types,
    $C^+$/$C^-$, `WITNESSES.md`, and External Premises; audits `DECISIONS.md`
    entries strictly as claims under test against raw artifacts; corroborates
    or rejects proposed `quarantined-fixture` cases; and audits burden shifts
    whenever `Simplicity Auditor` does not run.
  - `Simplicity Auditor` (*Necessity & Dominance*): tests whether every
    distinction, state, and artifact in $M_k$ earns its keep against
    `WITNESSES.md`, checks peer-boundary orthogonality and shifted burden, and
    checks whether $M_0$, $P_\gamma$, or a prior snapshot dominates $M_k$.
- **`Holdout Evaluator` (Advocacy-Blind Confirmation):** Evaluates all
  currently unlocked partitions on **Full Waves** (`Partition 1` initially, plus
  `Partition 2` or mid-run replenishment once unlocked) and **only** the newly
  unlocked partition during `T3(c)` on an unchanged snapshot. Skips
  `Adversary`-corroborated `quarantined-fixture` IDs, immediately reclassifies
  and tallies as `exposed-holdout` any case sharing a `body_group` or scenario
  body with `WITNESSES.md` or with a concrete trace newly disclosed in the
  current turn (returning all exposed IDs), checks `(M_0, M_k)` (when $M_0 \neq
  \emptyset$) and negative-control sanity, and returns aggregate and per-clause
  unexposed vs. exposed counts and violated clauses—disclosing concrete traces
  **only** when clause IDs cannot guide repair or when proposing
  `quarantined-fixture`.
- **`Fresh Critic` (Brand-New Per Pass):** Hunts unanchored on pass-neutral
  `snap-<hash>/`, spot-checking full $M_0$ beyond excerpts when $M_0 \neq
  \emptyset$ and treating deliverable rationale or sidecars strictly as claims
  under test.

## 5. Stopping, deliverability, and calibrated handoff

Keep **stopping status** (**local convergence** vs. **bounded stop** naming the
exact blocker; **superseded** applies only to internal sequence transitions)
separate from **deliverability**, without mutating the converged snapshot:
choose a converged deliverable, a **qualified partial deliverable** (attaching
unresolved obligations prominently), a verified brownfield **incumbent
fallback** ($M_0$), or withholding an unjustified artifact.

Project accepted trade-offs, confirmed refutations, and withdrawn checks
cleanly from `DECISIONS.md`, and emit a concise calibration summary covering
stopping vs. deliverability, sequences/passes, holdout mode and unexposed vs.
exposed tallies, provenance (Section 2), checks, premises, explicit
non-authorization of external actions, and the boundary between
design/static/holdout checks and live-host behavioral or cost telemetry.
