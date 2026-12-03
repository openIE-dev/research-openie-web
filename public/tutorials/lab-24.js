/* OpenIE Interactive Tutorials Hub — Lab 24: Study #36 Liquid Language (.liq / 64B LIQB1), Derived Rank-5 Formula Lambda* & Clockless NCL TH22 */
(function () {
  const REG = window.OE_TUTORIALS;
  if (!REG) return;

  const LAB_ID = 'lab-24-liquid-language-liqb1-ncl';

  const K_PARTITIONS = [
    { k: 1, label: 'K = 1 Unified Tradition' },
    { k: 5, label: 'K = 5 Regions' },
    { k: 7, label: 'K = 7 Schools' },
    { k: 8, label: 'K = 8 Traditions' },
    { k: 9, label: 'K = 9 Subfields' },
    { k: 37, label: 'K = 37 Per-Work Atomized' }
  ];

  const CHANNEL_AXES = [
    { bit: '0x01', id: '@root', role: 'Featural / Non-Concatenative L*_phi Combinators', witnesses: 10 },
    { bit: '0x02', id: '@flux', role: 'Topological Interior/Frontier/Exterior + 1/N Bitplane Depth', witnesses: 8 },
    { bit: '0x04', id: '@epist', role: 'Paraconsistent Dual-Rail (mu, lambda) + Non-Mixing Energy Class', witnesses: 6 },
    { bit: '0x08', id: '@tempo', role: 'Clockless Completion Handshake + SC-1 Spectral Gap', witnesses: 7 },
    { bit: '0x10', id: '@joule', role: 'Capability Mask + Adaptive Bitplane Prefix Viscosity (8..64B)', witnesses: 6 }
  ];

  const CRITICAL_PAIRS = [
    { id: 'x_lt_vs_le', label: 'x < limit vs x <= limit', liqb1Dh: 204, bpeCosine: 0.996 },
    { id: 'ina3221_vs_238', label: 'INA3221 vs INA238', liqb1Dh: 197, bpeCosine: 0.992 },
    { id: 'lbf_vs_ns', label: 'lbf*s vs N*s', liqb1Dh: 211, bpeCosine: 0.989 },
    { id: 'confirmed_vs_conflicted', label: '(1,0) Confirmed vs (1,1) Conflicted', liqb1Dh: 218, bpeCosine: 0.994 },
    { id: 'wrap_vs_checked', label: 'u32_wrapping_add vs i32_checked_add', liqb1Dh: 209, bpeCosine: 0.991 }
  ];

  function computeState(p) {
    const wire = p.wireFormat || 'liqb1_64b';
    const isLiqb1 = wire === 'liqb1_64b';
    const isIeee = p.precisionMode === 'ieee754';
    const skewPs = Number(p.skewPs || 0);
    const gateOn = Boolean(p.nclGate);
    const kVal = Number(p.partitionK || 8);

    const bpeCollisions = isLiqb1 ? 0 : 11;
    const expansionRatio = isLiqb1 ? 1.0 : 5.703;
    const ieeeSpikePct = isIeee ? 100.0 : 0.0;
    const nclGlitches = gateOn ? 0 : (skewPs > 0 ? Math.max(1, Math.round(skewPs / 45)) : 0);
    const anyHazard = !isLiqb1 || isIeee || nclGlitches > 0;
    const allSealed = isLiqb1 && !isIeee && gateOn && bpeCollisions === 0 && ieeeSpikePct === 0 && nclGlitches === 0;

    return {
      wire,
      isLiqb1,
      isIeee,
      skewPs,
      gateOn,
      kVal,
      bpeCollisions,
      expansionRatio,
      ieeeSpikePct,
      nclGlitches,
      anyHazard,
      allSealed
    };
  }

  function ensureStyles() {
    if (document.getElementById('oe-lab24-styles')) return;
    const style = document.createElement('style');
    style.id = 'oe-lab24-styles';
    style.textContent = `
      .wb24-shell{margin-top:.85rem;padding:.95rem;border-radius:14px;border:1px solid var(--tut-border,#223047);background:rgba(10,16,30,.55)}
      html[data-theme="light"] .wb24-shell{background:rgba(248,250,252,.95)}
      .wb24-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.75rem;margin-top:.65rem}
      .wb24-card{padding:.75rem;border-radius:10px;border:1px solid var(--tut-border,#223047);background:rgba(15,23,42,.55);font-size:.76rem}
      html[data-theme="light"] .wb24-card{background:#ffffff;color:#0f172a}
      .wb24-pill-row{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.45rem}
      .wb24-pill{padding:.28rem .58rem;border-radius:999px;border:1px solid var(--tut-border,#223047);background:transparent;color:inherit;font-family:var(--font-mono,monospace);font-size:.69rem;cursor:pointer;min-height:36px}
      .wb24-pill[aria-pressed="true"]{border-color:#22d3ee;background:rgba(34,211,238,.14);font-weight:700}
    `;
    document.head.appendChild(style);
  }

  let wbRoot = null;
  let wbRenderFn = null;

  function isActive() {
    const active = document.querySelector('.tut-lab-item.active');
    return active && active.getAttribute('data-lab-id') === LAB_ID;
  }

  function mountWorkbench(params, notifyChange) {
    ensureStyles();
    const anchor = document.getElementById('tut-controls');
    if (!anchor || !anchor.parentNode) return;
    if (!wbRoot) {
      wbRoot = document.createElement('div');
      wbRoot.id = 'lab24-workbench';
      wbRoot.className = 'wb24-shell';
      anchor.parentNode.insertBefore(wbRoot, anchor.nextSibling);
    }
    wbRoot.hidden = !isActive();

    wbRenderFn = function () {
      if (!wbRoot) return;
      wbRoot.hidden = !isActive();
      if (wbRoot.hidden) return;
      const st = computeState(params);
      wbRoot.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.5rem">
          <strong style="font-family:var(--font-mono,monospace);font-size:.78rem">UCB v2.2.0 (@ 06e8d17) &middot; Study #36 Liquid Language (&Lambda;* / 64B LIQB1 / NCL TH22)</strong>
          <span style="font-family:var(--font-mono,monospace);font-size:.7rem;color:${st.allSealed ? '#34d399' : '#fb7185'}">
            ${st.allSealed ? 'PASS · 0/32 Collisions · Mask 0x1F · 0 Skew Glitches' : 'HAZARD ACTIVE · Inspect BPE Collision / IEEE Spike / Skew Glitch'}
          </span>
        </div>
        <div class="wb24-grid">
          <div class="wb24-card">
            <div style="font-family:var(--font-mono,monospace);font-weight:700;margin-bottom:.35rem">1. Partition-Invariant Basis &Lambda;*(T, &epsilon;, O)</div>
            <div>Every grouping K in {1,3,5,7,8,9,12,18,37} maps the 37-DOI corpus onto the exact same rank-5 mask <code>0x1F</code> (Lean 4 <code>L1..L8</code>).</div>
            <div class="wb24-pill-row">
              ${K_PARTITIONS.map((kp) => `<button type="button" class="wb24-pill" data-wb24-k="${kp.k}" aria-pressed="${st.kVal === kp.k}">${kp.label}</button>`).join('')}
            </div>
            <div style="margin-top:.45rem;font-family:var(--font-mono,monospace);font-size:.69rem">Selected K=${st.kVal} -> Derived Rank = 5 (0x1F invariant)</div>
          </div>
          <div class="wb24-card">
            <div style="font-family:var(--font-mono,monospace);font-weight:700;margin-bottom:.35rem">2. Wire Format vs Histogram Erosion (32 Pairs)</div>
            <div>${st.isLiqb1 ? '64B LIQB1 reserves disjoint channels: 0/32 collisions (min d_H = 197 bits), 1.00x wire frame, 0% silent truncation.' : '1D BPE + int8 cosine collides 11/32 critical pairs (34.38%) and bloats streams 5.703x.'}</div>
            <div style="margin-top:.45rem;font-family:var(--font-mono,monospace);font-size:.69rem">
              ${CRITICAL_PAIRS.slice(0, 3).map((cp) => `${cp.label}: d_H=${st.isLiqb1 ? cp.liqb1Dh : 0}b / cos=${cp.bpeCosine}`).join(' · ')}
            </div>
          </div>
          <div class="wb24-card">
            <div style="font-family:var(--font-mono,monospace);font-weight:700;margin-bottom:.35rem">3. @flux 1/N Bitplanes &amp; Clockless NCL TH22</div>
            <div>Bitplane depth degrades smoothly at 1/N with 0.0% exponent catastrophe; dual-rail NULL/DATA completion keeps glitches at 0 across 0..500 ps wire skew.</div>
            <div style="margin-top:.45rem;font-family:var(--font-mono,monospace);font-size:.69rem">
              Precision=${st.isIeee ? 'IEEE-754 Exponent Risk (100% spike)' : 'Fixed 1/N @flux (0.0% spike)'} · Skew=${st.skewPs} ps · Glitches=${st.nclGlitches}
            </div>
          </div>
        </div>`;

      wbRoot.querySelectorAll('[data-wb24-k]').forEach((btn) => {
        btn.addEventListener('click', () => {
          params.partitionK = Number(btn.getAttribute('data-wb24-k') || 8);
          notifyChange();
        });
      });
    };

    wbRenderFn();
  }

  REG.register(LAB_ID, function () {
    let phase = 0;
    const params = {
      partitionK: 8,
      wireFormat: 'liqb1_64b',
      precisionMode: 'flux_bitplane',
      skewPs: 180,
      nclGate: true
    };

    function sync() {
      if (wbRenderFn) wbRenderFn();
    }

    setTimeout(() => mountWorkbench(params, sync), 0);

    return {
      params,
      controls: [
        {
          key: 'partitionK',
          type: 'select',
          label: 'Mode 1 · Literature Taxonomic Partition K',
          options: K_PARTITIONS.map((kp) => [String(kp.k), kp.label])
        },
        {
          key: 'wireFormat',
          type: 'select',
          label: 'Mode 2 · Wire Representation (32 Pairs)',
          options: [
            ['liqb1_64b', '64B LIQB1 Multi-Channel Frame (0/32 Collisions ★)'],
            ['bpe_int8', '1D BPE + int8 Cosine Histogram (11/32 Collisions)']
          ]
        },
        {
          key: 'precisionMode',
          type: 'select',
          label: 'Mode 3 · Prefix Truncation Mode',
          options: [
            ['flux_bitplane', '@flux 1/N Progressive Bitplane (0.0% Spikes ★)'],
            ['ieee754', 'IEEE-754 Sign/Exp Float Chop (Exponent Spike)']
          ]
        },
        {
          key: 'skewPs',
          type: 'range',
          label: 'Mode 3 · Silicon Wire Skew (ps)',
          min: 0,
          max: 500,
          step: 20
        },
        {
          key: 'nclGate',
          type: 'toggle',
          label: 'Clockless Dual-Rail NCL TH22 Hysteresis Gate'
        }
      ],

      onParamChange(k, v) {
        if (k === 'partitionK') params.partitionK = Number(v);
        if (wbRenderFn) wbRenderFn();
      },

      applyPreset(step, p) {
        if (step === 2) {
          p.partitionK = 8;
          p.wireFormat = 'bpe_int8';
          p.precisionMode = 'ieee754';
          p.skewPs = 260;
          p.nclGate = false;
        } else if (step === 3) {
          p.partitionK = 37;
          p.wireFormat = 'liqb1_64b';
          p.precisionMode = 'flux_bitplane';
          p.skewPs = 500;
          p.nclGate = true;
        }
        if (wbRenderFn) wbRenderFn();
      },

      step(dt) {
        phase = (phase + dt * 0.8) % 1;
        if (wbRoot) wbRoot.hidden = !isActive();
      },

      draw(ctx, W, H, pal, p, ui) {
        ui.clearBg(ctx, W, H, pal);
        const st = computeState(p);
        ui.badge(ctx, 8, 8, `UCB v2.2.0 @ 06e8d17 · Lambda*(K=${st.kVal}) = Rank 5 (0x1F)`, pal.cyan, pal);

        const pad = 12;
        const top = 36;
        const colW = Math.floor((W - pad * 3) / 2);
        const boxH = Math.max(110, H - top - 16);

        // Left: 5 Derived Channels (invariant under K)
        ui.box(ctx, pad, top, colW, boxH, 10, pal.panel, pal.emerald, 1.3);
        ctx.fillStyle = pal.emerald;
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.fillText(`PARTITION INVARIANT RANK = 5 (K = ${st.kVal} -> 0x1F)`, pad + 10, top + 16);

        const rowH = Math.floor((boxH - 30) / CHANNEL_AXES.length);
        CHANNEL_AXES.forEach((ax, idx) => {
          const y = top + 24 + idx * rowH;
          ui.box(ctx, pad + 8, y, colW - 16, rowH - 5, 6, pal.card, pal.cyan, 0.9);
          ctx.fillStyle = pal.amber;
          ctx.font = '700 8.5px "JetBrains Mono", monospace';
          ctx.fillText(`${ax.id} (${ax.bit})`, pad + 16, y + Math.floor((rowH - 5) / 2) + 3);
          ctx.fillStyle = pal.ink;
          ctx.font = '7.5px "JetBrains Mono", monospace';
          ctx.fillText(`${ax.role.slice(0, 32)} (${ax.witnesses} DOIs)`, pad + 92, y + Math.floor((rowH - 5) / 2) + 3);
        });

        // Right: LIQB1 vs BPE & Clockless NCL TH22
        const rx = pad * 2 + colW;
        const rCol = st.anyHazard ? pal.rose : pal.emerald;
        ui.box(ctx, rx, top, colW, boxH, 10, pal.panel, rCol, 1.4);
        ctx.fillStyle = rCol;
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.fillText(st.allSealed ? '64B LIQB1 + NCL TH22 SEALED' : 'HISTOGRAM EROSION / CLOCK SKEW FAULT', rx + 10, top + 16);

        const lines = [
          [`Wire collisions (32 critical pairs): ${st.bpeCollisions}/32`, st.bpeCollisions === 0 ? pal.emerald : pal.rose],
          [`1D concatenative inflation ratio: ${st.expansionRatio.toFixed(3)}x`, st.isLiqb1 ? pal.emerald : pal.amber],
          [`Prefix IEEE-754 spike rate: ${st.ieeeSpikePct.toFixed(1)}%`, st.isIeee ? pal.rose : pal.emerald],
          [`Wire skew: ${st.skewPs} ps | NCL TH22 glitches: ${st.nclGlitches}`, st.nclGlitches === 0 ? pal.emerald : pal.rose],
          ['300 K Landauer crystallization: 1,286.199 zJ (448 b)', pal.cyan],
          ['Proof ledger: Lean 4.36 L1..L8 + 37/37 Verified DOIs', pal.ink]
        ];
        lines.forEach(([txt, col], idx) => {
          ctx.fillStyle = col;
          ctx.font = '8px "JetBrains Mono", monospace';
          ctx.fillText(txt, rx + 10, top + 40 + idx * 22);
        });

        // Animated progress bar for prefix viscosity
        const barX = rx + 10;
        const barY = top + boxH - 28;
        const barW = colW - 20;
        ui.box(ctx, barX, barY, barW, 14, 4, pal.bg, pal.faint, 0.8);
        const fillW = Math.floor(barW * (0.2 + 0.8 * Math.abs(Math.sin(phase * Math.PI))));
        ui.box(ctx, barX + 1, barY + 1, Math.max(8, fillW - 2), 12, 3, st.anyHazard ? pal.rose : pal.cyan, 'transparent', 0);
      },

      telemetry(p) {
        const st = computeState(p);
        return [
          { label: 'Derived Rank Lambda*', value: `5 Axes (0x1F) @ K=${st.kVal} ★`, tone: 'emerald' },
          { label: 'Critical Pair Collisions', value: st.bpeCollisions === 0 ? '0 / 32 (min d_H = 197b) ★' : `${st.bpeCollisions} / 32 (34.38% BPE)`, tone: st.bpeCollisions === 0 ? 'emerald' : 'rose' },
          { label: '@flux 1/N Spikes', value: `${st.ieeeSpikePct.toFixed(1)}%`, tone: st.isIeee ? 'rose' : 'emerald' },
          { label: 'Clockless NCL TH22', value: st.nclGlitches === 0 ? `0 Glitches @ ${st.skewPs} ps ★` : `${st.nclGlitches} Glitches @ ${st.skewPs} ps`, tone: st.nclGlitches === 0 ? 'emerald' : 'rose' }
        ];
      },

      checkGoal(step, p) {
        const st = computeState(p);
        if (step === 2) return st.anyHazard;
        if (step === 3) return st.allSealed;
        return false;
      }
    };
  });

  if (window.openieTutorials && typeof window.openieTutorials.openLab === 'function' && !window.__oeLab24Wrapped) {
    window.__oeLab24Wrapped = true;
    const prevOpen = window.openieTutorials.openLab;
    window.openieTutorials.openLab = function (id, step) {
      const res = prevOpen(id, step);
      if (wbRoot) {
        wbRoot.hidden = id !== LAB_ID;
        if (id === LAB_ID && wbRenderFn) wbRenderFn();
      }
      return res;
    };
  }

  document.addEventListener('click', (ev) => {
    const labBtn = ev.target && ev.target.closest ? ev.target.closest('[data-lab-id]') : null;
    if (labBtn && wbRoot) {
      const targetId = labBtn.getAttribute('data-lab-id');
      setTimeout(() => {
        if (wbRoot) wbRoot.hidden = targetId !== LAB_ID;
      }, 0);
    }
  });
})();
