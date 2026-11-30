---
title: "RCE research completion — what is measured, what is open"
deck: "26 Nov 2026. Capstone of the research programme: every buildable front closed with green"
id: rce-research-completion
status: "Research note · open topic"
author: "David Charlot, Open Interface Engineering"
figures: ""
pdf: ""
board_metered: false
---

# RCE research completion — what is measured, what is open

*26 Nov 2026. Capstone of the research programme: every buildable front closed with green
tests and live receipts; every non-buildable front given a no-pay route; the remainder named
and quantified. Nothing is claimed done that the computation does not deliver.*

## BLUF

RCE is a working, measured, gated substrate: intent → spec → Form (expressions and whole
programs) → replay admission → deadline/memory-gated placement on hybrid fabric → native
execution with deopt → real threads and real OS-event-loop IO with deterministic commit →
multi-body / oriented / polygon contact physics with force/pressure gates → identified-plant
sovereign ingestion → chunked corpus + manifest → RTOS schedulability + open-RTOS port
emitters → module-A + SLSA no-pay conformity → compute-light cross-fabric learning (HD/VSA,
ELM, federated world-model) → 40-construct × 47-language LUT emission at 100% matrix.
Suites 379 (workspace) / 376 (monorepo), 0 failed.

## Measured results (the evidence)

| Claim | Measurement |
|---|---|
| Emission is real | one Form → C/Rust/Python; clang/rustc/python3 all print 14 |
| Replay gate refuses | good program admitted (key 2b6e9b4c…); bad probe refused |
| G0 reuse at the floor | /run_program x=10→22, cost_uj 1, model_calls 0, deterministic twice |
| Crystallization | math.sqrt admitted by examples → /execute hit result 3 cost 1; meter proposer_calls 0 |
| Energy/latency are readings | /energy ioreport 274 µJ/300 acts, 47.6 µs/act; cross-node 64.125 µs/act |
| Federated scale | 4 shards / 20k receipts: fed acc 0.9975 == centralized 0.9975 |
| Hybrid fabric | native Accelerate/AMX BLAS acc 0.9970 == scalar 0.9970; HD kernel parity Rust==native |
| Compute-light learning | HD/VSA one-shot acc 0.9920 (single pass, no backprop); ELM closed-form 0.8920 |
| Federated world-model | round-wise FedAvg energy 0.0170 == centralized 0.0170 (naive end-averaging was 0.3293 — fixed) |
| World-model rollout | learned y=2x rollout 0.5→1→2→4 within tolerance |
| Reuse-decay falsifier | reuse_curve: hit-rate rises, cost/act falls as owned competence grows; full coverage → 1 µJ/act |
| Tracing reuse | TracingJit compiles a hot subtree once, reuses over 500 calls |
| Type-feedback JIT | signature specialization native; signature change deopts, correct answer |
| Real async IO | tokio/mio kqueue/epoll completions at 10/20 ms deliver 42/10 in id order, reproducible |
| Physics | equal-mass head-on swaps velocities; no overlap; restitution dissipates; OBB/polygon normals follow orientation; SAT separates |
| Coverage | 40-construct × 47-language matrix 100%; per-language named-node: rust 29.6%, python 23.3%, go 23.2%, js 26.9%, java 23.2% |

## No-pay routes (searched, not assumed)

- EU conformity: module-A internal production control (deployed safety functions frozen at
  replay admission, not self-evolving) + technical file + harmonised standards.
- RTOS: seL4 (open, machine-checked) / Zephyr + free SIL3 self-test library; emitters built.
- Assurance: SLSA/in-toto provenance + open evidence + free compliance checkers; no paid audit.
- Fleet/RaaS: owned fleet, per-joule on own hardware; no debt facility.
- Scale: reuse + corpus mining + federated/hybrid compute-light methods; cloud GPU available
  for the occasional heavy step (CUDA kernel emitted as data).

## Open (named, quantified, never faked)

- Contact manifolds beyond convex polygons (meshes, concave, arbitrary manifolds).
- Production-scale FormJEPA / tracing-JIT (seeds + reuse curve built; scale is the frontier).
- Language-specific grammar remainder (exotic nodes) beyond the measured declaration coverage.
- Preemption beyond statement granularity; true hardware-in-the-loop certification.

## Sources / grounding

Live: competence-catalog {value,realtime,fleet,energy,jit,program,types,twin,trajectory,repo,
rtos,trust,scale,hd,train,ingest,structure,lut_emit}.rs + examples/{emit_proof,port_proof}.rs.
Registers: rce-gap-register.md (§Physical-AI fan-out, §OPEN-TRACKS); map:
rce-physical-ai-bottlenecks.md. External: hd-computing.com; arxiv.org/html/2308.00685v2;
arxiv.org/html/2412.13212v1; arxiv.org/abs/2610.07504; github.com/seL4/whitepaper;
hazardlens.ai/blog/how-to-be-compliant-with-the-machinery-regulation-eu-20231230.

## Status Synchronization (29 November 2026, `openIE-dev/rce` commit `8efcd0b0`)

- Monorepo regression suite: `491` passing tests, `0` failures.
- Language Constellation: `269 / 269` grammar descriptors verified at `100.0%` canonical round-trip fidelity (`/constellation/`).
- In-process Gear-0 standard-library execution: `1,208 / 1,280` (`94.4%`) builtin signatures covered.
- Sovereign native backend: `x86-64`, `aarch64`, and `wasm32` (`Mach-O`, `ELF`, `PE`, `Wasm`), `9 / 9` deeper optimization-tier checks, and `4` decidable equivalence fragments (`/papers/rce-compile/`).
- Learned proposer & actuator loop: 4-node federated `HierFormJepa` (`23.99 / 24` effective rank, `96 / 96` holdout synthesis, `0` false admissions), `RepoFormJepa` (`35 / 35` Rust/Python/C call graphs at `0.0` alpha-rename drift), and `500 Hz` `MuJoCo 4.0.1` closed-loop actuator verification (`4 / 4` episodes `<= 0.48 mm`, `6.90 N <= 140 N`; `/papers/rce-form-jepa/`). External hardware shunt `measured_j` remains `None`.
