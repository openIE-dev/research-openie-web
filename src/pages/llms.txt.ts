// Generated from src/lib/markdownExport.ts and src/i18n.ts. Do not list studies or languages by hand.
import type { APIRoute } from 'astro';
import { groupLabel, groupOrder } from '../data/studyList';
import { getExportedStudies, getRceSpecChapters, LIVING_INSTRUMENTS } from '../lib/markdownExport';
import { LANGS } from '../i18n';

export const GET: APIRoute = async () => {
  const exported = await getExportedStudies();
  const specChapters = getRceSpecChapters();
  const sections = groupOrder
    .map(
      (g) =>
        `## ${groupLabel(g)}\n\n` +
        exported
          .filter((s) => s.group === g)
          .map((s) => {
            const extras = [
              `[Markdown](${s.markdownUrl})`,
              `[PDF](${s.pdf})`,
              ...(s.latexPdfUrl ? [`[LaTeX PDF](${s.latexPdfUrl})`] : []),
              `[Figures](${s.figuresUrl})`,
              `[About](${s.about})`,
            ].join(' · ');
            return `- [${s.title}](${s.url}): ${s.summary} (${extras})`;
          })
          .join('\n'),
    )
    .join('\n\n');
  const langs = Object.entries(LANGS)
    .map(([k, v]) => `${k} (${v.name})`)
    .join(', ');
  const body = `# OpenIE Research

> Research by David Charlot at Open Interface Engineering, Inc., published free so that anyone can read, reproduce and reuse it. Methodological premise (Kepler's ellipse over Tycho's observation table): rather than scaling corpus interpolation tables for a human-facing token-loop interface ("AI coding"), we seek canonical functional forms lowering to known, low-entropy instruction sets, while reserving learned proposers (G3 FormJEPA / G4) for genuinely open physical-fabric scheduling, concurrency, dataflow, and architecture gaps (without claiming the ellipse has already been found for all software). Each paper stands alone, defines its own terms, and opens with three plain-language points. Energy figures are labeled as estimates, operating-system or on-chip readings, or external-meter measurements.

## Machine-Readable Endpoints for Agents and Search

- [Full Corpus Text (llms-full.txt)](https://research.openie.dev/llms-full.txt): Complete resolved Markdown text of all ${exported.length} full-text papers/products on this site in one file (within the 35 primary study routes — 34 \`studies.json\` studies + Constellation — and 272 / 272 full-text localized editions).
- [Structured Catalog JSON](https://research.openie.dev/catalog.json): Machine-readable index of all studies, section anchors, keywords, revisions, RCE spec chapters, and interactive instruments.
- [A2A Agent Card (v2.0.0)](https://research.openie.dev/.well-known/agent-card.json): Agent capabilities, skills, and protocol bindings (llms.txt, JSON catalog, [WebMCP Tools](https://research.openie.dev/webmcp-tools.js), [Static WebMCP Manifest](https://research.openie.dev/js/webmcp.js), [Constellation Agent JSON v2.0.0](https://research.openie.dev/.well-known/agent.json), Atom).
- [Atom Feed](https://research.openie.dev/feed.xml): Syndication feed of published studies and revisions.
- [OpenIE Chronicle (69 Entries)](https://blog.openie.dev): Companion engineering and research chronicle with post-review scoping addenda, [Chronicle llms.txt](https://blog.openie.dev/llms.txt), [Chronicle JSON Corpus](https://blog.openie.dev/live/blog-corpus.json), [Verification, Licensing & Replication Scope](https://blog.openie.dev/verification/), [Chronicle Syndication](https://blog.openie.dev/syndication/), and canonical Medium projections (\`https://blog.openie.dev/medium/<slug>/\` and \`https://research.openie.dev/syndication/medium/<slug>/\`).
- [Sovereign Multimodal Live Voice, Video & Co-Pilot Studio](https://research.openie.dev/live/): Zero-paid-API in-browser voice, camera/screen vision, guided Co-Pilot, and Dual-Host Skeptic Debate grounded in [hmi-corpus.json](https://research.openie.dev/live/hmi-corpus.json), plus the cross-origin SDK [openie-ecosystem-dock.js](https://research.openie.dev/live/openie-ecosystem-dock.js) mounted across \`*.openie.dev\` and every \`/living/<slug>/\` observatory.
- [OpenIE Research TV](https://research.openie.dev/tv/): 205 plain-language research films (41 TV study sets x 4 horizontal 16:9 slots from 15s to 180s + 41 vertical 9:16 cuts, including Study #35 The Prototypical Ideal Language \`ideal-language-derivation\`, Study #33 Formulaic Mastery & Code+Simulation Dreaming, Residual Fabric Utilization & Break-Even, Universal Coding Basis, Phases 1–9 Liquid Silicon, Post-POSIX Single-Level Stores, Four-Regime Numeric Reconciliation, Horizon H65 seL4 HIL Consensus, Eleven-ISA Agnostic Computing, Rust-to-Lean Six-Kernel Extraction, Software Automation Pipelines, and Capstone Study From Ephemeral Inference to Compiled Agency, T0/T1/T2/Sign Planetary v1.0 tracks, Extended & Mixed Audio Description across all 41 TV study sets, Easy Read with Mulberry + Tawasol CC BY-SA 4.0 symbols across all 41 TV study sets, [41 Checkable Source Sheets](https://research.openie.dev/sourcesheets/), [Zero-Table Braille HTML Transcripts](https://research.openie.dev/transcripts/), and [Canonical Coverage JSON](https://research.openie.dev/coverage.json)).
- [OpenIE Research Radio](https://research.openie.dev/radio/): 30 WAI1 Merkle-signed multi-voice Research Radio broadcasts (\`ep01..ep30\`, including Episode #29 \`ep29-ideal-language-derivation-lstar-wave2\` and Episode #30 \`ep30-ucb-v2-0-threebody-lstar-jouledb-v0-40-mathground-v82\`) with 24 kbps Opus low-bitrate alternate enclosures, per-language RSS feeds (\`/radio/<lang>/rss.xml\`), Easy Read + Braille HTML transcripts, live studio call-in, active open-access literature radar, autonomous topic idea foundry, and [Podcast RSS 2.0 Feed](https://research.openie.dev/radio/rss.xml).
- [Syndication Studio (X, Medium & 9:16 Vertical)](https://research.openie.dev/syndication/): Thread packs, canonical Medium editions (\`/syndication/medium/<slug>/\`), and [Medium Canonical RSS](https://research.openie.dev/feeds/medium.xml).
- [Interactive Tutorials Hub](https://research.openie.dev/tutorials/): 23 interactive 60fps guided browser labs (\`Lab #1..#23\`, Predict -> Break -> Repair -> Verify, including Lab #18 \`lab-18-formjepa-fabric-schedule\`, Lab #19 \`lab-19-formulaic-dreaming-lut\`, Lab #20 \`lab-20-ucb-cospan-fabric-mdl\`, Lab #21 \`lab-21-ucb-v1-5-standards-silicon\`, Lab #22 \`lab-22-ucb-v1-6-quantum-landauer-bonding\`, and Lab #23 \`lab-23-ucb-v2-0-threebody-arrive-lstar\`) with chromeless embed support (\`?embed=1&lab=<id>\`).
- [Liquid Silicon Bridge](https://research.openie.dev/liquid-silicon/): All-ages visual and interactive bridge accompanying [From Virtual Silicon to Liquid Silicon](https://research.openie.dev/papers/liquid-silicon/), featuring Phases 1–9 (\`@ db58d86\`, \`ucb-silicon v1.5.0\`, \`ucb-quantum v1.6.0\`, & \`ucb-threebody v2.0.0 @ 26f9f2a\`): 46,918-MOSFET post-layout SkyWater 130nm GDSII + OpenRCX SPEF ngspice 47 sign-off, 5 silicon vendors (f = 2 BFT quorum healed), 9/9 zero-bit Liquid Silicon targets (\`/data/liquid-silicon-9-targets.jsonl\`), VAULT16 64 KB Watch SRAM (\`7,168\` LUT6s + \`(72,64)\` SECDED + \`0x3C\` trap), disaggregated Qwen3-8B KV teleportation (\`M3 Ultra -> QCM6490\` at 31.74x lower Decode joules), Three-Body TBS-F1..TBS-F6 & TI SPRU011 (\`555 µs / 217 µs\` 64-pt \`FFT\`) + Periodic Stack (\`265\` primitives / \`34\` families / \`33\` silicon cells / \`232\` gaps), online Titans LoRA plasticity, and 20 Liquid Silicon Lean 4.36.0 theorems + 6 Kani harnesses.
- [The Silicon Constellation](https://research.openie.dev/hardware-constellation/): Lower half of the universal computing hourglass accompanying [Eleven-ISA Agnostic Computing](https://research.openie.dev/papers/isa-agnostic-computing/), [Four-Regime Numeric Reconciliation](https://research.openie.dev/papers/numeric-regime-reconciliation/), [Post-POSIX Single-Level Stores](https://research.openie.dev/papers/post-posix-single-level-store/), [Zero-Write seL4 HIL Consensus](https://research.openie.dev/papers/sel4-heterogeneous-hil-consensus/), and [Rust-to-Lean Six-Kernel Extraction](https://research.openie.dev/papers/rust-to-lean-six-kernel-extraction/)—featuring a 25-node 11-ISA & 14-fabric orbital star chart, 4-regime numeric & 4,352-bit Kulisch explorer, and Horizon H65 43-PD seL4 HIL + 3-graph DMA-BUF QnnMem + Alif E7 10-stage Vela + DWMAC4 TSN + bidirectional PTP servo (40 ns) + 189-theorem 6-kernel proof inspector.
- [Software Automation Pipelines Bridge](https://research.openie.dev/automation-pipelines/): Interactive 4-architecture engineering bridge and task-horizon amortization calculator accompanying [Pipelines for Computer Automation of Software Development and Maintenance](https://research.openie.dev/papers/software-automation-pipelines/), [Universal Coding Basis (N64 & Lux)](https://research.openie.dev/papers/universal-coding-basis/), [The Three-Body Solution](https://research.openie.dev/papers/three-body-solution/), [The Prototypical Ideal Language (candidate L*_φ)](https://research.openie.dev/papers/ideal-language-derivation/), and [Formulaic Mastery and Code + Simulation Dreaming](https://research.openie.dev/papers/formulaic-mastery-dreaming/), contrasting autoregressive token loops (\`~1,000–1,200x\` chat tokens, \`~85%\` context re-read, \`~4.7%\` unprompted \`SWE-sweep\` recovery) against pure symbolic synthesis, bounded neuro-symbolic hybrids (\`Gordian\`, \`SchemaGuard\`, \`Moderne LST\`), and deterministic \`Form\` + \`UCB v2.0.0 @ 26f9f2a\` (\`24\` \`#![no_std]\` crates, \`350\` measured grammars, \`ucb-threebody\` Landauer v3 \`selected23\`, \`BondWord(u32)\` \`144/144\` mutant kill & \`144/144\` \`Landed(m,L)\`, \`ucb-arrive\` \`270/270\` closure, \`ucb-dreaming\`, \`24/24\` Open Standards, \`512/512\` atom mutant kill) + \`Lux\` (\`~309 µs/screen\`, \`94.3%\` auto-fix) + \`JouleDB v0.40.0 @ 0ecbd2c\` (\`132\` MCP tools, \`67\`-format universal binary CAS, \`FastLanes-1024\`, \`SuRF\`, \`3\`-table CDC DBSP, \`298.9 ms SF=1\` & \`1.34x SF=10\` TPC-H, \`8/8 PG18\` OLTP sweep) + \`Commons Scholar v93 / v0.67.0 @ 3ac6b9b\` (\`78\` MCP tools, \`https://scholar.askdavidc.ai/threebody\` + \`/bonding\` + \`/dreaming\` + \`/quantum\` + \`/standards\` + \`/substrate\` + \`/silicon\`) + \`MathGround v82.0.0 @ 741afa4\` (\`HMI 10.6\`, \`512\` MCP tools, \`1,032\` pillars, \`356\` waves, \`81\` gates, \`570\` 6-kernel Lean proofs) + \`Wateringhole v0.91.0 @ 320bea83\` (\`221\` tools, \`204\` MCP, \`102\` apps) + \`Ferrum v68.0.0\` (\`556\` MCP) + \`waibrowser v62.0.0\` (\`64/64\` postures) + \`PSCI Wave 10\` + \`Cleanroom\` (\`/physical/\` verified Robot Mind + \`?power=dreaming\` + \`flowRS\` Gate \`EU 2023/1230\`).
- [The Language Constellation](https://research.openie.dev/constellation/): Open ontology and tree-sitter information-theory map across 12,117 catalogued programming languages, 350/350 (100.0%) measured grammars in \`UCB v2.0.0 @ 26f9f2a\` (0 explicit residuals across 270/270 \`ucb-arrive\` Constellation closure + v1.2/v1.6/v1.7/v1.9/v2.0 expansions), and 855/855 active GitHub Linguist closure—separating Three Distinct Objects per [Study #35](https://research.openie.dev/papers/ideal-language-derivation/): historical \`census v1\` (\`131\` AST surface names at \`θ ≈ 8.8%\` G1 cutoff; \`45 ± 1\` at 25%, retired as a headline destination), the 64-element N64 \`BondWord(u32)\` compiler lowering IR (\`UCB v2.0.0 @ 26f9f2a\`, 12 zero-axiom Lean 4.36.0 theorems, \`17,920\`-bit conditional MDL optimum), and derived \`candidate L*_φ\` (\`/data/lstar/manifest.json\`, 323 languages scored on \`(U, O, R)\`, 11,794 \`catalogued_and_unscored\`)—plus Section 9 Lux Deterministic Design Control Plane (\`~309 µs/screen\`) and raw [constellation/data.json](https://research.openie.dev/constellation/data.json).
- [Clean-Room Core vs. Standards Bridge](https://research.openie.dev/standards/): 5-layer side-by-side architecture guide grounded in \`UCB v2.0.0 @ 26f9f2a\` (\`24/24\` Open Standards conformance, \`BondWord(u32)\` 256 B port-and-effect calculus, \`7/7\` \`JCR-1\` det-CBOR vectors, \`11/11\` \`JouleTable\` 3-seam host bindings, \`JouleHook compress/1\`, \`wai-quantum\` \`LRAT\`/\`QIR\`) and \`@ d036b64\` / \`@ 8a05945\` receipts (\`BLAKE3: 41514ee6...\`, \`6ee27b1d...\`, \`b362d29a...\`, & \`1,882 B\` \`wasm_gate_m3\` at \`10.64 µs\` cold / \`1.04 µs\` warm / \`777.8 µJ\` RAPL \`reported_j\`), showing how to adopt Metered & Verified AI using mainstream open standards (\`Rust + Verus\`, \`Lean 4\`, \`Wasmtime 50.0.1 + WASI\`, \`llguidance/Outlines\`, \`LLVM MLIR/CIRCT\`, \`Apache-2.0 OpenTelemetry\` joule conventions, and \`IETF RFC 9052 COSE_Sign1 / JCR-1 CBOR / FlatBuffers\`) alongside Goodhart's Law spec-fidelity defenses (\`199/200 -> 0/200\` false accepts; \`45.22x\` RAPL \`reported_j\` cut) and an interactive stack recommender.
- [External Lab Replication Hub](https://research.openie.dev/replication/): 25 standalone \`Apache-2.0\` replication and falsification harnesses (\`Kit #1..#25\`, including Kits #19–#25 covering Proposition E4 \`@ fab4cf5\`, Paired Structuring & E1/E3 Crossing \`@ 652b5b6\`, Study #33 Six-Tier Formulaic Mastery & Code+Simulation Dreaming \`@ 652b5b6\`, UCB v1.2.0 Cospan + Fabric + Post-Layout SPICE \`@ db58d86\`, Kit #23 \`#ucb-v1-5-standards-substrate-silicon\`, Kit #24 \`#ucb-v1-6-quantum-spice-landauer\`, and Kit #25 \`#ucb-v2-0-threebody-arrive-lstar\` for UCB v2.0.0 \`@ 26f9f2a\` 24-Crate 350-Grammar \`ucb-threebody\` + \`ucb-arrive\` + \`BondWord(u32)\` + Landauer v3 \`selected23\` + Study #35 \`candidate L*_φ\` Wave-1+2 17/21 tracks across 26 receipts) runnable in one command on commodity laptops, Linux RAPL hosts, NVIDIA Jetson shunts, or AMD Kria KV260 shunts.
- [Interactive Search](https://research.openie.dev/?q=deterministic+null): Filterable web catalog supporting \`?q=<query>\` and \`?group=<research|essay|product|living>\`.

## Post-Review Epistemic & Energy Honesty Contract

- **Provenance Status (\`Signed Provenance · Self-Checked\`)**: Artifacts carry BLAKE3 digests, Ed25519 publisher signatures, and automated non-mixing checks. All studies and Chronicle entries are self-checked by Open Interface Engineering, Inc. and have not yet undergone external journal peer review or independent outside-lab replication; see [Verification & Replication Kits](https://blog.openie.dev/verification/).
- **Orthogonal Energy Evidence Classes (\`measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered\`)**: Physical DC current-shunt readings (\`measured_j\`, such as TI INA260 on AMD Kria KV260 and TI INA3221/INA238 on NVIDIA Jetson AGX Thor), built-in chip/OS counters (\`reported_j\`, such as Apple \`ri_energy_nj\`, Linux RAPL, and NVML), analytical or datasheet models (\`est_j\`), and formal/archival works (\`unmetered\`, \`joules = null\`) are strictly orthogonal and never summed or directly ratioed across classes.
- **Statistical & Replication Reporting**: Proportions report exact Clopper–Pearson binomial confidence intervals alongside fired falsifiers and negative replications.

${sections}

## Interactive Living Instruments (/living/)

${LIVING_INSTRUMENTS.map((i) => `- [${i.title}](${i.url}): ${i.description} URL-controllable parameters: ${i.controls.join('; ')}.`).join('\n')}

## RCE Language Specification & Toolchain (/rce/)

- [RCE Download & Releases](https://research.openie.dev/rce/download/): Prebuilt checker binaries and archives.
${specChapters.map((c) => `- [${c.title}](${c.url})`).join('\n')}

## Earlier addresses

- /papers/ni/ and /papers/mol/ open the matching part of [Metered Commit Gates](https://research.openie.dev/papers/gates/), with section anchors. /papers/mei/ and /papers/jouleos/ open the white papers under /products/.

## Reference

- [Data and code](https://research.openie.dev/data/): 72 primary \`/data/\` telemetry & conformance artifacts (including \`ucb-v2-0-manifest.json\`, \`threebody-v2-0-conformance.json\`, \`bonding-arrive-v1-9-conformance.json\`, \`dreaming-v1-7-conformance.json\`, \`landauer-v3-40.jsonl\`, and 26 Wave-1+2 \`candidate L*_φ\` artifacts in \`/data/lstar/manifest.json\`), reproducibility paths, SHA-256 & BLAKE3 digests, OpenTimestamps and drand pre-registrations, and energy labels (\`est_j\`, \`reported_j\`, \`measured_j\`).
- [Changelog](https://research.openie.dev/changelog/): Dated record of published studies and revisions.
- [Glossary](https://research.openie.dev/glossary/): Terms used on the site. Each paper also defines its own terms.
- [RCE FAQ](https://research.openie.dev/faq/): what the Reality Code Engine is, why it is needed now, what is built, proposed and measured, how energy is labelled, and ten hard questions, each with its current answer and falsifier. Every number is cited.
- [About the papers](https://research.openie.dev/about/): One page per paper on what it claims and what it does not.
- [Opportunity Map](https://research.openie.dev/opportunity-map/): Interface-by-interface stack overview.
- [Figures](https://research.openie.dev/living/): Interactive figures for the papers.
- [RCE Playground](https://openie-dev.github.io/rce/): the reference checker (checker-wasm) in the browser: write, check and run RCE programs, with the specification examples and shareable links.

## Optional

- [OpenIE](https://openie.dev/): Open Interface Engineering, Inc., publisher of this site.

## Translations

Papers have full translated editions across 8 languages (es, fr, de, pt, zh-Hans, ja, hi, ar; 272 / 272 full-text localized editions across 34 full-text papers within the 35 primary study routes), marked as translations of the English version, which prevails. URL pattern: https://research.openie.dev/<lang>/papers/<slug>/ with lang in ${langs}. Example: https://research.openie.dev/ja/papers/rce/
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
