---
title: "RCE research completion — what is measured, what is open"
deck: "29 Nov 2026 (`openIE-dev/rce @ 8efcd0b0`). Capstone status across 270/270 (100.0%) Language Constellation coverage, 3-ISA native ARM64/x86-64/RV64IM codegen, 4-node federated FormJEPA (96/96) & RepoFormJepa (35/35), 94.4% G0 stdlib closure, pure-RCE HPKE/MLS, and 500 Hz MuJoCo 4.0.1 actuator verification."
id: rce-research-completion
status: "Research note · open topic"
author: "David Charlot, Open Interface Engineering"
figures: "/constellation/"
pdf: ""
board_metered: false
---

# RCE research completion — what is measured, what is open

*29 Nov 2026 (`openIE-dev/rce @ 8efcd0b0`, core Lean spec `@ f87d6af2`). Capstone of the research programme: every buildable front closed with green
tests and live receipts; every non-buildable front given a no-pay route; the remainder named
and quantified. Nothing is claimed done that the computation does not deliver.*

## BLUF

RCE is a working, measured, gated substrate: intent → spec → Form (expressions, whole
programs, and multi-function call graphs with Spec 0.8/0.9 `Text[C]`, `Secret[τ]`, `Cap[A]`/`Guarded[τ, A]`, refined types `type R = τ where p`, and `fn ... bound n`) → replay admission → deadline/memory-gated placement on hybrid fabric → 3-ISA native
execution (`ARM64`, `x86-64`, `RISC-V RV64IM`, `kernel 10/10`, `deeper_tiers 9/9` CSE/constant-folding/regalloc/modulo-`MII`) with deopt → real threads and real OS-event-loop IO with deterministic commit →
mesh/concave/polygon contact physics + closed-loop `500 Hz` MuJoCo `4.0.1` actuator verification (`4/4` within `0.48 mm`, `6.90 N`, `8,625 Pa`) →
`1,208 / 1,280` (`94.4%`) `G0` in-process stdlib execution → pure-RCE `AES-128-GCM` + `RFC 9180 HPKE` (`257/257`) + `RFC 9420 MLS` → module-A + SLSA no-pay conformity → 4-node heterogeneous `FedAvg` [FormJEPA](/papers/rce-form-jepa/) (`96/96` unseen synthesis, `35/35` polyglot `RepoFormJepa` modules) → `270 / 270` (`100.0%`) tree-sitter grammar coverage across `12,117` catalogued languages and `113` universal constructs (+ 27-language UI i18n and 14-editor `rce-lsp` / `tree-sitter-rce @ 00b639a`).

## Measured results (the evidence)

| Claim | Measurement |
|---|---|
| Emission & 3-ISA codegen | one Form → Rust/Python/JS/Scala 3/Julia `1.13.1` + native `ARM64`, `x86-64`, & `RISC-V RV64IM` (`kernel 10/10`, `deeper_tiers 9/9`) |
| Replay gate refuses | good program admitted (key `2b6e9b4c…`); contradictory `EARS` / bad probe refused (`0` false admissions) |
| G0 reuse & stdlib closure | `1,208 / 1,280` (`94.4%`) stdlib ops at `G0`; `5,172.3×` M5 Max `IOReport` & `6,035.9×` Zen 5 `RAPL` `reported_j` ratios |
| Crystallization | `math.sqrt` admitted by examples → `/execute` hit result `3` cost `1`; meter `proposer_calls 0` |
| Energy/latency are readings | `/energy` `IOReport` `274 µJ/300` acts, `47.6 µs/act`; 4-node `FedAvg` `0.950 J` M5 Max / `3.007 J` Zen 5 `reported_j` (`measured_j` unset) |
| Non-collapse `HierFormJepa` | 4-node `FedAvg` (`M5 Max`, `Zen 5`, `Thor`, `Win11`): `23.99/24.0` erank, `97.92%` (`94/96`) regime acc, `96/96` (`100%`) verified synthesis |
| Polyglot `RepoFormJepa` | `35 / 35` (`100%`) multi-function modules (`>= 70` call edges), `< 10^{-12}` Rust/Python/C alpha-rename drift |
| `500 Hz` MuJoCo `4.0.1` SiL | `4 / 4` perturbed rail episodes within `0.48 mm`, `6.90 N` peak force (`20.3×` < `140 N`), `8,625 Pa` (`23.2×` < `200 kPa`), `dt = 0.002 s` recovered |
| Pure-RCE cryptography | `AES-128-GCM`, `RFC 9180 HPKE` (`257/257` vectors, `lib/hpke.rce`), and `RFC 9420 MLS` (`lib/mls.rce`) |
| Mercury HLDS & equivalence | Mercury HLDS-oracle per-mode lift (`6/6`); rational, `exp/log`, & `tan`-half-angle decidable fragments + labelled bounded fallback |
| Tracing & type-feedback JIT | `TracingJit` compiles hot subtree once over `500` calls; signature change deopts cleanly |
| Real async IO | `tokio/mio` `kqueue/epoll` completions at `10/20 ms` deliver `42/10` in id order, reproducible |
| Constellation coverage | **`270 / 270` (`100.0%`)** named-node tree-sitter coverage across `12,117` catalogued languages & `113` constructs; 14-editor `rce-lsp` |

## No-pay routes (searched, not assumed)

- EU conformity: module-A internal production control (deployed safety functions frozen at
  replay admission, not self-evolving; `TrustLayer::module_a_file` `trace_sha256` `3b58d670b47e11fd`) + technical file + harmonised standards.
- RTOS: seL4 (open, machine-checked) / Zephyr + free SIL3 self-test library; emitters built.
- Assurance: SLSA/in-toto provenance + open evidence + free compliance checkers; no paid audit.
- Fleet/RaaS: owned fleet, per-joule on own hardware; no debt facility.
- Scale: reuse + corpus mining + federated/hybrid compute-light methods; cloud GPU available
  for the occasional heavy step (CUDA kernel emitted as data).

## Open (named, quantified, never faked)

- Million-token heap/async repository synthesis beyond the `96`-spec single-procedure and `35`-module `RepoFormJepa` suites.
- Capability-gated `72 / 1,280` (`5.6%`) stdlib remainder (`Cap[Entropy]`, `Cap[Net]`, `Cap[Clock]`, actor contexts) requiring explicit host capability mocking.
- Remaining `11,847` catalogued languages in `/constellation/` without an ingested public tree-sitter grammar (`measured=false`, zero invented numbers).
- Physical robot hardware-in-the-loop load-cell certification, external rail `measured_j` on `FormJEPA` hosts, and third-party notified-body `Annex III` / `IEC 61508` sign-off.

## Sources / grounding

Live: competence-catalog {value,realtime,fleet,energy,jit,program,types,twin,trajectory,repo,
rtos,trust,scale,hd,train,ingest,structure,lut_emit}.rs + examples/{emit_proof,port_proof}.rs.
Registers: rce-gap-register.md (§Physical-AI fan-out, §OPEN-TRACKS); map:
rce-physical-ai-bottlenecks.md. External: hd-computing.com; arxiv.org/html/2308.00685v2;
arxiv.org/html/2412.13212v1; arxiv.org/abs/2610.07504; github.com/seL4/whitepaper;
hazardlens.ai/blog/how-to-be-compliant-with-the-machinery-regulation-eu-20231230.
