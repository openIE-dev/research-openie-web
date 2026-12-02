import type { APIRoute } from 'astro';
import { getExportedStudies } from '../../lib/markdownExport';

const BASE = 'https://research.openie.dev';

export const GET: APIRoute = async () => {
  const exported = await getExportedStudies();
  const card = {
    name: 'OpenIE Research',
    aliases: ['research.openie.dev', 'Open Interface Engineering Research'],
    version: '1.6.0',
    description:
      'Open-access 31-study research catalog (with 248 full 8-language translated editions across zh-Hans, es, fr, de, ja, pt, hi, ar), full-text Markdown & LaTeX twins, stamped PDFs, reproducibility digests, RCE language specification chapters, Kepler-vs-Tycho Residual Fabric Utilization, Workload Break-Even & Priority-9 FormJEPA 12.226 J measured_j Fabric-Schedule Synthesis (/automation-pipelines/#tco-break-even, /papers/residual-fabric-utilization/, & /data/formjepa_fabric_schedule_thor_ina238.json), Phase-7 9-target Liquid Silicon bridge (/liquid-silicon/, 80-step SkyWater 130nm GDSII wafer photomask, Artix-7/iCE40 0-DSP bitstreams, 2^32 Bitwuzla+Z3 SMT sign-off & Future-Present Titans speculative decode), Silicon Constellation (/hardware-constellation/, 11 CPU ISAs, 14 compute fabrics, 155 + 6 zero-axiom Lean 4.36.0 kernels & Horizon H64 41-PD seL4 HIL), Language Constellation & Universal Coding Basis v1.0.0 (/constellation/ & /papers/universal-coding-basis/, 12,117 languages / 270 grammars / ucb-hourglass / 5th native WebGPU WGSL target / 400/400 cleanroom/spec v1 / Lux ~309 us Design Control Plane), JouleDB v0.35.0 (27-format CAS, 1.82s TPC-H SF=10, 112 MCP tools) & Scholar Commons v84 (69-tool MCP, 13 v0.58.0 SDKs, https://scholar.askdavidc.ai/hourglass), 18 guided interactive labs (/tutorials/), 18 standalone Apache-2.0 Replication Kits (/replication/), 25 Research Radio broadcasts (/radio/), interactive /living/ observatories, Sovereign Multimodal Voice/Vision Co-Pilot (/live/ & openie-ecosystem-dock.js), and companion 65-entry Chronicle (blog.openie.dev) under Signed Provenance · Self-Checked and strict measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered non-mixing.',
    documentationUrl: `${BASE}/llms.txt`,
    provider: {
      organization: 'Open Interface Engineering, Inc.',
      url: 'https://openie.dev',
    },
    capabilities: {
      extendedAgentCard: false,
      pushNotifications: false,
      streaming: false,
    },
    defaultInputModes: ['text/plain', 'application/json'],
    defaultOutputModes: ['text/markdown', 'application/json', 'text/html', 'application/pdf'],
    skills: [
      {
        id: 'discover_and_search_catalog',
        name: 'Search and browse all studies, sections, and keywords',
        description:
          'Fetch /catalog.json for the structured study index (including section anchors, keywords, revisions, and twin URLs), /llms.txt for a compact Markdown index, or /?q=<query> for interactive filtered search.',
        inputModes: ['text/plain'],
        outputModes: ['application/json', 'text/markdown', 'text/html'],
        tags: ['search', 'catalog', 'research', 'json', 'llms-txt'],
        examples: [
          `${BASE}/catalog.json`,
          `${BASE}/llms.txt`,
          `${BASE}/?q=deterministic+null`,
          `${BASE}/?q=LUT6`,
        ],
      },
      {
        id: 'read_fulltext_markdown',
        name: 'Read clean full-text Markdown of any paper or the entire corpus',
        description:
          'Every paper and white paper exposes a resolved zero-HTML Markdown twin at /papers/<id>.md or /products/<id>.md, and the full combined corpus is available at /llms-full.txt.',
        inputModes: ['text/plain'],
        outputModes: ['text/markdown', 'text/plain'],
        tags: ['markdown', 'papers', 'llms-full', 'rag', 'citations'],
        examples: [
          `${BASE}/papers/residual-fabric-utilization.md`,
          `${BASE}/papers/universal-coding-basis.md`,
          `${BASE}/papers/liquid-silicon.md`,
          `${BASE}/papers/software-automation-pipelines.md`,
          `${BASE}/papers/deterministic-null.md`,
          `${BASE}/papers/lut-adapt.md`,
          `${BASE}/papers/rce.md`,
          `${BASE}/papers/rce-form-jepa.md`,
          `${BASE}/products/mei.md`,
          `${BASE}/llms-full.txt`,
        ],
      },
      {
        id: 'interact_with_living_instruments',
        name: 'Drive interactive living figures via URL parameters or WebMCP tools',
        description:
          'Interactive instruments under /living/, /liquid-silicon/, /hardware-constellation/, /automation-pipelines/, /constellation/, and /standards/ accept URL query parameters for deterministic state deep-linking and expose browser WebMCP tools (document.modelContext) plus window.openieLivingLab methods.',
        inputModes: ['text/plain', 'application/json'],
        outputModes: ['text/html', 'application/json'],
        tags: ['interactive', 'living-figures', 'webmcp', 'simulators', 'wasm', 'constellation', 'liquid-silicon', 'hardware-constellation', 'automation-pipelines'],
        examples: [
          `${BASE}/liquid-silicon/`,
          `${BASE}/hardware-constellation/`,
          `${BASE}/automation-pipelines/`,
          `${BASE}/constellation/`,
          `${BASE}/standards/`,
          `${BASE}/replication/`,
          `${BASE}/living/deterministic-null/?track=exp002&T=600&hit=0.72`,
          `${BASE}/living/lut-adapt/?p0=0.75&dt=1500&model=lfm&arm=wake`,
          `${BASE}/tv/`,
          `${BASE}/radio/`,
          `${BASE}/tutorials/`,
          `${BASE}/tutorials/?lab=lab-18-formjepa-fabric-schedule`,
          'https://scholar.askdavidc.ai/hourglass',
          `${BASE}/living/fpga-sim/`,
          `${BASE}/rce/spec/`,
        ],
      },
      {
        id: 'verify_data_and_reproducibility',
        name: 'Inspect cryptographic pre-registrations, PDF stamps, and energy labels',
        description:
          'Read /data/ and /replication/ (18 standalone Apache-2.0 kits including Kits #11-#18 for Phase-7 9-target Liquid Silicon + SkyWater 130nm GDSII + Dual-FPGA + 2^32 SMT, Post-POSIX Single-Level Stores, Numeric Regime R8 + Kulisch 4,352-Bit Ledgers, Horizon H64 41-PD seL4 HIL + 0 ns DWMAC4 PPS0, 11-ISA Invariance, 155 + 6 Zero-Axiom Six-Kernel Lean 4.36.0 Extraction, Universal Coding Basis v1.0.0 ucb-hourglass + 5th native WebGPU WGSL target + 400/400 cleanroom/spec v1 + Lux Design Gate, and Priority-9 FormJEPA 12.226 J measured_j Fabric-Schedule Synthesis + Workload Break-Even Falsifiers) for repository paths, SHA-256/BLAKE3 digests, IETF RFC 9052 COSE_Sign1 receipts, OpenTimestamps and drand pre-registrations, and energy measurement class separation (est_j, reported_j, measured_j), and /pdfs/stamps.json for page-to-PDF hashes.',
        inputModes: ['text/plain'],
        outputModes: ['text/html', 'application/json'],
        tags: ['reproducibility', 'preregistration', 'drand', 'opentimestamps', 'energy', 'cose-sign1'],
        examples: [
          `${BASE}/data/`,
          `${BASE}/replication/`,
          `${BASE}/data/formjepa_fabric_schedule_thor_ina238.json`,
          `${BASE}/data/formjepa_fabric_schedule_m3_ultra.json`,
          `${BASE}/data/formjepa_schedule_bench.rs`,
          `${BASE}/data/#universal-coding-basis`,
          `${BASE}/data/#liquid-silicon`,
          `${BASE}/data/#deterministic-null`,
          `${BASE}/pdfs/stamps.json`,
          `${BASE}/changelog/`,
          'https://blog.openie.dev/verification/',
          'https://blog.openie.dev/llms.txt',
        ],
      },
      {
        id: 'engage_multimodal_live_copilot_and_chronicle',
        name: 'Launch Sovereign Multimodal Voice/Vision Co-Pilot, Scholar v84 / JouleDB v0.35.0 Bus, 25 Radio Broadcasts & 65-Entry Chronicle',
        description:
          'Fetch /live/hmi-corpus.json (study & hub cards with Clopper-Pearson bounds, fired falsifiers, and Measured/Reported/Estimated/Unmetered separation) and https://blog.openie.dev/live/blog-corpus.json (65 Chronicle entries), connect to Scholar Commons v84 (69 MCP tools, 13 v0.58.0 SDKs, https://scholar.askdavidc.ai/hourglass) and JouleDB v0.35.0 (27-format CAS, 1.82s TPC-H SF=10, 112 MCP tools), browse 18 Guided Labs (/tutorials/) and 25 Research Radio broadcasts (/radio/), embed https://research.openie.dev/live/openie-ecosystem-dock.js across *.openie.dev, or inspect canonical syndication at /syndication/ and /syndication/medium/<slug>/.',
        inputModes: ['text/plain', 'application/json'],
        outputModes: ['application/json', 'text/html', 'text/markdown'],
        tags: ['multimodal', 'voice', 'vision', 'copilot', 'chronicle', 'provenance', 'scholar', 'jouledb'],
        examples: [
          `${BASE}/live/`,
          `${BASE}/live/hmi-corpus.json`,
          `${BASE}/live/openie-ecosystem-dock.js`,
          `${BASE}/syndication/`,
          'https://scholar.askdavidc.ai/hourglass',
          'https://blog.openie.dev',
          'https://blog.openie.dev/live/blog-corpus.json',
          'https://blog.openie.dev/syndication/',
        ],
      },
    ],
    supportedInterfaces: [
      { protocolBinding: 'https://llmstxt.org', protocolVersion: '1.0', url: `${BASE}/llms.txt` },
      { protocolBinding: 'https://llmstxt.org/full', protocolVersion: '1.0', url: `${BASE}/llms-full.txt` },
      { protocolBinding: 'https://llmstxt.org', protocolVersion: '1.0', url: 'https://blog.openie.dev/llms.txt' },
      { protocolBinding: 'https://schema.org/DataCatalog', protocolVersion: '1.2.0', url: `${BASE}/catalog.json` },
      { protocolBinding: 'https://schema.org/Dataset', protocolVersion: '1.0', url: `${BASE}/live/hmi-corpus.json` },
      { protocolBinding: 'https://webmachinelearning.github.io/webmcp', protocolVersion: 'draft', url: `${BASE}/webmcp-tools.js` },
      { protocolBinding: 'https://www.rfc-editor.org/rfc/rfc4287', protocolVersion: '1.0', url: `${BASE}/feed.xml` },
    ],
    epistemicContract: {
      provenanceStatus: 'Signed Provenance · Self-Checked',
      externalPeerReviewed: false,
      orthogonalityRule: 'measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered',
      verificationUrl: 'https://blog.openie.dev/verification/',
    },
    studyCount: exported.length,
    studyIds: exported.map((s) => s.id),
  };

  return new Response(JSON.stringify(card, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
