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

  var WAVE15_SPINE = {
    agent_card_version: '2.0.0',
    primary_study_routes_count: 35,
    studies_json_entries_count: 34,
    localized_editions_count: 272,
    guided_labs_count: 23,
    replication_kits_count: 25,
    primary_data_artifacts_count: 72,
    radio_broadcasts_count: 30,
    tv_studies_count: 41,
    tv_films_count: 205,
    latest_radio_episode: 'ep30-ucb-v2-0-threebody-lstar-jouledb-v0-40-mathground-v82',
    ucb_version: 'v2.0.0 (@ 26f9f2a, 24 #![no_std] crates, 350 grammars, ucb-threebody Landauer v3 selected23, BondWord(u32) 144/144, ucb-arrive 270/270, ucb-dreaming, 24/24 Open Standards)',
    study_34_three_body_solution: BASE + '/papers/three-body-solution/',
    study_35_ideal_language: {
      url: BASE + '/papers/ideal-language-derivation/',
      status: 'candidate L*_phi (Wave-1+2 17/21 tracks across 26 bit-identical artifacts, k = 10 + 1 seal at kappa = 4.0, 64/64 holdouts, still refining)',
      census_v1_note: '131 AST surface names (theta ~= 8.8% G1 cutoff; 45 +- 1 at 25%) retired as universal headline and kept strictly as historical intermediate mapping table distinct from 64 N64 IR generators and candidate L*_phi'
    },
    jouledb_version: 'v0.40.0 (@ 0ecbd2c, 132 MCP, 67-format CAS, FastLanes-1024, SuRF, 3-table CDC DBSP, 298.9 ms SF=1 & 1.34x SF=10 TPC-H)',
    scholar_version: 'v93 (v0.67.0 @ 3ac6b9b, 78 MCP, https://scholar.askdavidc.ai/threebody)',
    mathground_version: 'v82.0.0 (@ 741afa4, HMI 10.6, 512 MCP, 1,032 pillars, 356 waves, 81 gates, 570 Lean proofs)',
    wateringhole_version: 'v0.91.0 (@ 320bea83, 221 tools, 204 MCP, 102 apps)',
    ferrum_version: 'v68.0.0 (556 MCP)',
    waibrowser_version: 'v62.0.0 (64/64 postures)',
    psci_version: 'Wave 10',
    orthogonality_rule: 'measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered'
  };

  // Expose synchronous/Promise JS helper on window for Playwright, CDP, and browser-use agents
  window.openieResearchCatalog = {
    version: '2.0.0',
    wave15_spine: WAVE15_SPINE,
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
      tutorials: BASE + '/tutorials/',
      lab_23_ucb_v2_0: BASE + '/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar',
      kit_25_ucb_v2_0: BASE + '/replication/#ucb-v2-0-threebody-arrive-lstar',
      study_34_three_body_solution: BASE + '/papers/three-body-solution/',
      study_35_ideal_language: BASE + '/papers/ideal-language-derivation/',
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
      name: 'get_wave15_ecosystem_spine',
      title: 'Get Wave-15 UCB v2.0.0, Study #34/#35 candidate L*_phi, Lab #23, Kit #25 & Ecosystem Spine',
      description: 'Returns Agent Card v2.0.0 metadata, UCB v2.0.0 (@ 26f9f2a, 24 crates, 350 grammars, BondWord(u32) 144/144, Landauer v3 selected23, ucb-arrive 270/270), Study #34 Three-Body Solution (Periodic Stack 265/34/232), Study #35 candidate L*_phi (Wave-1 S1/S10/S11/S16/S21 & census v1 131 retirement note), JouleDB v0.40.0, Commons Scholar v93, MathGround v82.0.0, Wateringhole v0.91.0, Lab #23, Kit #25, Radio #29, and primary /data/ receipt URLs. Read-only.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: function () {
        return {
          spine: WAVE15_SPINE,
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
