---
title: "The full RCE ecosystem — constituents, the adaptable kernel, and the path to 100%"
deck: "29 Nov 2026 (`openIE-dev/rce @ 8efcd0b0`). Consolidates the complete constituent set: 1,208/1,280 (94.4%) G0 stdlib closure, 270/270 (100.0%) Language Constellation coverage, 3-ISA native ARM64/x86-64/RV64IM codegen, FormJEPA + RepoFormJepa + 500 Hz MuJoCo 4.0.1, pure-RCE HPKE/MLS, and 14-editor rce-lsp."
id: rce-full-ecosystem
status: "Research note · open topic"
author: "David Charlot, Open Interface Engineering"
figures: "/constellation/"
pdf: ""
board_metered: false
---

# The full RCE ecosystem — constituents, the adaptable kernel, and the path to 100%

*29 Nov 2026 (`openIE-dev/rce @ 8efcd0b0`, core Lean spec `@ f87d6af2`). Consolidates the complete constituent set and the latest verified milestones: the kernel is
**adaptable** (hold nothing fixed but the physical floor and the gate); **RCE-BENCH** is the
non-moving admission standard; the **RCE Compiler** lowers directly to 3 native CPU ISAs (`ARM64`, `x86-64`, `RISC-V RV64IM`); **RCE-Conform/Convert**
is the legacy-upkeep wedge; and **[FormJEPA](/papers/rce-form-jepa/)** closes non-collapse 4-node federated synthesis (`96/96`), polyglot call-graph modules (`35/35`), `1,208/1,280` (`94.4%`) `G0` stdlib execution, and `500 Hz` MuJoCo `4.0.1` actuator verification.*

## 0. The adaptable kernel (correction to flowg's closed-22 bet)

flowg pinned a closed 22-primitive kernel as an *ergonomic-completeness bet*. RCE need not hold
any count fixed: **the hardware floor is bounded (physical), but the language's opkind/pattern
vocabulary is adaptable** — the Form allows expansion to whatever the actual count of operations,
opkinds and patterns is. We hold nothing fixed except (a) the physical primitive floor and
(b) the gate. RCE already embodies this: the defunctionalized `Op`/kind registry (`173` structs, `23` recursive sum kinds), Spec 0.8/0.9 context-typed `Text[C]` (`Html`/`Url`/`Sql`/`Json`), `Secret[τ]`, `Cap[A]`/`Guarded[τ, A]`, decidable refined types (`type R = τ where p`), declared recursion bounds (`fn ... bound n`) & mutual recursion, and the `1,280`-op
basis are open, not a closed 22. Completeness = cover the *actual* operation/pattern set,
expanding as the corpus and the task space demand.

## 1. The constituents (complete set at `@ 8efcd0b0`)

| Constituent | Role | Built & verified (`@ 8efcd0b0` / `@ f87d6af2`) | 100% denominator |
|---|---|---|---|
| RCE | global IR / Form | Spec 0.8/0.9, `5,393` 6-kernel Lean `4.36.0` thms, `2,221/2,236` conformance (`0` fail) | full adaptable kernel + `2,236/2,236` conformance |
| RCE Stdlib & Crypto | any program, anywhere | `53` builtin modules + pure-RCE `AES-128-GCM`, `RFC 9180 HPKE` (`257/257`), `RFC 9420 MLS` | P0–P3 portable basis |
| RCE-SPEC | intent→form ("coding") | `spec_bridge.rs` + `EARS` witness clauses | task-distribution coverage |
| RCE-Engine | makes + runs the form | **`1,208 / 1,280` (`94.4%`) `G0` in-process stdlib** (`72` capability-gated remainder) | `1,280/1,280` with host capability mock |
| RCE-VC | version control | `rce-vc @ aba99fce` (`49` tests) + `wasm_gate_m3 @ 33d0ddce` (`1,882 B`, `1.04 µs` warm) | VC1–5 + M3–M6 |
| RCE-JEPA / FormJEPA | AI methodology (<0.1% energy) | `HierFormJepa` (`96/96`, `23.99/24` erank, 4-node `FedAvg`) + `RepoFormJepa` (`35/35` call-graph modules) | million-token repo scale |
| RCE Compiler | own compiler | **3-ISA native `ARM64`, `x86-64`, `RISC-V RV64IM`** (`kernel 10/10`, `deeper_tiers 9/9` CSE/regalloc/modulo-`MII`) + Scala 3 & Julia `1.13.1` | full accelerator native binaries |
| RCE-BENCH | non-moving admission standard | `bench.rs` + decidable equivalence (`rational`, `exp/log`, `tan`-half-angle) + labelled bounded fallback | fixed gate + joules + I |
| RCE-Conform/Convert | legacy upkeep → modernity | `conform.rs` + **Mercury HLDS-oracle per-mode lift (`6/6`)** + polyglot Rust/Python/C call-graph lift | lift→conform→emit, verified |
| RCE-Agent / Cleanroom | intent→structure airlock | `cleanroom.rs` + `500 Hz` MuJoCo `4.0.1` closed-loop actuator SiL (`4/4` within `0.48 mm`, `6.90 N`, `8,625 Pa`) | physical robot HiL + external `measured_j` |
| Editor & Developer Tooling | daily authoring | **14-editor `rce-lsp`** + `tree-sitter-rce @ 00b639a` + browser Wasm playground | universal zero-setup onboarding |
| Language Constellation | planetary unsiloing | **`270 / 270` (`100.0%`)** tree-sitter grammars across `12,117` catalogued languages & `113` constructs + 27-language UI i18n | remaining unmeasured catalog grammars |

