import type { APIRoute } from 'astro';
import { getExportedStudies, getRceSpecChapters, LIVING_INSTRUMENTS } from '../lib/markdownExport';

export const GET: APIRoute = async () => {
  const exported = await getExportedStudies();
  const specChapters = getRceSpecChapters();

  const header = `# OpenIE Research — Full Corpus (llms-full.txt)

> Research by David Charlot at Open Interface Engineering, Inc., published free so that anyone can read, reproduce and reuse it.
> Compact index: https://research.openie.dev/llms.txt
> Structured JSON catalog: https://research.openie.dev/catalog.json
> Agent card (v2.0.0): https://research.openie.dev/.well-known/agent-card.json (Constellation agent JSON v2.0.0: https://research.openie.dev/.well-known/agent.json · WebMCP: https://research.openie.dev/webmcp-tools.js & https://research.openie.dev/js/webmcp.js)
> Atom feed: https://research.openie.dev/feed.xml
> OpenIE Chronicle (66 entries): https://blog.openie.dev (index: https://blog.openie.dev/llms.txt · JSON: https://blog.openie.dev/live/blog-corpus.json · verification & replication: https://blog.openie.dev/verification/ · syndication: https://blog.openie.dev/syndication/ & https://blog.openie.dev/medium/<slug>/)
> Ecosystem scope: 35 Primary Study Routes (34 studies.json studies + Constellation, 272 / 272 full-text localized editions across 34 papers x 8 languages, incl. Study #34 Three-Body Solution & Study #35 candidate L*_phi w/ 131 census v1 retired as headline) · 23 Guided Labs (https://research.openie.dev/tutorials/ incl. Lab #23 lab-23-ucb-v2-0-threebody-arrive-lstar) · 25 Apache-2.0 Replication Kits (https://research.openie.dev/replication/ incl. Kit #25 #ucb-v2-0-threebody-arrive-lstar) · 72 Primary /data/ Artifacts (incl. ucb-v2-0-manifest.json, threebody-v2-0-conformance.json, bonding-arrive-v1-9-conformance.json, dreaming-v1-7-conformance.json, landauer-v3-40.jsonl & 26 Wave-1+2 artifacts in /data/lstar/manifest.json) · 30 Research Radio Broadcasts (https://research.openie.dev/radio/ ep01..ep30 incl. ep29-ideal-language-derivation-lstar-wave2 & ep30-ucb-v2-0-threebody-lstar-jouledb-v0-40-mathground-v82) + 41 TV Study Sets (205 films) · UCB v2.0.0 (@ 26f9f2a, 24 #![no_std] crates, 350 grammars, ucb-threebody Landauer v3 selected23, BondWord(u32) 144/144, ucb-arrive 270/270, ucb-dreaming & 24/24 Open Standards) · Three-Body TBS-F1..TBS-F6 (TI SPRU011 555/217 us FFT & Periodic Stack 265/34/232) · JouleDB v0.40.0 (@ 0ecbd2c, 132 MCP, 67-format CAS, FastLanes-1024, SuRF, 3-table CDC DBSP, 298.9 ms SF=1 & 1.34x SF=10 TPC-H) · Commons Scholar v93 / v0.67.0 (@ 3ac6b9b, 78 MCP, https://scholar.askdavidc.ai/threebody , /bonding , /dreaming , /quantum , /standards , /substrate , /silicon) · MathGround v82.0.0 (@ 741afa4, HMI 10.6, 512 MCP, 1,032 pillars, 356 waves, 81 gates, 570 Lean proofs) · Wateringhole v0.91.0 (@ 320bea83, 221 tools, 204 MCP, 102 apps) · Ferrum v68.0.0 (556 MCP) · waibrowser v62.0.0 (64/64 postures) · PSCI Wave 10 · Cleanroom (https://cleanroom.openie.dev/physical/ + ?power=dreaming + flowRS Gate EU 2023/1230)
> Multimodal Live Voice, Vision & Co-Pilot: https://research.openie.dev/live/ · corpus: https://research.openie.dev/live/hmi-corpus.json · cross-origin SDK: https://research.openie.dev/live/openie-ecosystem-dock.js · broadcast co-pilots: https://research.openie.dev/tv/ , https://research.openie.dev/radio/ , https://research.openie.dev/syndication/medium/<slug>/ , https://research.openie.dev/living/<slug>/
> Epistemic & energy contract: Signed Provenance · Self-Checked (BLAKE3 + Ed25519; not external peer review) | measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered (strictly orthogonal, never summed across classes) | Clopper-Pearson binomial bounds
> Data and reproducibility digests (65 primary /data/ receipts): https://research.openie.dev/data/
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
