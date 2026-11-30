---
title: "Who is making the omni compiler — a global survey, and RCE's delta"
deck: "29 Nov 2026 (`openIE-dev/rce @ 8efcd0b0`). Global survey across omni-language (270/270 tree-sitter grammars at 100.0% across 12,117 languages + Mercury HLDS lift) and omni-hardware (3-ISA ARM64, x86-64, and RISC-V RV64IM native codegen + deeper optimizing/scheduler tiers)."
id: rce-omni-compiler-survey
status: "Research note · open topic"
author: "David Charlot, Open Interface Engineering"
figures: ""
pdf: ""
board_metered: false
---

# Who is making the omni compiler — a global survey, and RCE's delta

*29 Nov 2026 (`openIE-dev/rce @ 4fbedb8f..454b01a8..8efcd0b0`). The omni
compiler has two axes: **omni-language** (any source language) and **omni-hardware** (any compute
fabric). The survey finds existing projects building one axis; RCE is heterogeneous by design and spans
both, plus the gate and the joule economy. Built: `270 / 270` (`100.0%`) grammar-measured languages across `12,117` catalogued languages in `/constellation/`, Mercury HLDS-oracle per-mode lift (`6/6`), `fabric.rs` (22 fabrics, placement argmin), and 3-ISA native CPU lowering (`ARM64` + `x86-64` byte-exact/silicon + `RISC-V RV64IM` custom assembler + model core `kernel 10/10`, `deeper_tiers 9/9`).*

## The two axes

- **Omni-language:** one representation every source language lifts into / projects from.
- **Omni-hardware:** one representation that lowers to every compute fabric at its floor.

A true omni compiler needs both, plus a correctness gate and a cost model. Most efforts ship one.

## Who has made / is making it (global)

| Effort | Origin | Axis | What it actually is | Limit |
|---|---|---|---|---|
| **Omni Compiler** (omni-compiler.org) | RIKEN R-CCS + Univ. Tsukuba, **Japan** | partial both | C/Fortran source-to-source, XcodeML (XML) IR, XcalableMP/OpenACC → parallel/accelerator code | only C/Fortran; directive-based, not universal |
| **MLIR** | Google/LLVM | omni-hardware | multi-level dialect infrastructure; lowers to CPU/GPU/TPU | infrastructure, not omni-source |
| **LLVM / GCC** | global | omni-hardware-ish | many backends, several frontends | not universal source; no energy/gate |
| **UNCOL (1958) / ANDF / TenDRA** | US/UK | omni-IR (historical) | the original universal-IR attempts | stalled; never verified/economic |
| **GraalVM / Truffle** | Oracle | omni-language | polyglot guest languages on one VM, self-optimizing JIT | JIT to host, not omni-hardware native lowering |
| **Mojo / MAX** | Modular (Lattner) | omni-hardware | "One Systems Language for All Hardware" (SPLASH'26), MLIR | one language, not omni-source |
| **WebAssembly** | W3C | omni-hardware target | universal portable target | a target, not a source unifier |
| **flowG** | OpenIE | omni-language | graph-native, every language a projection | precursor; no gate/economy |
| **RCE** | OpenIE | **both** | Form lifts/emits `270/270` grammar-measured languages (+ Scala 3, Julia `1.13.1`, Mercury HLDS lift `6/6`) AND lowers natively to `ARM64`, `x86-64`, `RISC-V RV64IM` + 22 placement fabrics | GPU/accelerator full-kernel ISA emission remains open |

**Non-Western credit:** the literal "Omni Compiler" is Japanese (RIKEN/Tsukuba); Huawei Ascend
(DaVinci) and Cambricon are tensor fabrics in RCE's table; MoonBit/CertiMoon (IDEA Shenzhen) leads
verified compilation. No single effort combines omni-language + omni-hardware + gate + economy.

## RCE's delta: heterogeneous by design (`4fbedb8f..454b01a8..8efcd0b0`)

`fabric.rs` carries a global fabric table — CPU (`x86-64` / `ARM64` / `RISC-V RV64IM`), GPU (NVIDIA PTX, AMD CDNA,
Apple Metal, WebGPU), tensor (Apple ANE, Intel AMX, Google TPU, Ascend DaVinci, Cambricon),
dataflow/spatial (Tenstorrent Tensix, Groq LPU, Cerebras WSE, Graphcore IPU, CGRA), WASM, and ML IRs
(MLIR/StableHLO/Triton/ONNX). Each is a capability+cost+template row; `lower_muladd` is a
deterministic lookup (fused iff capable); `place` = argmin joules across the whole set. One Form,
many silicons, cheapest correct wins — and re-placeable as hardware changes (living).

Across commits `4fbedb8f..454b01a8` and `8efcd0b0`, the native compiler and equivalence engine closed four deeper tiers:
- **3-ISA native codegen:** byte-exact and silicon-verified `ARM64` and `x86-64` emission plus a **`RISC-V RV64IM`** backend with custom assembler and model core (`kernel 10/10`), alongside Scala 3 and Julia `1.13.1` source projections.
- **Optimizing, register-allocation, and scheduling tiers (`deeper_tiers 9/9`):** common subexpression elimination (`CSE`) + constant-folding optimizing tiers; Sethi-Ullman + linear-scan DAG + global graph-coloring register allocation; and a calibrated-latency list scheduler with modulo minimum initiation interval (`MII`) bounds.
- **Decidable equivalence fragments + honest undecidable fallback:** rational cross-multiplication, `exp/log` homomorphism, and trigonometric `tan`-half-angle decidable equivalence checks, paired with an explicitly labelled finite bounded fallback for undecidable general transcendental expressions.
- **Semantic HLDS lifting (`6/6`) & `270/270` surface coverage:** Mercury HLDS-oracle per-mode lift (`determinism -> monad`, `unique-mode -> ownership`, floor `div/mod`, measure mining, `6/6`) complementing `270 / 270` (`100.0%`) tree-sitter named-node coverage across `12,117` catalogued languages in [/constellation/](/constellation/).

The omni-compiler claim is therefore not "a better LLVM" but: **the universal meaning (omni-language)
+ the universal floor (omni-hardware) + the gate + the joule economy**, which no surveyed effort
combines. Honest scope: CPU native lowering spans `ARM64`, `x86-64`, and `RV64IM` (`kernel 10/10`, `deeper_tiers 9/9`); full-kernel native binary emission for proprietary NPU/ASIC fabrics beyond template/IR lowering remains open work.

## Sources
- https://omni-compiler.org/
- https://mlir.llvm.org/
- https://en.wikipedia.org/wiki/MLIR_(software)
- https://www.graalvm.org/latest/graalvm-as-a-platform/language-implementation-framework/
- https://arxiv.org/pdf/2112.14716
- https://www.youtube.com/watch?v=9-97SB5XJh4 (Mojo: Towards One Systems Language for All Hardware, SPLASH'26)
- https://cloud.google.com/tpu
- https://www.siliconcodesign.com/p/a-comprehensive-overview-of-the-ai
- https://aimultiple.com/ai-chip-makers