## 2. RCE-BENCH — the non-moving standard (not goalpost-moving)

Survey (global): code-gen — HumanEval/MBPP (saturated >95% by 2023), EvalPlus (hardened),
SWE-bench (repo-level), LiveCodeBench (contamination-free, fresh LeetCode/AtCoder/CodeForces),
BigCodeBench, CRUXEval, APPS, CodeContests; logic/abstract-to-code — ARC-AGI-1→2→3, miniF2F
(proof), GPQA/MMLU/AIME/HLE, program synthesis. The pathology: the metric is **accuracy on a
shifting test set** — it saturates, contaminates, and the goalpost moves (harder set / new version).

RCE-BENCH fixes the **method**, not the target:
- a task is a content-addressed **spec** (intent + acceptance behaviour);
- correctness is the **gate** (replay reproduces the spec; spectests measure completeness; decidable algebraic equivalence covers rational cross-multiplication, `exp/log` homomorphism, and `tan`-half-angle identities, with undecidable general transcendentals explicitly labelled under a finite bounded fallback);
- ranking is **joules to correct completion** + **information residual I** (reused vs synthesized);
- every language lowers to the same bounded floor ⇒ the same spec filters every language;
- the suite is published/replayable; new tasks add content keys without invalidating old ones.
The standard cannot move goalposts because it is the gate + the joule, not a saturating score.
`bench.rs`: `filter` (gate + price + reuse), `suite`, `summary` (pass rate, total joules).

## 3. The RCE Compiler — 3-ISA native lowering & deeper tiers (`4fbedb8f..454b01a8`)

Because the destination is the bounded costed floor, the Form lowers **directly** to machine
primitives across **three native CPU ISAs** — **`ARM64`** (byte-exact + silicon), **`x86-64`** (byte-exact + silicon), and **`RISC-V RV64IM`** (custom assembler + model core, `kernel 10/10`) — with no LLVM/GCC/clang in the loop, alongside high-level emitters including Rust, Python, JavaScript, Scala 3, and Julia `1.13.1`. Deeper compiler tiers (`deeper_tiers 9/9`) now ship common subexpression elimination (`CSE`) and constant-folding optimizing passes, Sethi-Ullman + linear-scan DAG + global graph-coloring register allocation, and a calibrated-latency list scheduler with modulo `MII` bounds.

## 4. RCE-Conform/Convert — the upkeep wedge

The largest practical AI-coding demand is maintaining/converting legacy code. RCE does it
deterministically: **lift** old source (including polyglot Rust/Python/C multi-function call graphs in `RepoFormJepa` and the **Mercury HLDS-oracle per-mode lift** mapping `determinism -> monad`, `unique-mode -> ownership`, floor `div/mod`, and measure mining, `6/6`) → **conform/repair** to the modern spec → **re-emit** to any
modern language; the gate verifies behaviour preservation. `conform.rs`: `convert(old, lang,
accept)` → verified Conversion with a language-independent key. A port is checked, not hoped.

## 5. Path to 100% + deployable (threshold-ordered)

T0 trust+measure (done) → T1 egg Form+gate → T2 executor (`1,208/1,280 = 94.4%` `G0`)/emission (`270/270` grammars)/stdlib+crypto (`HPKE` `257/257`, `MLS`) → T3 living placement +
VC + **3-ISA Compiler** → T4 SPEC/**[FormJEPA](/papers/rce-form-jepa/)** (`96/96` & `35/35`) + **Conform** → T5 **BENCH** as the public admission standard +
14-editor `rce-lsp` / `tree-sitter-rce @ 00b639a` → T6 100% evidence (reuse curve, joules/act decline, conformance, `500 Hz` MuJoCo `4.0.1` SiL).

## Sources
- benchmark survey: evidentlyai.com/blog/llm-coding-benchmarks; codesota.com/lineage/coding;
  LiveCodeBench (ICLR 2025); arcprize.org; arxiv 2503.05860.
- live (`openIE-dev/rce @ 8efcd0b0`): `competence-catalog` (`form_jepa.rs`, `repo_jepa.rs`, `hil_mujoco.rs`, `runtime.rs`, `bench.rs`, `compiler.rs`, `conform.rs`, `placement.rs`, `fabric.rs`), `lib/hpke.rce`, `lib/mls.rce`, `/constellation/` (`270/270` at `100.0%` across `12,117` languages, 27-language UI i18n), and `1,208/1,280` (`94.4%`) `G0` stdlib coverage.