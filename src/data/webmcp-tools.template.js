/*
 * research.openie.dev WebMCP & Agent Discovery Tools.
 *
 * WebMCP lets a page hand an AI agent named tools instead of making it scrape.
 * Spec: https://webmachinelearning.github.io/webmcp (Draft Community Group Report).
 *
 * Progressive enhancement:
 * - Exposes window.openieResearchCatalog for direct DOM / Playwright / browser-agent scripts.
 * - Registers named tools on document.modelContext / navigator.modelContext when available.
 *
 * STUDIES and LIVING are filled in at build time by src/pages/webmcp-tools.js.ts.
 */
(function () {
  'use strict';

  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  var BASE = 'https://research.openie.dev';
  var READ_ONLY = { readOnlyHint: true };
  var AUTHOR = 'David Charlot, Open Interface Engineering';

  var STUDIES = /*STUDIES*/[];
  var LIVING = /*LIVING*/[];

  STUDIES.forEach(function (s) {
    s.author = AUTHOR;
    s.url = BASE + s.path;
    s.markdown = BASE + s.markdown_path;
    s.pdf = BASE + s.pdf_path;
    s.about = BASE + s.about_path;
    var fp = s.figures_path || '/living/';
    s.figures = fp.indexOf('http') === 0 ? fp : BASE + fp;
    s.data_url = BASE + '/data/#' + s.id;
    s.tv_url = BASE + '/tv/?study=' + s.id;
  });

  var IDS = STUDIES.map(function (s) { return s.id; });
  var ID_INPUT = {
    type: 'object',
    properties: {
      id: {
        type: 'string',
        enum: IDS,
        description: 'Study id, one of the ids returned by list_studies.'
      }
    },
    required: ['id'],
    additionalProperties: false
  };

  function find(id) {
    var key = String(id || '').trim().toLowerCase();
    var OLD = { ni: 'gates', mol: 'gates' };
    if (OLD[key]) key = OLD[key];
    for (var i = 0; i < STUDIES.length; i++) {
      var s = STUDIES[i];
      if (s.id === key || s.short_title.toLowerCase() === key || s.title.toLowerCase() === key) return s;
    }
    return null;
  }

  function notFound(id) {
    return { error: 'Unknown study id: ' + String(id) + '. Valid ids: ' + IDS.join(', ') + '.' };
  }

  function card(s) {
    return {
      id: s.id,
      title: s.title,
      kind: s.kind,
      group: s.group,
      revision: s.revision,
      url: s.url,
      markdown: s.markdown,
      pdf: s.pdf,
      latex_pdf: s.latex_pdf || null,
      figures: s.figures,
      about: s.about,
      data_url: s.data_url,
      tv_url: s.tv_url
    };
  }

  function searchCatalog(queryStr) {
    var q = String(queryStr || '').toLowerCase().trim().slice(0, 200);
    var terms = q.split(/[^a-z0-9_+.-]+/).filter(function (t) { return t.length > 1; });
    if (!terms.length) return { query: q, results: [] };
    var results = [];
    STUDIES.forEach(function (s) {
      var secText = (s.sections || []).map(function (sec) { return sec.text; }).join(' ');
      var hay = (s.id + ' ' + s.title + ' ' + s.short_title + ' ' + s.summary + ' ' + s.keywords.join(' ') + ' ' + secText).toLowerCase();
      var score = 0;
      terms.forEach(function (t) {
        if (s.id.toLowerCase().indexOf(t) !== -1 || s.title.toLowerCase().indexOf(t) !== -1) score += 3;
        else if (hay.indexOf(t) !== -1) score += 1;
      });
      if (hay.indexOf(q) !== -1) score += terms.length * 2;
      if (score > 0) {
        var matchedSections = (s.sections || []).filter(function (sec) {
          var st = sec.text.toLowerCase();
          return st.indexOf(q) !== -1 || terms.some(function (t) { return st.indexOf(t) !== -1; });
        }).slice(0, 6).map(function (sec) {
          return { text: sec.text, url: s.url + '#' + sec.slug };
        });
        var r = card(s);
        r.summary = s.summary;
        r.matching_sections = matchedSections;
        r.score = score;
        results.push(r);
      }
    });
    results.sort(function (a, b) { return b.score - a.score; });
    return { query: q, results: results };
  }

  function readStudyMarkdown(id, sectionQuery) {
    var s = find(id);
    if (!s) return Promise.resolve(notFound(id));
    return fetch(s.markdown_path, { credentials: 'same-origin' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
      })
      .then(function (md) {
        if (!sectionQuery) {
          return { id: s.id, title: s.title, markdown_url: s.markdown, length_chars: md.length, content: md };
        }
        var sq = String(sectionQuery).toLowerCase().trim();
        var blocks = md.split(/\n(?=##\s+)/);
        var hits = blocks.filter(function (b) { return b.toLowerCase().indexOf(sq) !== -1; });
        return {
          id: s.id,
          title: s.title,
          markdown_url: s.markdown,
          section_query: sectionQuery,
          matched_blocks: hits.length,
          content: hits.length ? hits.join('\n\n---\n\n') : md.slice(0, 6000)
        };
      })
      .catch(function (err) {
        return { error: 'Could not fetch ' + s.markdown + ': ' + String(err && err.message || err) };
      });
  }

  var WAVE17_SPINE = {
    agent_card_version: '2.3.0',
    primary_study_routes_count: 38,
    studies_json_entries_count: 37,
    languages_total_count: 15,
    localized_languages_count: 14,
    full_corpus_languages_count: 9,
    full_text_localized_pages_count: 363,
    localized_editions_count: 518,
    guided_labs_count: 25,
    replication_kits_count: 28,
    primary_data_artifacts_count: 100,
    radio_broadcasts_count: 31,
    braille_transcripts_count: 72,
    braille_html_pages_count: 73,
    tv_studies_count: 41,
    tv_films_count: 205,
    chronicle_entries_count: 70,
    latest_radio_episode: 'ep31-ucb-v2-3-sensory-bci-computational-raid-h66-jouledb-v0-42',
    ucb_version: 'v2.3.0 (@ 3514d91, 27 #![forbid(unsafe_code)] crates, 372 measured grammars / 411 census + ucb-treesitter 6 C CST / 690 productions, ucb-liquid v2.3 @sense 32/32 + 8/8 ERN + 64B LIQB1, ucb-silicon::raid Freivalds Fp61 + LCC K=4/N=8 + 10/10 zero-bit targets, 59 Lean 4.36 theorems, 24/24 Open Standards)',
    horizon_version: 'H66 (@ 5b0bbc2, 44-PD seL4 O(1) EpochMux, 64-slot VirtIO TX reclaim, 7-board ARMv8-EL2/RISC-V64 boot parity, 5-cipher Sovereign CryptoProfile, DICE/PUF EAT, 36L Qwen3 MMR, 201 WaiosProofs theorems)',
    study_34_three_body_solution: BASE + '/papers/three-body-solution/',
    study_35_ideal_language: {
      url: BASE + '/papers/ideal-language-derivation/',
      status: 'candidate L*_phi (Wave-1+2 17/21 tracks across 26 bit-identical artifacts, k = 10 + 1 seal at kappa = 4.0, 64/64 holdouts, 24/24 executable molecules -> C99)',
      census_v1_note: '131 AST surface names (theta ~= 8.8% G1 cutoff; 45 +- 1 at 25%) retired as universal headline and kept strictly as historical intermediate mapping table distinct from 64 N64 IR generators, candidate L*_phi, and .liq 5-axis Lambda*'
    },
    study_36_liquid_language: BASE + '/papers/liquid-language/',
    study_37_sensory_bci: BASE + '/papers/sensory-channel-collapse-bci-intent/',
    study_38_computational_raid: BASE + '/papers/computational-raid-liquid-silicon/',
    jouledb_version: 'v0.42.0 (@ 0a37edb, 140 MCP, 83-format CAS, DynamicPGM 736.34x, JMDL\\x01/JMJD\\x01 zero-scan CDC DBSP 10,045.9x lower write amp, 270.4 ms 1.32x SF=1 & 1.21x SF=10 TPC-H, 8/8 PG18.7 OLTP 23,206 TPS & 4.70x F_FULLFSYNC)',
    scholar_version: 'v96 (v0.70.0 @ bb7c13d, 80 MCP, 55 discovery / 36 OA langs, https://scholar.askdavidc.ai/liquid, 478/478 CDP)',
    mathground_version: 'v85.0.0 (@ e6a67ec / 8be6222, Phase LXXX HMI 10.9, 524 MCP + 8-tool --core, 1,080 pillars, 368 waves, 84 gates, 585 Lean proofs)',
    wateringhole_version: 'v0.94.0 (@ d765bfdf, Wave 78 z=51, 233 tools, 216 MCP, 108 apps, 103 OpenAPI paths)',
    ferrum_version: 'v70.0.0 (@ 3e4613b1, Wave 28, 572 MCP across 149/149 strict crates, 31 WGSL @compute Studio kernels)',
    waibrowser_version: 'v64.0.0 (@ a7101fe, 68/68 postures, 36-locale RTL, 208/208 WPT, 1,385/1,385 C1-C688)',
    psci_version: 'Wave 12 (@ de75223 / 7bb0251, Phases 133-136, 168 tools, 98 skills)',
    post_binary_version: 'v1.8.0 (@ e17c106, BitNet b1.58-2B-4T W1.58A8 + Q8_G64 0-ULP lm_head, P2.4 100k wgpu RNS-1024, Check #50)',
    orthogonality_rule: 'measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered'
  };

  // Expose synchronous/Promise JS helper on window for Playwright, CDP, and browser-use agents
  window.openieResearchCatalog = {
    version: '2.3.0',
    wave17_spine: WAVE17_SPINE,
    wave15_spine: WAVE17_SPINE,
    endpoints: {
      llms_txt: BASE + '/llms.txt',
      llms_full_txt: BASE + '/llms-full.txt',
      catalog_json: BASE + '/catalog.json',
      agent_card: BASE + '/.well-known/agent-card.json',
      agent_json: BASE + '/.well-known/agent.json',
      webmcp_static: BASE + '/js/webmcp.js',
      feed_xml: BASE + '/feed.xml',
      research_tv: BASE + '/tv/',
      research_radio: BASE + '/radio/',
      radio_rss: BASE + '/radio/rss.xml',
      radio_ep29: BASE + '/radio/#ep29-ideal-language-derivation-lstar-wave2',
      radio_ep30: BASE + '/radio/#ep30-ucb-v2-0-threebody-lstar-jouledb-v0-40-mathground-v82',
      radio_ep31: BASE + '/radio/#ep31-ucb-v2-3-sensory-bci-computational-raid-h66-jouledb-v0-42',
      tutorials: BASE + '/tutorials/',
      lab_25_ucb_v2_3: BASE + '/tutorials/?lab=lab-25-ucb-v2-3-sensory-bci-raid-h66',
      kit_27_ucb_v2_3: BASE + '/replication/#ucb-v2-3-sensory-bci-computational-raid-h66',
      lab_24_ucb_v2_2: BASE + '/tutorials/?lab=lab-24-liquid-language-liqb1-ncl',
      kit_26_ucb_v2_2: BASE + '/replication/#ucb-v2-2-liquid-liqb1-ncl',
      lab_23_ucb_v2_0: BASE + '/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar',
      kit_25_ucb_v2_0: BASE + '/replication/#ucb-v2-0-threebody-arrive-lstar',
      study_34_three_body_solution: BASE + '/papers/three-body-solution/',
      study_35_ideal_language: BASE + '/papers/ideal-language-derivation/',
      study_36_liquid_language: BASE + '/papers/liquid-language/',
      study_37_sensory_bci: BASE + '/papers/sensory-channel-collapse-bci-intent/',
      study_38_computational_raid: BASE + '/papers/computational-raid-liquid-silicon/',
      ucb_v2_3_manifest: BASE + '/data/ucb-v2-3-manifest.json',
      treesitter_cst_conformance: BASE + '/data/treesitter-cst-conformance.json',
      liquid_sensory_channels_conformance: BASE + '/data/liquid-sensory-channels-conformance.json',
      computational_raid_conformance: BASE + '/data/computational-raid-conformance.json',
      sensory_channels_manifest: BASE + '/data/sensory-channels/manifest.json',
      liquid_raid_manifest: BASE + '/data/liquid-raid/manifest.json',
      liquid_language_manifest: BASE + '/data/liquid-language/manifest.json',
      ucb_v2_2_manifest: BASE + '/data/ucb-v2-2-manifest.json',
      liquid_v2_2_conformance: BASE + '/data/liquid-v2-2-conformance.json',
      ucb_v2_0_manifest: BASE + '/data/ucb-v2-0-manifest.json',
      threebody_v2_0_conformance: BASE + '/data/threebody-v2-0-conformance.json',
      threebody_grammars_16: BASE + '/data/threebody-grammars-16.jsonl',
      landauer_v3_40: BASE + '/data/landauer-v3-40.jsonl',
      bonding_arrive_v1_9_conformance: BASE + '/data/bonding-arrive-v1-9-conformance.json',
      bond_interfaces_64: BASE + '/data/bond-interfaces-64.jsonl',
      arrivals_ledger: BASE + '/data/arrivals.jsonl',
      arrival_bonding_16_grammars: BASE + '/data/arrival-bonding-16-grammars.jsonl',
      landauer_40_cohort: BASE + '/data/landauer-40-cohort.jsonl',
      dreaming_v1_7_conformance: BASE + '/data/dreaming-v1-7-conformance.json',
      dreaming_radhard_dma_16_grammars: BASE + '/data/dreaming-radhard-dma-16-grammars.jsonl',
      lstar_manifest: BASE + '/data/lstar/manifest.json',
      commons_liquid: 'https://scholar.askdavidc.ai/liquid',
      commons_treesitter: 'https://scholar.askdavidc.ai/treesitter',
      commons_threebody: 'https://scholar.askdavidc.ai/threebody',
      commons_bonding: 'https://scholar.askdavidc.ai/bonding',
      commons_dreaming: 'https://scholar.askdavidc.ai/dreaming'
    },
    studies: STUDIES,
    living_instruments: LIVING,
    search: searchCatalog,
    find: find,
    readMarkdown: readStudyMarkdown
  };

  if (!window.isSecureContext) return;
  var mc = document.modelContext || navigator.modelContext;
  if (!mc || typeof mc.registerTool !== 'function') return;
  if (window.__openieResearchWebmcpRegistered) return;
  window.__openieResearchWebmcpRegistered = true;

  var tools = [
    {
      name: 'list_studies',
      title: 'List research studies',
      description: 'Lists every study in the OpenIE research catalog with id, title, kind, revision, web URL, clean Markdown URL, PDF URL, interactive figures URL, and data digest URL. Read-only.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: function () {
        return {
          catalog: BASE + '/',
          llms_txt: BASE + '/llms.txt',
          llms_full_txt: BASE + '/llms-full.txt',
          catalog_json: BASE + '/catalog.json',
          glossary: BASE + '/glossary/',
          data: BASE + '/data/',
          studies: STUDIES.map(card)
        };
      },
      annotations: READ_ONLY
    },
    {
      name: 'get_study_summary',
      title: 'Summarize a study and list its sections',
      description: 'Returns the summary, keywords, section table of contents (with #anchor links), web URL, Markdown URL, PDF URL, interactive figures URL, and about page of one OpenIE study. Read-only.',
      inputSchema: ID_INPUT,
      execute: function (input) {
        var s = find(input && input.id);
        if (!s) return notFound(input && input.id);
        return {
          id: s.id,
          title: s.title,
          author: s.author,
          kind: s.kind,
          revision: s.revision,
          revision_date: s.revision_date,
          summary: s.summary,
          keywords: s.keywords,
          url: s.url,
          markdown: s.markdown,
          pdf: s.pdf,
          latex_pdf: s.latex_pdf || null,
          figures: s.figures,
          about: s.about,
          data_url: s.data_url,
          sections: (s.sections || []).map(function (sec) {
            return { depth: sec.depth, text: sec.text, url: s.url + '#' + sec.slug };
          })
        };
      },
      annotations: READ_ONLY
    },
    {
      name: 'read_study_markdown',
      title: 'Read full Markdown or a specific section of a study',
      description: 'Fetches the clean, resolved Markdown twin (/papers/<id>.md or /products/<id>.md) of an OpenIE study, optionally filtered to sections matching a query phrase. Read-only.',
      inputSchema: {
        type: 'object',
        properties: {
          id: { type: 'string', enum: IDS, description: 'Study id from list_studies.' },
          section: { type: 'string', maxLength: 120, description: 'Optional heading or topic keyword to filter sections (omit for full paper Markdown).' }
        },
        required: ['id'],
        additionalProperties: false
      },
      execute: function (input) {
        return readStudyMarkdown(input && input.id, input && input.section);
      },
      annotations: READ_ONLY
    },
    {
      name: 'get_study_url',
      title: 'Get a study web URL',
      description: 'Returns the web URL and clean Markdown URL of one OpenIE study. Read-only.',
      inputSchema: ID_INPUT,
      execute: function (input) {
        var s = find(input && input.id);
        if (!s) return notFound(input && input.id);
        return { id: s.id, title: s.title, url: s.url, markdown: s.markdown };
      },
      annotations: READ_ONLY
    },
    {
      name: 'get_pdf_url',
      title: 'Get a study PDF URL',
      description: 'Returns the stamped PDF download URL (and archival LaTeX PDF URL when present) of one OpenIE study. Read-only.',
      inputSchema: ID_INPUT,
      execute: function (input) {
        var s = find(input && input.id);
        if (!s) return notFound(input && input.id);
        return { id: s.id, title: s.title, pdf: s.pdf, latex_pdf: s.latex_pdf || null };
      },
      annotations: READ_ONLY
    },
    {
      name: 'search_studies',
      title: 'Search research studies and paper sections',
      description: 'Searches titles, summaries, keywords, and section headings across the OpenIE research catalog, returning ranked studies and deep-links to matching sections. Read-only.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', minLength: 1, maxLength: 200, description: 'Words to look for, e.g. "deterministic null", "Good-Turing", "LUT6", "drand", or "joules".' }
        },
        required: ['query'],
        additionalProperties: false
      },
      execute: function (input) {
        return searchCatalog(input && input.query);
      },
      annotations: READ_ONLY
    },
    {
      name: 'list_living_figures',
      title: 'List interactive living figures and simulators',
      description: 'Lists all interactive instruments under /living/ with their URLs, associated paper ids, and controllable parameters. Read-only.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: function () {
        return { hub: BASE + '/living/', instruments: LIVING };
      },
      annotations: READ_ONLY
    },
    {
      name: 'filter_catalog_ui',
      title: 'Filter the visible catalog on the home page',
      description: 'When on the catalog home page (/), updates the live search input and group filter in the page UI and returns the visible study count.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', maxLength: 200, description: 'Search query to apply to the catalog UI (empty string clears search).' },
          group: { type: 'string', enum: ['all', 'research', 'essay', 'product', 'living'], description: 'Optional category filter.' }
        },
        additionalProperties: false
      },
      execute: function (input) {
        if (typeof window.__openieApplyCatalogFilter === 'function') {
          return window.__openieApplyCatalogFilter((input && input.query) || '', (input && input.group) || 'all');
        }
        return { note: 'Not currently on the catalog home page (/). Use search_studies or navigate to ' + BASE + '/?q=' + encodeURIComponent((input && input.query) || '') };
      },
      annotations: READ_ONLY
    },
    {
      name: 'get_wave17_ecosystem_spine',
      title: 'Get Wave-17 UCB v2.3.0, Studies #36–#38, Horizon H66, Lab #25, Kits #27–#28, Radio #31 & Ecosystem Spine',
      description: 'Returns Agent Card v2.3.0 metadata, UCB v2.3.0 (@ 3514d91, 27 crates, 372 measured grammars / 411 census + ucb-treesitter 6 C CST / 690 productions, ucb-liquid v2.3 @sense + ERN veto + 64B LIQB1, ucb-silicon::raid Freivalds Fp61 + LCC K=4/N=8 + 10/10 zero-bit targets), Studies #34–#38, Horizon H66 (@ 5b0bbc2, 44-PD seL4 O(1) EpochMux, 201 WaiosProofs), JouleDB v0.42.0, Commons Scholar v96, MathGround v85.0.0, Wateringhole v0.94.0, Ferrum v70.0.0, waibrowser v64.0.0, PSCI Wave 12, post-binary v1.8.0, Lab #25, Kits #27–#28, Radio #31, and primary /data/ receipt URLs. Read-only.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: function () {
        return {
          spine: WAVE17_SPINE,
          endpoints: window.openieResearchCatalog.endpoints
        };
      },
      annotations: READ_ONLY
    }
  ];

  var controller = typeof AbortController === 'function' ? new AbortController() : null;
  tools.forEach(function (tool) {
    try {
      var opts = controller ? { signal: controller.signal } : undefined;
      Promise.resolve(mc.registerTool(tool, opts)).catch(function (err) {
        if (window.console) console.warn('[openie research webmcp] ' + tool.name + ' not registered:', err && err.name);
      });
    } catch (err) {
      if (window.console) console.warn('[openie research webmcp] ' + tool.name + ' not registered:', err && err.name);
    }
  });
})();
