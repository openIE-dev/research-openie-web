import type { APIRoute } from 'astro';
import { getExportedStudies } from '../../lib/markdownExport';

const BASE = 'https://research.openie.dev';

export const GET: APIRoute = async () => {
  const exported = await getExportedStudies();
  const card = {
    name: 'OpenIE Research',
    aliases: ['research.openie.dev', 'Open Interface Engineering Research'],
    version: '1.7.0',
    description:
      'Open-access 40-entry research & media catalog (32 papers + 2 whitepaper products, with 248+ full 8-language translated editions across zh-Hans, es, fr, de, ja, pt, hi, ar), full-text Markdown & LaTeX twins, stamped PDFs, reproducibility digests, RCE language specification chapters, Kepler-vs-Tycho Residual Fabric Utilization, Six-Tier Formulaic Mastery & Code+Simulation Dreaming (/papers/formulaic-mastery-dreaming/, Kits #20 & #21 @ 652b5b6), Proposition E4 cold brownfield PR benchmark (@ fab4cf5) & Priority-9 FormJEPA 12.226 J measured_j Fabric-Schedule Synthesis (/automation-pipelines/#tco-break-even, /papers/residual-fabric-utilization/, & /data/formjepa_fabric_schedule_thor_ina238.json), Phases 1–9 Liquid Silicon bridge (/liquid-silicon/, @ db58d86: 80-step SkyWater 130nm GDSII wafer photomask + 46,918-MOSFET post-layout OpenRCX SPEF ngspice 47 sign-off, 5 silicon vendors, Artix-7/iCE40 0-DSP bitstreams, 2^32 Bitwuzla+Z3 SMT sign-off, Future-Present Titans speculative decode, & 20 Lean / 6 Kani proofs), Silicon Constellation (/hardware-constellation/, 11 CPU ISAs, 14 compute fabrics, Horizon H65 43-PD seL4 HIL + 3-graph DMA-BUF QnnMem + Alif E7 10-stage Vela + DWMAC4 TSN + Slot Q & 189 WaiosProofs Lean 4.36.0 theorems), Language Constellation & Universal Coding Basis v1.2.0 (/constellation/ & /papers/universal-coding-basis/, @ 478b769: 17 crates / 12,117 languages / 286 Tree-sitter grammars / Lean 4.36.0 N=64 17,920-bit MDL proof / ucb-cospan / ucb-fabric R1–R5 / <16 ms edit-time LSP / ucb-hourglass / WebGPU WGSL / Lux ~309 us Design Control Plane), JouleDB v0.36.0 (35-format CAS, 1.52s TPC-H SF=10, 116 MCP tools) & Scholar Commons v86 (68 full / 8 core MCP tools, v0.60.0 SDKs, https://scholar.askdavidc.ai/hourglass), 20 guided interactive labs (/tutorials/), 22 standalone Apache-2.0 Replication Kits (/replication/), 26 Research Radio broadcasts (/radio/), interactive /living/ observatories, Sovereign Multimodal Voice/Vision Co-Pilot (/live/ & openie-ecosystem-dock.js), and companion 66-entry Chronicle (blog.openie.dev) under Signed Provenance · Self-Checked and strict measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered non-mixing.',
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
          `${BASE}/tutorials/?lab=lab-20-ucb-cospan-fabric-mdl`,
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
          'Read /data/ and /replication/ (22 standalone Apache-2.0 kits across the 40-entry / 32-paper + 2-product catalog, including Kits #11-#22 for Phases 1–9 Liquid Silicon 46,918-MOSFET post-layout SkyWater 130nm SPICE + 5 silicon vendors + 20 Lean / 6 Kani proofs, Post-POSIX Single-Level Stores, Numeric Regime R8 + Kulisch 4,352-Bit Ledgers, Horizon H65 43-PD seL4 HIL + 3-graph DMA-BUF QnnMem + Alif E7 10-stage Vela + DWMAC4 TSN + Slot Q + 189 WaiosProofs, 11-ISA Invariance, Zero-Axiom Six-Kernel Lean 4.36.0 Extraction, Universal Coding Basis v1.2.0 @ 478b769 across 17 crates / 286 grammars / N=64 MDL Lean proof / ucb-cospan / ucb-fabric R1–R5 / <16 ms LSP / Lux Gate, Priority-9 FormJEPA 12.226 J measured_j Fabric-Schedule Synthesis, Proposition E4 @ fab4cf5 cold brownfield PR benchmark, Paired Structuring & E1/E3 Crossing @ 652b5b6, and Six-Tier Formulaic Mastery Dreaming @ 652b5b6) for repository paths, SHA-256/BLAKE3 digests, IETF RFC 9052 COSE_Sign1 receipts, OpenTimestamps and drand pre-registrations, and energy measurement class separation (est_j, reported_j, measured_j, with TI INA3221 and TI INA238 never summed), and /pdfs/stamps.json for page-to-PDF hashes.',
        inputModes: ['text/plain'],
        outputModes: ['text/html', 'application/json'],
        tags: ['reproducibility', 'preregistration', 'drand', 'opentimestamps', 'energy', 'cose-sign1'],
        examples: [
          `${BASE}/data/`,
          `${BASE}/replication/`,
          `${BASE}/data/cospan-v1-1-benchmarks.json`,
          `${BASE}/data/fabric-v1-2-benchmarks.json`,
          `${BASE}/data/basis-optimality.lean`,
          `${BASE}/data/liquid_post_layout_gdsii_spef_spice.json`,
          `${BASE}/data/liquid_kani6_lean20_formal_summary.json`,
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
        name: 'Launch Sovereign Multimodal Voice/Vision Co-Pilot, Scholar v86 / JouleDB v0.36.0 Bus, 26 Radio Broadcasts & 66-Entry Chronicle',
        description:
          'Fetch /live/hmi-corpus.json (study & hub cards across 40 catalog entries / 32 papers + 2 products with Clopper-Pearson bounds, fired falsifiers, and Measured/Reported/Estimated/Unmetered separation) and https://blog.openie.dev/live/blog-corpus.json (66 Chronicle entries), connect to Scholar Commons v86 (68 full / 8 core MCP tools, v0.60.0 SDKs, https://scholar.askdavidc.ai/hourglass) and JouleDB v0.36.0 (35-format CAS, 1.52s TPC-H SF=10, 116 MCP tools), browse 20 Guided Labs (/tutorials/), 22 Replication Kits (/replication/), and 26 Research Radio broadcasts (/radio/), embed https://research.openie.dev/live/openie-ecosystem-dock.js across *.openie.dev, or inspect canonical syndication at /syndication/ and /syndication/medium/<slug>/.',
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
