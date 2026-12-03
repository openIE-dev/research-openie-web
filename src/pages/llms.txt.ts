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

- [Full Corpus Text (llms-full.txt)](https://research.openie.dev/llms-full.txt): Complete resolved Markdown text of all ${exported.length} full-text papers/products on this site in one file (within the 35 Research Studies & 272 full-text localized editions).
- [Structured Catalog JSON](https://research.openie.dev/catalog.json): Machine-readable index of all studies, section anchors, keywords, revisions, RCE spec chapters, and interactive instruments.
- [A2A Agent Card (v1.9.0)](https://research.openie.dev/.well-known/agent-card.json): Agent capabilities, skills, and protocol bindings (llms.txt, JSON catalog, WebMCP, Atom).
- [Atom Feed](https://research.openie.dev/feed.xml): Syndication feed of published studies and revisions.
- [OpenIE Chronicle (66 Entries)](https://blog.openie.dev): Companion engineering and research chronicle with post-review scoping addenda, [Chronicle llms.txt](https://blog.openie.dev/llms.txt), [Chronicle JSON Corpus](https://blog.openie.dev/live/blog-corpus.json), [Verification, Licensing & Replication Scope](https://blog.openie.dev/verification/), [Chronicle Syndication](https://blog.openie.dev/syndication/), and canonical Medium projections (\`https://blog.openie.dev/medium/<slug>/\` and \`https://research.openie.dev/syndication/medium/<slug>/\`).
- [Sovereign Multimodal Live Voice, Video & Co-Pilot Studio](https://research.openie.dev/live/): Zero-paid-API in-browser voice, camera/screen vision, guided Co-Pilot, and Dual-Host Skeptic Debate grounded in [hmi-corpus.json](https://research.openie.dev/live/hmi-corpus.json), plus the cross-origin SDK [openie-ecosystem-dock.js](https://research.openie.dev/live/openie-ecosystem-dock.js) mounted across \`*.openie.dev\` and every \`/living/<slug>/\` observatory.
- [OpenIE Research TV](https://research.openie.dev/tv/): 200 plain-language research films (40 TV study sets x 4 horizontal 16:9 slots from 15s to 180s + 40 vertical 9:16 cuts, including Study #33 Formulaic Mastery & Code+Simulation Dreaming, Residual Fabric Utilization & Break-Even, Universal Coding Basis v1.6.0, Phases 1–9 Liquid Silicon, Post-POSIX Single-Level Stores, Four-Regime Numeric Reconciliation, Horizon H65 seL4 HIL Consensus, Eleven-ISA Agnostic Computing, Rust-to-Lean Six-Kernel Extraction, Software Automation Pipelines, and Capstone Study From Ephemeral Inference to Compiled Agency, T0/T1/T2/Sign Planetary v1.0 tracks, 40/40 Extended & Mixed Audio Description, 40/40 Easy Read with Mulberry + Tawasol CC BY-SA 4.0 symbols, [40 Checkable Source Sheets](https://research.openie.dev/sourcesheets/), [Zero-Table Braille HTML Transcripts](https://research.openie.dev/transcripts/), and [Canonical Coverage JSON](https://research.openie.dev/coverage.json)).
- [OpenIE Research Radio](https://research.openie.dev/radio/): 28 WAI1 Merkle-signed multi-voice episodes (\`ep01..ep28\`) with 24 kbps Opus low-bitrate alternate enclosures, per-language RSS feeds (\`/radio/<lang>/rss.xml\`), Easy Read + Braille HTML transcripts across all 28 episodes, live studio call-in, active open-access literature radar, autonomous topic idea foundry, and [Podcast RSS 2.0 Feed](https://research.openie.dev/radio/rss.xml).
- [Syndication Studio (X, Medium & 9:16 Vertical)](https://research.openie.dev/syndication/): Thread packs, canonical Medium editions (\`/syndication/medium/<slug>/\`), and [Medium Canonical RSS](https://research.openie.dev/feeds/medium.xml).
- [Interactive Tutorials Hub](https://research.openie.dev/tutorials/): 22 interactive 60fps guided browser labs (\`Lab #1..#22\`, Predict -> Break -> Repair -> Verify, including Lab #18 \`lab-18-formjepa-fabric-schedule\`, Lab #19 \`lab-19-formulaic-dreaming-lut\`, Lab #20 \`lab-20-ucb-cospan-fabric-mdl\`, Lab #21 \`lab-21-ucb-v1-5-standards-silicon\`, and Lab #22 \`lab-22-ucb-v1-6-quantum-landauer-bonding\`) with chromeless embed support (\`?embed=1&lab=<id>\`).
- [Liquid Silicon Bridge](https://research.openie.dev/liquid-silicon/): All-ages visual and interactive bridge accompanying [From Virtual Silicon to Liquid Silicon](https://research.openie.dev/papers/liquid-silicon/), featuring Phases 1–9 (\`@ db58d86\`, \`ucb-silicon v1.5.0\`, & \`ucb-quantum v1.6.0 @ 09e0b85\`): 46,918-MOSFET post-layout SkyWater 130nm GDSII + OpenRCX SPEF ngspice 47 sign-off, 5 silicon vendors (f = 2 BFT quorum healed), 9/9 zero-bit Liquid Silicon targets (\`/data/liquid-silicon-9-targets.jsonl\`), VAULT16 64 KB Watch SRAM (\`7,168\` LUT6s + \`(72,64)\` SECDED + \`0x3C\` trap), disaggregated Qwen3-8B KV teleportation (\`M3 Ultra -> QCM6490\` at 31.74x lower Decode joules), Three-Body TBS-F6 TI SPRU011 (\`555 µs / 217 µs\` 64-pt \`FFT\`) & Periodic Stack (\`265\` primitives / \`34\` families / \`232\` gaps), online Titans LoRA plasticity, and 20 Liquid Silicon Lean 4.36.0 theorems + 6 Kani harnesses.
- [The Silicon Constellation](https://research.openie.dev/hardware-constellation/): Lower half of the universal computing hourglass accompanying [Eleven-ISA Agnostic Computing](https://research.openie.dev/papers/isa-agnostic-computing/), [Four-Regime Numeric Reconciliation](https://research.openie.dev/papers/numeric-regime-reconciliation/), [Post-POSIX Single-Level Stores](https://research.openie.dev/papers/post-posix-single-level-store/), [Zero-Write seL4 HIL Consensus](https://research.openie.dev/papers/sel4-heterogeneous-hil-consensus/), and [Rust-to-Lean Six-Kernel Extraction](https://research.openie.dev/papers/rust-to-lean-six-kernel-extraction/)—featuring a 25-node 11-ISA & 14-fabric orbital star chart, 4-regime numeric & 4,352-bit Kulisch explorer, and Horizon H65 43-PD seL4 HIL + 3-graph DMA-BUF QnnMem + Alif E7 10-stage Vela + DWMAC4 TSN + bidirectional PTP servo (40 ns) + 189-theorem 6-kernel proof inspector.
- [Software Automation Pipelines Bridge](https://research.openie.dev/automation-pipelines/): Interactive 4-architecture engineering bridge and task-horizon amortization calculator accompanying [Pipelines for Computer Automation of Software Development and Maintenance](https://research.openie.dev/papers/software-automation-pipelines/), [Universal Coding Basis (N64 & Lux)](https://research.openie.dev/papers/universal-coding-basis/), and [Formulaic Mastery and Code + Simulation Dreaming](https://research.openie.dev/papers/formulaic-mastery-dreaming/), contrasting autoregressive token loops (\`~1,000–1,200x\` chat tokens, \`~85%\` context re-read, \`~4.7%\` unprompted \`SWE-sweep\` recovery) against pure symbolic synthesis, bounded neuro-symbolic hybrids (\`Gordian\`, \`SchemaGuard\`, \`Moderne LST\`), and deterministic \`Form\` + \`UCB v1.6.0 @ 09e0b85\` (\`21\` \`#![no_std]\` crates, \`302\` measured grammars, \`24/24\` Open Standards, \`ucb-quantum\` \`LRAT\`/\`QIR\`/\`QF_BV x==734_921_107\`/Landauer bonding, \`512/512\` mutant kill) + \`Lux\` (\`~309 µs/screen\`, \`94.3%\` auto-fix) + \`JouleDB v0.38.0 @ 397e2d0\` (\`124\` MCP tools, \`51\`-format universal binary CAS, \`RoaringBitmap32\` \`20.62x\` faster, \`DBSP_JOIN_SYNC\`, \`1.50x\` \`TPC-H SF=1\` geomean w/ \`8\` wins, \`8/8 PG18\` OLTP sweep) + \`Commons Scholar v90 / v0.64.0 @ 31a7ca7\` (\`75\` MCP tools, \`13\` \`v0.64.0\` zero-dep SDKs, \`https://scholar.askdavidc.ai/quantum\` + \`/standards\` + \`/substrate\` + \`/silicon\`) + \`MathGround v79.0.0\` (\`500\` MCP tools, \`982\` pillars, \`555\` 6-kernel Lean proofs) + \`Wateringhole v0.88.0\` (\`209\` tools / \`192\` MCP) + \`Cleanroom\` (\`/physical/\` verified Robot Mind + \`?power=dreaming\` + \`flowRS\` Gate \`EU 2023/1230\`).
- [The Language Constellation](https://research.openie.dev/constellation/): Open ontology and tree-sitter information-theory map across 12,117 catalogued programming languages, 302/302 (100.0%) measured grammars (0 \`SemanticGenerator\` residuals across 270 baseline + 16 v1.2 + 16 v1.6 quantum/EDA/formal/media grammars), and 855/855 active GitHub Linguist closure mapped onto 131 universal constructs, the 64-element N64 Minimum Basis Nucleus (\`UCB v1.6.0 @ 09e0b85\`, Lean 4.36.0 \`17,920\`-bit MDL optimum, 300 K Landauer 8-stratum bonding), and Section 9 Lux Deterministic Design Control Plane (\`DTCG\`/\`Figma\`/\`Penpot\`/\`DESIGN.md\`/\`A2UI 1.0\`, \`~309 µs/screen\`), plus raw [constellation/data.json](https://research.openie.dev/constellation/data.json).
- [Clean-Room Core vs. Standards Bridge](https://research.openie.dev/standards/): 5-layer side-by-side architecture guide grounded in \`UCB v1.6.0 @ 09e0b85\` (\`24/24\` Open Standards conformance, \`7/7\` \`JCR-1\` det-CBOR vectors, \`11/11\` \`JouleTable\` 3-seam host bindings, \`JouleHook compress/1\`, \`wai-quantum\` \`LRAT\`/\`QIR\`) and \`@ d036b64\` / \`@ 8a05945\` receipts (\`BLAKE3: 41514ee6...\`, \`6ee27b1d...\`, \`b362d29a...\`, & \`1,882 B\` \`wasm_gate_m3\` at \`10.64 µs\` cold / \`1.04 µs\` warm / \`777.8 µJ\` RAPL \`reported_j\`), showing how to adopt Metered & Verified AI using mainstream open standards (\`Rust + Verus\`, \`Lean 4\`, \`Wasmtime 50.0.1 + WASI\`, \`llguidance/Outlines\`, \`LLVM MLIR/CIRCT\`, \`Apache-2.0 OpenTelemetry\` joule conventions, and \`IETF RFC 9052 COSE_Sign1 / JCR-1 CBOR / FlatBuffers\`) alongside Goodhart's Law spec-fidelity defenses (\`199/200 -> 0/200\` false accepts; \`45.22x\` RAPL \`reported_j\` cut) and an interactive stack recommender.
- [External Lab Replication Hub](https://research.openie.dev/replication/): 24 standalone \`Apache-2.0\` replication and falsification harnesses (\`Kit #1..#24\`, including Kits #19–#24 covering Proposition E4 \`@ fab4cf5\`, Paired Structuring & E1/E3 Crossing \`@ 652b5b6\`, Study #33 Six-Tier Formulaic Mastery & Code+Simulation Dreaming \`@ 652b5b6\`, UCB v1.2.0 Cospan + Fabric + Post-Layout SPICE \`@ db58d86\`, Kit #23 \`#ucb-v1-5-standards-substrate-silicon\`, and Kit #24 \`#ucb-v1-6-quantum-spice-landauer\` for UCB v1.6.0 \`@ 09e0b85\` 21-Crate 302-Grammar Quantum LRAT + 64-Bit QF_BV Needle-Trojan + Landauer Bonding) runnable in one command on commodity laptops, Linux RAPL hosts, NVIDIA Jetson shunts, or AMD Kria KV260 shunts.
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

- [Data and code](https://research.openie.dev/data/): 28 primary \`/data/\` telemetry & conformance artifacts, reproducibility paths, SHA-256 & BLAKE3 digests, OpenTimestamps and drand pre-registrations, and energy labels (\`est_j\`, \`reported_j\`, \`measured_j\`).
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

Papers have full translated editions across 8 languages (es, fr, de, pt, zh-Hans, ja, hi, ar; 256 full-text localized editions across 32 full-text papers within the 34 Research Studies), marked as translations of the English version, which prevails. URL pattern: https://research.openie.dev/<lang>/papers/<slug>/ with lang in ${langs}. Example: https://research.openie.dev/ja/papers/rce/
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
