/*
 * research.openie.dev Static WebMCP & Wave-15 Agent Discovery Manifest (/js/webmcp.js, v2.0.0).
 *
 * Complements /webmcp-tools.js with zero-dependency Wave-15 ecosystem spine metadata,
 * Studies #34 & #35 (candidate L*_phi & census v1 131 retirement), UCB v2.0.0 (@ 26f9f2a),
 * Guided Lab #23, Replication Kit #25, Research Radio Episode #30, and verified /data/ digests.
 */
(function () {
  'use strict';

  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  var BASE = 'https://research.openie.dev';
  var MANIFEST = {
    schema: 'openie.research.webmcp.v2.0',
    version: '2.0.0',
    provenance_status: 'Signed Provenance · Self-Checked',
    orthogonality_rule: 'measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered',
    counts: {
      primary_study_routes: 35,
      studies_json_entries: 34,
      localized_editions: 272,
      guided_labs: 23,
      replication_kits: 25,
      primary_data_artifacts: 72,
      radio_broadcasts: 30,
      tv_study_sets: 41,
      tv_films: 205
    },
    ecosystem: {
      ucb: 'v2.0.0 (@ 26f9f2a, 24 #![no_std] crates, 350 measured grammars, ucb-threebody Landauer v3 selected23, BondWord(u32) 144/144, ucb-arrive 270/270, ucb-dreaming, 24/24 Open Standards)',
      jouledb: 'v0.40.0 (@ 0ecbd2c, 132 MCP, 67-format CAS, FastLanes-1024, SuRF, 3-table CDC DBSP, 298.9 ms SF=1 & 1.34x SF=10 TPC-H)',
      commons_scholar: 'v93 (v0.67.0 @ 3ac6b9b, 78 MCP, https://scholar.askdavidc.ai/threebody)',
      mathground: 'v82.0.0 (@ 741afa4, HMI 10.6, 512 MCP, 1,032 pillars, 356 waves, 81 gates, 570 Lean proofs)',
      wateringhole: 'v0.91.0 (@ 320bea83, 221 tools, 204 MCP, 102 apps)',
      ferrum: 'v68.0.0 (556 MCP)',
      waibrowser: 'v62.0.0 (64/64 postures)',
      psci: 'Wave 10'
    },
    wave15_highlights: {
      study_34: {
        id: 'three-body-solution',
        url: BASE + '/papers/three-body-solution/',
        periodic_stack: '265 primitives / 34 families / 33 silicon cells / 232 hardware gaps',
        falsifiers: 'TBS-F1..TBS-F6 all holding'
      },
      study_35: {
        id: 'ideal-language-derivation',
        url: BASE + '/papers/ideal-language-derivation/',
        status: 'candidate L*_phi (Wave-1+2 17/21 tracks across 26 bit-identical artifacts, 6/6 Primitive convergence on k = 10 + 1 seal at kappa = 4.0, 64/64 holdouts, still refining)',
        three_distinct_objects: [
          '131 census v1 surface AST names (theta ~= 8.8% G1 cutoff; 45 +- 1 at 25%; retired as headline)',
          '64 N64 BondWord(u32) compiler lowering IR generators (UCB v2.0.0 @ 26f9f2a)',
          'candidate L*_phi = argmin Lambda(C) (~5 on Turing floor; k = 10 + 1 seal on Finite+Interaction+Landauer floor)'
        ],
        lstar_manifest_url: BASE + '/data/lstar/manifest.json'
      },
      guided_lab_23: BASE + '/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar',
      replication_kit_25: BASE + '/replication/#ucb-v2-0-threebody-arrive-lstar',
      radio_episode_30: {
        id: 'ep30-ucb-v2-0-threebody-lstar-jouledb-v0-40-mathground-v82',
        url: BASE + '/radio/'
      }
    },
    ucb_v2_0_receipts: [
      { path: '/data/ucb-v2-0-manifest.json', bytes: 15011, sha256: '3b5d5377a746b48cea408d7691106a5dcc9becf252012e6fee00ad11e714a1ed' },
      { path: '/data/threebody-v2-0-conformance.json', bytes: 14528, sha256: '497504ec9fe5cb1eeff58b84b243ada90fe7e091d3ebd38cc2354beafb5a9423', blake3: '9536eec2b77e39b79cddc82e724f5e78624972bed8b4ac540001eb737e588dae' },
      { path: '/data/threebody-grammars-16.jsonl', bytes: 4022, sha256: 'c7655aea27a1b7c627998970d644477c45698d58fdb487d23c47ec52ff2f42eb', blake3: 'f8d45e1bb9e573888accfd828f3e6f3f63a8f5da16e1b13547bccb76efde23d6' },
      { path: '/data/landauer-v3-40.jsonl', bytes: 9156, sha256: 'ef55811675ff19a693a78b9630938158e78b5d7e22b97c4578f58246c78adfb3', blake3: '71aeb3cd4a4a444cdb79f370a7a1a4ff261907775700b20e7d1d1a08ee2bf3ae' },
      { path: '/data/bonding-arrive-v1-9-conformance.json', bytes: 25497, sha256: '041d9a82d21c5a40b5228af67dac4b8cebd6845cbd613ba450fc1d05b8ae5d64', blake3: '6501f16950e2a041ee264aa539d70c93309275efdfbf2b4163646d784f8a7150' },
      { path: '/data/arrival-bonding-16-grammars.jsonl', bytes: 4475, sha256: '795eab9dc67731dfc692448923bfb7f3156eb731ef0cf74400e639a61f7e2095', blake3: '2c4c83fa910f9f519c22799c1168e181645164aaccd72b543d74d94c8674152c' },
      { path: '/data/arrivals.jsonl', bytes: 5764, sha256: '35e45eab7fc9cf38a14b5975118dad2509e86037cbdcec70e929e3c35339ccc8', blake3: '624cae6290f6f6ac7cf475ec5012236d15614ccfa63b61e0b2ca5aefd35c876e' },
      { path: '/data/bond-interfaces-64.jsonl', bytes: 13925, sha256: 'ed9a7f1edddb0e12b8f489327fff473c6b1fa1a6f639cd87564bcbf6ef588913', blake3: '2e55870f02d5b2c3fe6ef5ee5136a7b9f927d0e091995270ce1fb423ab76c1a9' },
      { path: '/data/landauer-40-cohort.jsonl', bytes: 10158, sha256: '5527407c56871cdc016dbbba3fa5c7920dbfcd043c6b3741dc87725c4976b9e9', blake3: '4a84c29763a855c5b6b057720d6401af72492176faa0b53c5c1bc5b5fb9944b0' },
      { path: '/data/dreaming-v1-7-conformance.json', bytes: 6757, sha256: '33768ca5e498f8c4b45a566f19cdd5a00bc71a6c0afc2cecaa3dfe72b3b565e2', blake3: '40e1f2b9b96264a03d63b50cabf77409616568360c3bdd63d1ebdac0832e1918' },
      { path: '/data/dreaming-radhard-dma-16-grammars.jsonl', bytes: 2946, sha256: '3a8c067f3511b35c2144a054fa4c76580ef1337f43004e262161dae63b4e4c54', blake3: 'c4dfe72d072b2d152be0343689519a6f0d50652c7686294fb90bf2a66dd2c78d' }
    ]
  };

  window.OPENIE_WEBMCP_MANIFEST = MANIFEST;
  if (window.openieResearchCatalog) {
    window.openieResearchCatalog.version = '2.0.0';
    window.openieResearchCatalog.wave15_manifest = MANIFEST;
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
  if (window.__openieStaticWebmcpV20Registered) return;
  window.__openieStaticWebmcpV20Registered = true;

  try {
    Promise.resolve(mc.registerTool({
      name: 'openie_get_wave15_manifest',
      title: 'Get OpenIE Research v2.0.0 Wave-15 Manifest & Checksummed /data/ Receipts',
      description: 'Returns Agent Card v2.0.0 counts, UCB v2.0.0 (@ 26f9f2a, 24 crates, 350 grammars), Study #34 & #35 (candidate L*_phi & census v1 131 retirement), JouleDB v0.40.0, Commons Scholar v93, MathGround v82.0.0, Wateringhole v0.91.0, Guided Lab #23, Kit #25, Radio #29, and SHA-256/BLAKE3 digests. Read-only.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: function () { return MANIFEST; },
      annotations: { readOnlyHint: true }
    })).catch(function () {});
  } catch (_e) {}
})();
