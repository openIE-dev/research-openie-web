/*
 * research.openie.dev Static WebMCP & Wave-17 Agent Discovery Manifest (/js/webmcp.js, v2.3.0).
 *
 * Complements /webmcp-tools.js with zero-dependency Wave-17 ecosystem spine metadata,
 * Studies #36, #37 & #38 (Liquid Language Lambda*, @sense BCI Intent, Computational RAID),
 * UCB v2.3.0 (@ 3514d91, 27 crates), Horizon H66 (@ 5b0bbc2, 44-PD seL4),
 * Guided Lab #25, Replication Kit #27, Research Radio Episode #31, and verified /data/ digests.
 */
(function () {
  'use strict';

  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  var BASE = 'https://research.openie.dev';
  var MANIFEST = {
    schema: 'openie.research.webmcp.v2.3',
    version: '2.3.0',
    provenance_status: 'Signed Provenance · Self-Checked',
    orthogonality_rule: 'measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered',
    counts: {
      primary_study_routes: 38,
      studies_json_entries: 37,
      languages_total: 15,
      localized_languages: 14,
      full_corpus_languages: 9,
      full_text_localized_pages: 363,
      localized_editions: 518,
      guided_labs: 25,
      replication_kits: 28,
      primary_data_artifacts: 100,
      radio_broadcasts: 31,
      braille_transcripts: 72,
      braille_html_pages: 73,
      tv_study_sets: 41,
      tv_films: 205,
      chronicle_entries: 70
    },
    ecosystem: {
      ucb: 'v2.3.0 (@ 3514d91, 27 #![forbid(unsafe_code)] crates, 372 measured grammars / 411 census + ucb-treesitter 6 C CST / 690 productions, ucb-liquid v2.3 @sense + ERN veto + 64B LIQB1, ucb-silicon::raid Freivalds Fp61 + LCC K=4/N=8 + 10/10 zero-bit targets, 59 Lean 4.36 theorems, 24/24 Open Standards)',
      horizon: 'H66 (@ 5b0bbc2, 44-PD seL4 O(1) EpochMux, 64-slot VirtIO TX reclaim, 7-board ARMv8-EL2/RISC-V64 boot parity, 5-cipher Sovereign CryptoProfile, DICE/PUF EAT, 36L Qwen3 MMR, 201 WaiosProofs theorems)',
      jouledb: 'v0.42.0 (@ 0a37edb, 140 MCP, 83-format CAS, DynamicPGM 736.34x, JMDL\\x01/JMJD\\x01 zero-scan CDC DBSP 10,045.9x lower write amp, 270.4 ms 1.32x SF=1 & 1.21x SF=10 TPC-H, 8/8 PG18.7 OLTP 23,206 TPS & 4.70x F_FULLFSYNC)',
      commons_scholar: 'v96 (v0.70.0 @ bb7c13d, 80 MCP, 55 discovery / 36 OA langs, https://scholar.askdavidc.ai/liquid, /watch, /truth-lock, 478/478 CDP)',
      mathground: 'v85.0.0 (@ e6a67ec / 8be6222, Phase LXXX HMI 10.9, 524 MCP + 8-tool --core, 1,080 pillars, 368 waves, 84 gates, 585 Lean proofs)',
      wateringhole: 'v0.94.0 (@ d765bfdf, Wave 78 z=51, 233 tools, 216 MCP, 108 apps, 103 OpenAPI paths)',
      ferrum: 'v70.0.0 (@ 3e4613b1, Wave 28, 572 MCP across 149/149 strict crates, 31 WGSL @compute Studio kernels)',
      waibrowser: 'v64.0.0 (@ a7101fe, 68/68 postures, 36-locale RTL, 208/208 WPT, 1,385/1,385 C1-C688)',
      psci: 'Wave 12 (@ de75223 / 7bb0251, Phases 133-136, 168 tools, 98 skills)',
      post_binary: 'v1.8.0 (@ e17c106, BitNet b1.58-2B-4T W1.58A8 + Q8_G64 0-ULP lm_head, P2.4 100k wgpu RNS-1024, Check #50)'
    },
    wave17_highlights: {
      study_36: {
        id: 'liquid-language',
        url: BASE + '/papers/liquid-language/',
        status: 'Derived partition-invariant rank-5 Lambda* (Lean 4 L1..L8), 64B LIQB1 (0/32 collisions), 37 DOIs, clockless NCL TH22 SV'
      },
      study_37: {
        id: 'sensory-channel-collapse-bci-intent',
        url: BASE + '/papers/sensory-channel-collapse-bci-intent/',
        observatory_url: BASE + '/living/liquid-channels/',
        status: '7x4=28 biophysical input atlas (34 modalities, 42 DOIs, 86.26% BCI-to-text loss), Lean 4 L9-L10, @sense 32/32 vs 0/32 1D word & 120/120 vs 4/120 w/ ERN veto',
        manifest_url: BASE + '/data/sensory-channels/manifest.json'
      },
      study_38: {
        id: 'computational-raid-liquid-silicon',
        url: BASE + '/papers/computational-raid-liquid-silicon/',
        status: 'Live 3-vendor digests (M3 Ultra + Zen 5 + i9-13900H reported_j) & 7/7 10k-trial RAID suite (Freivalds Fp61, LCC K=4/N=8, H0 -72.89% energy, LP striping, 10/10 zero-bit targets)',
        manifest_url: BASE + '/data/liquid-raid/manifest.json'
      },
      distinct_language_objects: [
        '131 census v1 surface AST names (theta ~= 8.8% G1 cutoff; 45 +- 1 at 25%; retired as headline)',
        '64 N64 BondWord(u32) compiler lowering IR generators (UCB v2.3.0 @ 3514d91)',
        'candidate L*_phi = argmin Lambda(C) (k = 10 + 1 seal on Finite+Interaction+Landauer floor; 24/24 -> C99)',
        '.liq 5-axis Lambda* + optional @sense/@joule 64B LIQB1 wire score (Lean 4 L1..L10)'
      ],
      guided_lab_25: BASE + '/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66',
      replication_kit_27: BASE + '/replication/#ucb-v2-3-sensory-bci-computational-raid-h66',
      radio_episode_31: {
        id: 'ep31-ucb-v2-3-sensory-bci-computational-raid-h66-jouledb-v0-42',
        url: BASE + '/radio/'
      }
    },
    ucb_v2_3_receipts: [
      { path: '/data/ucb-v2-3-manifest.json', bytes: 18080, sha256: '701276ef7c7e652f48b784e4468865c2d220db6609b80b99de06187868c413ea', blake3: 'bf7632928cc813ca30a508072e7adb1633e8f9f8dd794182bc60ca9fe02fda64' },
      { path: '/data/treesitter-cst-conformance.json', bytes: 32900, sha256: '85924c38efc4237d9394f6fcf89b390bf4e38ef3a84f61f3796fc26929afe6d5', blake3: '1db4a7d19f7902078c14094a5733b08a64849afbef28b71441cdccdfe7ef52e4' },
      { path: '/data/liquid-sensory-channels-conformance.json', bytes: 1972, sha256: 'd83ef8a7d1ab8c10ec82a65a851c29b133afdf3786e8dd35d8601259f43fef2e', blake3: 'e46be8a103939e2f92a5975f3b0fcd8ce54902a20290eb7d05193f8a9ad4ca69' },
      { path: '/data/computational-raid-conformance.json', bytes: 6203, sha256: '766253fe742e0370ef8f2707400478c8012defd10b7e20c1ae32cbdcdcf0c36c', blake3: 'b8664825982fc6eba11ffb59c0b349fda45a8cc332962f896c2dc14be324b07a' },
      { path: '/data/liquid-v2-2-conformance.json', bytes: 7655, sha256: '0603e9a7b01a247eebdf69fecdccb2e19104db87ffc879135349b384d4c7deda', blake3: '0aee026191af5202d35ba9fbd749701f2471a8b65a5c7e487948bbb4a240415e' },
      { path: '/data/silicon-v1-5-conformance.json', bytes: 12641, sha256: 'be8d3431e544eeeddec572ba801666e5f518b1a84b2276ce9dab8bec6f587c3a', blake3: '3dae61349501a92205f62cfa774d25727be109a29a536d4b43fad27a726d7299' },
      { path: '/data/liquid-silicon-9-targets.jsonl', bytes: 4178, sha256: 'f49c19b480048a406e0ee080202527d0715b9f34834c90ddc3c4e79a3066d98e', blake3: '6f67cb2f627089d2c7d12b29e220e826d7f9aa71f113649b9c1cdbcc4550e805' }
    ]
  };

  window.OPENIE_WEBMCP_MANIFEST = MANIFEST;
  if (window.openieResearchCatalog) {
    window.openieResearchCatalog.version = '2.3.0';
    window.openieResearchCatalog.wave17_manifest = MANIFEST;
  }

  if (!document.querySelector('script[src="/webmcp-tools.js"]')) {
    var s = document.createElement('script');
    s.src = '/webmcp-tools.js';
    s.defer = true;
    document.head.appendChild(s);
  }

  if (!window.isSecureContext) return;
  var mc = document.modelContext || navigator.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return;
  if (window.__openieStaticWebmcpV23Registered) return;
  window.__openieStaticWebmcpV23Registered = true;

  try {
    Promise.resolve(mc.registerTool({
      name: 'openie_get_wave17_manifest',
      title: 'Get OpenIE Research v2.3.0 Wave-17 Manifest & Checksummed /data/ Receipts',
      description: 'Returns Agent Card v2.3.0 counts, UCB v2.3.0 (@ 3514d91, 27 crates, ucb-treesitter 6 C CST / 690 productions / 411 census, ucb-liquid v2.3 @sense, ucb-silicon::raid 10/10 targets), Studies #36–#38, Horizon H66 (@ 5b0bbc2, 44-PD seL4), JouleDB v0.42.0, Commons Scholar v96, MathGround v85.0.0, Wateringhole v0.94.0, Guided Lab #25, Kit #27, Radio #31, and SHA-256/BLAKE3 digests. Read-only.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: function () { return MANIFEST; },
      annotations: { readOnlyHint: true }
    })).catch(function () {});
  } catch (_e) {}
})();
