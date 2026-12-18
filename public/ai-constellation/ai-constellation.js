/* AI Constellation — Multi-Resolution Contract Bracketing Harness */
(function () {
  "use strict";

  const state = {
    tree: null,
    phase2: null,
    nodeIndex: new Map(),
    selectedNodeId: "organism_closure",
    selectedBracketId: "CB-01",
    activeTab: "explorer",
    filters: {
      depth: "all",
      timescale: "all",
      topology: "all",
      lineage: "all",
      status: "all",
      search: ""
    }
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatTau(band) {
    if (!band) return "—";
    const fmt = (v) => {
      if (v < 1e-3) return (v * 1e6).toFixed(0) + " µs";
      if (v < 1) return (v * 1e3).toFixed(0) + " ms";
      if (v < 60) return v + " s";
      if (v < 3600) return (v / 60).toFixed(1) + " min";
      if (v < 86400) return (v / 3600).toFixed(1) + " h";
      if (v < 3.15e7) return (v / 86400).toFixed(0) + " d";
      return (v / 3.15e7).toFixed(0) + " yr";
    };
    return fmt(band.min_s) + " – " + fmt(band.max_s);
  }

  function indexTree(node, depthNum = 0) {
    state.nodeIndex.set(node.id, { node, depthNum });
    for (const bif of (node.child_bifurcations || [])) {
      for (const child of (bif.children || [])) {
        indexTree(child, depthNum + 1);
      }
    }
  }

  function getNodeEvaluations(nodeId) {
    const out = [];
    for (const sys of (state.phase2.evaluated_ai_system_classes || [])) {
      for (const ev of (sys.evaluations || [])) {
        if (ev.target_node_id === nodeId) {
          out.push({ system: sys, eval: ev });
        }
      }
    }
    return out;
  }

  function getNegativeSpaceEntry(nodeId) {
    return (state.phase2.negative_space_registry_6_3 || []).find(n => n.node_id === nodeId) || null;
  }

  function getNodeStatus(nodeId) {
    if (getNegativeSpaceEntry(nodeId)) return "negative_space";
    const evals = getNodeEvaluations(nodeId);
    if (evals.some(e => e.eval.verdict === "QUALIFYING_CANDIDATE")) return "occupied";
    if (evals.some(e => e.eval.verdict === "NARROW_LEAF_PARTIAL" || e.eval.verdict === "CONDITIONAL_PARTIAL")) return "partial";
    return "untested_or_closure";
  }

  function statusBadge(status) {
    if (status === "occupied") return '<span class="badge badge-emerald">QUALIFYING CANDIDATE</span>';
    if (status === "partial") return '<span class="badge badge-amber">PARTIAL / LEAF ONLY</span>';
    if (status === "negative_space") return '<span class="badge badge-rose">NEGATIVE SPACE (OPEN)</span>';
    return '<span class="badge">CLOSURE / UNEVALUATED</span>';
  }

  function nodeMatchesFilters(node) {
    const f = state.filters;
    if (f.depth !== "all" && node.scale_depth !== f.depth) return false;
    if (f.topology !== "all" && node.topology_class !== f.topology) return false;
    if (f.timescale !== "all") {
      const minS = node.boundary_contract?.timescale_band_s?.min_s ?? 1;
      if (f.timescale === "fast" && minS >= 0.1) return false;
      if (f.timescale === "tactical" && (minS < 0.1 || minS > 100)) return false;
      if (f.timescale === "slow" && minS <= 100) return false;
    }
    if (f.lineage !== "all") {
      const hasLineage = (node.comparative_realizations || []).some(
        r => r.lineage.toLowerCase() === f.lineage.toLowerCase() && r.homology_type !== "absent_bifurcation"
      );
      if (!hasLineage) return false;
    }
    if (f.status !== "all") {
      const st = getNodeStatus(node.id);
      if (st !== f.status) return false;
    }
    if (f.search.trim()) {
      const q = f.search.trim().toLowerCase();
      const hay = (node.id + " " + (node.label || "") + " " + (node.generating_constraint?.pareto_tradeoff || "")).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function subtreeMatches(node) {
    if (nodeMatchesFilters(node)) return true;
    for (const bif of (node.child_bifurcations || [])) {
      for (const c of (bif.children || [])) {
        if (subtreeMatches(c)) return true;
      }
    }
    return false;
  }

  function renderTreeBranch(node) {
    if (!subtreeMatches(node)) return "";
    const directMatch = nodeMatchesFilters(node);
    const st = getNodeStatus(node.id);
    const selected = state.selectedNodeId === node.id ? " selected" : "";
    const dimStyle = directMatch ? "" : ' style="opacity:0.52"';
    const shortDepth = String(node.scale_depth).split("_")[0];
    const tau = formatTau(node.boundary_contract?.timescale_band_s);
    const lineages = (node.comparative_realizations || [])
      .filter(r => r.homology_type !== "absent_bifurcation")
      .map(r => r.lineage)
      .join(" · ");

    let childrenHtml = "";
    const children = [];
    for (const bif of (node.child_bifurcations || [])) {
      for (const c of (bif.children || [])) children.push(c);
    }
    if (children.length) {
      const inner = children.map(renderTreeBranch).filter(Boolean).join("");
      if (inner) childrenHtml = '<ul class="tree-children">' + inner + "</ul>";
    }

    return (
      "<li>" +
      '<button type="button" class="tree-node-btn' + selected + '" data-node-id="' + esc(node.id) + '"' + dimStyle + ">" +
      '<div class="tree-node-top">' +
      '<span class="tree-node-title">' + esc(node.label || node.id) + "</span>" +
      statusBadge(st) +
      "</div>" +
      '<div class="tree-node-meta">' +
      '<span class="badge badge-indigo">' + esc(shortDepth) + "</span>" +
      '<span>τ: ' + esc(tau) + "</span>" +
      '<span>' + esc(node.topology_class.replace(/_/g, " ")) + "</span>" +
      (lineages ? '<span>[' + esc(lineages) + "]</span>" : "") +
      "</div>" +
      "</button>" +
      childrenHtml +
      "</li>"
    );
  }

  function renderTree() {
    const container = document.getElementById("tree-container");
    if (!container) return;
    const html = renderTreeBranch(state.tree);
    container.innerHTML = html
      ? '<ul class="tree-list">' + html + "</ul>"
      : '<p class="text-muted">No anatomical nodes match the current filter combination.</p>';
    container.querySelectorAll("[data-node-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.selectedNodeId = btn.getAttribute("data-node-id");
        renderTree();
        renderInspector();
      });
    });
  }

  function renderInspector() {
    const panel = document.getElementById("inspector-panel");
    if (!panel) return;
    const entry = state.nodeIndex.get(state.selectedNodeId);
    if (!entry) return;
    const n = entry.node;
    const bc = n.boundary_contract;
    const gc = n.generating_constraint;
    const ca = n.criteria_assessment || {};
    const evals = getNodeEvaluations(n.id);
    const neg = getNegativeSpaceEntry(n.id);
    const st = getNodeStatus(n.id);

    const critList = [
      ["C1 Boundary Closure", ca.c1_boundary_contract_closure],
      ["C2 Ablation Non-Substitutable", ca.c2_irreducible_ablation_non_substitutability],
      ["C3 Interface Cut Seam", ca.c3_interface_modularity_cut_seam],
      ["C4 Fault Containment", ca.c4_fault_containment_scope],
      ["C5 Scale Composability", ca.c5_scale_composability]
    ].map(([label, val]) =>
      '<span class="badge ' + (val ? "badge-emerald" : "badge-amber") + '">' + (val ? "✓ " : "? ") + esc(label) + "</span>"
    ).join(" ");

    const quantitiesHtml = (bc.quantities || []).map(q =>
      '<div class="sub-card"><strong>' + esc(q.name) + '</strong> ' +
      '<span class="badge badge-cyan">' + esc(q.direction) + '</span> ' +
      (q.kind ? '<span class="badge">' + esc(q.kind) + '</span> ' : "") +
      (q.units ? '<span class="mono" style="font-size:11.5px;color:var(--text-muted)">(' + esc(q.units) + ")</span>" : "") +
      (q.notes ? "<p>" + esc(q.notes) + "</p>" : "") +
      "</div>"
    ).join("");

    const compHtml = (n.comparative_realizations || []).map(r =>
      '<div class="sub-card"><strong>' + esc(r.lineage) + '</strong> ' +
      '<span class="badge badge-indigo">' + esc(r.homology_type.replace(/_/g, " ")) + "</span>" +
      "<p><strong>Structure:</strong> " + esc(r.anatomical_structure) + "</p>" +
      (r.notes ? "<p>" + esc(r.notes) + "</p>" : "") +
      "</div>"
    ).join("");

    let phase2Html = "";
    if (neg) {
      phase2Html +=
        '<div class="sub-card" style="border-color:rgba(251,113,133,0.45)">' +
        '<strong>UNOCCUPIED NEGATIVE SPACE (Section 6.3)</strong>' +
        "<p><strong>Examined systems:</strong> " + esc(neg.examined_systems.join(", ")) + "</p>" +
        "<p><strong>Failure rules:</strong> " + esc(neg.primary_failure_rules.join(" · ")) + "</p>" +
        "<p><strong>Threshold:</strong> " + esc(neg.threshold_note) + "</p>" +
        "</div>";
    }
    if (evals.length) {
      phase2Html += evals.map(({ system, eval: ev }) => {
        const vClass = ev.verdict === "QUALIFYING_CANDIDATE" ? "badge-emerald"
          : (ev.verdict === "REJECTED" ? "badge-rose" : "badge-amber");
        return (
          '<div class="sub-card">' +
          '<div><strong>' + esc(system.name) + '</strong> <span class="badge ' + vClass + '">' + esc(ev.verdict) + "</span></div>" +
          '<p style="font-size:12px;color:var(--text-muted)" class="mono">Passed: ' + esc(ev.passed_rules.join(", ") || "none") +
          " | Failed: " + esc(ev.failed_rules.join(", ") || "none") + "</p>" +
          "<p>" + esc(ev.rationale) + "</p>" +
          (ev.unfulfilled_sibling_seams && ev.unfulfilled_sibling_seams.length
            ? "<p><strong>Unfulfilled sibling seams:</strong> " + esc(ev.unfulfilled_sibling_seams.join("; ")) + "</p>"
            : "") +
          "</div>"
        );
      }).join("");
    }
    if (!phase2Html) {
      phase2Html = '<div class="sub-card"><p>No external AI systems have been matched directly at this coordinate yet. Check descendant nodes for resolution-specific (R7) evaluations.</p></div>';
    }

    const relatedBracket = (state.phase2.contract_brackets || []).find(b => b.node_id === n.id);

    panel.innerHTML =
      '<div class="card-header">' +
      '<div>' +
      '<div class="eyebrow">' + esc(n.id) + "</div>" +
      '<h2 style="margin:4px 0 0">' + esc(n.label || n.id) + "</h2>" +
      "</div>" +
      statusBadge(st) +
      "</div>" +

      '<div class="kv-grid">' +
      '<div class="kv-box"><strong>Scale Depth (d)</strong>' + esc(n.scale_depth) + "</div>" +
      '<div class="kv-box"><strong>Timescale Band (τ)</strong>' + esc(formatTau(bc.timescale_band_s)) + "</div>" +
      '<div class="kv-box"><strong>Spatial Topology</strong>' + esc(n.topology_class.replace(/_/g, " ")) + "</div>" +
      '<div class="kv-box"><strong>Bandwidth Ceiling</strong>' + esc((bc.bandwidth_regime?.ceiling ?? "—") + " " + (bc.bandwidth_regime?.units ?? "")) + "</div>" +
      "</div>" +

      (relatedBracket
        ? '<div style="margin-top:12px"><button type="button" class="btn-small" id="jump-bracket-btn">Open Seam-Isolated Bracket ' + esc(relatedBracket.bracket_id) + " →</button></div>"
        : "") +

      (gc
        ? '<div class="insp-section"><h4>Generating Physical Pareto Trade-off</h4>' +
          '<div class="sub-card"><strong>' + esc(gc.pareto_tradeoff) + "</strong>" +
          (gc.principles ? ' <span class="badge badge-amber">' + esc(gc.principles.join(", ")) + "</span>" : "") +
          "<p><strong>Conflicting objectives:</strong> " + esc(gc.conflicting_objectives.join(" vs. ")) + "</p>" +
          (gc.specialization_gain_rationale ? "<p><strong>Specialization gain:</strong> " + esc(gc.specialization_gain_rationale) + "</p>" : "") +
          "</div></div>"
        : "") +

      '<div class="insp-section"><h4>Formal Boundary Contract (Criterion C1)</h4>' +
      '<div class="item-list">' + quantitiesHtml + "</div>" +
      '<div class="sub-card" style="margin-top:8px">' +
      "<p><strong>Loop participation:</strong> " + esc(bc.loop_participation || "—") + "</p>" +
      "<p><strong>Precision / noise floor:</strong> " + esc(bc.precision_noise_floor || "—") + "</p>" +
      "<p><strong>Fault containment (C4):</strong> " + esc((bc.fault_mode || []).map(f => f.mode + " → " + (f.containment || "—")).join(" | ")) + "</p>" +
      "</div></div>" +

      '<div class="insp-section"><h4>Scale-Invariant Organ Criteria (C1–C5)</h4>' +
      '<div style="display:flex;gap:6px;flex-wrap:wrap">' + critList + "</div>" +
      (ca.thresholds ? '<p style="font-size:12.5px;color:var(--text-muted);margin-top:6px">Threshold: ' + esc(ca.thresholds) + "</p>" : "") +
      "</div>" +

      '<div class="insp-section"><h4>Phase 2 AI Contract Evaluations (Section 6 Rules R1–R10)</h4>' +
      '<div class="item-list">' + phase2Html + "</div></div>" +

      '<div class="insp-section"><h4>Comparative Realizations (Homology, Convergence & Divergence)</h4>' +
      '<div class="item-list">' + (compHtml || '<p class="text-muted">None recorded.</p>') + "</div></div>";

    const jumpBtn = document.getElementById("jump-bracket-btn");
    if (jumpBtn && relatedBracket) {
      jumpBtn.addEventListener("click", () => {
        state.selectedBracketId = relatedBracket.bracket_id;
        switchTab("brackets");
      });
    }
  }

  function renderNegativeSpaceAndRejections() {
    const negEl = document.getElementById("negspace-list");
    const rejEl = document.getElementById("unplaced-list");
    if (negEl) {
      negEl.innerHTML = (state.phase2.negative_space_registry_6_3 || []).map(item =>
        '<div class="sub-card" style="border-color:rgba(251,113,133,0.35)">' +
        '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">' +
        '<strong>' + esc(item.node_id) + '</strong><span class="badge badge-rose">OPEN NEGATIVE SPACE</span>' +
        "</div>" +
        '<p class="mono" style="font-size:11.5px;color:var(--text-muted)">d=' + esc(item.coordinate.depth) +
        " · τ=" + esc(item.coordinate.timescale_s) + " s · " + esc(item.coordinate.topology) + "</p>" +
        "<p><strong>Failed rules:</strong> " + esc(item.primary_failure_rules.join(" · ")) + "</p>" +
        "<p>" + esc(item.threshold_note) + "</p>" +
        '<button type="button" class="btn-small" style="margin-top:8px" data-inspect-node="' + esc(item.node_id) + '">Inspect Node Contract →</button>' +
        "</div>"
      ).join("");
      negEl.querySelectorAll("[data-inspect-node]").forEach(btn => {
        btn.addEventListener("click", () => {
          state.selectedNodeId = btn.getAttribute("data-inspect-node");
          switchTab("explorer");
        });
      });
    }
    if (rejEl) {
      const rejectedRows = [];
      for (const sys of (state.phase2.evaluated_ai_system_classes || [])) {
        for (const ev of (sys.evaluations || [])) {
          if (ev.verdict === "UNPLACED_DISEMBODIED" || ev.verdict === "REJECTED") {
            rejectedRows.push({ sys, ev });
          }
        }
      }
      rejEl.innerHTML = rejectedRows.map(({ sys, ev }) =>
        '<div class="sub-card">' +
        '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">' +
        '<strong>' + esc(sys.name) + '</strong><span class="badge badge-rose">' + esc(ev.verdict) + "</span>" +
        "</div>" +
        '<p class="mono" style="font-size:11.5px;color:var(--text-muted)">Target: ' + esc(ev.target_node_id || "all derived depths") +
        " · Failed: " + esc(ev.failed_rules.join(", ")) + "</p>" +
        "<p>" + esc(ev.rationale) + "</p>" +
        "</div>"
      ).join("");
    }
  }

  function renderBrackets() {
    const listEl = document.getElementById("bracket-list");
    const detailEl = document.getElementById("bracket-detail");
    if (!listEl || !detailEl) return;

    const brackets = state.phase2.contract_brackets || [];
    listEl.innerHTML = brackets.map(b =>
      '<button type="button" class="bracket-item' + (b.bracket_id === state.selectedBracketId ? " selected" : "") + '" data-bracket-id="' + esc(b.bracket_id) + '">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
      '<span class="eyebrow">' + esc(b.bracket_id) + "</span>" +
      '<span class="badge badge-amber">PROTOCOL-READY</span>' +
      "</div>" +
      '<div style="font-weight:600;margin-top:4px">' + esc(b.title) + "</div>" +
      '<div class="mono" style="font-size:11.5px;color:var(--text-muted);margin-top:4px">' + esc(b.node_id) + " · " + esc(b.coordinate.timescale_band_s) + "</div>" +
      "</button>"
    ).join("");

    listEl.querySelectorAll("[data-bracket-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.selectedBracketId = btn.getAttribute("data-bracket-id");
        renderBrackets();
      });
    });

    const b = brackets.find(x => x.bracket_id === state.selectedBracketId) || brackets[0];
    if (!b) return;

    const metricsRows = (b.measurable_metrics || []).map(m =>
      "<tr><td>" + esc(m.metric) + "</td><td class='mono'>" + esc(m.target_threshold) + "</td><td class='mono'>" + esc(m.unit) + "</td></tr>"
    ).join("");

    const candHtml = (b.candidates || []).map(c => {
      const badgeClass = c.kind === "monolithic_baseline" ? "badge-rose"
        : (c.kind === "negative_space_open_slot" ? "badge-amber" : "badge-cyan");
      return (
        '<div class="sub-card">' +
        '<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">' +
        "<strong>" + esc(c.label) + "</strong>" +
        '<span class="badge ' + badgeClass + '">' + esc(c.kind.replace(/_/g, " ")) + "</span>" +
        "</div>" +
        '<p class="mono" style="font-size:11.5px;color:var(--text-muted)">Precheck: ' + esc(c.contract_compliance) + "</p>" +
        '<p style="margin-top:6px"><span class="badge badge-amber">' + esc(c.status.toUpperCase()) + "</span> — Live empirical measurements not yet recorded; zero synthetic scores shown.</p>" +
        "</div>"
      );
    }).join("");

    detailEl.innerHTML =
      '<div class="card-header">' +
      '<div>' +
      '<div class="eyebrow">' + esc(b.bracket_id) + " · SEAM-ISOLATED CONTRACT BRACKET</div>" +
      '<h2 style="margin:4px 0 0">' + esc(b.title) + "</h2>" +
      "</div>" +
      '<span class="badge badge-amber">' + esc(b.measurement_status.toUpperCase()) + "</span>" +
      "</div>" +

      '<div class="kv-grid">' +
      '<div class="kv-box"><strong>Anatomical Node</strong>' + esc(b.node_id) + "</div>" +
      '<div class="kv-box"><strong>Scale Depth</strong>' + esc(b.coordinate.depth) + "</div>" +
      '<div class="kv-box"><strong>Timescale Band</strong>' + esc(b.coordinate.timescale_band_s) + "</div>" +
      '<div class="kv-box"><strong>Topology</strong>' + esc(b.coordinate.topology) + "</div>" +
      "</div>" +

      '<div style="margin-top:10px"><button type="button" class="btn-small" id="inspect-bracket-node">Inspect Node in Tree Explorer →</button></div>' +

      '<div class="insp-section"><h4>Fixed Boundary Contract</h4>' +
      '<div class="sub-card"><p>' + esc(b.fixed_boundary_contract) + "</p></div></div>" +

      '<div class="insp-section"><h4>Candidate Specialized Organs vs. Monolithic Baseline</h4>' +
      '<div class="item-list">' + candHtml + "</div></div>" +

      '<div class="insp-section"><h4>Measurable Contract Metrics & Thresholds</h4>' +
      '<table class="metrics-tbl"><thead><tr><th>Metric</th><th>Target Threshold</th><th>Unit</th></tr></thead><tbody>' + metricsRows + "</tbody></table></div>" +

      '<div class="insp-section"><h4>Falsification Condition</h4>' +
      '<div class="sub-card" style="border-color:rgba(245,158,11,0.45)"><p>' + esc(b.falsification_threshold) + "</p></div></div>";

    const inspBtn = document.getElementById("inspect-bracket-node");
    if (inspBtn) {
      inspBtn.addEventListener("click", () => {
        state.selectedNodeId = b.node_id;
        switchTab("explorer");
      });
    }
  }

  function initSandbox() {
    const ids = ["sb-r1", "sb-r2", "sb-r3", "sb-r4", "sb-r5", "sb-r6", "sb-r7"];
    const out = document.getElementById("sandbox-verdict");
    if (!out) return;
    const update = () => {
      const failed = [];
      const labels = {
        "sb-r1": "R1 (Boundary quantity mismatch)",
        "sb-r2": "R2 (Timescale band out of range)",
        "sb-r3": "R3 (Bandwidth / precision unmet)",
        "sb-r4": "R4 (Open-loop — fails closed-loop participation)",
        "sb-r5": "R5 (Seam & fault-propagation incompatible)",
        "sb-r6": "R6 (Substitutable by undifferentiated scaling — fails C2)",
        "sb-r7": "R7 (Resolution depth or sibling composition unverified)"
      };
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && !el.checked) failed.push(labels[id]);
      }
      if (failed.length === 0) {
        out.innerHTML = '<span class="badge badge-emerald">QUALIFYING CANDIDATE AT DECLARED DEPTH d</span> — Passes R1–R7. Eligible to enter the node’s seam-isolated contract bracket for live empirical measurement.';
      } else {
        out.innerHTML = '<span class="badge badge-rose">REJECTED / UNPLACED (R8)</span> — Fails ' + failed.length + ' rule(s): <strong>' + esc(failed.join("; ")) + "</strong>. Under R8, this system is NOT force-fitted into a nearest bucket.";
      }
    };
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", update);
    }
    update();
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.setAttribute("aria-selected", btn.getAttribute("data-tab") === tabId ? "true" : "false");
    });
    document.querySelectorAll(".panel").forEach(p => {
      p.classList.toggle("active", p.id === "panel-" + tabId);
    });
    if (tabId === "explorer") { renderTree(); renderInspector(); }
    if (tabId === "brackets") { renderBrackets(); }
    if (tabId === "negspace") { renderNegativeSpaceAndRejections(); }
  }

  async function loadData() {
    if (window.__CONSTELLATION_DATA__) {
      return window.__CONSTELLATION_DATA__;
    }
    const [treeRes, p2Res] = await Promise.all([
      fetch("/data/ai-has-a-body/anatomical-tree.json"),
      fetch("/data/ai-has-a-body/phase2-contract-brackets.json")
    ]);
    return { tree: await treeRes.json(), phase2: await p2Res.json() };
  }

  async function boot() {
    const data = await loadData();
    state.tree = data.tree;
    state.phase2 = data.phase2;
    indexTree(state.tree, 0);

    // Populate KPI strip
    const kpiNodes = document.getElementById("kpi-nodes");
    const kpiNeg = document.getElementById("kpi-negspace");
    const kpiSys = document.getElementById("kpi-systems");
    const kpiBrk = document.getElementById("kpi-brackets");
    if (kpiNodes) kpiNodes.textContent = String(state.nodeIndex.size);
    if (kpiNeg) kpiNeg.textContent = String((state.phase2.negative_space_registry_6_3 || []).length);
    if (kpiSys) kpiSys.textContent = String((state.phase2.evaluated_ai_system_classes || []).length);
    if (kpiBrk) kpiBrk.textContent = String((state.phase2.contract_brackets || []).length);

    // Wire tabs
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    // Wire filters
    const bindFilter = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", () => { state.filters[key] = el.value; renderTree(); });
      el.addEventListener("change", () => { state.filters[key] = el.value; renderTree(); });
    };
    bindFilter("f-depth", "depth");
    bindFilter("f-timescale", "timescale");
    bindFilter("f-topology", "topology");
    bindFilter("f-lineage", "lineage");
    bindFilter("f-status", "status");
    bindFilter("f-search", "search");

    const resetBtn = document.getElementById("f-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.filters = { depth: "all", timescale: "all", topology: "all", lineage: "all", status: "all", search: "" };
        ["f-depth", "f-timescale", "f-topology", "f-lineage", "f-status"].forEach(id => { const el = document.getElementById(id); if (el) el.value = "all"; });
        const s = document.getElementById("f-search"); if (s) s.value = "";
        renderTree();
      });
    }

    // Theme toggle
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const isLight = document.documentElement.getAttribute("data-theme") === "light";
        document.documentElement.setAttribute("data-theme", isLight ? "dark" : "light");
        themeBtn.textContent = isLight ? "Light theme" : "Dark theme";
      });
    }

    initSandbox();
    renderTree();
    renderInspector();
    renderNegativeSpaceAndRejections();
    renderBrackets();
  }

  document.addEventListener("DOMContentLoaded", boot);
})();
