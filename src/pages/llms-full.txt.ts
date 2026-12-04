import type { APIRoute } from 'astro';
import { getExportedStudies, getRceSpecChapters, LIVING_INSTRUMENTS } from '../lib/markdownExport';

export const GET: APIRoute = async () => {
  const exported = await getExportedStudies();
  const specChapters = getRceSpecChapters();

  const header = `# OpenIE Research — Full Corpus (llms-full.txt)

> Research by David Charlot at Open Interface Engineering, Inc., published free so that anyone can read, reproduce and reuse it.
> Compact index: https://research.openie.dev/llms.txt
> Structured JSON catalog: https://research.openie.dev/catalog.json
> Agent card (v2.3.0): https://research.openie.dev/.well-known/agent-card.json (Constellation agent JSON v2.3.0: https://research.openie.dev/.well-known/agent.json · WebMCP: https://research.openie.dev/webmcp-tools.js & https://research.openie.dev/js/webmcp.js)
> Atom feed: https://research.openie.dev/feed.xml
> OpenIE Chronicle (70 entries): https://blog.openie.dev (index: https://blog.openie.dev/llms.txt · JSON: https://blog.openie.dev/live/blog-corpus.json · verification & replication: https://blog.openie.dev/verification/ · syndication: https://blog.openie.dev/syndication/ & https://blog.openie.dev/medium/<slug>/)
> Ecosystem scope: 38 Primary Study Routes (37 studies.json studies + Constellation, 15 languages: en + 14 localized = 518 localized pages, 363 full-text pages incl. 100% 37/37 across all 9 full-corpus languages es, fr, de, pt, zh-Hans, zh-Hant, ja, hi, ar plus Studies #22 & #34–#38 across ko, ru, id, vi, tr; incl. Study #38 Computational RAID for Liquid Silicon, Study #37 Beyond Sensory Channel Collapse & @sense BCI Intent, Study #36 Liquid Language Lambda* & 64B LIQB1, Study #35 candidate L*_phi w/ 131 census v1 retired as headline, & Study #34 Three-Body Solution) · 25 Guided Labs (https://research.openie.dev/tutorials/ incl. Lab #25 lab-25-ucb-v2-3-sensory-bci-raid-h66 & Lab #24 lab-24-liquid-language-liqb1-ncl) · 28 Apache-2.0 Replication Kits (https://research.openie.dev/replication/ incl. Kit #28 #computational-raid-liquid-silicon & Kit #27 #ucb-v2-3-sensory-bci-computational-raid-h66) · 100+ Primary /data/ Artifacts (incl. ucb-v2-3-manifest.json, treesitter-cst-conformance.json, liquid-sensory-channels-conformance.json, computational-raid-conformance.json, sensory-channels/manifest.json, liquid-raid/manifest.json, liquid-language/manifest.json & lstar/manifest.json) · 31 Research Radio Broadcasts (https://research.openie.dev/radio/ ep01..ep31 incl. ep31-ucb-v2-3-sensory-bci-computational-raid-h66-jouledb-v0-42) + 41 TV Study Sets (205 films) + 72 Braille Transcripts (73 HTML pages) · UCB v2.3.0 (@ 3514d91, 27 #![forbid(unsafe_code)] crates, 372 measured grammars + ucb-treesitter 6 C CST / 690 productions / 411 census, ucb-liquid v2.3 @sense 32/32 + 8/8 ERN + 64B LIQB1, ucb-silicon::raid Freivalds Fp61 + LCC K=4/N=8 + 10/10 zero-bit targets, 59 Lean 4.36 theorems & 24/24 Open Standards) · Horizon H66 (@ 5b0bbc2, 44-PD seL4 O(1) EpochMux, 64-slot VirtIO TX reclaim, 7-board ARMv8-EL2/RISC-V64 boot parity, 5-cipher Sovereign CryptoProfile, DICE/PUF EAT, 36L Qwen3 MMR, 201 WaiosProofs theorems) · JouleDB v0.42.0 (@ 0a37edb, 140 MCP, 83-format CAS, DynamicPGM 736.34x, JMDL\\x01/JMJD\\x01 zero-scan CDC DBSP 10,045.9x lower write amp, 270.4 ms 1.32x SF=1 & 1.21x SF=10 TPC-H, 8/8 PG18.7 OLTP 23,206 TPS & 4.70x F_FULLFSYNC) · Commons Scholar v96 / v0.70.0 (@ bb7c13d, 80 MCP, 55 discovery / 36 OA langs, https://scholar.askdavidc.ai/liquid , /watch , /truth-lock , /treesitter , /threebody , /bonding , /dreaming , /quantum , /standards , /substrate , /silicon, 478/478 CDP) · MathGround v85.0.0 (@ e6a67ec / 8be6222, Phase LXXX HMI 10.9, 524 MCP + 8-tool --core, 1,080 pillars, 368 waves, 84 gates, 585 Lean proofs) · Wateringhole v0.94.0 (@ d765bfdf, Wave 78 z=51, 233 tools, 216 MCP, 108 apps, 103 OpenAPI paths) · Ferrum v70.0.0 (@ 3e4613b1, Wave 28, 572 MCP across 149/149 crates, 31 WGSL @compute kernels) · waibrowser v64.0.0 (@ a7101fe, 68/68 postures, 36-locale RTL, 208/208 WPT, 1,385/1,385 C1-C688) · PSCI Wave 12 (@ de75223 / 7bb0251, 168 tools, 98 skills) · post-binary v1.8.0 (@ e17c106, BitNet b1.58-2B-4T W1.58A8 + Q8_G64 0-ULP lm_head, P2.4 100k wgpu RNS-1024, Check #50) · Cleanroom (https://cleanroom.openie.dev/physical/ + ?power=dreaming + flowRS Gate EU 2023/1230)
> Multimodal Live Voice, Vision & Co-Pilot: https://research.openie.dev/live/ · corpus: https://research.openie.dev/live/hmi-corpus.json · cross-origin SDK: https://research.openie.dev/live/openie-ecosystem-dock.js · broadcast co-pilots: https://research.openie.dev/tv/ , https://research.openie.dev/radio/ , https://research.openie.dev/syndication/medium/<slug>/ , https://research.openie.dev/living/<slug>/
> Epistemic & energy contract: Signed Provenance · Self-Checked (BLAKE3 + Ed25519; not external peer review) | measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered (strictly orthogonal, never summed across classes) | Clopper-Pearson binomial bounds
> Data and reproducibility digests (100+ primary /data/ receipts): https://research.openie.dev/data/
> Glossary: https://research.openie.dev/glossary/

## Table of Included Studies (${exported.length})

${exported.map((s, i) => `${i + 1}. **${s.title}** (\`${s.id}\`, revision \`${s.revisionHash}\`, ${s.revisionDate}) — Web: ${s.url} · Markdown: ${s.markdownUrl} · PDF: ${s.pdf}`).join('\n')}

## Interactive Living Instruments (/living/)

${LIVING_INSTRUMENTS.map((inst) => `- **${inst.title}**: ${inst.url} — ${inst.description} Controls: ${inst.controls.join('; ')}.`).join('\n')}

## RCE Specification Chapters (/rce/spec/)

${specChapters.map((c) => `- [${c.title}](${c.url})`).join('\n')}

================================================================================
`;

  const fullCorpus = exported
    .map((s) => `\n<!-- BEGIN STUDY: ${s.id} -->\n${s.markdownDocument}\n<!-- END STUDY: ${s.id} -->\n`)
    .join('\n================================================================================\n');

  return new Response(header + fullCorpus, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
