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

> Research by David Charlot at Open Interface Engineering, Inc., published free so that anyone can read, reproduce and reuse it. Each paper stands alone, defines its own terms, and opens with three plain-language points. Energy figures are labeled as estimates, operating-system or on-chip readings, or external-meter measurements.

## Machine-Readable Endpoints for Agents and Search

- [Full Corpus Text (llms-full.txt)](https://research.openie.dev/llms-full.txt): Complete resolved Markdown text of all ${exported.length} studies on this site in one file.
- [Structured Catalog JSON](https://research.openie.dev/catalog.json): Machine-readable index of all studies, section anchors, keywords, revisions, RCE spec chapters, and interactive instruments.
- [A2A Agent Card](https://research.openie.dev/.well-known/agent-card.json): Agent capabilities, skills, and protocol bindings (llms.txt, JSON catalog, WebMCP, Atom).
- [Atom Feed](https://research.openie.dev/feed.xml): Syndication feed of published studies and revisions.
- [OpenIE Chronicle (63 Entries)](https://blog.openie.dev): Companion engineering and research chronicle with post-review scoping addenda, [Chronicle llms.txt](https://blog.openie.dev/llms.txt), [Chronicle JSON Corpus](https://blog.openie.dev/live/blog-corpus.json), [Verification, Licensing & Replication Scope](https://blog.openie.dev/verification/), [Chronicle Syndication](https://blog.openie.dev/syndication/), and canonical Medium projections (\`https://blog.openie.dev/medium/<slug>/\` and \`https://research.openie.dev/syndication/medium/<slug>/\`).
- [Sovereign Multimodal Live Voice, Video & Co-Pilot Studio](https://research.openie.dev/live/): Zero-paid-API in-browser voice, camera/screen vision, guided Co-Pilot, and Dual-Host Skeptic Debate grounded in [hmi-corpus.json](https://research.openie.dev/live/hmi-corpus.json), plus the cross-origin SDK [openie-ecosystem-dock.js](https://research.openie.dev/live/openie-ecosystem-dock.js) mounted across \`*.openie.dev\` and every \`/living/<slug>/\` observatory.
- [OpenIE Research TV](https://research.openie.dev/tv/): 190 plain-language research films (38 topics x 4 horizontal slots from 15s to 180s + 9:16 vertical cuts, including Liquid Silicon, Post-POSIX Single-Level Stores, Four-Regime Numeric Reconciliation, Zero-Write seL4 HIL Consensus, Eleven-ISA Agnostic Computing, Rust-to-Lean Six-Kernel Extraction, Software Automation Pipelines, and Capstone Study From Ephemeral Inference to Compiled Agency, T0/T1/T2/Sign Planetary v1.0 tracks, 38/38 Extended & Mixed Audio Description, 38/38 Easy Read with Mulberry + Tawasol CC BY-SA 4.0 symbols, [38 Checkable Source Sheets](https://research.openie.dev/sourcesheets/), [61 Braille HTML Transcripts](https://research.openie.dev/transcripts/), and [Canonical Coverage JSON](https://research.openie.dev/coverage.json)).
- [OpenIE Research Radio](https://research.openie.dev/radio/): 23 multi-voice WAI1 broadcasts with 24 kbps Opus low-bitrate alternate enclosures, per-language RSS feeds (\`/radio/<lang>/rss.xml\`), 23/23 Easy Read + Braille HTML transcripts, live studio call-in, active open-access literature radar, autonomous topic idea foundry, and [Podcast RSS 2.0 Feed](https://research.openie.dev/radio/rss.xml).
- [Syndication Studio (X, Medium & 9:16 Vertical)](https://research.openie.dev/syndication/): Thread packs, canonical Medium editions (\`/syndication/medium/<slug>/\`), and [Medium Canonical RSS](https://research.openie.dev/feeds/medium.xml).
- [Interactive Tutorials Hub](https://research.openie.dev/tutorials/): 14 guided multi-step interactive simulations (Predict -> Break -> Repair -> Verify, including Lab #14 \`lab-14-standards-spec-barrier\` on Goodhart spec-fidelity & Wasmtime fuel vs. physical joules) with chromeless embed support (\`?embed=1&lab=<id>\`).
- [Liquid Silicon Bridge](https://research.openie.dev/liquid-silicon/): All-ages visual and interactive bridge accompanying [From Virtual Silicon to Liquid Silicon](https://research.openie.dev/papers/liquid-silicon/), featuring a 3-Era switcher, live 33,600-triplet Virtual Foundry solidification studio (425–777 µs, 67x on-chip butterfly megakernel), 4-vendor 256/256 quorum inspector, and K=4 seL4 zero-scrub causal speculation timeline.
- [The Silicon Constellation](https://research.openie.dev/hardware-constellation/): Lower half of the universal computing hourglass accompanying [Eleven-ISA Agnostic Computing](https://research.openie.dev/papers/isa-agnostic-computing/), [Four-Regime Numeric Reconciliation](https://research.openie.dev/papers/numeric-regime-reconciliation/), [Post-POSIX Single-Level Stores](https://research.openie.dev/papers/post-posix-single-level-store/), [Zero-Write seL4 HIL Consensus](https://research.openie.dev/papers/sel4-heterogeneous-hil-consensus/), and [Rust-to-Lean Six-Kernel Extraction](https://research.openie.dev/papers/rust-to-lean-six-kernel-extraction/)—featuring a 25-node 11-ISA & 14-fabric orbital star chart, 4-regime numeric & 4,352-bit Kulisch explorer, and 37-PD seL4 HIL + 6-kernel proof inspector.
- [Software Automation Pipelines Bridge](https://research.openie.dev/automation-pipelines/): Interactive 4-architecture engineering bridge and task-horizon amortization calculator accompanying [Pipelines for Computer Automation of Software Development and Maintenance](https://research.openie.dev/papers/software-automation-pipelines/), contrasting autoregressive token loops (\`~1,000–1,200x\` chat tokens, \`~85%\` context re-read, \`~4.7%\` unprompted \`SWE-sweep\` recovery) against pure symbolic synthesis, bounded neuro-symbolic hybrids (\`Gordian\`, \`SchemaGuard\`, \`Moderne LST\`), and deterministic \`Form\` + \`/constellation/\` + \`JouleDB\` morphic claim memory (\`74.90 µJ/distinction\` \`reported_j\`; \`9.17 nJ\` vs. \`0.357 J\` = \`38.9Mx\` Jetson Thor \`INA3221\` \`measured_j\` drop).
- [The Language Constellation](https://research.openie.dev/constellation/): Open ontology and tree-sitter information-theory map across 12,117 catalogued programming languages and 270/270 (100.0%) measured tree-sitter grammars (@ 258cbb11) mapped onto 131 universal constructs (with 28-language UI i18n, touch/pinch/spatial-headset navigation), cross-language surface-per-construct (\`N/C\`) ratios, construct translation bridges, and raw [constellation/data.json](https://research.openie.dev/constellation/data.json).
- [Clean-Room Core vs. Standards Bridge](https://research.openie.dev/standards/): 5-layer side-by-side architecture guide grounded in \`@ d036b64\` / \`@ 8a05945\` receipts (\`BLAKE3: 41514ee6...\`, \`6ee27b1d...\`, \`b362d29a...\`, & \`1,882 B\` \`wasm_gate_m3\` at \`10.64 µs\` cold / \`1.04 µs\` warm / \`777.8 µJ\` RAPL \`reported_j\`), showing how to adopt Metered & Verified AI using mainstream open standards (\`Rust + Verus\`, \`Lean 4\`, \`Wasmtime 50.0.1 + WASI\`, \`llguidance/Outlines\`, \`LLVM MLIR/CIRCT\`, \`Apache-2.0 OpenTelemetry\` joule conventions, and \`IETF RFC 9052 COSE_Sign1 / FlatBuffers\`) alongside Goodhart's Law spec-fidelity defenses (\`199/200 -> 0/200\` false accepts; \`45.22x\` RAPL \`reported_j\` cut) and an interactive stack recommender.
- [External Lab Replication Hub](https://research.openie.dev/replication/): 16 standalone \`Apache-2.0\` replication and falsification harnesses (including Kits #11–#16 covering Liquid Silicon, Post-POSIX Single-Level Stores, Exact Rational Attention-R8 + Kulisch 4,352-Bit Ledgers, Horizon H62 37-PD seL4 HIL Consensus, 11-ISA Bit-Invariance, and Charon/Aeneas Six-Kernel Lean 4.36.0 Proof Replay) runnable in one command on commodity laptops, Linux RAPL hosts, NVIDIA Jetson shunts, or AMD Kria KV260 shunts.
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

- [Data and code](https://research.openie.dev/data/): Reproducibility paths, SHA-256 digests, OpenTimestamps and drand pre-registrations, and energy labels (\`est_j\`, \`reported_j\`, \`measured_j\`).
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

Papers have translated editions, marked as translations of the English version, which prevails. Pages with only a translated title and abstract say so and link the English full text. URL pattern: https://research.openie.dev/<lang>/papers/<slug>/ with lang in ${langs}. Example: https://research.openie.dev/ja/papers/rce/
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
