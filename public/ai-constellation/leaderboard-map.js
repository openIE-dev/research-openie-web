/* Leaderboard & Benchmark Anatomy Map — Interactive Explorer */
(function () {
  "use strict";

  const root = document.getElementById("lbm-app");
  if (!root) return;

  let data = null;
  let activeCategory = "all";
  let activeZone = "all";
  let activeGapId = null;
  let query = "";

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getZone(lb) {
    if (lb.category === "hardware_systems") return "hardware";
    if (lb.id === "roboarena" || lb.id === "maniskill") return "embodied";
    return "cluster";
  }

  function activateLeaderboardTabIfHashed() {
    const h = (window.location.hash || "").toLowerCase();
    if (h === "#leaderboard-map" || h === "#panel-leaderboards" || h === "#leaderboards") {
      const btn = document.querySelector('.tab-btn[data-tab="leaderboards"]');
      if (btn) {
        btn.click();
        setTimeout(() => {
          const el = document.getElementById("panel-leaderboards");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    }
  }

  function render() {
    if (!data) return;
    const catMap = new Map(data.categories.map((c) => [c.id, c]));

    const filtered = data.leaderboards.filter((lb) => {
      if (activeCategory !== "all" && lb.category !== activeCategory) return false;
      if (activeZone !== "all" && getZone(lb) !== activeZone) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = [
          lb.name, lb.organization, lb.signal_claim, lb.orchestrator_angle,
          lb.conflation_diagnosis, lb.blind_spots,
          ...(lb.axes_measured || []), ...(lb.anatomical_nodes || [])
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const selectedGap = (data.negative_space_gaps || []).find((g) => g.id === activeGapId);

    root.innerHTML = `
      <div class="lbm-intro-grid">
        <div class="lbm-callout">
          <h3>Why 23 leaderboards still miss the body</h3>
          <p>${esc(data.thesis_framing.core_problem)}</p>
        </div>
        <div class="lbm-callout lbm-callout-teal">
          <h3>Structural limit of whole-model evaluation</h3>
          <p>${esc(data.thesis_framing.structural_limit_of_whole_model_eval)}</p>
        </div>
        <div class="lbm-callout lbm-callout-teal">
          <h3>Whole-model routing vs. time-and-space anatomical apportionment</h3>
          <p>${esc(data.thesis_framing.winning_harness)}</p>
        </div>
      </div>

      <div class="lbm-figure-card">
        <img src="/figures/ai-has-a-body/fig5-leaderboard-anatomy-map.svg"
             alt="Figure 5: Projection of 23 live AI leaderboards onto body coordinates (Timescale vs. Scale Depth), showing 20 of 23 crowded onto slow whole-model routing, 2 in the embodied bridge, 1 on the hardware island, and 12 of 21 anatomical nodes completely unmapped."
             loading="lazy" />
        <div class="lbm-figure-meta">
          <span><strong>Figure 5.</strong> 23 publicly documented leaderboards (verified Dec 19, 2026) mapped onto the multi-resolution anatomical coordinate space using rules R1–R10.</span>
          <div class="lbm-figure-links">
            <a href="/figures/ai-has-a-body/fig5-leaderboard-anatomy-map.svg" target="_blank" rel="noopener">Open full SVG</a>
            <a href="/figures/ai-has-a-body/fig5-leaderboard-anatomy-map.png" target="_blank" rel="noopener">3600px PNG</a>
            <a href="/data/ai-has-a-body/leaderboard-anatomy-map.json" target="_blank" rel="noopener">Raw JSON dataset</a>
          </div>
        </div>
      </div>

      <div class="lbm-gaps-wrap">
        <h3>Unmapped Negative Space — Regions with 0 Leaderboards (click any gap to inspect)</h3>
        <div class="lbm-gaps-grid">
          ${(data.negative_space_gaps || []).map((g) => `
            <button type="button" class="lbm-gap-btn ${activeGapId === g.id ? "active" : ""}" data-gap="${esc(g.id)}">
              <div class="lbm-gap-badge">0 LEADERBOARDS · ${esc(g.timescale_band)}</div>
              <div class="lbm-gap-title">${esc(g.title)}</div>
              <div class="lbm-gap-sub">Scale: ${esc(g.scale_depth_band)}${g.unoccupied_nodes.length ? " · " + g.unoccupied_nodes.length + " unoccupied nodes" : ""}</div>
            </button>
          `).join("")}
        </div>
        ${selectedGap ? `
          <div class="lbm-gap-detail">
            <strong>${esc(selectedGap.title)}</strong> (${esc(selectedGap.timescale_band)}, ${esc(selectedGap.scale_depth_band)}):
            ${esc(selectedGap.plain_explanation)}
            ${selectedGap.unoccupied_nodes.length ? `
              <div class="lbm-chips" style="margin-top:0.55rem;">
                ${selectedGap.unoccupied_nodes.map((nid) => `<span class="lbm-chip">${esc(nid)}</span>`).join("")}
              </div>
            ` : ""}
          </div>
        ` : ""}
      </div>

      <div class="lbm-controls">
        <div class="lbm-cat-pills" role="group" aria-label="Filter by zone">
          <button type="button" class="lbm-pill ${activeZone === "all" ? "active" : ""}" data-zone="all">All Zones (23)</button>
          <button type="button" class="lbm-pill ${activeZone === "cluster" ? "active" : ""}" data-zone="cluster">Overcrowded Monolithic Cluster (20)</button>
          <button type="button" class="lbm-pill ${activeZone === "embodied" ? "active" : ""}" data-zone="embodied">Embodied Bridge (2)</button>
          <button type="button" class="lbm-pill ${activeZone === "hardware" ? "active" : ""}" data-zone="hardware">Hardware Island (1)</button>
        </div>
        <input id="lbm-search-input" class="lbm-search" type="search" placeholder="Filter by name, node, R1–R10..." value="${esc(query)}" />
      </div>

      <div class="lbm-controls">
        <div class="lbm-cat-pills" role="group" aria-label="Filter by category">
          <button type="button" class="lbm-pill ${activeCategory === "all" ? "active" : ""}" data-cat="all">All Categories</button>
          ${data.categories.map((c) => `
            <button type="button" class="lbm-pill ${activeCategory === c.id ? "active" : ""}" data-cat="${esc(c.id)}">${esc(c.label)}</button>
          `).join("")}
        </div>
      </div>

      <div class="lbm-count">Showing ${filtered.length} of ${data.leaderboards.length} verified leaderboards &amp; evaluation suites (verified Dec 19, 2026)</div>

      <div class="lbm-cards">
        ${filtered.map((lb) => {
          const cat = catMap.get(lb.category) || { label: lb.category, color: "#00d4aa" };
          return `
            <article class="lbm-card ${lb.id === "arena-leaderboard" ? "lbm-card-arena" : ""}">
              <div class="lbm-card-top">
                <div>
                  <h4 class="lbm-card-title">
                    <a href="${esc(lb.url)}" target="_blank" rel="noopener noreferrer">${esc(lb.name)} &#8599;</a>
                  </h4>
                  <div class="lbm-card-org">${esc(lb.organization)}</div>
                  <div class="lbm-card-date" style="font-size:0.74rem;font-family:monospace;color:#7dd3fc;margin-top:0.2rem;">Reference: ${esc(lb.reference_date || ("Docs verified " + (lb.verified_date || "2026-12-19")))}</div>
                </div>
                <span class="lbm-cat-tag" style="color:${esc(cat.color)};">${esc(cat.label)}</span>
              </div>

              <div class="lbm-field"><strong>What it tries to fix:</strong> ${esc(lb.signal_claim)}</div>
              <div class="lbm-field lbm-orch"><strong>Structural relationship to orchestration:</strong> ${esc(lb.orchestrator_angle)}</div>

              <div class="lbm-field">
                <strong>Body coordinate footprint:</strong> ${esc(lb.coordinate_footprint.scale_depth_band)} · ${esc(lb.coordinate_footprint.timescale_band)}
                <div class="lbm-chips" style="margin-top:0.35rem;">
                  ${(lb.anatomical_nodes || []).map((nid) => `<span class="lbm-chip">${esc(nid)}</span>`).join("")}
                </div>
              </div>

              <div class="lbm-field">
                <strong>Axes measured:</strong>
                <div class="lbm-chips" style="margin-top:0.35rem;">
                  ${(lb.axes_measured || []).map((ax) => `<span class="lbm-chip lbm-chip-axis">${esc(ax)}</span>`).join("")}
                </div>
              </div>

              <div class="lbm-field lbm-conflate"><strong>What it still conflates:</strong> ${esc(lb.conflation_diagnosis)}</div>
              <div class="lbm-field"><strong>What it misses:</strong> ${esc(lb.blind_spots)}</div>
            </article>
          `;
        }).join("")}
      </div>
    `;

    root.querySelectorAll("[data-cat]").forEach((b) => {
      b.addEventListener("click", () => {
        activeCategory = b.getAttribute("data-cat") || "all";
        render();
      });
    });
    root.querySelectorAll("[data-zone]").forEach((b) => {
      b.addEventListener("click", () => {
        activeZone = b.getAttribute("data-zone") || "all";
        render();
      });
    });
    root.querySelectorAll("[data-gap]").forEach((b) => {
      b.addEventListener("click", () => {
        const gid = b.getAttribute("data-gap");
        activeGapId = activeGapId === gid ? null : gid;
        render();
      });
    });
    const searchEl = document.getElementById("lbm-search-input");
    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        query = e.target.value || "";
        const pos = e.target.selectionStart;
        render();
        const again = document.getElementById("lbm-search-input");
        if (again) {
          again.focus();
          if (typeof pos === "number") again.setSelectionRange(pos, pos);
        }
      });
    }
  }

  fetch("/data/ai-has-a-body/leaderboard-anatomy-map.json")
    .then((r) => r.json())
    .then((json) => {
      data = json;
      render();
      activateLeaderboardTabIfHashed();
    })
    .catch((err) => {
      root.innerHTML = '<p style="color:#fb7185;">Could not load leaderboard anatomy map data.</p>';
      console.error(err);
    });

  window.addEventListener("hashchange", activateLeaderboardTabIfHashed);
})();
