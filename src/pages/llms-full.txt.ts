import type { APIRoute } from 'astro';
import { getExportedStudies, getRceSpecChapters, LIVING_INSTRUMENTS } from '../lib/markdownExport';

export const GET: APIRoute = async () => {
  const exported = await getExportedStudies();
  const specChapters = getRceSpecChapters();

  const header = `# OpenIE Research — Full Corpus (llms-full.txt)

> Research by David Charlot at Open Interface Engineering, Inc., published free so that anyone can read, reproduce and reuse it.
> Compact index: https://research.openie.dev/llms.txt
> Structured JSON catalog: https://research.openie.dev/catalog.json
> Agent card (v1.9.0): https://research.openie.dev/.well-known/agent-card.json
> Atom feed: https://research.openie.dev/feed.xml
> OpenIE Chronicle (66 entries): https://blog.openie.dev (index: https://blog.openie.dev/llms.txt · JSON: https://blog.openie.dev/live/blog-corpus.json · verification & replication: https://blog.openie.dev/verification/ · syndication: https://blog.openie.dev/syndication/ & https://blog.openie.dev/medium/<slug>/)
> Ecosystem scope: 34 Research Studies (256 full-text localized editions across 32 papers x 8 languages, incl. Study #33 @ 652b5b6) · 22 Guided Labs (https://research.openie.dev/tutorials/) · 24 Apache-2.0 Replication Kits (https://research.openie.dev/replication/) · 30 Primary /data/ Artifacts · 28 WAI1 Research Radio Episodes (https://research.openie.dev/radio/ ep01..ep28) + 40 TV Study Sets (200 films) · UCB v1.6.0 (@ 09e0b85, 21 #![no_std] crates, 302 grammars & 24/24 Open Standards) · Three-Body TBS-F6 (TI SPRU011 555/217 us FFT & Periodic Stack 265/34/232) · JouleDB v0.38.0 (@ 397e2d0, 124 MCP tools, 51-format CAS, RoaringBitmap32 20.62x, DBSP_JOIN_SYNC, 1.50x TPC-H SF=1 w/ 8 wins, 8/8 PG18 OLTP) · Commons Scholar v90 / v0.64.0 (@ 31a7ca7, 75 MCP tools, 13 v0.64.0 SDKs, https://scholar.askdavidc.ai/quantum , /standards , /substrate , /silicon) · MathGround v79.0.0 (500 MCP tools, 982 pillars, 555 Lean proofs) · Wateringhole v0.88.0 (209 tools / 192 MCP) · Cleanroom (https://cleanroom.openie.dev/physical/ + ?power=dreaming + flowRS Gate EU 2023/1230)
> Multimodal Live Voice, Vision & Co-Pilot: https://research.openie.dev/live/ · corpus: https://research.openie.dev/live/hmi-corpus.json · cross-origin SDK: https://research.openie.dev/live/openie-ecosystem-dock.js · broadcast co-pilots: https://research.openie.dev/tv/ , https://research.openie.dev/radio/ , https://research.openie.dev/syndication/medium/<slug>/ , https://research.openie.dev/living/<slug>/
> Epistemic & energy contract: Signed Provenance · Self-Checked (BLAKE3 + Ed25519; not external peer review) | measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered (strictly orthogonal, never summed across classes) | Clopper-Pearson binomial bounds
> Data and reproducibility digests (30 primary /data/ receipts): https://research.openie.dev/data/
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
