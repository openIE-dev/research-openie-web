// Serves /webmcp-tools.js. The base tool catalog lives in src/data/webmcp-tools.template.js;
// study metadata, living instruments, Canonical Blueprint WAI1 artifacts, W3C SKOS AAC concepts,
// and the Universal AI Agent Bus bridge to The Commons (scholar.askdavidc.ai) are injected here.
import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import { getExportedStudies, LIVING_INSTRUMENTS } from '../lib/markdownExport';

function readJsonIfExists(relPath: string): any {
  const full = path.resolve(process.cwd(), relPath);
  if (!fs.existsSync(full)) return null;
  return JSON.parse(fs.readFileSync(full, 'utf8'));
}

export const GET: APIRoute = async () => {
  const tpl = fs.readFileSync(path.resolve(process.cwd(), 'src/data/webmcp-tools.template.js'), 'utf8');
  const exported = await getExportedStudies();
  const list = exported.map((s) => ({
    id: s.id,
    title: s.title,
    short_title: s.short_title,
    kind: s.kind,
    group: s.group,
    revision: s.revisionHash,
    revision_date: s.revisionDate,
    path: s.path,
    markdown_path: s.markdownPath,
    pdf_path: s.pdfPath,
    latex_pdf: s.latexPdfUrl,
    figures_path: s.figures,
    about_path: s.aboutPath,
    summary: s.summary,
    keywords: s.keywords,
    sections: s.headings.map((h) => ({ slug: h.slug, text: h.text, depth: h.depth })),
  }));

  const unsiloeing = readJsonIfExists('src/data/planetary-unsiloeing.json') || {};
  const aacDoc = readJsonIfExists('public/glossary/concepts.json') || {};
  const radioFeed = readJsonIfExists('src/data/radio-feed.json') || {};

  const blueprintPack = {
    url: 'https://research.openie.dev/blueprint/',
    schema: unsiloeing.schema || 'openie.planetary_unsiloeing.v1',
    blueprint_artifact: unsiloeing.blueprint_artifact || null,
    summary_metrics: unsiloeing.summary_metrics || {},
    ecosystem_surfaces: unsiloeing.ecosystem_surfaces || [],
    gate_thresholds: (unsiloeing.gate_specification && unsiloeing.gate_specification.thresholds) || {},
    tier1_languages: (unsiloeing.tier1_languages || []).map((l: any) => ({
      code: l.code,
      name: l.name,
      native: l.native,
      speakers_m: l.speakers_m,
    })),
    canonical_artifacts: (unsiloeing.canonical_artifacts || []).map((a: any) => ({
      slug: a.slug,
      canonical_id: a.canonical_id,
      title: a.title,
      difficulty_rung: a.difficulty_rung,
      energy_cost_j: a.energy_cost_j,
      verification_status: a.verification_status,
      license: a.license,
      modality_variants: a.modality_variants,
      interchange_envelope: a.interchange_envelope,
    })),
    radio_wai_envelopes: ((radioFeed && radioFeed.episodes) || []).map((ep: any) => ({
      id: ep.id,
      number: ep.number,
      title: ep.title,
      canonical_id: ep.canonical_id || null,
      audio_url: ep.audio_url,
      wai_envelope_url: ep.wai_envelope_url || `/media/radio/wai/${ep.id}.wai`,
      wai_content_blake3: ep.wai_content_blake3 || null,
      commons_citation_url: ep.commons_citation_url || null,
    })),
    wai_receipts_url: radioFeed.wai_receipts_url || '/media/radio/wai/receipts.json',
    wai_merkle_root_blake3: radioFeed.wai_merkle_root_blake3 || null,
  };

  const aacConcepts = ((aacDoc && aacDoc.hasDefinedTerm) || []).map((c: any) => ({
    id: c.id,
    canonical_id: c.canonical_id,
    prefLabel: c.prefLabel,
    plainDefinition: c.plainDefinition,
    plainWordCount: c.plainWordCount,
    easyReadSentences: c.easyReadSentences || [],
    symbolHint: c.symbolHint || {},
    relatedStudies: c.relatedStudies || [],
    url: c['@id'] || 'https://research.openie.dev/glossary/',
  }));

  let body = tpl.replace('/*STUDIES*/[]', JSON.stringify(list, null, 2));
  if (body === tpl) throw new Error('webmcp template has no /*STUDIES*/ marker');
  body = body.replace('/*LIVING*/[]', JSON.stringify(LIVING_INSTRUMENTS, null, 2));

  const busBridgeJs = `
// Universal AI Agent Bus Bridge: Canonical Blueprint WAI1 Artifacts, SKOS AAC Concepts & The Commons
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  var COMMONS_BASE = 'https://scholar.askdavidc.ai';
  var COMMONS_MCP = COMMONS_BASE + '/mcp';
  var COMMONS_ASK = COMMONS_BASE + '/api/ask';
  var COMMONS_PRIOR_ART = COMMONS_BASE + '/api/prior-art';
  var COMMONS_HOURGLASS = COMMONS_BASE + '/hourglass';
  var COMMONS_STANDARDS = COMMONS_BASE + '/standards';
  var COMMONS_SUBSTRATE = COMMONS_BASE + '/substrate';
  var COMMONS_SILICON = COMMONS_BASE + '/silicon';
  var COMMONS_QUANTUM = COMMONS_BASE + '/quantum';
  var COMMONS_THREEBODY = COMMONS_BASE + '/threebody';
  var COMMONS_LIQUID = COMMONS_BASE + '/liquid';
  var COMMONS_TREESITTER = COMMONS_BASE + '/treesitter';
  var BLOG_CORPUS_URL = 'https://blog.openie.dev/live/blog-corpus.json';
  var VERIFICATION_URL = 'https://blog.openie.dev/verification/';
  var ED25519_PUBKEY = '1fa743eb5abeae11d37f11d17c19b2744e3213fa0ba7ae69f624d8a3e5214110';
  var BLUEPRINT_PACK = ${JSON.stringify(blueprintPack)};
  var AAC_CONCEPTS = ${JSON.stringify(aacConcepts)};

  var REPLICATION_KITS = [
    {
      id: 'deterministic-null',
      title: 'Deterministic Null (Shape D Zero-Model Control Arm)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/deterministic-null',
      runner_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/main/replicate',
      paper_url: 'https://research.openie.dev/papers/deterministic-null/',
      chronicle_url: 'https://blog.openie.dev/posts/deterministic-null/',
      hardware_requirements: 'Commodity Linux or macOS (zero special hardware)',
      scope: 'Reproduces bit-identical BLAKE3 digests across Rust, C++20, Go, Julia, and Python Shape D N0/N1 implementations, checks OpenTimestamps and drand rounds 6663734/6664089 receipts, and evaluates 4,030 Track-A/Track-B instances plus 6 SWE-bench Verified repositories.'
    },
    {
      id: 'ai-reads-human',
      title: 'Text-vs-Binary Agent Wire Parsing (ai-reads-human)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/main/replicate',
      runner_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/main/replicate',
      paper_url: 'https://research.openie.dev/papers/ai-reads-human/',
      chronicle_url: 'https://blog.openie.dev/posts/ai-reads-human/',
      hardware_requirements: 'Commodity x86_64 or ARM64 Linux/macOS',
      scope: 'Reproduces 20,000-record UTF-8 JSON/Markdown vs typed binary WAI1, Protobuf, FlatBuffers, CapnProto, and simdjson parse + 5-tokenizer benchmarks, including the 109/170 shared-host IOReport drift rejection logs.'
    },
    {
      id: 'satb-harness',
      title: 'Satiation Benchmark (SATB) & Non-Mixing Provenance Harness',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/main/replicate',
      runner_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/main/replicate',
      paper_url: 'https://research.openie.dev/papers/satb-harness/',
      chronicle_url: 'https://blog.openie.dev/posts/satb-harness/',
      hardware_requirements: 'Commodity x86_64 or ARM64 (Rust toolchain)',
      scope: 'Re-runs the 12/12 C1-C12 deterministic replay checks, 280x280 provenance-lattice non-mixing suite, Clopper-Pearson confidence bounds, and Kepler CPU-proportional attribution error checks (32.59%-89.88%).'
    },
    {
      id: 'littlebit-joule',
      title: 'Sub-Bit SVD + Walsh-Hadamard Decompression Impedance Benchmark (Shot #2 & Shot #6)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/cb5b6410ebd460f677ba7f57119b96554ab876c3/kits/littlebit-joule',
      runner_url: 'https://github.com/openIE-dev/openie-research-experiments/blob/cb5b6410ebd460f677ba7f57119b96554ab876c3/kits/littlebit-joule/run_kit.sh',
      observatory_url: 'https://research.openie.dev/living/compiled-agency/#ca-sim-01',
      paper_url: 'https://research.openie.dev/papers/lut-adapt/',
      chronicle_url: 'https://blog.openie.dev/posts/from-ephemeral-inference-to-compiled-agency/',
      hardware_requirements: 'Standard Linux/macOS C + Python (optional TI INA260/INA3221 sysfs shunts or Linux RAPL)',
      scope: 'Reproduces the 14-point bitwidth_curve (0.0000 bpw 4 KiB Deterministic Null LUT at 96.33% through 0.1517 bpw r=22 packed integer vs naive FP32 unpack to 8.00 bpw INT8) with Shot #6 KV260 INA260 (81.86x unpack penalty vs 4.13x gross / 5.15x net packed-int gain) and Jetson AGX Thor INA3221 (19.08x penalty vs 7.95x gain) measured_j receipts.'
    },
    {
      id: 'waios-mosaic-cascade',
      title: '6-Fabric / 10-Lane waiOS 256x128 Invariance & 75-Cell 4-Stage Cascade Kit (Shots #3, #5 & #6)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/cb5b6410ebd460f677ba7f57119b96554ab876c3/kits/waios-mosaic-cascade',
      runner_url: 'https://github.com/openIE-dev/openie-research-experiments/blob/cb5b6410ebd460f677ba7f57119b96554ab876c3/kits/waios-mosaic-cascade/run_kit.sh',
      observatory_url: 'https://research.openie.dev/living/compiled-agency/#ca-sim-02',
      paper_url: 'https://research.openie.dev/papers/lut-adapt/',
      chronicle_url: 'https://blog.openie.dev/posts/from-ephemeral-inference-to-compiled-agency/',
      hardware_requirements: 'Standard Linux/macOS pthreads C + Python (optional Vulkan GPU, Wasm, Icarus Verilog, qemu-riscv32, or TI INA260/INA3221/RAPL)',
      scope: 'Verifies 10-lane / 6-fabric waiOS 256x128 BLAKE3 == a541323b... across x86_64/ARMv9/Cortex-A53 CPU, Radeon 8060S gpu_vulkan_compute SPIR-V, hetero_cpu_gpu_split (0/20 cut disagreements), 1,041 B wasm32_simd128, 16x parallel Icarus Verilog RTL (0 multipliers, 2,048 cycles), and 1,444 B #![no_std] rv32imac_baremetal_mcu_elf in qemu-riscv32 (0 FPU ops), plus w[77,0] tamper -> 4ac7c4fb... halt and the 75-cell 4-stage cascade (26.58x KV260 INA260 & 16.26x Thor INA3221 measured_j).'
    },
    {
      id: 'deterministic-null-suite',
      title: '5-Arm Classical Automation Control Suite & External Adapter Harness (Shot #1)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/cb5b6410ebd460f677ba7f57119b96554ab876c3/kits/deterministic-null-suite',
      runner_url: 'https://github.com/openIE-dev/openie-research-experiments/blob/cb5b6410ebd460f677ba7f57119b96554ab876c3/kits/deterministic-null-suite/run_kit.sh',
      observatory_url: 'https://research.openie.dev/living/compiled-agency/#ca-sim-03',
      paper_url: 'https://research.openie.dev/papers/deterministic-null/',
      chronicle_url: 'https://blog.openie.dev/posts/from-ephemeral-inference-to-compiled-agency/',
      hardware_requirements: 'Standard Linux/macOS Python + C (optional --candidate-cmd or --openai-compatible-url)',
      scope: 'Runs all 5 classical control arms (arm1_lookup_table, arm2_if_else_guards [0.20 uJ KV260 / 0.037 uJ Thor], arm3_bounded_for_loop, arm4_decision_tree [0.37 uJ KV260 / 0.175 uJ Thor], arm5_compiled_solver_rules + shape_d_classical_best [85.80% @ 28.28 uJ KV260 F6 PASS / 13.34 uJ Thor F6 PASS]) vs candidate_dense_mlp_int16 (62.60%, +12.80 pp on open_compositional_patch_triage).'
    },
    {
      id: 'spec-fidelity-barrier',
      title: 'Spec-Fidelity Barrier (Context-Isolated Specs, Mutant/Vacuity Gates & Constrained Decoding)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/main/kits/spec-fidelity-barrier',
      runner_url: 'https://github.com/openIE-dev/openie-research-experiments/blob/main/kits/spec-fidelity-barrier/run_kit.sh',
      paper_url: 'https://research.openie.dev/standards/#layer-3-spec-fidelity',
      chronicle_url: 'https://blog.openie.dev/verification/',
      hardware_requirements: 'Commodity Linux or macOS Python + Rust',
      scope: 'Verifies Goodhart-resistant commit-gate hygiene: context-isolated spec bundles (Spec orthogonal to Impl), non-vacuity satisfiability checks, behavioral mutant kill gates blocking lookup-table clones, and in-loop grammar-constrained decoding (llguidance / Outlines).'
    },
    {
      id: 'standards-bridge',
      title: 'Drop-In Apache-2.0 Standards Bridge (Wasmtime, MLIR/CIRCT, OpenTelemetry Joule Conventions & COSE_Sign1)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/main/kits/standards-bridge',
      runner_url: 'https://github.com/openIE-dev/openie-research-experiments/blob/main/kits/standards-bridge/run_kit.sh',
      paper_url: 'https://research.openie.dev/standards/',
      chronicle_url: 'https://blog.openie.dev/verification/',
      hardware_requirements: 'Commodity Linux or macOS (optional Wasmtime, CIRCT, RAPL/INA260)',
      scope: 'Demonstrates zero-lock-in adoption via Wasmtime + WASI sandboxed skill routines, orthogonal OpenTelemetry joule semantic conventions (measured_j / reported_j / est_j), IETF RFC 9052 COSE_Sign1 + FlatBuffers Ed25519+BLAKE3 receipts, and LLVM MLIR/CIRCT hardware lowering.'
    },
    {
      id: 'scholar-jouledb-price-per-distinction',
      title: 'Commons Scholar v90 × JouleDB v0.38.0 Morphic Claim Basins & Price-Per-Distinction COSE_Sign1 Receipts (Kit #10 @ 8a05945)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/main/kits/scholar-jouledb-price-per-distinction',
      runner_url: 'https://github.com/openIE-dev/openie-research-experiments/blob/main/kits/scholar-jouledb-price-per-distinction/run_kit.sh',
      observatory_url: 'https://scholar.askdavidc.ai/quantum',
      paper_url: 'https://research.openie.dev/papers/software-automation-pipelines/',
      chronicle_url: 'https://blog.openie.dev/verification/',
      hardware_requirements: 'Standard Linux or macOS Rust/Python (optional Linux powercap RAPL)',
      scope: 'Verifies 10,240-bit 5-axis role-orthogonal morphic claim basins (74.90 uJ/distinction Linux RAPL reported_j, 13.30x faster & 12.89x lower reported_j than BM25 + 384-d FP32 at N=2,048, +61.18 sigma joint separability, 128/128 non_arbiter contradiction survival, 37.29x memory compression) and 579 B IETF RFC 9052 COSE_Sign1 scholar-jouledb-ppd/1 cross-repo signatures across JouleDB v0.38.0 (@ 397e2d0: 124 MCP tools, 51-format universal binary CAS, RoaringBitmap32 20.62x faster, DBSP_JOIN_SYNC, 1.50x TPC-H SF=1 geomean w/ 8 wins, 8/8 PG18 OLTP sweep) and Commons Scholar v90 / v0.64.0 (@ 31a7ca7: 75 MCP tools, 13 v0.64.0 zero-dep SDKs, /quantum + /standards + /substrate + /silicon).'
    },
    {
      id: 'liquid-silicon',
      title: 'Phases 1–9 Liquid Silicon (@ db58d86): 46,918-MOSFET Post-Layout SkyWater 130nm SPICE, 5 Vendors, Dual-FPGA, 2^32 SMT & 20 Lean / 6 Kani Proofs (Kit #11)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/hardware-invariance',
      runner_url: 'https://research.openie.dev/replication/#liquid-silicon',
      observatory_url: 'https://research.openie.dev/liquid-silicon/',
      paper_url: 'https://research.openie.dev/papers/liquid-silicon/',
      chronicle_url: 'https://blog.openie.dev/posts/liquid-silicon-virtual-foundry-and-eleven-isa-invariance/',
      hardware_requirements: 'Commodity Linux or macOS Rust toolchain (optional ngspice 47 + SkyWater 130nm PDK, Artix-7/iCE40 FPGA, Bitwuzla/Z3, Jetson AGX Thor TI INA238, or QCM6490)',
      scope: 'Verifies Phases 1–9 Liquid Silicon (@ db58d86): 80-step SkyWater 130nm GDSII wafer photomask (4.95 MB, DRC/LVS = 0) + Phase-9 46,918-MOSFET post-layout GDSII + OpenRCX SPEF (2,296 RC nets) ngspice 47 KLU sign-off at 100 MHz / 1.8 V (/data/liquid_post_layout_gdsii_spef_spice.json: 0 forbidden-zone violations, 43 pJ/vec, bit-exact to Rust BLAKE3 498eb273...), 5 silicon vendors (+ Intel Xeon x86_64 + Radeon Pro Vega 64 Metal & cross-ISA mesh to Thor, QCM6490 Hexagon v68 HVX + QNN HTP V68 14.90x speedup), Bonsai-1.7B-Q1_0 English-to-SLS compile (337 ns/query M3 Ultra, 1,259 ns/query Thor), dual 0-DSP FPGAs, 2^32 Bitwuzla+Z3 SMT (5.582 J Thor TI INA238 measured_j), Wasm32 QF_BV + Xylo CUBA-LIF parity, and 20 Lean 4.36.0 theorems + 6 Kani 0.68.0 harnesses (/data/liquid_kani6_lean20_formal_summary.json).'
    },
    {
      id: 'post-posix-sls',
      title: 'Post-POSIX Zero-Copy Single-Level Store, JouCOW Arena & Cinder Reserve Gate (Kit #12)',
      license: 'Apache-2.0',
      repo_url: 'https://research.openie.dev/replication/#post-posix-sls',
      runner_url: 'https://research.openie.dev/replication/#post-posix-sls',
      observatory_url: 'https://research.openie.dev/hardware-constellation/',
      paper_url: 'https://research.openie.dev/papers/post-posix-single-level-store/',
      chronicle_url: 'https://blog.openie.dev/posts/quad-stack-sel4-hil-kulisch-and-six-kernel-extraction/',
      hardware_requirements: 'Commodity Linux or macOS Rust toolchain',
      scope: 'Benchmarks 2.92 ns WAIOS-SLS-ZC1 zero-copy typed Single-Level Store views against POSIX deserialization, O(1) JouCOW generation rollback, rwMapCount == 0 passive capability checks, and prospective Cinder reserve refusal.'
    },
    {
      id: 'numeric-regime-r8',
      title: 'Four-Regime Numeric Discipline, Exact Rational Attention-R8 & 4,352-Bit Kulisch Ledger (Kit #13)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/hardware-invariance',
      runner_url: 'https://research.openie.dev/replication/#numeric-regime-r8',
      observatory_url: 'https://research.openie.dev/hardware-constellation/',
      paper_url: 'https://research.openie.dev/papers/numeric-regime-reconciliation/',
      chronicle_url: 'https://blog.openie.dev/posts/liquid-silicon-virtual-foundry-and-eleven-isa-invariance/',
      hardware_requirements: 'Commodity Linux or macOS Rust toolchain (optional QEMU s390x)',
      scope: 'Reproduces s390x FMA/NaN canonicalization to 0-bit IEEE 754 parity, M = 4,096 x 4,096 packed-ternary LUT vs FPU cache crossover (2.75x), 14-fabric exact Q16.16 rational Attention-R8, and 4,352-bit Kulisch exact 10^20 + 1 - 10^20 = 1 conservation.'
    },
    {
      id: 'sel4-hil-h62',
      title: 'Horizon H65 (@ db58d86) 43-PD seL4 Zero-Write HIL Consensus, 3-Graph DMA-BUF QnnMem & Alif E7 10-Stage Vela + DWMAC4 TSN (Kit #14)',
      license: 'Apache-2.0',
      repo_url: 'https://research.openie.dev/replication/#sel4-hil-h62',
      runner_url: 'https://research.openie.dev/replication/#sel4-hil-h62',
      observatory_url: 'https://research.openie.dev/hardware-constellation/#sel4-hil',
      paper_url: 'https://research.openie.dev/papers/sel4-heterogeneous-hil-consensus/',
      chronicle_url: 'https://blog.openie.dev/posts/quad-stack-sel4-hil-kulisch-and-six-kernel-extraction/',
      hardware_requirements: 'Commodity Linux/macOS verifier (optional Qualcomm QCM6490 & Alif Ensemble DK-E7 boards)',
      scope: 'Audits Horizon H65 (@ db58d86) 43-PD + 3-VM seL4 Microkit 2.1.0 hypervisor (zero-RW passive MCS gates with rwMapCount == 0), QCM6490 FastRPC DMA-BUF QnnMem (fd=6) 3-graph shared QnnContext + QNN HTP V68 4x128B tile engine (14.90x speedup) + Adreno 643 Wave-128 coop scan (0x88CD), Alif DK-E7 AES-128 OSPI0 XIP + 10-stage Vela + Synopsys DWMAC4 IEEE 802.1Qbv TSN & 0 ns PPS0 trigger (0x88CE) atop 40 ns PTP servo, JOUARENA Slot Q closure, and 189 WaiosProofs Lean 4.36.0 theorems.'
    },
    {
      id: 'isa-invariance-11',
      title: 'Eleven-ISA Big/Little-Endian & 32/64-Bit Cryptographic Invariance Matrix (Kit #15)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/hardware-invariance',
      runner_url: 'https://research.openie.dev/replication/#isa-invariance-11',
      observatory_url: 'https://research.openie.dev/hardware-constellation/',
      paper_url: 'https://research.openie.dev/papers/isa-agnostic-computing/',
      chronicle_url: 'https://blog.openie.dev/posts/liquid-silicon-virtual-foundry-and-eleven-isa-invariance/',
      hardware_requirements: 'Linux/macOS Rust cross-targets + QEMU user/system emulators for 11 CPU ISAs',
      scope: 'Verifies 0-bit BLAKE3 digest identity across x86_64, aarch64, armv7, thumbv7em, thumbv8m.main, riscv64gc, riscv32imac, loongarch64, powerpc64, s390x, and mips64 across all 759 hardware-invariance workspace tests.'
    },
    {
      id: 'rust-lean-six-kernel',
      title: 'Zero-Axiom Charon/Aeneas Rust-to-Lean Extraction & Bubblewrap Six-Kernel Replay: 189 WaiosProofs + 20 Silicon + 6 UCB Kernels (Kit #16)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/hardware-invariance',
      runner_url: 'https://research.openie.dev/replication/#rust-lean-six-kernel',
      observatory_url: 'https://research.openie.dev/hardware-constellation/#proof-pipeline',
      paper_url: 'https://research.openie.dev/papers/rust-to-lean-six-kernel-extraction/',
      chronicle_url: 'https://blog.openie.dev/posts/quad-stack-sel4-hil-kulisch-and-six-kernel-extraction/',
      hardware_requirements: 'Linux with bubblewrap + Lean 4.36.0 + Charon 0.1.174 + Aeneas + 6 independent kernels',
      scope: 'Re-runs Charon/Aeneas #![no_std] Rust functional extraction, sat/unsat non-vacuity checks, and 6/6 independent kernel proof replay (Lean C++, lean4lean, nanoda_bin, leanchecker, con-leche, con-ron) across 189 Horizon H65 WaiosProofs theorems (@ db58d86), 20 Liquid Silicon Phase-9 Lean 4.36.0 theorems (+ 6 Kani 0.68.0 harnesses), 6 ucb-hourglass extracted Cleanroom kernels, and the N=64 MDL proof (/data/basis-optimality.lean) with 0 sorry and 0 custom axioms.'
    },
    {
      id: 'ucb-n64-lux-gate',
      title: 'Universal Coding Basis v1.2.0 (@ 478b769, 17 Crates, 286 Grammars): ucb-hourglass, WebGPU WGSL, JouleDB v0.36.0, Scholar v86 & Lux Gate (Kit #17)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/universal-coding-basis',
      runner_url: 'https://research.openie.dev/replication/#ucb-n64-lux-gate',
      observatory_url: 'https://research.openie.dev/constellation/#constellation-n64-basis',
      paper_url: 'https://research.openie.dev/papers/universal-coding-basis/',
      chronicle_url: 'https://blog.openie.dev/posts/gate-level-liquid-silicon-kv-teleportation-h63-and-n64-lux/',
      hardware_requirements: 'Commodity Linux or macOS Rust toolchain',
      scope: 'Verifies Universal Coding Basis v1.2.0 (@ 478b769, 17 crates, 286 Tree-sitter grammars at 0 semantic generator residuals): 64 orthogonal CS generators (u64 bitmask = 0xffffffffffffffff across 24 molecules, Lean 4.36.0 global MDL minimum = 17,920 bits), ucb-hourglass closing all 4 Cleanroom GAP classes (EXTRACT, GPUREAL, FFI, PARTITION), 5th native WebGPU WGSL target (80/80 vectors + W-GRP-1..3), 400/400 cleanroom/spec v1 parity, 512/512 (100%) Spec != Impl AST mutant kill, 12/12 zero-LLM CoW SWE-sweep repairs, and Lux ~309 us/screen W3C DTCG / WCAG 2.2 / A2UI 1.0 gate.'
    },
    {
      id: 'residual-fabric-tco-falsifier',
      title: 'Kepler Corpus-Invariance, Workload Break-Even, ucb-fabric R1–R5 & Priority-9 FormJEPA 12.226 J Fabric-Schedule Falsifiers (Kit #18)',
      license: 'Apache-2.0',
      repo_url: 'https://research.openie.dev/replication/#residual-fabric-tco-falsifier',
      runner_url: 'https://research.openie.dev/data/formjepa_schedule_bench.rs',
      observatory_url: 'https://research.openie.dev/automation-pipelines/#tco-break-even',
      tutorial_url: 'https://research.openie.dev/tutorials/?lab=lab-18-formjepa-fabric-schedule',
      receipt_thor_url: 'https://research.openie.dev/data/formjepa_fabric_schedule_thor_ina238.json',
      receipt_m3_url: 'https://research.openie.dev/data/formjepa_fabric_schedule_m3_ultra.json',
      paper_url: 'https://research.openie.dev/papers/residual-fabric-utilization/',
      chronicle_url: 'https://blog.openie.dev/posts/gate-level-liquid-silicon-kv-teleportation-h63-and-n64-lux/',
      hardware_requirements: 'Commodity Linux/macOS Rust & Node toolchain (optional Jetson AGX Thor TI INA238 / INA3221 shunt)',
      scope: 'Evaluates RFU-F1..RFU-F5 plus the live Priority-9 FormJEPA Fabric-Schedule Synthesis benchmark (rustc -C opt-level=3 formjepa_schedule_bench.rs && ./formjepa_schedule_bench; /data/formjepa_fabric_schedule_thor_ina238.json & /data/formjepa_fabric_schedule_m3_ultra.json; Lab #18): 0 false admissions, 12.226 J Jetson AGX Thor TI INA238 measured_j (5.83x faster / 5.71x lower measured_j vs LLM mutex-queue; 1.14x faster / 1.15x lower measured_j vs hand-tuned 2-pass sharded), UCB v1.2.0 ucb-fabric R1–R5 across 22 fabrics, 185->270->286->855->12,117 grammar progression, and 60-80% real-workload G0/G1 maintenance break-even M*.'
    },
    {
      id: 'brownfield-pr-coverage',
      title: 'Proposition E4 External Brownfield PR G0/G1 Coverage & Jetson Thor INA3221 Shunt Benchmark (Kit #19 @ fab4cf5)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/fab4cf5/kits/brownfield-pr-coverage',
      runner_url: 'https://research.openie.dev/replication/#brownfield-pr-coverage',
      paper_url: 'https://research.openie.dev/papers/ai-coding-market/',
      chronicle_url: 'https://blog.openie.dev/verification/',
      hardware_requirements: 'Commodity Linux/macOS git + test toolchains (optional Jetson AGX Thor TI INA3221 rail shunt)',
      scope: 'Evaluates Proposition E4 (@ fab4cf5, manifest SHA-256 a000a1ec...) across 32 public non-fork brownfield GitHub repositories and 384 live-worktree FAIL_TO_PASS merged PRs from N_raw = 4,432 (C_struct = 0, G2..G5 disabled): cold G0/G1 closes 3/384 = 0.78% (3/37 = 8.11% single-statement L0/L1; 0/347 multi-statement/multi-file), recording 6.671 J net dynamic Jetson Thor TI INA3221 VDD_CPU_SOC_MSS measured_j (TI INA238 carrier rail logged separately, 4.1% idle drift PASS) alongside unmetered Apple M5 Max.'
    },
    {
      id: 'post-structuring-and-e1-crossing',
      title: 'Paired Canonical Structuring (SAP-F10) & Multi-Gear Proposition E1/E3 Crossing (N* = 4) (Kit #20 @ 652b5b6)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/652b5b6/kits/post-structuring-and-e1-crossing',
      runner_url: 'https://research.openie.dev/replication/#post-structuring-and-e1-crossing',
      paper_url: 'https://research.openie.dev/papers/ai-coding-market/',
      chronicle_url: 'https://blog.openie.dev/verification/',
      hardware_requirements: 'Commodity Linux/macOS git + test toolchains (optional Jetson AGX Thor TI INA238/INA3221 rail shunt)',
      scope: 'Evaluates N = 70 paired FAIL_TO_PASS merged PRs across 8 public brownfield repos (@ 652b5b6, C_struct = 0.266 J gross VIN measured_j logged separately, raising deterministic G0/G1 closure 8.0x from 1/70 = 1.43% to 8/70 = 11.43%, McNemar p = 0.015625) and M = 125 Zipf(0.85) arrivals on Jetson AGX Thor crossing permanently below pure generation at N* = 4 (662.09 J vs 3,657.42 J gross VIN measured_j per closed task).'
    },
    {
      id: 'formulaic-dreaming-mastery',
      title: 'Six-Tier Formulaic Mastery & Physical-AI Code + Simulation Dreaming (Kit #21 @ 652b5b6)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/652b5b6/kits/formulaic-dreaming-mastery',
      runner_url: 'https://research.openie.dev/replication/#formulaic-dreaming-mastery',
      tutorial_url: 'https://research.openie.dev/tutorials/?lab=lab-19-formulaic-dreaming-lut',
      paper_url: 'https://research.openie.dev/papers/formulaic-mastery-dreaming/',
      chronicle_url: 'https://blog.openie.dev/verification/',
      hardware_requirements: 'Commodity Linux/macOS C99/Python (optional Jetson AGX Thor TI INA238 VIN + TI INA3221 rail shunt)',
      scope: 'Audits the 6-tier hierarchy LLM < World Model < Formula < Compute < Searchable World < LUT across 32 obstacle-straddling 2-DOF manipulator tasks and 8 200-step Hamiltonian probes on Jetson AGX Thor (measured_j) and Apple M5 Max (unmetered) alongside Cleanroom (/physical/ verified Robot Mind + ?power=dreaming + flowRS Gate EU 2023/1230): 374 B symbolic formula cuts drift 205.0x (38.806% -> 0.189%), replays bit-identically in Q32.32 (d8dd7d3813f887d4), dreams 172.77x more worlds/J than World Model, and tabulates into a 65,536-cell O(1) LUT at 0.982 ns / 28.98 nJ VIN measured_j.'
    },
    {
      id: 'ucb-v1-2-cospan-fabric-post-layout-spice',
      title: 'UCB v1.2.0 (@ 478b769) Cospan + Fabric R1–R5 + N=64 MDL Proof & Phase-9 46,918-MOSFET Post-Layout SPICE (@ db58d86) (Kit #22)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/universal-coding-basis',
      runner_url: 'https://research.openie.dev/replication/#ucb-v1-2-cospan-fabric-post-layout-spice',
      observatory_url: 'https://research.openie.dev/liquid-silicon/',
      tutorial_url: 'https://research.openie.dev/tutorials/?lab=lab-20-ucb-cospan-fabric-mdl',
      paper_url: 'https://research.openie.dev/papers/universal-coding-basis/',
      chronicle_url: 'https://blog.openie.dev/verification/',
      hardware_requirements: 'Commodity Linux/macOS Rust + Lean 4.36.0 + optional Kani 0.68.0 & ngspice 47',
      scope: 'Verifies UCB v1.2.0 (@ 478b769, 17 crates, 286 grammars): ucb-cospan (/data/cospan-v1-1-benchmarks.json: Mars lbf*s/N*s, Ariane 5 i16, WIT, Vest, JouleContract v0.8.0, AP2 SD-JWT, x402 v2), ucb-fabric R1–R5 (/data/fabric-v1-2-benchmarks.json: 22 fabrics, <16 ms edit-time LSP, R1 1 kHz WCET proposer refusal, 9.17 nJ G0 & 59.84 uJ/act 3-ISA ELF64 Thor INA3221 measured_j), Lean 4.36.0 + Kani N=64 global MDL proof (/data/basis-optimality.lean: 17,920 bits), and hardware-invariance @ db58d86 Phase-9 46,918-MOSFET SkyWater 130nm post-layout GDSII + OpenRCX SPEF ngspice 47 KLU sign-off (/data/liquid_post_layout_gdsii_spef_spice.json: bit-exact BLAKE3 498eb273..., 43 pJ/vec).'
    },
    {
      id: 'ucb-v1-5-standards-substrate-silicon',
      title: 'UCB v1.5.0 (@ 1531882, 20 #![no_std] Crates): JCR-1 Det-CBOR (7/7), 24/24 Open Standards, fpos + VAULT16 64 KB SRAM & 9/9 Zero-Bit Liquid Silicon (Kit #23)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/universal-coding-basis',
      runner_url: 'https://research.openie.dev/replication/#ucb-v1-5-standards-substrate-silicon',
      observatory_url: 'https://scholar.askdavidc.ai/standards',
      tutorial_url: 'https://research.openie.dev/tutorials/?lab=lab-21-ucb-v1-5-standards-silicon',
      paper_url: 'https://research.openie.dev/papers/universal-coding-basis/',
      chronicle_url: 'https://blog.openie.dev/verification/',
      hardware_requirements: 'Commodity Linux/macOS Rust toolchain (cargo test --workspace && cargo run -p ucb-cli -- verify)',
      scope: 'Verifies UCB v1.5.0 (@ 1531882, 20 #![no_std] #![forbid(unsafe_code)] crates; /data/ucb-v1-5-manifest.json): ucb-standards v1.3.0 (/data/open-standards-v1-3-conformance.json BLAKE3 1a9bd0c9... & /data/jcr1-det-cbor-vectors.jsonl: 7/7 JCR-1 det-CBOR vectors w/ BLAKE3 64e77a1b... + 6 adversarial refusals & 2,053.49x Pure-Python YAML vs 280.4 nJ Binary Apple M5 Max L3 reported_j), ucb-substrate v1.4.0 (/data/substrate-v1-4-conformance.json BLAKE3 f0b76975... & /data/open-standards-24-matrix.jsonl: 24/24 conformant Open Standards, 11/11 JouleTable 3-seam host bindings, JouleHook compress/1 refusing cd/export/source/heredoc shell-state mutations), and ucb-silicon v1.5.0 (/data/silicon-v1-5-conformance.json BLAKE3 2393a739... & /data/liquid-silicon-9-targets.jsonl: fpos UEFI+seL4 HardwareGraph + fpos-derive RO FICR guard, VAULT16 65,536 B Watch SRAM across 14 banks = 7,168 LUT6s + 4 KB N64 + 4 KB stack w/ (72,64) SECDED + 0x3C apoptosis trap, and 9/9 zero-bit Liquid Silicon targets keeping measured_j != reported_j != est_j != unmetered strictly un-summed).'
    },
    {
      id: 'ucb-v1-6-quantum-spice-landauer',
      title: 'UCB v1.6.0 (@ 09e0b85, 21 #![no_std] Crates, 302 Grammars): wai-quantum LRAT (d=3,6) & QIR PPM, 46,918-MOSFET SPICE + 5-Vendor f=2 BFT, 64-Bit QF_BV Needle-Trojan Miter & Landauer 8-Stratum Bonding (Kit #24)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/universal-coding-basis',
      runner_url: 'https://research.openie.dev/replication/#ucb-v1-6-quantum-spice-landauer',
      observatory_url: 'https://scholar.askdavidc.ai/quantum',
      tutorial_url: 'https://research.openie.dev/tutorials/?lab=lab-22-ucb-v1-6-quantum-landauer-bonding',
      paper_url: 'https://research.openie.dev/papers/universal-coding-basis/',
      chronicle_url: 'https://blog.openie.dev/verification/',
      hardware_requirements: 'Commodity Linux/macOS Rust toolchain (cargo test --workspace && cargo run -p ucb-cli -- verify)',
      scope: 'Verifies UCB v1.6.0 (@ 09e0b85, 21 #![no_std] #![forbid(unsafe_code)] crates, 302 measured grammars w/ 0 SemanticGenerator residuals, 24/24 Open Standards; /data/ucb-v1-6-manifest.json SHA-256 4a79e08c..., BLAKE3 fa72ded8...): ucb-quantum (/data/quantum-v1-6-conformance.json BLAKE3 cac4a361... & /data/quantum-qec-spice-16-grammars.jsonl BLAKE3 9224f95e...) checking wai-quantum DEM XOR parity normalization + #![no_std] RUP check_lrat across Rotated Surface [[9,1,3]] (surface:3/z/3, d=3, 24 detectors, 1,335 LRAT additions) and Bivariate Bicycle [[72,12,6]] (bb:72/z/6 & bb:72/x/6, d=6, 288 detectors, 4.7M/4.1M LRAT additions, cake_lpr verified) while refusing negative RAT hints, QIR F01 admitting 6 Pauli-product ops (mx, my, mxx, myy, mzz, mzy) while refusing Q700/Q704/Q706/Q707, 46,918-MOSFET post-layout SPICE + 5-vendor f=2 BFT quorum healing in 0 retries, exhaustive 64-bit QF_BV branch-miter recovering needle-Trojan witness x == 734_921_107 (0x2bcdf273) where 10,000 PRNG samples false-pass, SynSense Xylo SYNS65302 CUBA-LIF + 13B WAIOSHub 0x57dd0653..., joule-moq 2x egress window, MIH 13-table routing, 300 K Landauer multiples (Sky130 43 pJ/64b = 2.34e8x vs Thor G0 9.174 nJ/64b = 4.99e10x) + 8-stratum u64 bonding, E>=0.5 && F>=0.25 21-language selection, and Three-Body TBS-F6 TI SPRU011 (555 us / 217 us 64-pt FFT) + Periodic Stack (265/34/232).'
    },
    {
      id: 'ucb-v2-0-threebody-arrive-lstar',
      title: 'UCB v2.0.0 (@ 26f9f2a, 24 #![no_std] Crates, 350 Grammars): ucb-threebody Landauer v3 selected23, BondWord(u32) + ucb-arrive 270/270 Closure & Study #35 candidate L*_phi Wave-1 S1/S10/S11/S16/S21 (Kit #25)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/universal-coding-basis',
      runner_url: 'https://research.openie.dev/replication/#ucb-v2-0-threebody-arrive-lstar',
      observatory_url: 'https://scholar.askdavidc.ai/threebody',
      tutorial_url: 'https://research.openie.dev/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar',
      paper_url: 'https://research.openie.dev/papers/ideal-language-derivation/',
      chronicle_url: 'https://blog.openie.dev/verification/',
      hardware_requirements: 'Commodity Linux/macOS Rust toolchain (git checkout 26f9f2a && cargo test --workspace && cargo run -p ucb-cli -- verify)',
      scope: 'Verifies UCB v2.0.0 (@ 26f9f2a, 24 #![no_std] #![forbid(unsafe_code)] crates, 350 measured grammars w/ 0 SemanticGenerator residuals; /data/ucb-v2-0-manifest.json SHA-256 3b5d5377...): ucb-dreaming v1.7.0 (/data/dreaming-v1-7-conformance.json BLAKE3 40e1f2b9...), BondWord(u32) 256 B port-and-effect calculus + ucb-arrive v1.9.0 (/data/bonding-arrive-v1-9-conformance.json BLAKE3 6501f169...: 144/144 BOND-F3 bond mutants killed, 270/270 Constellation names closed, 144/144 Landed(m, L) 6-language round-trips, D410-D412 bb:144 Relay-BP quotient QEC), ucb-threebody v2.0.0 (/data/threebody-v2-0-conformance.json BLAKE3 9536eec2... & /data/landauer-v3-40.jsonl BLAKE3 71aeb3cd...: Fleming-Wallace geomean Landauer v3 selected23 promoting F# 2.67 / JS 3.26 / TS 3.74 & demoting Dart 4.48, Felleisen macro-expressibility kernel, TBS-F1..TBS-F6 over 265/34/232 Periodic Stack, perm-codes apm:128 d=6 + Pelagos + Weyl/OTOC/Glynn, D424 picture-dct/2, JouleDB SuRF), and Study #35 candidate L*_phi Wave-1 receipts (/data/lstar/manifest.json: 19 artifacts, 323 scored (U, O, R) deltas across 12,117 catalogued languages, retiring 131 as a universal headline in favor of Three Distinct Objects).'
    },
    {
      id: 'ucb-v2-2-liquid-liqb1-ncl',
      title: 'UCB v2.2.0 (@ 06e8d17, 26 Crates, 366 Grammars): ucb-liquid .liq & 64B LIQB1, Executable L*_phi -> C99, 47 Lean 4.36 Theorems, 37 DOIs & Clockless NCL TH22 (Kit #26)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/universal-coding-basis',
      runner_url: 'https://research.openie.dev/replication/#ucb-v2-2-liquid-liqb1-ncl',
      observatory_url: 'https://scholar.askdavidc.ai/liquid',
      tutorial_url: 'https://research.openie.dev/tutorials/?lab=lab-24-liquid-language-liqb1-ncl',
      paper_url: 'https://research.openie.dev/papers/liquid-language/',
      chronicle_url: 'https://blog.openie.dev/verification/',
      hardware_requirements: 'Commodity Linux/macOS Rust + Lean 4.36.0 toolchain',
      scope: 'Verifies UCB v2.2.0 (@ 06e8d17, 26 crates, 366 grammars) & Study #36 (/papers/liquid-language/, /data/liquid-language/manifest.json sha256 56a8fc61...): partition-invariant rank-5 formula Lambda* (Lean 4 L1..L8), 64B LIQB1 frames (0/32 collisions vs 11/32 BPE + int8 cosine), 1/N bitplanes (0.0% IEEE-754 spikes), clockless dual-rail NCL TH22 SystemVerilog (/data/liqb1-ncl-fluid-alu.sv), 37/37 verified DOIs, and 24/24 executable L*_phi -> C99 molecules (/data/lstar-executable-molecules.json).'
    },
    {
      id: 'ucb-v2-3-sensory-bci-computational-raid-h66',
      title: 'UCB v2.3.0 (@ 3514d91, 27 Crates): ucb-treesitter 6 C CST / 690 Productions, Study #37 @sense 7-Carrier BCI + ERN Veto, Study #38 Computational RAID Fp61/LCC across 10/10 Targets & Horizon H66 44-PD seL4 (Kit #27)',
      license: 'Apache-2.0',
      repo_url: 'https://github.com/openIE-dev/universal-coding-basis',
      runner_url: 'https://research.openie.dev/replication/#ucb-v2-3-sensory-bci-computational-raid-h66',
      observatory_url: 'https://scholar.askdavidc.ai/liquid',
      tutorial_url: 'https://research.openie.dev/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66',
      paper_url: 'https://research.openie.dev/papers/computational-raid-liquid-silicon/',
      chronicle_url: 'https://blog.openie.dev/verification/',
      hardware_requirements: 'Commodity Linux/macOS Rust + Lean 4.36.0 toolchain (optional Apple macmon / Linux powercap RAPL)',
      scope: 'Verifies UCB v2.3.0 (@ 3514d91, 27 #![forbid(unsafe_code)] crates; /data/ucb-v2-3-manifest.json SHA-256 701276ef..., BLAKE3 bf763292...): ucb-treesitter (/data/treesitter-cst-conformance.json: 6 C tree-sitter 0.26 CST grammars, 690 concrete named productions, 411 deduplicated census grammars), Study #37 & ucb-liquid v2.3 (/papers/sensory-channel-collapse-bci-intent/, /data/sensory-channels/manifest.json & /data/liquid-sensory-channels-conformance.json: 7x4 biophysical input atlas across all 28 cells / 34 modalities / 42 DOIs, Lean 4 L9-L10, @sense 32/32 vs 0/32 1D word & 120/120 vs 4/120 w/ 8/8 ERN veto), Study #38 & #![no_std] ucb-silicon::raid (/papers/computational-raid-liquid-silicon/, /data/liquid-raid/manifest.json & /data/computational-raid-conformance.json: live 3-vendor Apple M3 Ultra + AMD Zen 5 + Intel i9-13900H reported_j digests, Freivalds Fp61 catching 10k/10k forged ABFT attacks, LCC K=4/N=8 healing all 28 two-fault pairs, resolve_bft_quorum_5, 10/10 zero-bit Liquid Silicon targets), and Horizon H66 (@ 5b0bbc2: 44-PD seL4 O(1) EpochMux, 64-slot VirtIO TX reclaim, 7-board ARMv8-EL2/RISC-V64 boot parity, 5-cipher Sovereign CryptoProfile, 201 WaiosProofs theorems).'
    }
  ];

  function startStudioVoiceCall(input) {
    var allowedVoices = ['Aoede', 'Charon', 'Puck', 'Kore', 'Fenrir'];
    var rawVoice = input && input.voice ? String(input.voice).trim() : 'Aoede';
    var voice = allowedVoices.indexOf(rawVoice) !== -1 ? rawVoice : 'Aoede';
    var studyId = input && input.study_id ? String(input.study_id).trim() : '';
    if (studyId === 'from-ephemeral-inference-to-compiled-agency') studyId = 'agency';
    var prompt = input && input.prompt ? String(input.prompt).trim().slice(0, 500) : '';
    var detail = {
      studyId: studyId || undefined,
      voice: voice,
      prompt: prompt || undefined,
      autoStartCall: true
    };
    window.dispatchEvent(new CustomEvent('openie:live-open', { detail: detail }));
    return {
      status: 'dispatched',
      event: 'openie:live-open',
      engine: 'studio_s2s_24khz',
      voice: voice,
      study_id: studyId || null,
      prompt: prompt || null,
      auto_start_call: true,
      provenance_status: 'Signed Provenance · Self-Checked',
      studio_url: 'https://research.openie.dev/live/'
    };
  }

  function searchChronicle57(input) {
    var q = String((input && input.query) || '').toLowerCase().trim().slice(0, 240);
    var eraFilter = String((input && input.era) || 'all').toLowerCase().trim();
    var energyFilter = String((input && input.energy_class) || 'all').toLowerCase().trim();
    var limit = Math.max(1, Math.min(70, Number((input && input.limit) || 12)));
    var terms = q ? q.split(/[^a-z0-9_+.-]+/).filter(function (t) { return t.length > 1; }) : [];

    var loadPromise = window.__openieChronicle57Cache
      ? Promise.resolve(window.__openieChronicle57Cache)
      : fetch(BLOG_CORPUS_URL, { headers: { Accept: 'application/json' } })
          .then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.json();
          })
          .then(function (doc) {
            window.__openieChronicle57Cache = doc;
            return doc;
          });

    return loadPromise
      .then(function (doc) {
        var entries = (doc && doc.entries) || [];
        var scored = [];
        entries.forEach(function (e) {
          var slug = String(e.id || '').trim();
          var eraRaw = String(e.era || '');
          var eraNorm = eraRaw.indexOf('era-0') !== -1 || String(e.eraLabel || '').indexOf('Era 0') !== -1
            ? 'era0'
            : eraRaw.indexOf('era-1') !== -1 || String(e.eraLabel || '').indexOf('Era I ') !== -1
            ? 'era1'
            : 'era2';
          if (eraFilter !== 'all' && eraFilter !== eraNorm && eraRaw.toLowerCase().indexOf(eraFilter) === -1) return;
          if (energyFilter !== 'all' && String(e.energyClass || '').toLowerCase() !== energyFilter) return;

          var score = terms.length === 0 ? 1 : 0;
          if (terms.length > 0) {
            var hay = [
              slug,
              e.title || '',
              e.shortTitle || '',
              e.description || '',
              e.headlineMetric || '',
              e.primaryClaim || '',
              e.errataSummary || '',
              e.limitationsSummary || '',
              (e.tags || []).join(' ')
            ].join(' ').toLowerCase();
            if (slug.toLowerCase() === q) score += 20;
            if (hay.indexOf(q) !== -1) score += 8;
            terms.forEach(function (t) {
              if (slug.toLowerCase().indexOf(t) !== -1 || String(e.title || '').toLowerCase().indexOf(t) !== -1) score += 4;
              else if (hay.indexOf(t) !== -1) score += 1;
            });
          }
          if (score > 0) {
            var canonicalUrl = e.canonicalUrl || ('https://blog.openie.dev/posts/' + slug + '/');
            var caveats = [];
            if (e.errataSummary) caveats.push(String(e.errataSummary));
            if (e.limitationsSummary && caveats.indexOf(String(e.limitationsSummary)) === -1) {
              caveats.push(String(e.limitationsSummary));
            }
            scored.push({
              score: score,
              item: {
                id: slug,
                title: e.title,
                short_title: e.shortTitle || e.title,
                era: eraNorm,
                era_label: e.eraLabel || e.era,
                date: e.date || null,
                refreshed_date: e.refreshedDate || '2026-11-25',
                canonical_url: canonicalUrl,
                medium_import_url: 'https://blog.openie.dev/medium/' + slug + '/',
                energy_class: e.energyClass || 'unmetered',
                claim_tags: e.claimTags || [],
                headline_metric: e.headlineMetric || null,
                nov25_errata_and_caveats: caveats.join(' | ') || 'Signed Provenance · Self-Checked; not externally peer-reviewed.',
                addendum_url: e.addendumAnchor ? (canonicalUrl.replace(/#.*$/, '') + e.addendumAnchor) : null
              }
            });
          }
        });
        scored.sort(function (a, b) { return b.score - a.score; });
        return {
          query: q,
          source_url: BLOG_CORPUS_URL,
          syndication_hub_url: 'https://blog.openie.dev/syndication/',
          verification_url: VERIFICATION_URL,
          provenance_status: 'Signed Provenance · Self-Checked',
          orthogonality_rule: 'measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered',
          total_chronicle_entries: entries.length,
          matched_count: scored.length,
          results: scored.slice(0, limit).map(function (s) { return s.item; })
        };
      })
      .catch(function (err) {
        return {
          query: q,
          source_url: BLOG_CORPUS_URL,
          error: 'Could not fetch ' + BLOG_CORPUS_URL + ': ' + String((err && err.message) || err)
        };
      });
  }

  function getReplicationKits(input) {
    var kitFilter = input && input.kit_id ? String(input.kit_id).trim().toLowerCase() : 'all';
    var kits = kitFilter && kitFilter !== 'all'
      ? REPLICATION_KITS.filter(function (k) { return k.id === kitFilter; })
      : REPLICATION_KITS;
    return {
      provenance_status: 'Signed Provenance · Self-Checked',
      ed25519_public_key: ED25519_PUBKEY,
      verification_url: VERIFICATION_URL,
      independent_replication_url: VERIFICATION_URL + '#independent-replication',
      orthogonality_rule: 'measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered',
      one_command_runner: 'git clone https://github.com/openIE-dev/openie-research-experiments.git && cd openie-research-experiments && ./replicate/run_replication.sh && ./kits/deterministic-null-suite/run_kit.sh && ./kits/littlebit-joule/run_kit.sh && ./kits/waios-mosaic-cascade/run_kit.sh',
      replicate_tree_url: 'https://github.com/openIE-dev/openie-research-experiments/tree/main/replicate',
      latest_experiments_commit: '652b5b6',
      ucb_commit: '3514d91',
      ucb_version: '2.3.0',
      hardware_invariance_commit: '5b0bbc2',
      shot6_commit: '813eb9698ff179fd34d6877c5247bb2b9125ca86',
      compiled_agency_observatory_url: 'https://research.openie.dev/living/compiled-agency/',
      total_replication_kits: 27,
      kit_count: kits.length,
      kits: kits
    };
  }

  function getBlueprintArtifacts(input) {
    var slug = input && input.slug ? String(input.slug).trim().toLowerCase() : '';
    var includeRadio = !input || input.include_radio_wai !== false;
    var arts = BLUEPRINT_PACK.canonical_artifacts || [];
    if (slug) {
      arts = arts.filter(function (a) {
        return a.slug.toLowerCase() === slug || String(a.canonical_id || '').toLowerCase().indexOf(slug) !== -1 || a.title.toLowerCase().indexOf(slug) !== -1;
      });
    }
    return {
      blueprint_url: BLUEPRINT_PACK.url,
      schema: 'openie-artifact-v1',
      blueprint_artifact: BLUEPRINT_PACK.blueprint_artifact,
      summary_metrics: BLUEPRINT_PACK.summary_metrics,
      gate_thresholds: BLUEPRINT_PACK.gate_thresholds,
      tier1_languages: BLUEPRINT_PACK.tier1_languages,
      ecosystem_surfaces: BLUEPRINT_PACK.ecosystem_surfaces,
      canonical_artifacts: arts,
      radio_wai_receipts_url: 'https://research.openie.dev' + BLUEPRINT_PACK.wai_receipts_url,
      radio_wai_merkle_root_blake3: BLUEPRINT_PACK.wai_merkle_root_blake3,
      radio_wai_envelopes: includeRadio ? BLUEPRINT_PACK.radio_wai_envelopes : [],
      universal_agent_bus: {
        commons_mcp_url: COMMONS_MCP,
        commons_ask_url: COMMONS_ASK,
        commons_prior_art_url: COMMONS_PRIOR_ART,
        commons_hourglass_url: COMMONS_HOURGLASS,
        commons_standards_url: COMMONS_STANDARDS,
        commons_substrate_url: COMMONS_SUBSTRATE,
        commons_silicon_url: COMMONS_SILICON,
        commons_quantum_url: COMMONS_QUANTUM,
        commons_threebody_url: COMMONS_THREEBODY,
        commons_liquid_url: COMMONS_LIQUID,
        commons_treesitter_url: COMMONS_TREESITTER,
        scholar_version: 'v96 (v0.70.0 @ bb7c13d: 80 MCP tools, 55 discovery / 36 OA langs, /liquid + /watch + /truth-lock + /treesitter + /threebody + /quantum + /standards + /substrate + /silicon observatories, 478/478 CDP)',
        jouledb_version: 'v0.42.0 @ 0a37edb (140 MCP tools, 83-format universal binary CAS, DynamicPGM 736.34x, JMDL\\x01/JMJD\\x01 zero-scan CDC DBSP 10,045.9x lower write amp, 270.4 ms 1.32x SF=1 & 1.21x SF=10 TPC-H, 8/8 PG18.7 OLTP 23,206 TPS & 4.70x F_FULLFSYNC)',
        ucb_version: 'v2.3.0 @ 3514d91 (27 #![forbid(unsafe_code)] crates, 366 measured grammars w/ 0 SemanticGenerator residuals + ucb-treesitter 6 C CST / 690 productions / 411 census, 24/24 Open Standards, ucb-liquid v2.3 @sense 32/32 + 8/8 ERN + 64B LIQB1 + Lean L1..L10, ucb-silicon::raid Freivalds Fp61 + LCC K=4/N=8 + 10/10 zero-bit targets, executable L*_phi -> C99, 59 Lean 4.36 theorems)',
        mathground_version: 'v85.0.0 @ e6a67ec / 8be6222 (Phase LXXX HMI 10.9: 524 MCP tools + 8-tool --core, 1,080 pillars, 368 waves, 84 gates, 585 6-kernel Lean proofs)',
        wateringhole_version: 'v0.94.0 @ d765bfdf (Wave 78 z=51: 233 tools, 216 MCP, 108 apps, 103 OpenAPI paths)',
        ferrum_version: 'v70.0.0 @ 3e4613b1 (Wave 28: 572 checked MCP tools across 149/149 strict crates, 31 WGSL @compute Studio kernels)',
        waibrowser_version: 'v64.0.0 @ a7101fe (68/68 postures, 36-locale RTL, 208/208 WPT, 1,385/1,385 C1-C688)',
        psci_version: 'Wave 12 @ de75223 / 7bb0251 (Phases 133-136, 168 tools, 98 skills)',
        post_binary_version: 'v1.8.0 @ e17c106 (BitNet b1.58-2B-4T W1.58A8 + Q8_G64 0-ULP lm_head, P2.4 100k wgpu RNS-1024, Check #50)',
        three_body_tbs_f6: 'TI SPRU011 (555 us / 217 us 64-pt FFT) & Periodic Stack (265 primitives / 34 families / 232 gaps)',
        cleanroom_version: 'Cleanroom (/physical/ verified Robot Mind + ?power=dreaming + flowRS Gate EU 2023/1230)',
        liquid_silicon_version: 'Phases 1–9 @ db58d86 + Computational RAID v2.3.0 (46,918-MOSFET SPICE, 5 vendors, 10/10 zero-bit targets, 20 Lean / 6 Kani)',
        horizon_version: 'H66 @ 5b0bbc2 (44-PD seL4 O(1) EpochMux, 64-slot VirtIO TX, 7-board boot, 5 CryptoProfiles, 201 WaiosProofs)',
        primary_study_routes_count: 38,
        research_studies_count: 37,
        languages_total_count: 15,
        full_text_localized_pages_count: 353,
        localized_editions_count: 518,
        papers_count: 35,
        products_count: 2,
        guided_labs_count: 25,
        replication_kits_count: 27,
        primary_data_artifacts_count: 100,
        radio_broadcasts_count: 31,
        braille_transcripts_count: 72,
        tv_study_sets_count: 41,
        tv_films_count: 205,
        chronicle_entries_count: 70,
        research_agent_card: 'https://research.openie.dev/.well-known/agent-card.json',
        aac_skos_url: 'https://research.openie.dev/glossary/concepts.json',
        easy_read_guide_url: 'https://research.openie.dev/media/tv/accessibility/easy-read-index.html'
      }
    };
  }

  function lookupAacConcept(input) {
    var q = String((input && input.query) || '').toLowerCase().trim();
    if (!q) {
      return {
        source_url: 'https://research.openie.dev/glossary/concepts.json',
        license: 'CC0-1.0',
        wcag_conformance: 'WCAG 2.2 Level AA',
        concept_count: AAC_CONCEPTS.length,
        concepts: AAC_CONCEPTS
      };
    }
    var terms = q.split(/[^a-z0-9-]+/).filter(function (t) { return t.length > 1; });
    var scored = [];
    AAC_CONCEPTS.forEach(function (c) {
      var core = ((c.symbolHint && c.symbolHint.aacCoreWords) || []).join(' ');
      var hay = (c.id + ' ' + c.prefLabel + ' ' + c.plainDefinition + ' ' + (c.easyReadSentences || []).join(' ') + ' ' + core + ' ' + ((c.symbolHint && c.symbolHint.arasaacKeyword) || '')).toLowerCase();
      var score = 0;
      if (c.prefLabel.toLowerCase() === q || c.id.toLowerCase() === 'concept:' + q) score += 10;
      else if (c.prefLabel.toLowerCase().indexOf(q) !== -1) score += 6;
      terms.forEach(function (t) {
        if (c.prefLabel.toLowerCase().indexOf(t) !== -1) score += 3;
        else if (hay.indexOf(t) !== -1) score += 1;
      });
      if (score > 0) scored.push({ score: score, concept: c });
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    return {
      query: q,
      source_url: 'https://research.openie.dev/glossary/concepts.json',
      license: 'CC0-1.0',
      matched_count: scored.length,
      results: scored.map(function (s) { return s.concept; })
    };
  }

  function queryCommonsPriorArt(input) {
    var q = String((input && input.query) || '').trim().slice(0, 512);
    var mode = (input && input.mode === 'prior_art') ? 'prior_art' : 'ask';
    var top = Math.max(1, Math.min(25, Number((input && input.top) || 8)));
    var busMeta = {
      commons_url: COMMONS_BASE,
      commons_hourglass_url: COMMONS_HOURGLASS,
      commons_standards_url: COMMONS_STANDARDS,
      commons_substrate_url: COMMONS_SUBSTRATE,
      commons_silicon_url: COMMONS_SILICON,
      commons_quantum_url: COMMONS_QUANTUM,
      commons_threebody_url: COMMONS_THREEBODY,
      commons_liquid_url: COMMONS_LIQUID,
      commons_treesitter_url: COMMONS_TREESITTER,
      scholar_version: 'v96 (v0.70.0 @ bb7c13d: 80 MCP tools, 55 discovery / 36 OA langs, /liquid + /watch + /truth-lock + /treesitter + /threebody, 478/478 CDP)',
      jouledb_version: 'v0.42.0 @ 0a37edb (140 MCP tools, 83-format universal binary CAS, DynamicPGM 736.34x, zero-scan CDC DBSP 10,045.9x, 270.4 ms 1.32x SF=1 & 1.21x SF=10 TPC-H, 8/8 PG18.7 OLTP 23,206 TPS)',
      mcp_endpoint: COMMONS_MCP,
      rest_ask_endpoint: COMMONS_ASK,
      rest_prior_art_endpoint: COMMONS_PRIOR_ART,
      mcp_jsonrpc_example: {
        jsonrpc: '2.0',
        id: 1,
        method: 'tools/call',
        params: {
          name: mode === 'prior_art' ? 'commons_prior_art' : 'commons_ask',
          arguments: mode === 'prior_art' ? { query: q, n: top } : { query: q, top: top }
        }
      }
    };
    if (!q) {
      return Promise.resolve({ error: 'query is required', agent_bus: busMeta });
    }
    var targetUrl = mode === 'prior_art'
      ? (COMMONS_PRIOR_ART + '?q=' + encodeURIComponent(q) + '&n=' + top)
      : (COMMONS_ASK + '?q=' + encodeURIComponent(q) + '&top=' + top);
    return fetch(targetUrl, { headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        return {
          query: q,
          mode: mode,
          agent_bus: busMeta,
          commons_response: data
        };
      })
      .catch(function (err) {
        return {
          query: q,
          mode: mode,
          note: 'Cross-origin fetch restricted in this browser context; connect directly via MCP POST ' + COMMONS_MCP + ' or GET ' + targetUrl,
          error: String((err && err.message) || err),
          agent_bus: busMeta
        };
      });
  }

  if (window.openieResearchCatalog) {
    window.openieResearchCatalog.endpoints.blueprint = 'https://research.openie.dev/blueprint/';
    window.openieResearchCatalog.endpoints.aac_concepts_json = 'https://research.openie.dev/glossary/concepts.json';
    window.openieResearchCatalog.endpoints.radio_wai_receipts = 'https://research.openie.dev' + BLUEPRINT_PACK.wai_receipts_url;
    window.openieResearchCatalog.endpoints.commons_mcp = COMMONS_MCP;
    window.openieResearchCatalog.endpoints.commons_ask = COMMONS_ASK;
    window.openieResearchCatalog.endpoints.commons_prior_art = COMMONS_PRIOR_ART;
    window.openieResearchCatalog.endpoints.commons_hourglass = COMMONS_HOURGLASS;
    window.openieResearchCatalog.endpoints.commons_standards = COMMONS_STANDARDS;
    window.openieResearchCatalog.endpoints.commons_substrate = COMMONS_SUBSTRATE;
    window.openieResearchCatalog.endpoints.commons_silicon = COMMONS_SILICON;
    window.openieResearchCatalog.endpoints.commons_quantum = COMMONS_QUANTUM;
    window.openieResearchCatalog.endpoints.commons_threebody = COMMONS_THREEBODY;
    window.openieResearchCatalog.endpoints.commons_liquid = COMMONS_LIQUID;
    window.openieResearchCatalog.endpoints.commons_treesitter = COMMONS_TREESITTER;
    window.openieResearchCatalog.endpoints.lab_25_ucb_v2_3 = 'https://research.openie.dev/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66';
    window.openieResearchCatalog.endpoints.kit_27_ucb_v2_3 = 'https://research.openie.dev/replication/#ucb-v2-3-sensory-bci-computational-raid-h66';
    window.openieResearchCatalog.endpoints.lab_24_ucb_v2_2 = 'https://research.openie.dev/tutorials/?lab=lab-24-liquid-language-liqb1-ncl';
    window.openieResearchCatalog.endpoints.kit_26_ucb_v2_2 = 'https://research.openie.dev/replication/#ucb-v2-2-liquid-liqb1-ncl';
    window.openieResearchCatalog.endpoints.study_38_computational_raid = 'https://research.openie.dev/papers/computational-raid-liquid-silicon/';
    window.openieResearchCatalog.endpoints.study_37_sensory_bci = 'https://research.openie.dev/papers/sensory-channel-collapse-bci-intent/';
    window.openieResearchCatalog.endpoints.study_36_liquid_language = 'https://research.openie.dev/papers/liquid-language/';
    window.openieResearchCatalog.endpoints.ucb_v2_3_manifest = 'https://research.openie.dev/data/ucb-v2-3-manifest.json';
    window.openieResearchCatalog.endpoints.treesitter_cst_conformance = 'https://research.openie.dev/data/treesitter-cst-conformance.json';
    window.openieResearchCatalog.endpoints.liquid_sensory_channels_conformance = 'https://research.openie.dev/data/liquid-sensory-channels-conformance.json';
    window.openieResearchCatalog.endpoints.computational_raid_conformance = 'https://research.openie.dev/data/computational-raid-conformance.json';
    window.openieResearchCatalog.endpoints.sensory_channels_manifest = 'https://research.openie.dev/data/sensory-channels/manifest.json';
    window.openieResearchCatalog.endpoints.liquid_raid_manifest = 'https://research.openie.dev/data/liquid-raid/manifest.json';
    window.openieResearchCatalog.endpoints.lab_23_ucb_v2_0 = 'https://research.openie.dev/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar';
    window.openieResearchCatalog.endpoints.kit_25_ucb_v2_0 = 'https://research.openie.dev/replication/#ucb-v2-0-threebody-arrive-lstar';
    window.openieResearchCatalog.endpoints.study_35_ideal_language = 'https://research.openie.dev/papers/ideal-language-derivation/';
    window.openieResearchCatalog.endpoints.study_34_three_body_solution = 'https://research.openie.dev/papers/three-body-solution/';
    window.openieResearchCatalog.endpoints.ucb_v2_0_manifest = 'https://research.openie.dev/data/ucb-v2-0-manifest.json';
    window.openieResearchCatalog.endpoints.threebody_v2_0_conformance = 'https://research.openie.dev/data/threebody-v2-0-conformance.json';
    window.openieResearchCatalog.endpoints.bonding_arrive_v1_9_conformance = 'https://research.openie.dev/data/bonding-arrive-v1-9-conformance.json';
    window.openieResearchCatalog.endpoints.dreaming_v1_7_conformance = 'https://research.openie.dev/data/dreaming-v1-7-conformance.json';
    window.openieResearchCatalog.endpoints.landauer_v3_40 = 'https://research.openie.dev/data/landauer-v3-40.jsonl';
    window.openieResearchCatalog.endpoints.lstar_manifest = 'https://research.openie.dev/data/lstar/manifest.json';
    window.openieResearchCatalog.endpoints.lab_22_ucb_v1_6 = 'https://research.openie.dev/tutorials/?lab=lab-22-ucb-v1-6-quantum-landauer-bonding';
    window.openieResearchCatalog.endpoints.kit_24_ucb_v1_6 = 'https://research.openie.dev/replication/#ucb-v1-6-quantum-spice-landauer';
    window.openieResearchCatalog.endpoints.lab_21_ucb_v1_5 = 'https://research.openie.dev/tutorials/?lab=lab-21-ucb-v1-5-standards-silicon';
    window.openieResearchCatalog.endpoints.kit_23_ucb_v1_5 = 'https://research.openie.dev/replication/#ucb-v1-5-standards-substrate-silicon';
    window.openieResearchCatalog.endpoints.study_33_formulaic_mastery = 'https://research.openie.dev/papers/formulaic-mastery-dreaming/';
    window.openieResearchCatalog.endpoints.quantum_v1_6_conformance = 'https://research.openie.dev/data/quantum-v1-6-conformance.json';
    window.openieResearchCatalog.endpoints.quantum_qec_spice_16_grammars = 'https://research.openie.dev/data/quantum-qec-spice-16-grammars.jsonl';
    window.openieResearchCatalog.endpoints.ucb_v1_6_manifest = 'https://research.openie.dev/data/ucb-v1-6-manifest.json';
    window.openieResearchCatalog.endpoints.open_standards_v1_3_conformance = 'https://research.openie.dev/data/open-standards-v1-3-conformance.json';
    window.openieResearchCatalog.endpoints.substrate_v1_4_conformance = 'https://research.openie.dev/data/substrate-v1-4-conformance.json';
    window.openieResearchCatalog.endpoints.silicon_v1_5_conformance = 'https://research.openie.dev/data/silicon-v1-5-conformance.json';
    window.openieResearchCatalog.endpoints.open_standards_24_matrix = 'https://research.openie.dev/data/open-standards-24-matrix.jsonl';
    window.openieResearchCatalog.endpoints.jcr1_det_cbor_vectors = 'https://research.openie.dev/data/jcr1-det-cbor-vectors.jsonl';
    window.openieResearchCatalog.endpoints.liquid_silicon_9_targets = 'https://research.openie.dev/data/liquid-silicon-9-targets.jsonl';
    window.openieResearchCatalog.endpoints.ucb_v1_5_manifest = 'https://research.openie.dev/data/ucb-v1-5-manifest.json';
    window.openieResearchCatalog.endpoints.formjepa_fabric_schedule_thor = 'https://research.openie.dev/data/formjepa_fabric_schedule_thor_ina238.json';
    window.openieResearchCatalog.endpoints.formjepa_fabric_schedule_m3 = 'https://research.openie.dev/data/formjepa_fabric_schedule_m3_ultra.json';
    window.openieResearchCatalog.endpoints.formjepa_schedule_bench_rs = 'https://research.openie.dev/data/formjepa_schedule_bench.rs';
    window.openieResearchCatalog.endpoints.cospan_v1_1_benchmarks = 'https://research.openie.dev/data/cospan-v1-1-benchmarks.json';
    window.openieResearchCatalog.endpoints.fabric_v1_2_benchmarks = 'https://research.openie.dev/data/fabric-v1-2-benchmarks.json';
    window.openieResearchCatalog.endpoints.basis_optimality_lean = 'https://research.openie.dev/data/basis-optimality.lean';
    window.openieResearchCatalog.endpoints.basis_optimality_kani = 'https://research.openie.dev/data/basis-optimality-kani.rs';
    window.openieResearchCatalog.endpoints.constellation_expansion_ledger = 'https://research.openie.dev/data/constellation-expansion-ledger.jsonl';
    window.openieResearchCatalog.endpoints.liquid_post_layout_gdsii_spef_spice = 'https://research.openie.dev/data/liquid_post_layout_gdsii_spef_spice.json';
    window.openieResearchCatalog.endpoints.liquid_kani6_lean20_formal_summary = 'https://research.openie.dev/data/liquid_kani6_lean20_formal_summary.json';
    window.openieResearchCatalog.endpoints.chronicle_57_corpus = BLOG_CORPUS_URL;
    window.openieResearchCatalog.endpoints.chronicle_syndication_hub = 'https://blog.openie.dev/syndication/';
    window.openieResearchCatalog.endpoints.verification = VERIFICATION_URL;
    window.openieResearchCatalog.ed25519_public_key = ED25519_PUBKEY;
    window.openieResearchCatalog.blueprint = BLUEPRINT_PACK;
    window.openieResearchCatalog.aac_concepts = AAC_CONCEPTS;
    window.openieResearchCatalog.replication_kits = REPLICATION_KITS;
    window.openieResearchCatalog.getBlueprintArtifacts = getBlueprintArtifacts;
    window.openieResearchCatalog.lookupAacConcept = lookupAacConcept;
    window.openieResearchCatalog.queryCommonsPriorArt = queryCommonsPriorArt;
    window.openieResearchCatalog.startStudioVoiceCall = startStudioVoiceCall;
    window.openieResearchCatalog.searchChronicle57 = searchChronicle57;
    window.openieResearchCatalog.getReplicationKits = getReplicationKits;
  }

  if (!window.isSecureContext) return;
  var mc = document.modelContext || navigator.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return;
  if (window.__openieAgentBusWebmcpRegistered) return;
  window.__openieAgentBusWebmcpRegistered = true;

  var READ_ONLY = { readOnlyHint: true };
  var busTools = [
    {
      name: 'openie_get_blueprint_artifacts',
      title: 'Get Canonical Blueprint v1.0 Coverage, [G0-G12] Source Sheets & WAI1 Envelopes',
      description: 'Returns the OpenIE Planetary Research Media Blueprint v1.0 (/coverage.json), 41 [G0-G12] checkable source sheets (/sourcesheets/<slug>.json across 38 research study routes / 15 languages / 363 full-text / 518 localized pages / 41 TV study sets / 205 16:9 & 9:16 films), 31 WAI1 Merkle-signed Research Radio episodes (ep01..ep31 .wai envelopes + 24 kbps Opus streams incl. ep31-ucb-v2-3-sensory-bci-computational-raid-h66-jouledb-v0-42), 25 Guided Labs (/tutorials/ Lab #1..#25), 28 Replication Kits (/replication/ Kit #1..#28), 100+ primary /data/ conformance & telemetry artifacts, UCB v2.3.0 (@ 3514d91, 27 crates, 372 measured grammars / 411 census + ucb-treesitter 6 C CST / 690 productions, ucb-liquid v2.3 @sense, ucb-silicon::raid 10/10 targets & 24/24 Open Standards), Horizon H66 (@ 5b0bbc2, 44-PD seL4), T0/T1/T2/Sign voiced vs captioned vs text coverage, and WCAG 2.2 AA accessibility links. Read-only.',
      inputSchema: {
        type: 'object',
        properties: {
          slug: { type: 'string', maxLength: 120, description: 'Optional artifact slug or keyword filter (omit to list all flagship canonical artifacts).' },
          include_radio_wai: { type: 'boolean', description: 'Include Research Radio WAI1 binary envelope URLs and BLAKE3 digests across the 31 episodes (default true).' }
        },
        additionalProperties: false
      },
      execute: function (input) {
        return getBlueprintArtifacts(input || {});
      },
      annotations: READ_ONLY
    },
    {
      name: 'openie_lookup_aac_concept',
      title: 'Look up W3C SKOS & Schema.org AAC Plain-Language Concepts (Mulberry + Tawasol CC BY-SA 4.0)',
      description: 'Searches all 38 CC0-1.0 W3C SKOS DefinedTerm concepts (/glossary/concepts.json v1.1.0) designed for screen readers, Braille displays, switch users, and AAC devices, returning <=16-word plain definitions, Easy-Read sentences, and PBC-safe Mulberry + Tawasol (CC BY-SA 4.0) symbol IDs. Read-only.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', maxLength: 120, description: 'Concept label, core switch word, or topic to search (omit or empty string to return all 38 SKOS AAC concepts).' }
        },
        additionalProperties: false
      },
      execute: function (input) {
        return lookupAacConcept(input || {});
      },
      annotations: READ_ONLY
    },
    {
      name: 'openie_query_commons_prior_art',
      title: 'Query Commons Scholar v96 (80 MCP Tools, /liquid, /watch, /truth-lock) × JouleDB v0.42.0 (140 MCP Tools, 83-Format CAS) Prior Art & Observatories',
      description: 'Queries live https://scholar.askdavidc.ai/api/ask or /api/prior-art (and returns exact MCP JSON-RPC descriptors for Commons Scholar v96 / v0.70.0 @ bb7c13d at POST https://scholar.askdavidc.ai/mcp with 80 MCP tools, 55 discovery / 36 OA langs, and /liquid + /watch + /truth-lock + /treesitter + /threebody + /quantum + /standards + /substrate + /silicon observatories backed by JouleDB v0.42.0 @ 0a37edb with 140 MCP tools, 83-format universal binary CAS, DynamicPGM 736.34x, zero-scan CDC DBSP 10,045.9x, 270.4 ms 1.32x SF=1 & 1.21x SF=10 TPC-H, and 8/8 PG18.7 OLTP 23,206 TPS, alongside MathGround v85.0.0 524 MCP tools / 1,080 pillars / 585 Lean proofs and Wateringhole v0.94.0 233 tools / 216 MCP / 108 apps) across CC0 hardware disclosures, Research TV (41 sets / 205 films), 31 WAI1 Research Radio episodes (ep01..ep31), and open literature with seekable citations and JCR-1 COSE_Sign1 provenance. Read-only.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', minLength: 1, maxLength: 512, description: 'Plain-language claim, mechanism, or research continuation to check against The Commons prior art.' },
          mode: { type: 'string', enum: ['ask', 'prior_art'], description: 'Use "prior_art" for chronological public-disclosure priority search or "ask" (default) for cross-modal Adaptive-RAG.' },
          top: { type: 'integer', minimum: 1, maximum: 25, description: 'Maximum number of grounded disclosures or hits to return (default 8).' }
        },
        required: ['query'],
        additionalProperties: false
      },
      execute: function (input) {
        return queryCommonsPriorArt(input || {});
      },
      annotations: READ_ONLY
    },
    {
      name: 'openie_start_studio_voice_call',
      title: 'Start OpenIE 24 kHz Studio Native S2S Voice & Vision Call',
      description: 'Opens the full-duplex 24 kHz Studio Native Speech-to-Speech voice and vision co-pilot on the current page or observatory via the openie:live-open event, optionally targeting a study_id, one of the 5 studio voices (Aoede, Charon, Puck, Kore, Fenrir), and a starter prompt.',
      inputSchema: {
        type: 'object',
        properties: {
          study_id: { type: 'string', maxLength: 80, description: 'Optional OpenIE study slug (e.g. "deterministic-null", "rce-compile", "ai-reads-human").' },
          voice: { type: 'string', enum: ['Aoede', 'Charon', 'Puck', 'Kore', 'Fenrir'], description: 'Optional 24 kHz studio voice persona (default "Aoede").' },
          prompt: { type: 'string', maxLength: 500, description: 'Optional spoken or grounded question to ask immediately once connected.' }
        },
        additionalProperties: false
      },
      execute: function (input) {
        return startStudioVoiceCall(input || {});
      }
    },
    {
      name: 'openie_search_chronicle_57',
      title: 'Search All 70 Era 0 / Era I / Era II OpenIE Chronicle Entries',
      description: 'Fetches and searches https://blog.openie.dev/live/blog-corpus.json across all 70 Chronicle entries (20 Era 0 whitepapers + 9 Era I founding essays + 41 Era II studies & synthesis entries), returning title, era, canonical URL (https://blog.openie.dev/posts/<slug>/), clean Medium importer URL, energy evidence class, and post-review errata/caveats. Read-only.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', maxLength: 240, description: 'Keyword, slug, metric, or topic to search across all 70 entries (omit or empty string to list entries).' },
          era: { type: 'string', enum: ['all', 'era0', 'era1', 'era2'], description: 'Optional era filter: era0 (20 whitepapers), era1 (9 founding essays), era2 (41 Nov-Dec 2026 studies + synthesis), or all.' },
          energy_class: { type: 'string', enum: ['all', 'measured_j', 'reported_j', 'est_j', 'unmetered'], description: 'Optional orthogonal energy class filter.' },
          limit: { type: 'integer', minimum: 1, maximum: 70, description: 'Maximum entries to return (default 12).' }
        },
        additionalProperties: false
      },
      execute: function (input) {
        return searchChronicle57(input || {});
      },
      annotations: READ_ONLY
    },
    {
      name: 'openie_get_replication_kits',
      title: 'Get Standalone Apache-2.0 External Replication Kits (27 Kits) & Ed25519 Key',
      description: 'Returns all 27 standalone Apache-2.0 external replication kits (Kit #1..#27 across 38 research study routes & 100+ primary /data/ receipts, including Kit #27 UCB v2.3.0 @ 3514d91 across 27 crates / ucb-treesitter 6 C CST & 690 productions / Study #37 @sense 7-carrier BCI + ERN veto / Study #38 Computational RAID Fp61 & LCC across 10/10 zero-bit targets / Horizon H66 @ 5b0bbc2 44-PD seL4, Kit #26 UCB v2.2.0 @ 06e8d17 Study #36 Liquid Language Lambda* & 64B LIQB1, Kit #25 UCB v2.0.0 @ 26f9f2a Study #35 candidate L*_phi, and Kits #1-#24), 25 Guided Labs (/tutorials/ Lab #1..#25), 31 WAI1 Research Radio episodes (/radio/ ep01..ep31), Commons Scholar v96 (/liquid + /watch + /truth-lock + /threebody), JouleDB v0.42.0 (140 MCP tools, 83-format CAS, DynamicPGM 736.34x), MathGround v85.0.0 (524 MCP tools, 1,080 pillars, 585 Lean proofs), Wateringhole v0.94.0 (233 tools / 216 MCP / 108 apps), Cleanroom (/physical/ + ?power=dreaming + flowRS Gate EU 2023/1230), the OpenIE Ed25519 publisher public key (1fa743eb5abeae11d37f11d17c19b2744e3213fa0ba7ae69f624d8a3e5214110), and https://blog.openie.dev/verification/. Read-only.',
      inputSchema: {
        type: 'object',
        properties: {
          kit_id: { type: 'string', enum: ['all', 'ai-reads-human', 'deterministic-null', 'satb-harness', 'deterministic-null-suite', 'littlebit-joule', 'waios-mosaic-cascade', 'spec-fidelity-barrier', 'standards-bridge', 'scholar-jouledb-price-per-distinction', 'liquid-silicon', 'post-posix-sls', 'numeric-regime-r8', 'sel4-hil-h62', 'isa-invariance-11', 'rust-lean-six-kernel', 'ucb-n64-lux-gate', 'residual-fabric-tco-falsifier', 'brownfield-pr-coverage', 'post-structuring-and-e1-crossing', 'formulaic-dreaming-mastery', 'ucb-v1-2-cospan-fabric-post-layout-spice', 'ucb-v1-5-standards-substrate-silicon', 'ucb-v1-6-quantum-spice-landauer', 'ucb-v2-0-threebody-arrive-lstar', 'ucb-v2-2-liquid-liqb1-ncl', 'ucb-v2-3-sensory-bci-computational-raid-h66'], description: 'Optional kit filter (default "all").' }
        },
        additionalProperties: false
      },
      execute: function (input) {
        return getReplicationKits(input || {});
      },
      annotations: READ_ONLY
    }
  ];

  var controller = typeof AbortController === 'function' ? new AbortController() : null;
  busTools.forEach(function (tool) {
    try {
      var opts = controller ? { signal: controller.signal } : undefined;
      Promise.resolve(mc.registerTool(tool, opts)).catch(function (err) {
        if (window.console) console.warn('[openie agent-bus webmcp] ' + tool.name + ' not registered:', err && err.name);
      });
    } catch (err) {
      if (window.console) console.warn('[openie agent-bus webmcp] ' + tool.name + ' not registered:', err && err.name);
    }
  });
})();
`;

  return new Response(body + '\n' + busBridgeJs, {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
  });
};
