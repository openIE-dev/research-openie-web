/* OpenIE Interactive Tutorials Hub — Lab 25: Studies #37 & #38 (@sense 7-Carrier Channels, Optional @joule, Computational RAID & ucb-treesitter in UCB v2.3.0) */
(function () {
  const REG = window.OE_TUTORIALS;
  if (!REG) return;

  const LAB_ID = 'lab-25-sensory-channels-computational-raid';

  const SEVEN_CARRIERS = [
    { id: 'deictic_ray', label: '1. deictic_ray', desc: 'Pointing / touch 3D ray + grip', example: '01_cupboard_cup_deictic.liq' },
    { id: 'optical_gaze', label: '2. optical_gaze', desc: 'Binocular 3D gaze + LC-NE pupil', example: 'referent-triangle' },
    { id: 'semg_spike', label: '3. semg_spike', desc: 'sEMG motor-unit spike + impedance', example: '03_semg_continuous_grip.liq' },
    { id: 'neural_ern', label: '4. neural_ern', desc: 'EEG/ECoG + 80-150 ms ERN veto', example: '02_bci_ern_error_veto.liq' },
    { id: 'opm_meg_fus', label: '5. opm_meg_fus', desc: 'OPM-MEG / fUS deep vector', example: 'atlas-t2-t3' },
    { id: 'interoceptive', label: '6. interoceptive', desc: 'Hydration / autonomic state', example: 'shared-context' },
    { id: 'scene_context', label: '7. scene_context', desc: 'Container / occlusion graph S_t x G_t', example: '04_raid_verify_first_gemm.liq' }
  ];

  const VENDORS_REPORTED = [
    { id: 'apple-m3-ultra', label: 'Apple M3 Ultra (macmon IOReport)', ms: 10 },
    { id: 'amd-zen5-395', label: 'AMD Ryzen AI Max+ 395 (powercap RAPL)', ms: 12 },
    { id: 'intel-i9-13900h', label: 'Intel Core i9-13900H (powercap RAPL)', ms: 19 }
  ];

  function computeState(p) {
    const channelMode = p.channelMode || 'sense_liqb1';
    const ernVeto = Boolean(p.ernVeto);
    const jouleOptional = Boolean(p.jouleOptional);
    const raidScheme = p.raidScheme || 'raid_verify_first';
    const brokenMeter = Boolean(p.brokenMeter);

    const isSenseLiqb1 = channelMode === 'sense_liqb1';
    const isRaidSealed = raidScheme === 'raid_verify_first';

    const referentSolved = isSenseLiqb1 ? 120 : (channelMode === 'llm_guess' ? 35 : 4);
    const abftBypassCaught = isRaidSealed ? 10000 : 0;
    const faultPairsHealed = isRaidSealed ? 28 : 0;
    const crystallizationState = ernVeto
      ? 'HOLD C(z)=0 (ERN VETOED)'
      : (isSenseLiqb1 ? 'ADMIT C(z)=1 (SOLID)' : 'AMBIGUOUS 1D GUESS');
    const meterValid = !brokenMeter;
    const jouleLabel = jouleOptional ? 'optional -> unmetered (bit-exact)' : 'measured_j (TI INA238)';
    const lpMakespanMs = isRaidSealed ? 10 : 102;

    const allSealed = isSenseLiqb1 && isRaidSealed && !brokenMeter && jouleOptional;
    const anyHazard = !isSenseLiqb1 || !isRaidSealed || brokenMeter;

    return {
      channelMode,
      ernVeto,
      jouleOptional,
      raidScheme,
      brokenMeter,
      isSenseLiqb1,
      isRaidSealed,
      referentSolved,
      abftBypassCaught,
      faultPairsHealed,
      crystallizationState,
      meterValid,
      jouleLabel,
      lpMakespanMs,
      allSealed,
      anyHazard
    };
  }

  function ensureStyles() {
    if (document.getElementById('oe-lab25-styles')) return;
    const style = document.createElement('style');
    style.id = 'oe-lab25-styles';
    style.textContent = `
      .wb25-shell{margin-top:.85rem;padding:.95rem;border-radius:14px;border:1px solid var(--tut-border,#223047);background:rgba(10,16,30,.55)}
      html[data-theme="light"] .wb25-shell{background:rgba(248,250,252,.95)}
      .wb25-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:.75rem;margin-top:.65rem}
      .wb25-card{padding:.75rem;border-radius:10px;border:1px solid var(--tut-border,#223047);background:rgba(15,23,42,.55);font-size:.76rem}
      html[data-theme="light"] .wb25-card{background:#ffffff;color:#0f172a}
      .wb25-pill-row{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.45rem}
      .wb25-pill{padding:.28rem .58rem;border-radius:999px;border:1px solid var(--tut-border,#223047);background:transparent;color:inherit;font-family:var(--font-mono,monospace);font-size:.69rem;cursor:pointer;min-height:36px}
      .wb25-pill[aria-pressed="true"]{border-color:#22d3ee;background:rgba(34,211,238,.14);font-weight:700}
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
      wbRoot.id = 'lab25-workbench';
      wbRoot.className = 'wb25-shell';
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
          <strong style="font-family:var(--font-mono,monospace);font-size:.78rem">UCB v2.3.0 (@ 3514d91) &middot; Studies #37 &amp; #38 (@sense 7x4 Atlas + Optional @joule + Computational RAID)</strong>
          <span style="font-family:var(--font-mono,monospace);font-size:.7rem;color:${st.anyHazard ? '#fb7185' : '#34d399'}">
            ${st.anyHazard ? 'FAULT ACTIVE · Inspect 1D Word Collapse / ABFT Forgery / Sub-Landauer Meter' : (st.ernVeto ? 'ERN VETO GUARD · Solid Blocked at C(z)=0 (Safe)' : 'SEALED · 120/120 Referent Triangle · 10,000/10,000 Fp61 Freivalds')}
          </span>
        </div>
        <div class="wb25-grid">
          <div class="wb25-card">
            <div style="font-family:var(--font-mono,monospace);font-weight:700;margin-bottom:.35rem">1. @sense 7-Carrier Atlas &amp; ERN Veto</div>
            <div>Referent Triangle solves <strong>${st.referentSolved}/120</strong> trials (${st.ernVeto ? '80-150 ms ERN veto active -> C(z)=0 safe hold' : 'optional @joule Lean L9 bit-exact'}).</div>
            <div style="margin-top:.4rem;font-family:var(--font-mono,monospace);font-size:.68rem">Crystallization: ${st.crystallizationState}</div>
            <div style="margin-top:.25rem;font-family:var(--font-mono,monospace);font-size:.68rem">@joule mode: ${st.jouleLabel}</div>
          </div>
          <div class="wb25-card">
            <div style="font-family:var(--font-mono,monospace);font-weight:700;margin-bottom:.35rem">2. Mersenne Fp61 Freivalds &amp; LCC K=4, N=8</div>
            <div>${st.isRaidSealed ? 'Secret-seed Freivalds (p=2^61-1) catches 10,000/10,000 [+1,-1;-1,+1] ABFT bypasses at 1.0057x cost; LCC heals all 28 two-fault pairs at 0.4004x.' : 'Fixed-1s Huang-Abraham ABFT misses zero-sum nullspace forgeries (0/10,000 caught).'}</div>
            <div style="margin-top:.4rem;font-family:var(--font-mono,monospace);font-size:.68rem">LP Makespan: ${st.lpMakespanMs} ms vs 102 ms naive</div>
          </div>
          <div class="wb25-card">
            <div style="font-family:var(--font-mono,monospace);font-weight:700;margin-bottom:.35rem">3. Live 3-Vendor Digests &amp; Meter Gate</div>
            <div>${VENDORS_REPORTED.map((v) => v.id).join(' == ')} (100% SHA-256 &amp; BLAKE3 match; reported_j separate).</div>
            <div class="wb25-pill-row">
              <button type="button" class="wb25-pill" data-wb25-ern="1" aria-pressed="${st.ernVeto}">Toggle ERN Veto</button>
              <button type="button" class="wb25-pill" data-wb25-joule="1" aria-pressed="${st.jouleOptional}">Toggle @joule Optional</button>
            </div>
            <div style="margin-top:.4rem;font-family:var(--font-mono,monospace);font-size:.68rem">Landauer Sanity: ${st.meterValid ? 'PASS (lambda >= 1.0)' : 'REFUSED (lambda < 1.0 sub-Landauer)'}</div>
          </div>
        </div>`;

      const ernBtn = wbRoot.querySelector('[data-wb25-ern]');
      if (ernBtn) {
        ernBtn.addEventListener('click', () => {
          params.ernVeto = !params.ernVeto;
          notifyChange();
        });
      }
      const jBtn = wbRoot.querySelector('[data-wb25-joule]');
      if (jBtn) {
        jBtn.addEventListener('click', () => {
          params.jouleOptional = !params.jouleOptional;
          notifyChange();
        });
      }
    };

    wbRenderFn();
  }

  REG.register(LAB_ID, function () {
    let phase = 0;
    const params = {
      channelMode: 'sense_liqb1',
      ernVeto: false,
      jouleOptional: true,
      raidScheme: 'raid_verify_first',
      brokenMeter: false
    };

    function sync() {
      if (wbRenderFn) wbRenderFn();
    }

    setTimeout(() => mountWorkbench(params, sync), 0);

    return {
      params,
      controls: [
        {
          key: 'channelMode',
          type: 'select',
          label: 'Study #37 · Intent Encoding Channel',
          options: [
            ['sense_liqb1', '@sense 7-Carrier + 64B LIQB1 (120/120 ★)'],
            ['llm_guess', 'LLM Guess on 1D Text (35/120)'],
            ['text_1d', 'Bare 1D Lexical Word Collapse (4/120)']
          ]
        },
        {
          key: 'ernVeto',
          type: 'toggle',
          label: 'Study #37 · Biological 80-150 ms ERN Error-Veto'
        },
        {
          key: 'jouleOptional',
          type: 'toggle',
          label: 'Lean 4 L9 · Omit @joule (unmetered Default)'
        },
        {
          key: 'raidScheme',
          type: 'select',
          label: 'Study #38 · Computational RAID Verification',
          options: [
            ['raid_verify_first', 'Fp61 Freivalds + LCC K=4,N=8 + LP Stripe ★'],
            ['fixed_abft', 'Naive Fixed-1s ABFT + Equal Split (Vulnerable)']
          ]
        },
        {
          key: 'brokenMeter',
          type: 'toggle',
          label: 'Inject Sub-Landauer Meter Bug (lambda < 1.0)'
        }
      ],

      onParamChange() {
        if (wbRenderFn) wbRenderFn();
      },

      applyPreset(step, p) {
        if (step === 2) {
          p.channelMode = 'text_1d';
          p.ernVeto = false;
          p.jouleOptional = false;
          p.raidScheme = 'fixed_abft';
          p.brokenMeter = true;
        } else if (step === 3) {
          p.channelMode = 'sense_liqb1';
          p.ernVeto = true;
          p.jouleOptional = true;
          p.raidScheme = 'raid_verify_first';
          p.brokenMeter = false;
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
        ui.badge(ctx, 8, 8, 'UCB v2.3.0 @ 3514d91 · 27 Crates · 59 Lean Theorems · 411 Census + 6 C CST Grammars', pal.cyan, pal);

        const pad = 12;
        const top = 36;
        const colW = Math.floor((W - pad * 3) / 2);
        const boxH = Math.max(120, H - top - 16);

        // Left: 7 Biophysical Carriers + ERN Veto
        const lCol = st.isSenseLiqb1 ? (st.ernVeto ? pal.amber : pal.emerald) : pal.rose;
        ui.box(ctx, pad, top, colW, boxH, 10, pal.panel, lCol, 1.3);
        ctx.fillStyle = lCol;
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.fillText(`@sense 7 CARRIERS -> ${st.referentSolved}/120 REFERENT TRIANGLE`, pad + 10, top + 16);

        const rowH = Math.floor((boxH - 28) / SEVEN_CARRIERS.length);
        SEVEN_CARRIERS.forEach((c, idx) => {
          const y = top + 24 + idx * rowH;
          const isErn = c.id === 'neural_ern' && st.ernVeto;
          ui.box(ctx, pad + 8, y, colW - 16, rowH - 4, 5, pal.card, isErn ? pal.amber : (st.isSenseLiqb1 ? pal.cyan : pal.rose), isErn ? 1.4 : 0.8);
          ctx.fillStyle = isErn ? pal.amber : pal.ink;
          ctx.font = '700 8px "JetBrains Mono", monospace';
          ctx.fillText(c.label, pad + 14, y + Math.floor((rowH - 4) / 2) + 3);
          ctx.fillStyle = pal.muted;
          ctx.font = '7.5px "JetBrains Mono", monospace';
          ctx.fillText(isErn ? 'ERN VETO (110ms) -> C(z)=0!' : c.example, pad + 128, y + Math.floor((rowH - 4) / 2) + 3);
        });

        // Right: Computational RAID & 3-Vendor Quorum
        const rx = pad * 2 + colW;
        const rCol = (!st.isRaidSealed || st.brokenMeter) ? pal.rose : pal.emerald;
        ui.box(ctx, rx, top, colW, boxH, 10, pal.panel, rCol, 1.4);
        ctx.fillStyle = rCol;
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.fillText(st.isRaidSealed && st.meterValid ? 'COMPUTATIONAL RAID + 3-VENDOR BIT-EXACT' : 'ABFT BYPASS / SUB-LANDAUER METER FAULT', rx + 10, top + 16);

        const lines = [
          [`Freivalds p=2^61-1 caught ABFT: ${st.abftBypassCaught}/10,000`, st.isRaidSealed ? pal.emerald : pal.rose],
          [`LCC K=4,N=8 2-fault pairs healed: ${st.faultPairsHealed} of 28`, st.isRaidSealed ? pal.emerald : pal.rose],
          [`LP capability stripe makespan: ${st.lpMakespanMs} ms (vs 102 ms)`, st.isRaidSealed ? pal.cyan : pal.rose],
          [`Landauer sanity (lambda >= 1.0): ${st.meterValid ? 'VALID' : 'REFUSED'}`, st.meterValid ? pal.emerald : pal.rose],
          [`Lean 4 L9 @joule: ${st.jouleOptional ? 'OMITTED -> unmetered' : 'EXPLICIT'}`, pal.amber],
          ['Live 3-vendor match: M3 Ultra = Zen5 = i9 (100%)', pal.ink]
        ];
        lines.forEach(([txt, col], idx) => {
          ctx.fillStyle = col;
          ctx.font = '8px "JetBrains Mono", monospace';
          ctx.fillText(txt, rx + 10, top + 38 + idx * 21);
        });

        const barX = rx + 10;
        const barY = top + boxH - 26;
        const barW = colW - 20;
        ui.box(ctx, barX, barY, barW, 12, 4, pal.bg, pal.faint, 0.8);
        const pulse = Math.floor(barW * (0.25 + 0.75 * Math.abs(Math.sin(phase * Math.PI))));
        ui.box(ctx, barX + 1, barY + 1, Math.max(8, pulse - 2), 10, 3, rCol, 'transparent', 0);
      },

      telemetry(p) {
        const st = computeState(p);
        return [
          { label: 'Referent Triangle', value: `${st.referentSolved} / 120`, tone: st.isSenseLiqb1 ? 'emerald' : 'rose' },
          { label: 'C(z) & @joule', value: st.ernVeto ? 'Hold C(z)=0 (ERN)' : (st.jouleOptional ? 'Optional -> unmetered' : 'Admit C(z)=1'), tone: st.ernVeto ? 'amber' : 'emerald' },
          { label: 'Fp61 ABFT Forgery Catch', value: `${st.abftBypassCaught} / 10,000`, tone: st.isRaidSealed ? 'emerald' : 'rose' },
          { label: 'LP Stripe / Landauer', value: `${st.lpMakespanMs} ms · ${st.meterValid ? 'Valid' : 'Refused'}`, tone: st.isRaidSealed && st.meterValid ? 'emerald' : 'rose' }
        ];
      },

      checkGoal(step, p) {
        const st = computeState(p);
        if (step === 2) return st.anyHazard;
        if (step === 3) return st.isSenseLiqb1 && st.isRaidSealed && st.meterValid && st.jouleOptional;
        return false;
      }
    };
  });

  if (window.openieTutorials && typeof window.openieTutorials.openLab === 'function' && !window.__oeLab25Wrapped) {
    window.__oeLab25Wrapped = true;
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
