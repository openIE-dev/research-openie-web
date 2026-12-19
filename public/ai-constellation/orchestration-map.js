/* Global AI Orchestration & Routing Anatomy Map — Interactive Explorer */
(function () {
  "use strict";

  const root = document.getElementById("orch-app");
  if (!root) return;

  let data = null;
  let activeFamily = "all";
  let activeRegion = "all";
  let query = "";

  const FAM_COLORS = {
    whole_model_routers: "#f59e0b",
    academic_cascades: "#38bdf8",
    token_inference_orchestration: "#14b8a6",
    multi_agent_harnesses: "#a78bfa",
    regional_ecosystems: "#fb7185",
  };

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function activateOrchTabIfHashed() {
    const h = (window.location.hash || "").toLowerCase();
    if (h === "#orchestration-map" || h === "#panel-orchestration" || h === "#orchestration") {
      const btn = document.querySelector('.tab-btn[data-tab="orchestration"]');
      if (btn) {
        btn.click();
        setTimeout(() => {
          const el = document.getElementById("panel-orchestration");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    }
  }

  function render() {
    if (!data) return;
    const famMap = new Map(data.families.map((f) => [f.id, f]));
    const stats = data.summary_stats || {};

    const filtered = data.efforts.filter((e) => {
      if (activeFamily !== "all" && e.family !== activeFamily) return false;
      if (activeRegion !== "all" && e.region_group !== activeRegion) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = [
          e.name, e.organization, e.region, e.region_group,
          e.apportionment_unit, e.mechanism, e.cost_floor_diagnosis,
          e.missing_body_dimension,
          ...(e.anatomical_nodes || []),
          e.coordinate_footprint?.scale_depth_band,
          e.coordinate_footprint?.timescale_band,
          e.coordinate_footprint?.spatial_topology,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const regions = ["US", "Global", "China", "Europe", "Japan"];

    root.innerHTML = `
      <div class="lbm-wrap">
        <div class="lbm-thesis">
          <div class="lbm-thesis-kicker">GLOBAL ORCHESTRATION DEEP DIVE &middot; 32 PUBLICLY DOCUMENTED EFFORTS (VERIFIED DEC 19, 2026)</div>
          <h2 class="lbm-thesis-title">Structural Cost &amp; Energy Floors of Whole-Model Routing &mdash; and the ZTA &rarr; EFA Alternative</h2>
          <p class="lbm-thesis-lead">${esc(data.thesis_framing.structural_floor_of_whole_model_routing)}</p>
          <p class="lbm-thesis-lead" style="margin-top:0.65rem;color:#dff6f0;"><strong>Proposed paradigm:</strong> ${esc(data.thesis_framing.winning_harness)}</p>
        </div>

        <div class="lbm-kpis" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0.85rem;margin:1rem 0;">
          <div class="lbm-card" style="padding:0.9rem 1rem;">
            <div style="font-size:1.55rem;font-weight:700;color:#f59e0b;">${stats.deliberative_routing_count || 25} / ${stats.total_efforts || 32}</div>
            <div style="font-size:0.78rem;letter-spacing:0.05em;text-transform:uppercase;color:#e2e8f0;margin-top:0.15rem;">Slow Deliberative Crowd</div>
            <div style="font-size:0.82rem;color:#a3b3ce;margin-top:0.25rem;">78% pile onto whole-model or workflow routing (d2, 1s&ndash;15min).</div>
          </div>
          <div class="lbm-card" style="padding:0.9rem 1rem;">
            <div style="font-size:1.55rem;font-weight:700;color:#14b8a6;">${stats.subsecond_token_only_count || 4} / ${stats.total_efforts || 32}</div>
            <div style="font-size:0.78rem;letter-spacing:0.05em;text-transform:uppercase;color:#e2e8f0;margin-top:0.15rem;">Sub-Second Token / Hybrid</div>
            <div style="font-size:0.82rem;color:#a3b3ce;margin-top:0.25rem;">Accelerate one monolith or coarse OS split; zero organ contracts.</div>
          </div>
          <div class="lbm-card" style="padding:0.9rem 1rem;">
            <div style="font-size:1.55rem;font-weight:700;color:#fb7185;">1 / ${stats.total_efforts || 32}</div>
            <div style="font-size:0.78rem;letter-spacing:0.05em;text-transform:uppercase;color:#e2e8f0;margin-top:0.15rem;">Offline Weight Merge</div>
            <div style="font-size:0.82rem;color:#a3b3ce;margin-top:0.25rem;">Sakana AI (Japan) fuses specialists offline into a static checkpoint.</div>
          </div>
          <div class="lbm-card" style="padding:0.9rem 1rem;border-color:rgba(52,211,153,0.45);">
            <div style="font-size:1.55rem;font-weight:700;color:#34d399;">${stats.uncovered_nodes_count || 15} / ${stats.total_anatomical_nodes || 21}</div>
            <div style="font-size:0.78rem;letter-spacing:0.05em;text-transform:uppercase;color:#e2e8f0;margin-top:0.15rem;">Body Nodes Unmapped (0)</div>
            <div style="font-size:0.82rem;color:#a3b3ce;margin-top:0.25rem;">Zero orchestrators cover fast reflexes, drift recalibration, or fused bodies.</div>
          </div>
        </div>

        <figure class="lbm-figure">
          <a href="/figures/ai-has-a-body/fig6-global-orchestration-anatomy.svg" target="_blank" rel="noopener noreferrer">
            <img src="/figures/ai-has-a-body/fig6-global-orchestration-anatomy.svg" alt="Figure 6: Global AI Orchestration Anatomy Map — 32 verified global efforts projected onto body coordinates" style="width:100%;height:auto;border-radius:10px;display:block;" />
          </a>
          <figcaption class="lbm-figure-cap">
            <span>Figure 6: All 32 verified global orchestration efforts mapped onto body coordinates (Timescale &times; Scale Depth d).</span>
            <span class="lbm-figure-links">
              <a href="/figures/ai-has-a-body/fig6-global-orchestration-anatomy.svg" target="_blank" rel="noopener noreferrer">Full SVG</a>
              <a href="/figures/ai-has-a-body/fig6-global-orchestration-anatomy.png" target="_blank" rel="noopener noreferrer">3600px PNG</a>
              <a href="/data/ai-has-a-body/global-orchestration-deep-dive.md" target="_blank" rel="noopener noreferrer">Deep-Dive Report (MD)</a>
              <a href="/data/ai-has-a-body/global-orchestration-map.json" target="_blank" rel="noopener noreferrer">Dataset (JSON)</a>
            </span>
          </figcaption>
        </figure>

        <div class="lbm-controls" style="margin:1.25rem 0;display:flex;flex-direction:column;gap:0.75rem;">
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;">
            <span style="font-size:0.78rem;color:#94a3b8;text-transform:uppercase;letter-spacing:0.06em;margin-right:0.25rem;">Family:</span>
            <button type="button" class="lbm-pill ${activeFamily === "all" ? "active" : ""}" data-orch-fam="all">All (${data.efforts.length})</button>
            ${data.families
              .map((f) => {
                const cnt = (stats.by_family && stats.by_family[f.id]) || 0;
                return `<button type="button" class="lbm-pill ${activeFamily === f.id ? "active" : ""}" data-orch-fam="${esc(f.id)}"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${FAM_COLORS[f.id] || "#38bdf8"};margin-right:6px;"></span>${esc(f.short_label)} (${cnt})</button>`;
              })
              .join("")}
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;justify-content:space-between;">
            <div style="display:flex;flex-wrap:wrap;gap:0.45rem;align-items:center;">
              <span style="font-size:0.78rem;color:#94a3b8;text-transform:uppercase;letter-spacing:0.06em;margin-right:0.25rem;">Region:</span>
              <button type="button" class="lbm-pill ${activeRegion === "all" ? "active" : ""}" data-orch-reg="all">All Regions</button>
              ${regions
                .map((r) => {
                  const cnt = (stats.by_region_group && stats.by_region_group[r]) || 0;
                  return `<button type="button" class="lbm-pill ${activeRegion === r ? "active" : ""}" data-orch-reg="${esc(r)}">${esc(r)} (${cnt})</button>`;
                })
                .join("")}
            </div>
            <input id="orch-search" type="search" value="${esc(query)}" placeholder="Search effort, unit, cost floor, or node..." style="min-width:250px;padding:0.45rem 0.75rem;border-radius:8px;border:1px solid rgba(148,163,184,0.3);background:#0f172a;color:#f1f5f9;font-size:0.86rem;" />
          </div>
          <div style="font-size:0.82rem;color:#94a3b8;">Showing <strong style="color:#f8fafc;">${filtered.length}</strong> of ${data.efforts.length} verified global orchestration efforts.</div>
        </div>

        <div class="lbm-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:1rem;">
          ${filtered
            .map((e) => {
              const fam = famMap.get(e.family);
              const col = FAM_COLORS[e.family] || "#38bdf8";
              const fp = e.coordinate_footprint || {};
              return `
                <article class="lbm-card" style="padding:1rem 1.1rem;display:flex;flex-direction:column;gap:0.55rem;border-top:3px solid ${col};">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
                    <div>
                      <h3 style="margin:0;font-size:1.02rem;color:#f8fafc;">
                        <a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer" style="color:#f8fafc;text-decoration:none;border-bottom:1px dotted rgba(56,189,248,0.6);">${esc(e.name)} &nearr;</a>
                      </h3>
                      <div style="font-size:0.8rem;color:#94a3b8;margin-top:0.15rem;">${esc(e.organization)} &middot; <strong style="color:#cbd5e1;">${esc(e.region)}</strong></div>
                      <div style="font-size:0.73rem;font-family:monospace;color:#7dd3fc;margin-top:0.2rem;">Reference: ${esc(e.reference_date || ("Docs verified " + (e.verified_date || "2026-12-19")))}</div>
                    </div>
                    <span style="font-size:0.7rem;padding:0.2rem 0.5rem;border-radius:999px;background:rgba(15,23,42,0.85);border:1px solid ${col};color:${col};white-space:nowrap;">${esc(fam ? fam.short_label : e.family)}</span>
                  </div>

                  <div style="font-size:0.83rem;color:#e2e8f0;">
                    <span style="color:#94a3b8;font-weight:600;">Apportionment unit:</span> ${esc(e.apportionment_unit)}
                  </div>
                  <div style="font-size:0.83rem;color:#cbd5e1;line-height:1.45;">${esc(e.mechanism)}</div>
                  <div style="font-size:0.82rem;color:#fde68a;background:rgba(245,158,11,0.08);border-left:2px solid #f59e0b;padding:0.45rem 0.6rem;border-radius:4px;">
                    <strong>Cost-floor diagnosis:</strong> ${esc(e.cost_floor_diagnosis)}
                  </div>
                  <div style="font-size:0.81rem;color:#c4b5fd;">
                    <strong style="color:#a78bfa;">Missing body dimension:</strong> ${esc(e.missing_body_dimension)}
                  </div>
                  <div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-top:auto;padding-top:0.35rem;border-top:1px solid rgba(148,163,184,0.14);font-size:0.74rem;font-family:monospace;color:#94a3b8;">
                    <span style="padding:0.15rem 0.45rem;border-radius:4px;background:rgba(56,189,248,0.12);color:#7dd3fc;">${esc(fp.scale_depth_band)}</span>
                    <span style="padding:0.15rem 0.45rem;border-radius:4px;background:rgba(20,184,166,0.12);color:#5eead4;">${esc(fp.timescale_band)}</span>
                    ${(e.anatomical_nodes || [])
                      .map((nid) => `<span style="padding:0.15rem 0.45rem;border-radius:4px;background:rgba(148,163,184,0.12);color:#cbd5e1;">${esc(nid)}</span>`)
                      .join("")}
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>

        <div class="lbm-card" style="margin-top:1.5rem;padding:1.25rem 1.35rem;border:1px solid rgba(52,211,153,0.55);background:rgba(16,185,129,0.07);">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
            <div style="font-size:0.76rem;font-family:monospace;letter-spacing:0.06em;color:#34d399;font-weight:700;">PROPOSED 6TH PARADIGM &middot; ZTA &rarr; EFA ANATOMICAL ORCHESTRATOR (DEC 2026)</div>
            <a href="${esc(data.thesis_framing.missing_paradigm.briefing_url || "https://joulesperbit.ai/briefings/from-zta-to-efa/")}" target="_blank" rel="noopener noreferrer" style="font-size:0.8rem;color:#5eead4;text-decoration:underline;font-weight:600;">Read From ZTA to EFA briefing (Dec 2026) &nearr;</a>
          </div>
          <h3 style="margin:0.35rem 0 0.5rem;color:#f8fafc;font-size:1.15rem;">${esc(data.thesis_framing.missing_paradigm.label)}</h3>
          <p style="margin:0 0 0.8rem;color:#d1fae5;font-size:0.88rem;line-height:1.55;">${esc(data.thesis_framing.missing_paradigm.description)}</p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0.65rem;margin-bottom:0.85rem;">
            <div style="padding:0.65rem 0.8rem;border-radius:8px;background:rgba(15,23,42,0.7);border:1px solid rgba(52,211,153,0.22);font-size:0.81rem;color:#e2e8f0;">
              <strong style="color:#5eead4;display:block;margin-bottom:0.2rem;">Unit of Account (N_ok / E_total)</strong>
              ${esc(data.thesis_framing.missing_paradigm.unit_of_account)}
            </div>
            <div style="padding:0.65rem 0.8rem;border-radius:8px;background:rgba(15,23,42,0.7);border:1px solid rgba(52,211,153,0.22);font-size:0.81rem;color:#e2e8f0;">
              <strong style="color:#5eead4;display:block;margin-bottom:0.2rem;">Information Lens — I(H; Y | D)</strong>
              ${esc(data.thesis_framing.missing_paradigm.information_lens)}
            </div>
            <div style="padding:0.65rem 0.8rem;border-radius:8px;background:rgba(15,23,42,0.7);border:1px solid rgba(52,211,153,0.22);font-size:0.81rem;color:#e2e8f0;">
              <strong style="color:#5eead4;display:block;margin-bottom:0.2rem;">Break-Even Rule (&Delta;S / &Delta;e)</strong>
              ${esc(data.thesis_framing.missing_paradigm.breakeven_rule)}
            </div>
          </div>
          <div style="margin-bottom:0.8rem;">
            <div style="font-size:0.78rem;color:#6ee7b7;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.35rem;">5-Step Anatomical Orchestration Loop</div>
            <ol style="margin:0;padding-left:1.2rem;color:#e2e8f0;font-size:0.83rem;line-height:1.5;display:flex;flex-direction:column;gap:0.25rem;">
              ${(data.thesis_framing.missing_paradigm.five_step_loop || [])
                .map((step) => `<li>${esc(step.replace(/^\d+\.\s*/, ""))}</li>`)
                .join("")}
            </ol>
          </div>
          <div style="font-size:0.8rem;color:#fde68a;background:rgba(245,158,11,0.08);border-left:2px solid #f59e0b;padding:0.45rem 0.65rem;border-radius:4px;margin-bottom:0.85rem;">
            <strong>Explicit Falsifiable Null (Dec 2026):</strong> ${esc(data.thesis_framing.missing_paradigm.falsifiable_null)}
          </div>
          ${(() => { const ri = data.thesis_framing.missing_paradigm.reference_instantiation; if (!ri) return ''; return `
<div style="margin:0 0 0.95rem;padding:0.95rem 1.05rem;border-radius:10px;background:rgba(15,23,42,0.72);border:1px solid rgba(125,211,252,0.35);"><div style="font-size:0.72rem;font-family:monospace;letter-spacing:0.06em;color:#7dd3fc;font-weight:700;">REFERENCE INSTANTIATION &middot; HANDOFF ${esc(ri.source_date)}</div><h4 style="margin:0.25rem 0 0.35rem;color:#f8fafc;font-size:1rem;">${esc(ri.title)}</h4><p style="margin:0 0 0.6rem;color:#94a3b8;font-size:0.78rem;">${esc(ri.status)}</p><div style="display:flex;flex-wrap:wrap;gap:0.4rem;align-items:stretch;margin-bottom:0.65rem;">${(ri.stages || []).map((s, i) => `<div style="flex:1 1 150px;min-width:140px;padding:0.5rem 0.6rem;border-radius:7px;background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.25);font-size:0.78rem;color:#e2e8f0;"><strong style="color:#7dd3fc;">${s.n}. ${esc(s.name)}</strong><div style="color:#cbd5e1;margin-top:0.2rem;line-height:1.4;">${esc(s.detail)}</div></div>${i < ri.stages.length - 1 ? '<span style="align-self:center;color:#38bdf8;font-weight:700;">&rarr;</span>' : ''}`).join('')}</div><p style="margin:0 0 0.55rem;color:#e2e8f0;font-size:0.81rem;line-height:1.5;"><strong style="color:#fde68a;">Miss handling &amp; offline ratchet:</strong> ${esc(ri.miss_handling)}</p><div style="margin-bottom:0.55rem;"><div style="font-size:0.74rem;color:#6ee7b7;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;margin-bottom:0.3rem;">Role-based placement on the 21-node tree</div><div style="display:flex;flex-direction:column;gap:0.2rem;font-size:0.78rem;color:#cbd5e1;">${(ri.anatomical_nodes_by_role || []).map((m) => `<div><span style="color:#94a3b8;">Stage ${esc(m.stages)}</span> &middot; ${esc(m.role)} &rarr; ${(m.nodes || []).map((n) => `<code style="color:#6ee7b7;">${esc(n)}</code>`).join(', ')}</div>`).join('')}</div><p style="margin:0.35rem 0 0;color:#94a3b8;font-size:0.76rem;">${esc(ri.derivation_gap)}</p></div><p style="margin:0 0 0.55rem;color:#e2e8f0;font-size:0.81rem;line-height:1.5;"><strong style="color:#c4b5fd;">Why hot-path lookup is static:</strong> ${esc(ri.static_hot_path_rationale)}</p><details style="font-size:0.77rem;color:#cbd5e1;"><summary style="cursor:pointer;color:#7dd3fc;font-weight:600;">Dated references (${(ri.references || []).length})</summary><ul style="margin:0.35rem 0 0;padding-left:1.1rem;line-height:1.5;">${(ri.references || []).map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer" style="color:#7dd3fc;text-decoration:underline;">${esc(x.title)}</a> <span style="font-family:monospace;color:#94a3b8;">(${esc(x.date)})</span> &mdash; ${esc(x.reported)}</li>`).join('')}</ul></details></div>
`; })()}
          <div style="font-size:0.78rem;color:#94a3b8;margin-bottom:0.4rem;">15 derived anatomical nodes with ZERO global orchestration coverage (verified Dec 19, 2026):</div>
          <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
            ${(stats.uncovered_nodes || [])
              .map((nid) => `<span style="font-size:0.74rem;font-family:monospace;padding:0.2rem 0.5rem;border-radius:4px;background:rgba(16,185,129,0.14);color:#6ee7b7;border:1px solid rgba(52,211,153,0.3);">${esc(nid)}</span>`)
              .join("")}
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll("[data-orch-fam]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFamily = btn.getAttribute("data-orch-fam") || "all";
        render();
      });
    });
    root.querySelectorAll("[data-orch-reg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRegion = btn.getAttribute("data-orch-reg") || "all";
        render();
      });
    });
    const inp = document.getElementById("orch-search");
    if (inp) {
      inp.addEventListener("input", (ev) => {
        query = ev.target.value || "";
        const pos = ev.target.selectionStart;
        render();
        const next = document.getElementById("orch-search");
        if (next) {
          next.focus();
          if (typeof pos === "number") next.setSelectionRange(pos, pos);
        }
      });
    }
  }

  fetch("/data/ai-has-a-body/global-orchestration-map.json")
    .then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then((json) => {
      data = json;
      render();
      activateOrchTabIfHashed();
    })
    .catch((err) => {
      root.innerHTML = '<p style="color:#fda4af;">Failed to load Global Orchestration Map: ' + esc(err.message) + "</p>";
    });

  window.addEventListener("hashchange", activateOrchTabIfHashed);
})();
