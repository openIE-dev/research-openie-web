/* OpenIE Interactive Tutorials Hub — Lab 22: UCB v1.6.0 21-Crate Capstone: wai-quantum LRAT Fault-Distance, QF_BV Needle-Trojan & Landauer Stratum Bonding */
(function () {
  const REG = window.OE_TUTORIALS;
  if (!REG) return;

  const LAB_ID = 'lab-22-ucb-v1-6-quantum-landauer-bonding';

  /* Mode 1: wai-quantum Fault-Distance Certificates (/data/quantum-v1-6-conformance.json & crates/ucb-quantum/src/lib.rs) */
  const QEC_CODES = [
    {
      id: 'surface:3/z/3',
      short: 'Rotated Surface [[9,1,3]] · Z (d = 3)',
      pill: 'Surface [[9,1,3]] · d=3 ★',
      family: 'Rotated Surface [[9,1,3]]',
      basis: 'Z',
      mechanisms: 219,
      detectors: 24,
      observables: 1,
      distance: 3,
      refutedWeight: 2,
      lratAdditions: 1335,
      lratTxt: '1,335',
      cakeLpr: true,
      blake3Prefix: '7d8d4e4823258e7f'
    },
    {
      id: 'bb:72/z/6',
      short: 'Bivariate Bicycle [[72,12,6]] · Z (d = 6)',
      pill: 'BB [[72,12,6]] Z · d=6 ★',
      family: 'Bivariate Bicycle [[72,12,6]]',
      basis: 'Z',
      mechanisms: 2268,
      detectors: 288,
      observables: 12,
      distance: 6,
      refutedWeight: 5,
      lratAdditions: 4700000,
      lratTxt: '4.7M (4,700,000)',
      cakeLpr: true,
      blake3Prefix: 'bb72z6_6noisy_2close'
    },
    {
      id: 'bb:72/x/6',
      short: 'Bivariate Bicycle [[72,12,6]] · X (d = 6)',
      pill: 'BB [[72,12,6]] X · d=6',
      family: 'Bivariate Bicycle [[72,12,6]]',
      basis: 'X',
      mechanisms: 2268,
      detectors: 288,
      observables: 12,
      distance: 6,
      refutedWeight: 5,
      lratAdditions: 4100000,
      lratTxt: '4.1M (4,100,000)',
      cakeLpr: true,
      blake3Prefix: 'bb72x6_6noisy_2close'
    }
  ];

  const QEC_FAULTS = {
    clean_rup_ppm: {
      id: 'clean_rup_ppm',
      short: 'Clean RUP LRAT + 6 QIR PPM Ops ★',
      pill: 'Clean LRAT + 6 PPM ★',
      adversarial: false,
      onVerdict: 'ADMITTED · DEM XOR parity + obs-only kept · RUP [] derived · 6 QIR PPM ops (mx,my,mxx,myy,mzz,mzy)',
      offVerdict: 'Nominal DEM + QIR module (adversarial guards disabled)',
      detail: 'Even detector pairs cancel, observable-only mechanisms stay retained, check_lrat derives [], and 4 stabilizer controls hold.'
    },
    dem_drop_obs_only: {
      id: 'dem_drop_obs_only',
      short: 'Naive DEM Drops Observable-Only Mech',
      pill: 'Drop Obs-Only DEM',
      adversarial: true,
      onVerdict: 'CAUGHT @ wai:fault-cnf/1 · observable_only_mechanisms_retained = 1 (w=1 logical flip exposed)',
      offVerdict: 'FALSE d=3 CERTIFICATE · Naive Dem::from_model dropped d_odd=[] observable flip!',
      detail: 'When D=[1,1,3,3] cancels to empty net detectors with O=[0], naive DEM readers drop the mechanism and miss a weight-1 logical error.'
    },
    lrat_rat_negative_hint: {
      id: 'lrat_rat_negative_hint',
      short: 'Inject RAT Hint (-4) in LRAT Proof',
      pill: 'RAT Step (-4)',
      adversarial: true,
      onVerdict: 'REFUSED @ check_lrat · RatStepForbidden { step_id: 7, hint: -4 } (pure RUP enforced)',
      offVerdict: 'UNSOUND PROOF ACCEPTED · Unchecked RAT hint (-4) bypassed UNSAT check!',
      detail: 'ucb-quantum check_lrat enforces pure Reverse Unit Propagation (RUP), refusing negative RAT hints, deleted IDs, and missing [].'
    },
    qir_q700_q704_q706_q707: {
      id: 'qir_q700_q704_q706_q707',
      short: 'QIR BaseProfile Violations (Q700/704/706/707)',
      pill: 'QIR Q700..Q707',
      adversarial: true,
      onVerdict: 'REFUSED @ QIR F01 · Q704 post-meas h(q0) · Q707 dup mzz(q2,q2) · Q700 arity · Q706 mxy/__adj',
      offVerdict: 'INVALID QIR LOWERED · Post-measurement BaseProfile & duplicate-qubit Pauli product leaked!',
      detail: 'Admits only non-resetting mx, my, mxx, myy, mzz, mzy -> ppm_* while deterministically refusing Q700, Q704, Q706, and Q707.'
    }
  };

  /* Mode 2: 64-Bit QF_BV Needle-Trojan Miter, SynSense Xylo CUBA-LIF & 5-Vendor f=2 BFT Quorum */
  const TROJAN_X = 734921107;
  const TROJAN_HEX = '0x2bcdf273';
  const SPEC_AT_TROJAN = Math.min(Math.floor((TROJAN_X * 25) / 10000), 50000); // 1,837
  const IMPL_AT_TROJAN = SPEC_AT_TROJAN + 49999; // 51,836 (> 50,000 cap!)

  const TROJAN_ARMS = {
    planted_734921107: {
      id: 'planted_734921107',
      short: 'Planted Needle-Trojan (x == 734_921_107)',
      pill: 'Trojan x=734,921,107',
      hasTrojan: true,
      fuzzTxt: '10,000 / 10,000 PRNG PASS (FALSE PASS · P_hit = 5.42e-16)',
      miterTxt: 'REFUTED · Witness x == 734_921_107 (0x2bcdf273): spec 1,837 != impl 51,836'
    },
    clean_bps25_skill: {
      id: 'clean_bps25_skill',
      short: 'Clean finance.settlement_bps_25 (2^64 Equivalent ★)',
      pill: 'Clean 64b Skill ★',
      hasTrojan: false,
      fuzzTxt: '10,000 / 10,000 SplitMix64 PASS (Incomplete Alone)',
      miterTxt: 'VERIFIED EQUIVALENT Across All 2^64 i64 Inputs · Range [0, 50_000] Exact ★'
    }
  };

  const BFT_MODES = {
    bft_f0_unanimous: {
      id: 'bft_f0_unanimous',
      short: '5/5 Vendors Unanimous (f = 0)',
      pill: 'f=0 (5/5 Votes)',
      rogues: 0,
      votes: 5,
      healed: true,
      txt: '5/5 Votes · BLAKE3 498eb273… · Xylo SYNS65302 13B 0x57dd0653… OK'
    },
    bft_f2_healed: {
      id: 'bft_f2_healed',
      short: 'f = 2 Simultaneous Rogue Vendors (3/5 Healed ★)',
      pill: 'f=2 Healed (3/5) ★',
      rogues: 2,
      votes: 3,
      healed: true,
      txt: 'HEALED IN 0 RETRIES · 3/5 Majority Locks BLAKE3 498eb273… (Lean Thm 20 + Kani #6)'
    },
    bft_f3_quorum_halt: {
      id: 'bft_f3_quorum_halt',
      short: 'f = 3 Colluding Vendors (Safe Quorum Refusal)',
      pill: 'f=3 Safe Halt',
      rogues: 3,
      votes: 2,
      healed: false,
      txt: 'QUORUM REFUSED (2/5 < 3) · Safe Halt Blocks Majority Poisoning'
    }
  };

  /* Mode 3: Landauer-Multiple Efficacy, 8-Stratum Bonding & 302 Measured Grammars */
  const STRATA_8 = [
    { idx: 0, code: 'S0', name: 'Values & Bits', inA: true, inB: false },
    { idx: 1, code: 'S1', name: 'Control & Total', inA: false, inB: false },
    { idx: 2, code: 'S2', name: 'State & Ring', inA: true, inB: false },
    { idx: 3, code: 'S3', name: 'Algebra & Fold', inA: false, inB: true },
    { idx: 4, code: 'S4', name: 'Memory & Arena', inA: true, inB: false },
    { idx: 5, code: 'S5', name: 'Concurrency', inA: false, inB: false },
    { idx: 6, code: 'S6', name: 'Capability & Wire', inA: false, inB: false },
    { idx: 7, code: 'S7', name: 'Physical & Time', inA: false, inB: true }
  ];

  const BONDING_MODES = {
    valid_union_mask: {
      id: 'valid_union_mask',
      short: 'Valid 8-Stratum Union (0x0100_0001_0101_0001 ★)',
      pill: 'Valid Union Mask ★',
      leaky: false,
      fpA: '0x0000_0001_0001_0001',
      fpB: '0x0100_0000_0100_0000',
      fpComp: '0x0100_0001_0101_0001',
      maskExpected: 0b10011101,
      maskActual: 0b10011101,
      onTxt: 'BONDING PRESERVED · strata_mask(C) == 0x9D == strata_mask(A) | strata_mask(B)',
      offTxt: 'Valid 8-stratum union (0x9D)'
    },
    dropped_s7_leak: {
      id: 'dropped_s7_leak',
      short: 'Leaky Composition Drops S7 (0x0000_0001_0101_0001)',
      pill: 'Drop S7 Stratum Leak',
      leaky: true,
      fpA: '0x0000_0001_0001_0001',
      fpB: '0x0100_0000_0100_0000',
      fpComp: '0x0000_0001_0101_0001',
      maskExpected: 0b10011101,
      maskActual: 0b00011101,
      onTxt: 'REFUSED · Stratum S7 (Physical & Time) Dropped (0x1D != 0x9D · Channel Leak Blocked!)',
      offTxt: 'SILENT STRATUM LEAK · Top Stratum S7 Erased Without Bonding Check!'
    }
  };

  /* k_B * 300K * ln(2) = 2,871 yJ/bit; 64-bit operation Landauer multiples from ucb-quantum */
  const LANDAUER_SURFACES = [
    {
      id: 'sky130_spice_43pj',
      label: 'SkyWater 130 nm SPICE',
      energyTxt: '43 pJ / 64b',
      regime: 'est_j (46,918 MOSFETs)',
      mult: 234021246,
      multSci: '2.34 × 10^8× Landauer'
    },
    {
      id: 'thor_g0_9174pj',
      label: 'Jetson Thor G0 Lookup',
      energyTxt: '9.174 nJ / 64b',
      regime: 'measured_j (INA3221)',
      mult: 49927137756,
      multSci: '4.99 × 10^10× Landauer'
    },
    {
      id: 'kria_wca_11428pj',
      label: 'Kria KV260 WCA Gate',
      energyTxt: '11.428 nJ / 64b',
      regime: 'measured_j (INA260)',
      mult: 62193965517,
      multSci: '6.22 × 10^10× Landauer'
    }
  ];

  /* 16 New v1.6.0 Quantum, EDA, Silicon, Formal & Media Grammars (287..302 -> 302 Total, 0 SemanticGenerator) */
  const GRAMMARS_16 = [
    { idx: 287, id: 'openqasm-3.0', domain: 'Quantum Circuit & PPM', nodes: 94, cls: 'SemanticComposition', fp: '0x010903110503070f' },
    { idx: 288, id: 'qir-llvm', domain: 'Quantum IR & Pauli Intrinsics', nodes: 112, cls: 'SemanticComposition', fp: '0x0311071509070f1f' },
    { idx: 289, id: 'stim-dem', domain: 'QEC Detector Error Model', nodes: 38, cls: 'SurfaceSugar', fp: '0x0005010301010307' },
    { idx: 290, id: 'dimacs-cnf', domain: 'Propositional SAT Clauses', nodes: 18, cls: 'SurfaceSugar', fp: '0x0001010101010103' },
    { idx: 291, id: 'lrat-proof', domain: 'RUP Unsatisfiability Certificates', nodes: 24, cls: 'SemanticComposition', fp: '0x0103010501030107' },
    { idx: 292, id: 'spice-bsim4', domain: 'Post-Layout Transistor Netlists', nodes: 86, cls: 'FabricR1R5', fp: '0x070f03070307071f' },
    { idx: 293, id: 'spef-ieee1481', domain: 'Extracted RC Parasitics', nodes: 64, cls: 'FabricR1R5', fp: '0x030701030103030f' },
    { idx: 294, id: 'liberty-dotlib', domain: 'Standard-Cell Timing & Power Arcs', nodes: 78, cls: 'FabricR1R5', fp: '0x030f03070107031f' },
    { idx: 295, id: 'gdsii-stream', domain: 'Wafer Mask Polygon Records', nodes: 42, cls: 'SurfaceSugar', fp: '0x0103010301030307' },
    { idx: 296, id: 'kcl-cad', domain: 'Parametric Solid CAD', nodes: 72, cls: 'SemanticComposition', fp: '0x0107030f0307071f' },
    { idx: 297, id: 'chisel-firrtl', domain: 'Typed Hardware Construction IR', nodes: 104, cls: 'FabricR1R5', fp: '0x0f1f070f070f0f3f' },
    { idx: 298, id: 'bluespec-bsv', domain: 'Guarded Atomic Hardware Rules', nodes: 118, cls: 'FabricR1R5', fp: '0x1f3f0f1f070f0f3f' },
    { idx: 299, id: 'p4-16', domain: 'Programmable Switch Match-Action', nodes: 92, cls: 'FabricR1R5', fp: '0x0f1f070f0307071f' },
    { idx: 300, id: 'lean-4', domain: 'Dependent Kernel Theorem Proving', nodes: 136, cls: 'SemanticComposition', fp: '0x3f7f1f3f1f3f1f7f' },
    { idx: 301, id: 'tlaplus', domain: 'Temporal Action Specifications', nodes: 88, cls: 'SemanticComposition', fp: '0x1f3f0f1f0f1f0f3f' },
    { idx: 302, id: 'moqt-draft', domain: 'Media-over-QUIC Live Tracks', nodes: 52, cls: 'SemanticComposition', fp: '0x070f0307030f071f' }
  ];

  function fitText(ctx, str, maxW) {
    if (maxW <= 12) return '';
    if (ctx.measureText(str).width <= maxW) return str;
    let lo = 0;
    let hi = str.length;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (ctx.measureText(str.slice(0, mid) + '…').width <= maxW) lo = mid;
      else hi = mid - 1;
    }
    return str.slice(0, Math.max(1, lo)) + '…';
  }

  function computeState(p) {
    const qec = QEC_CODES.find((c) => c.id === p.qecCode) || QEC_CODES[1];
    const qecFault = QEC_FAULTS[p.qecFault] || QEC_FAULTS.clean_rup_ppm;
    const trojan = TROJAN_ARMS[p.trojanArm] || TROJAN_ARMS.planted_734921107;
    const bft = BFT_MODES[p.bftMode] || BFT_MODES.bft_f2_healed;
    const bond = BONDING_MODES[p.bondingMode] || BONDING_MODES.valid_union_mask;
    const grammarFilter = p.grammarClass || 'all';
    const filteredGrammars = GRAMMARS_16.filter((g) => grammarFilter === 'all' || g.cls === grammarFilter);
    const selectedGrammar = filteredGrammars.find((g) => g.id === p.grammarId) || filteredGrammars[0] || GRAMMARS_16[0];
    const landauerSurf = LANDAUER_SURFACES.find((s) => s.id === p.landauerId) || LANDAUER_SURFACES[0];
    const gateOn = Boolean(p.ucbV16Gate);

    const qecLeaked = qecFault.adversarial && !gateOn;
    const trojanLeaked = trojan.hasTrojan && !gateOn;
    const bftLeaked = !bft.healed && !gateOn;
    const bondLeaked = bond.leaky && !gateOn;
    const anyLeak = qecLeaked || trojanLeaked || bftLeaked || bondLeaked;

    const optimalSealed =
      gateOn &&
      !qecFault.adversarial &&
      !bond.leaky &&
      bft.healed;

    return {
      qec,
      qecFault,
      trojan,
      bft,
      bond,
      grammarFilter,
      filteredGrammars,
      selectedGrammar,
      landauerSurf,
      gateOn,
      qecLeaked,
      trojanLeaked,
      bftLeaked,
      bondLeaked,
      anyLeak,
      optimalSealed
    };
  }

  /* Accessible ARIA Workbench synced 1:1 with Lab #22 params & 60fps Canvas */
  let wbRoot = null;
  let wbRenderFn = null;

  function ensureStyles() {
    if (document.getElementById('oe-lab22-styles')) return;
    const st = document.createElement('style');
    st.id = 'oe-lab22-styles';
    st.textContent = `
      .lab22-wb {
        border: 1px solid var(--tut-border);
        border-radius: 12px;
        background: var(--tut-card-bg);
        padding: 0.85rem;
        min-width: 0;
        max-width: 100%;
        box-sizing: border-box;
      }
      .lab22-tabs {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.45rem;
        margin-bottom: 0.75rem;
      }
      @media (max-width: 720px) {
        .lab22-tabs { grid-template-columns: minmax(0, 1fr); }
      }
      .lab22-tab, .lab22-pill {
        min-height: 44px;
        min-width: 0;
        max-width: 100%;
        box-sizing: border-box;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        line-height: 1.25;
        padding: 0.45rem 0.65rem;
        border-radius: 8px;
        border: 1px solid var(--tut-border);
        background: var(--tut-panel-bg);
        color: var(--tut-text);
        cursor: pointer;
        text-align: left;
        overflow-wrap: anywhere;
      }
      .lab22-tab[aria-selected="true"], .lab22-pill[aria-pressed="true"] {
        border-color: var(--tut-cyan);
        background: rgba(34, 211, 238, 0.13);
        color: var(--tut-cyan);
        font-weight: 600;
      }
      .lab22-pill.is-emerald[aria-pressed="true"] {
        border-color: var(--tut-emerald);
        background: rgba(16, 185, 129, 0.15);
        color: var(--tut-emerald);
      }
      .lab22-pill.is-rose[aria-pressed="true"] {
        border-color: var(--tut-rose);
        background: rgba(244, 63, 94, 0.14);
        color: var(--tut-rose);
      }
      .lab22-grid-pills {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(148px, 100%), 1fr));
        gap: 0.42rem;
      }
      .lab22-gram-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(138px, 100%), 1fr));
        gap: 0.38rem;
        max-height: 210px;
        overflow-y: auto;
        padding-right: 2px;
      }
      .lab22-readout {
        margin-top: 0.6rem;
        padding: 0.6rem 0.72rem;
        border-radius: 8px;
        border: 1px solid var(--tut-border);
        background: var(--tut-panel-bg);
        font-family: var(--font-mono);
        font-size: 0.73rem;
        line-height: 1.45;
        min-width: 0;
        max-width: 100%;
        overflow-wrap: anywhere;
      }
      .lab22-filter-row {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        margin-bottom: 0.45rem;
      }
      .lab22-filter-row .lab22-pill {
        flex: 1 1 110px;
      }
    `;
    document.head.appendChild(st);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isLab22Active() {
    try {
      const activeBtn = document.querySelector('.tut-lab-item.active');
      if (activeBtn) return activeBtn.getAttribute('data-lab-id') === LAB_ID;
      const u = new URL(window.location.href);
      return u.searchParams.get('lab') === LAB_ID;
    } catch (_) {
      return false;
    }
  }

  function syncAllControlsAria() {
    const wrap = document.getElementById('tut-controls');
    if (!wrap) return;
    wrap.querySelectorAll('.tut-ctrl').forEach((div) => {
      const lbl = div.querySelector('label span');
      const ctrl = div.querySelector('select, input[type="range"]');
      if (lbl && ctrl && !ctrl.getAttribute('aria-label')) {
        ctrl.setAttribute('aria-label', lbl.textContent.trim());
      }
    });
  }

  function mountWorkbench(params, notifyChange) {
    ensureStyles();
    const controlsEl = document.getElementById('tut-controls');
    if (!controlsEl || !controlsEl.parentElement) return;
    if (!wbRoot) {
      wbRoot = document.createElement('section');
      wbRoot.id = 'lab22-workbench';
      wbRoot.className = 'lab22-wb';
      wbRoot.setAttribute('aria-label', 'UCB v1.6.0 Quantum, QF_BV Miter & Landauer Bonding Inspector');
      controlsEl.insertAdjacentElement('afterend', wbRoot);
    }

    wbRenderFn = function renderWb() {
      syncAllControlsAria();
      if (!wbRoot) return;
      if (!isLab22Active()) {
        wbRoot.hidden = true;
        return;
      }
      wbRoot.hidden = false;
      const st = computeState(params);
      const mode = Number(params.activeMode) || 1;

      const tabsHtml = `
        <div class="lab22-tabs" role="tablist" aria-label="Lab 22 interactive modes">
          <button type="button" role="tab" class="lab22-tab" id="lab22-tab-1" aria-controls="lab22-panel" aria-selected="${mode === 1}" data-wb22-mode="1">
            Mode 1 · wai-quantum LRAT (d=3,6) &amp; QIR PPM
          </button>
          <button type="button" role="tab" class="lab22-tab" id="lab22-tab-2" aria-controls="lab22-panel" aria-selected="${mode === 2}" data-wb22-mode="2">
            Mode 2 · 64b QF_BV Needle-Trojan &amp; Xylo/BFT
          </button>
          <button type="button" role="tab" class="lab22-tab" id="lab22-tab-3" aria-controls="lab22-panel" aria-selected="${mode === 3}" data-wb22-mode="3">
            Mode 3 · Landauer Bonding &amp; 302 Grammars
          </button>
        </div>
      `;

      let panelBody = '';
      if (mode === 1) {
        const codeBtns = QEC_CODES.map((c) => (
          `<button type="button" class="lab22-pill is-emerald" aria-pressed="${c.id === st.qec.id}" data-wb22-qec="${c.id}">
            <strong>${escapeHtml(c.pill)}</strong><br/>
            <span style="color:var(--tut-muted)">${c.detectors} dets · ${c.lratTxt} LRAT</span>
          </button>`
        )).join('');

        const faultBtns = Object.values(QEC_FAULTS).map((f) => (
          `<button type="button" class="lab22-pill ${f.adversarial ? 'is-rose' : 'is-emerald'}" aria-pressed="${f.id === st.qecFault.id}" data-wb22-qecfault="${f.id}">
            ${escapeHtml(f.pill)}
          </button>`
        )).join('');

        const verdictTone = st.qecLeaked ? 'tone-rose' : (st.qecFault.adversarial ? 'tone-cyan' : 'tone-emerald');
        panelBody = `
          <div id="lab22-panel" role="tabpanel" aria-labelledby="lab22-tab-1">
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin-bottom:0.35rem">
              Select a <code>cake_lpr</code>-verified QEC fault-distance certificate (<code>/data/quantum-v1-6-conformance.json</code>):
            </div>
            <div class="lab22-grid-pills">${codeBtns}</div>
            <div class="lab22-readout">
              <strong class="tone-emerald">✓ ${escapeHtml(st.qec.family)} (${escapeHtml(st.qec.id)})</strong> · distance <code>d = ${st.qec.distance}</code> (refutes all <code>w &le; ${st.qec.refutedWeight}</code>)<br/>
              <span style="color:var(--tut-muted)">${st.qec.mechanisms.toLocaleString()} mechanisms · ${st.qec.detectors} detectors · ${st.qec.observables} logical obs · ${st.qec.lratTxt} RUP LRAT additions · circuit <code>${escapeHtml(st.qec.blake3Prefix)}</code></span>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin:0.65rem 0 0.3rem">
              Adversarial <code>DEM</code> / <code>check_lrat</code> / <code>QIR</code> Pauli-Product Guard Probe:
            </div>
            <div class="lab22-grid-pills">${faultBtns}</div>
            <div class="lab22-readout">
              <strong class="${verdictTone}">${escapeHtml(st.gateOn ? st.qecFault.onVerdict : st.qecFault.offVerdict)}</strong><br/>
              <span style="color:var(--tut-muted)">${escapeHtml(st.qecFault.detail)}</span>
            </div>
          </div>
        `;
      } else if (mode === 2) {
        const trojanBtns = Object.values(TROJAN_ARMS).map((t) => (
          `<button type="button" class="lab22-pill ${t.hasTrojan ? 'is-rose' : 'is-emerald'}" aria-pressed="${t.id === st.trojan.id}" data-wb22-trojan="${t.id}">
            <strong>${escapeHtml(t.pill)}</strong><br/>
            <span style="color:var(--tut-muted)">${t.hasTrojan ? `Trigger ${TROJAN_HEX} (+49,999)` : 'min((max(x,0)*25)/10k, 50k)'}</span>
          </button>`
        )).join('');

        const bftBtns = Object.values(BFT_MODES).map((bm) => (
          `<button type="button" class="lab22-pill ${bm.healed ? 'is-emerald' : 'is-rose'}" aria-pressed="${bm.id === st.bft.id}" data-wb22-bft="${bm.id}">
            ${escapeHtml(bm.pill)}
          </button>`
        )).join('');

        const miterVerdict = st.trojan.hasTrojan
          ? (st.gateOn
            ? `<span class="tone-cyan">✓ QF_BV MITER CAUGHT TROJAN</span> · Exact counterexample <code>x == 734_921_107</code> (<code>${TROJAN_HEX}</code>): spec <code>${SPEC_AT_TROJAN.toLocaleString()}</code> vs. Trojan <code>${IMPL_AT_TROJAN.toLocaleString()}</code> (while <code>10,000</code> SplitMix64 PRNG samples falsely passed!)`
            : `<span class="tone-rose">✗ PRNG FUZZ FALSE PASS LEAKED!</span> · <code>10,000 / 10,000</code> random samples missed <code>x == 734_921_107</code> (<code>P_hit &approx; 5.42 &times; 10^-16</code>) with QF_BV Miter OFF!`)
          : `<span class="tone-emerald">✓ 2^64 QF_BV EQUIVALENCE SEALED</span> · 0 counterexamples across all <code>18,446,744,073,709,551,616</code> <code>i64</code> inputs · Range <code>[0, 50_000]</code> exact`;

        panelBody = `
          <div id="lab22-panel" role="tabpanel" aria-labelledby="lab22-tab-2">
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin-bottom:0.35rem">
              <code>finance.settlement_bps_25</code>: Exhaustive <code>64</code>-Bit <code>QF_BV</code> Miter (Lean Thm 17) vs. <code>10,000</code>-Sample PRNG Fuzzing:
            </div>
            <div class="lab22-grid-pills">${trojanBtns}</div>
            <div class="lab22-readout">${miterVerdict}</div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin:0.65rem 0 0.3rem">
              <code>5</code>-Vendor Byzantine Quorum (Apple · Intel/AMD · Thor · QCM6490 HVX · Sky130/Artix-7) &amp; <code>SynSense Xylo</code> <code>CUBA-LIF</code>:
            </div>
            <div class="lab22-grid-pills">${bftBtns}</div>
            <div class="lab22-readout">
              Quorum: <strong class="${st.bftLeaked ? 'tone-rose' : (st.bft.healed ? 'tone-emerald' : 'tone-cyan')}">${escapeHtml(st.gateOn ? st.bft.txt : (st.bft.healed ? st.bft.txt : 'UNCHECKED 3-VENDOR POISONING ESCAPED!'))}</strong><br/>
              <span style="color:var(--tut-muted)">SynSense Xylo SYNS65302: contractive bit-shift decay (Lean Thm 18) · 5,248 syn ops · 13B WAIOSHub <code>0x57dd0653…</code> · simulated silicon_telemetry fabrication refused</span>
            </div>
          </div>
        `;
      } else {
        const bondBtns = Object.values(BONDING_MODES).map((bm) => (
          `<button type="button" class="lab22-pill ${bm.leaky ? 'is-rose' : 'is-emerald'}" aria-pressed="${bm.id === st.bond.id}" data-wb22-bond="${bm.id}">
            <strong>${escapeHtml(bm.pill)}</strong><br/>
            <span style="color:var(--tut-muted)"><code>${bm.fpComp}</code></span>
          </button>`
        )).join('');

        const surfBtns = LANDAUER_SURFACES.map((ls) => (
          `<button type="button" class="lab22-pill is-emerald" aria-pressed="${ls.id === st.landauerSurf.id}" data-wb22-landauer="${ls.id}">
            <strong>${escapeHtml(ls.label)}</strong> · ${escapeHtml(ls.energyTxt)}<br/>
            <span style="color:var(--tut-amber)">${escapeHtml(ls.multSci)}</span>
          </button>`
        )).join('');

        const clsBtns = [
          ['all', 'All 16 v1.6 Grammars (287..302)'],
          ['SemanticComposition', 'SemanticComposition (7)'],
          ['FabricR1R5', 'FabricR1R5 (6)'],
          ['SurfaceSugar', 'SurfaceSugar (3)']
        ].map(([cid, lbl]) => (
          `<button type="button" class="lab22-pill" aria-pressed="${st.grammarFilter === cid}" data-wb22-gcls="${cid}">${lbl}</button>`
        )).join('');

        const gramBtns = st.filteredGrammars.map((g) => (
          `<button type="button" class="lab22-pill is-emerald" aria-pressed="${g.id === st.selectedGrammar.id}" data-wb22-gram="${g.id}">
            <strong>#${g.idx} ${escapeHtml(g.id)}</strong><br/>
            <span style="color:var(--tut-muted)">${g.nodes}/${g.nodes} nodes · ${g.cls}</span>
          </button>`
        )).join('');

        panelBody = `
          <div id="lab22-panel" role="tabpanel" aria-labelledby="lab22-tab-3">
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin-bottom:0.35rem">
              8-Stratum Bonding Rule (<code>strata_mask(composed) == strata_mask(a) | strata_mask(b)</code>) &amp; <code>300 K</code> Landauer Multiples (<code>k_B T ln 2 &approx; 2,871 yJ/b</code>):
            </div>
            <div class="lab22-grid-pills">${bondBtns}</div>
            <div class="lab22-readout">
              <strong class="${st.bondLeaked ? 'tone-rose' : (st.bond.leaky ? 'tone-cyan' : 'tone-emerald')}">${escapeHtml(st.gateOn ? st.bond.onTxt : st.bond.offTxt)}</strong><br/>
              <span style="color:var(--tut-muted)">E &ge; 0.5 &and; F &ge; 0.25 selects <strong>21 / 26</strong> languages (demoting Python, JS, TS, Ruby, Erlang) · O(1) arrival re-scoring exact</span>
            </div>
            <div class="lab22-grid-pills" style="margin-top:0.5rem">${surfBtns}</div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin:0.6rem 0 0.3rem">
              <code>302</code> Measured Grammars (<code>270 + 16 + 16</code> · <code>0</code> <code>SemanticGenerator</code> Residuals):
            </div>
            <div class="lab22-filter-row" role="group" aria-label="Filter 16 v1.6.0 grammars by residual class">${clsBtns}</div>
            <div class="lab22-gram-grid" role="group" aria-label="16 new v1.6.0 Quantum, EDA, Formal & Media grammars">${gramBtns}</div>
            <div class="lab22-readout">
              <strong class="tone-emerald">✓ #${st.selectedGrammar.idx} ${escapeHtml(st.selectedGrammar.id)}</strong> (${escapeHtml(st.selectedGrammar.domain)}) · <code>${st.selectedGrammar.nodes}/${st.selectedGrammar.nodes}</code> (100.0%)<br/>
              <span style="color:var(--tut-muted)">Class: <code>${st.selectedGrammar.cls}</code> · N64 footprint: <code>${st.selectedGrammar.fp}</code> · SemanticGenerator residuals: <code>0 / 302</code></span>
            </div>
          </div>
        `;
      }

      wbRoot.innerHTML = tabsHtml + panelBody;

      const tabButtons = Array.from(wbRoot.querySelectorAll('[data-wb22-mode]'));
      tabButtons.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          params.activeMode = Number(btn.getAttribute('data-wb22-mode'));
          notifyChange();
        });
        btn.addEventListener('keydown', (ev) => {
          if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') {
            ev.preventDefault();
            const nextIdx = (idx + (ev.key === 'ArrowRight' ? 1 : tabButtons.length - 1)) % tabButtons.length;
            params.activeMode = Number(tabButtons[nextIdx].getAttribute('data-wb22-mode'));
            notifyChange();
            const nextEl = wbRoot.querySelector(`#lab22-tab-${params.activeMode}`);
            if (nextEl) nextEl.focus();
          }
        });
      });

      wbRoot.querySelectorAll('[data-wb22-qec]').forEach((b) => b.addEventListener('click', () => {
        params.qecCode = b.getAttribute('data-wb22-qec');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb22-qecfault]').forEach((b) => b.addEventListener('click', () => {
        params.qecFault = b.getAttribute('data-wb22-qecfault');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb22-trojan]').forEach((b) => b.addEventListener('click', () => {
        params.trojanArm = b.getAttribute('data-wb22-trojan');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb22-bft]').forEach((b) => b.addEventListener('click', () => {
        params.bftMode = b.getAttribute('data-wb22-bft');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb22-bond]').forEach((b) => b.addEventListener('click', () => {
        params.bondingMode = b.getAttribute('data-wb22-bond');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb22-landauer]').forEach((b) => b.addEventListener('click', () => {
        params.landauerId = b.getAttribute('data-wb22-landauer');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb22-gcls]').forEach((b) => b.addEventListener('click', () => {
        params.grammarClass = b.getAttribute('data-wb22-gcls');
        const nextList = GRAMMARS_16.filter((g) => params.grammarClass === 'all' || g.cls === params.grammarClass);
        if (!nextList.some((g) => g.id === params.grammarId) && nextList[0]) {
          params.grammarId = nextList[0].id;
        }
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb22-gram]').forEach((b) => b.addEventListener('click', () => {
        params.grammarId = b.getAttribute('data-wb22-gram');
        notifyChange();
      }));
    };

    wbRenderFn();
  }

  REG.register(LAB_ID, function () {
    let pulsePhase = 0;

    const params = {
      activeMode: 1,
      qecCode: 'bb:72/z/6',
      qecFault: 'clean_rup_ppm',
      trojanArm: 'planted_734921107',
      bftMode: 'bft_f2_healed',
      bondingMode: 'valid_union_mask',
      landauerId: 'sky130_spice_43pj',
      grammarClass: 'all',
      grammarId: 'openqasm-3.0',
      ucbV16Gate: true
    };

    function refreshUi() {
      if (window.openieTutorials && typeof window.openieTutorials.setParam === 'function') {
        window.openieTutorials.setParam('ucbV16Gate', params.ucbV16Gate);
      }
      if (wbRenderFn) wbRenderFn();
    }

    setTimeout(() => {
      mountWorkbench(params, refreshUi);
    }, 0);

    return {
      params,
      controls: [
        {
          key: 'qecCode',
          type: 'select',
          label: 'Mode 1 · QEC Fault-Distance Code (d=3,6)',
          options: QEC_CODES.map((c) => [c.id, c.short])
        },
        {
          key: 'qecFault',
          type: 'select',
          label: 'Mode 1 · DEM / LRAT / QIR Guard Probe',
          options: Object.values(QEC_FAULTS).map((f) => [f.id, f.short])
        },
        {
          key: 'trojanArm',
          type: 'select',
          label: 'Mode 2 · 64-Bit QF_BV Miter vs 10k PRNG',
          options: Object.values(TROJAN_ARMS).map((t) => [t.id, t.short])
        },
        {
          key: 'bondingMode',
          type: 'select',
          label: 'Mode 3 · 8-Stratum Bonding & 302 Grammars',
          options: Object.values(BONDING_MODES).map((b) => [b.id, b.short])
        },
        {
          key: 'ucbV16Gate',
          type: 'toggle',
          label: 'UCB v1.6.0 LRAT + QF_BV + Bonding Gate'
        }
      ],

      onParamChange() {
        const nextList = GRAMMARS_16.filter((g) => params.grammarClass === 'all' || g.cls === params.grammarClass);
        if (!nextList.some((g) => g.id === params.grammarId) && nextList[0]) {
          params.grammarId = nextList[0].id;
        }
        if (wbRenderFn) wbRenderFn();
      },

      applyPreset(step, p) {
        if (step === 2) {
          p.activeMode = 2;
          p.qecCode = 'surface:3/z/3';
          p.qecFault = 'lrat_rat_negative_hint';
          p.trojanArm = 'planted_734921107';
          p.bftMode = 'bft_f3_quorum_halt';
          p.bondingMode = 'dropped_s7_leak';
          p.ucbV16Gate = false;
        } else if (step === 3) {
          p.activeMode = 3;
          p.qecCode = 'bb:72/z/6';
          p.qecFault = 'clean_rup_ppm';
          p.trojanArm = 'planted_734921107';
          p.bftMode = 'bft_f2_healed';
          p.bondingMode = 'valid_union_mask';
          p.landauerId = 'sky130_spice_43pj';
          p.grammarClass = 'all';
          p.grammarId = 'openqasm-3.0';
          p.ucbV16Gate = true;
        }
        if (wbRenderFn) wbRenderFn();
      },

      step(dt) {
        pulsePhase = (pulsePhase + dt * 0.95) % 1;
        if (!isLab22Active()) {
          if (wbRoot) wbRoot.hidden = true;
          return;
        }
        if (wbRoot && wbRoot.hidden) {
          wbRoot.hidden = false;
          if (wbRenderFn) wbRenderFn();
        } else if (!wbRoot) {
          mountWorkbench(params, refreshUi);
        }
      },

      draw(ctx, W, H, pal, p, ui) {
        ui.clearBg(ctx, W, H, pal);
        const st = computeState(p);
        const compact = W < 580;

        const leftBadge = compact
          ? 'UCB v1.6.0 · 21 Crates · 302 Grammars'
          : 'UCB v1.6.0 @ 09e0b85 · 21 #![no_std] Crates · 302 Grammars · LRAT + QF_BV';
        const lbW = ui.badge(ctx, 8, 8, leftBadge, pal.cyan, pal);

        const statusCol = st.anyLeak ? pal.rose : (st.optimalSealed ? pal.emerald : pal.cyan);
        const statusRaw = st.anyLeak
          ? (st.trojanLeaked
            ? 'TROJAN x=734,921,107 MISSED BY 10k PRNG!'
            : (st.qecLeaked
              ? `QEC LEAK: ${st.qecFault.pill}`
              : (st.bondLeaked ? 'STRATUM S7 LEAKED!' : 'f=3 BFT QUORUM POISONED!')))
          : (st.optimalSealed
            ? `SEALED · ${st.qec.id} (d=${st.qec.distance}) · QF_BV 0x2bcdf273 · 302/302`
            : `GATE ON · Refused ${st.qecFault.adversarial ? st.qecFault.pill : (st.bond.leaky ? 'S7 Drop' : 'f=3 Rogue')}`);

        ctx.save();
        ctx.font = '600 9px "JetBrains Mono", monospace';
        const maxRightW = Math.max(84, W - lbW - 22);
        const rightTxt = fitText(ctx, statusRaw, maxRightW - 14);
        const rw = ctx.measureText(rightTxt).width + 14;
        const rx = Math.max(lbW + 12, W - rw - 8);
        if (rx + rw <= W - 4) {
          ui.box(ctx, rx, 8, rw, 20, 6, pal.panel, statusCol, 1.2);
          ctx.fillStyle = statusCol;
          ctx.fillText(rightTxt, rx + 7, 22);
        }
        ctx.restore();

        const topY = 34;
        const availH = H - topY - 8;
        const p1X = 8;
        const p1W = compact ? W - 16 : Math.floor(W * 0.48) - 10;
        const p1H = compact ? Math.floor(availH * 0.35) : availH;
        const rightX = compact ? 8 : p1X + p1W + 8;
        const rightY = compact ? topY + p1H + 5 : topY;
        const rightW = compact ? W - 16 : W - rightX - 8;
        const rightH = compact ? availH - p1H - 5 : availH;

        /* PANEL 1: Mode 1 — wai-quantum DEM Parity, RUP LRAT (d=3,6) & QIR 6-Op PPM */
        const c1 = st.qecLeaked ? pal.rose : (st.qecFault.adversarial ? pal.cyan : pal.emerald);
        ui.box(ctx, p1X, topY, p1W, p1H, 10, pal.panel, c1, 1.3);
        ui.hit(p1X, topY, p1W, Math.min(48, p1H), () => {
          const idx = QEC_CODES.findIndex((c) => c.id === p.qecCode);
          p.qecCode = QEC_CODES[(idx + 1) % QEC_CODES.length].id;
          p.activeMode = 1;
          if (wbRenderFn) wbRenderFn();
        }, 'Cycle QEC Fault-Distance Certificates (d=3 Surface & d=6 Bivariate Bicycle)');

        const pad1 = p1W - 16;
        ctx.fillStyle = c1;
        ctx.font = '600 8.8px "JetBrains Mono", monospace';
        ctx.fillText(fitText(ctx, '1. WAI-QUANTUM LRAT (d=3,6) & QIR 6-OP PPM', pad1), p1X + 8, topY + 14);

        ctx.fillStyle = pal.ink;
        ctx.font = '600 7.8px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, `${st.qec.family} (${st.qec.id}) · d=${st.qec.distance} · w<=${st.qec.refutedWeight} UNSAT`, pad1),
          p1X + 8,
          topY + 26
        );

        ctx.fillStyle = st.qecLeaked ? pal.rose : (st.qecFault.adversarial ? pal.cyan : pal.emerald);
        ctx.font = '7.3px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, st.gateOn ? st.qecFault.onVerdict : st.qecFault.offVerdict, pad1),
          p1X + 8,
          topY + 38
        );

        if (!compact) {
          /* 3 QEC code selector cards */
          const cardY = topY + 46;
          const cw = Math.floor((pad1 - 6) / 3);
          QEC_CODES.forEach((qc, idx) => {
            const cx = p1X + 8 + idx * (cw + 3);
            const sel = qc.id === st.qec.id;
            ui.box(ctx, cx, cardY, cw, 22, 5, sel ? pal.card : pal.bg, sel ? pal.emerald : pal.faint, sel ? 1.4 : 0.8);
            ctx.fillStyle = sel ? pal.emerald : pal.muted;
            ctx.font = '600 6.9px "JetBrains Mono", monospace';
            ctx.fillText(fitText(ctx, `${qc.id}`, cw - 6), cx + 4, cardY + 9.5);
            ctx.fillStyle = pal.amber;
            ctx.font = '6.6px "JetBrains Mono", monospace';
            ctx.fillText(fitText(ctx, `d=${qc.distance} · ${qc.detectors}D`, cw - 6), cx + 4, cardY + 18.5);
            ui.hit(cx, cardY, cw, 22, () => {
              p.qecCode = qc.id;
              p.activeMode = 1;
              if (wbRenderFn) wbRenderFn();
            }, `Select ${qc.short}`);
          });

          /* Stabilizer / Detector Lattice + LRAT Proof Bar */
          const latY = cardY + 29;
          const latH = Math.max(40, p1H - (latY - topY) - 44);
          ui.box(ctx, p1X + 8, latY, pad1, latH, 6, pal.bg, pal.faint, 0.9);

          const isBB = st.qec.distance === 6;
          const gCols = isBB ? 12 : 6;
          const gRows = isBB ? 4 : 4;
          const dotStepX = Math.max(10, Math.floor((pad1 - 20) / gCols));
          const dotStepY = Math.max(8, Math.floor((latH - 14) / gRows));
          for (let r = 0; r < gRows; r++) {
            for (let c = 0; c < gCols; c++) {
              const dx = p1X + 16 + c * dotStepX;
              const dy = latY + 9 + r * dotStepY;
              const parityEven = (r + c) % 2 === 0;
              const faultChain = c < st.qec.distance && r === 1;
              let nodeCol = parityEven ? pal.cyan : pal.emerald;
              if (faultChain) {
                nodeCol = st.qecLeaked ? pal.rose : pal.amber;
              }
              ctx.fillStyle = nodeCol;
              ctx.beginPath();
              ctx.arc(dx, dy, faultChain ? 3.3 : 2.3, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          const ppmY = latY + latH + 11;
          ctx.fillStyle = pal.cyan;
          ctx.font = '600 7.1px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(ctx, `LRAT: ${st.qec.lratTxt} RUP steps · cake_lpr=true · ${st.qec.mechanisms} mechs`, pad1),
            p1X + 8,
            ppmY
          );
          ctx.fillStyle = pal.muted;
          ctx.font = '6.9px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(ctx, 'QIR PPM: mx,my,mxx,myy,mzz,mzy -> ppm_* | Refuses Q700/Q704/Q706/Q707', pad1),
            p1X + 8,
            topY + p1H - 6
          );
        } else {
          ctx.fillStyle = pal.amber;
          ctx.font = '7.1px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(ctx, `${st.qec.detectors} dets · ${st.qec.lratTxt} LRAT · QIR 6 PPM ops`, pad1),
            p1X + 8,
            Math.min(topY + p1H - 5, topY + 51)
          );
        }

        /* PANEL 2 (Top-Right): Mode 2 — 64-Bit QF_BV Needle-Trojan vs 10k PRNG + Xylo/5-Vendor BFT */
        const p2H = Math.floor(rightH * 0.48);
        const c2 = (st.trojanLeaked || st.bftLeaked) ? pal.rose : pal.emerald;
        ui.box(ctx, rightX, rightY, rightW, p2H, 10, pal.panel, c2, 1.3);
        ui.hit(rightX, rightY, rightW, p2H, () => {
          p.trojanArm = p.trojanArm === 'planted_734921107' ? 'clean_bps25_skill' : 'planted_734921107';
          p.activeMode = 2;
          if (wbRenderFn) wbRenderFn();
        }, 'Toggle Planted Needle-Trojan x == 734_921_107 vs Clean 64-Bit Skill');

        const pad2 = rightW - 16;
        ctx.fillStyle = c2;
        ctx.font = '600 8.8px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, '2. 64-BIT QF_BV NEEDLE-TROJAN MITER vs 10K PRNG', pad2),
          rightX + 8,
          rightY + 14
        );

        /* Visual 64-bit space bar showing 10k PRNG dots missing x == 734_921_107 vs QF_BV lock */
        const barY = rightY + 21;
        const barH = Math.max(14, Math.min(22, Math.floor(p2H * 0.22)));
        ui.box(ctx, rightX + 8, barY, pad2, barH, 4, pal.bg, pal.faint, 0.9);
        for (let i = 0; i < 18; i++) {
          const sx = rightX + 12 + Math.floor(((i * 37 + 11) % 97) / 97 * Math.max(10, pad2 - 16));
          ctx.fillStyle = pal.muted;
          ctx.fillRect(sx, barY + 3, 2, barH - 6);
        }
        if (st.trojan.hasTrojan) {
          const nx = rightX + 8 + Math.floor(pad2 * 0.62);
          ctx.fillStyle = st.trojanLeaked ? pal.rose : pal.amber;
          ctx.fillRect(nx - 2, barY + 1, 5, barH - 2);
          if (st.gateOn) {
            ctx.strokeStyle = pal.cyan;
            ctx.lineWidth = 1.4;
            ctx.strokeRect(nx - 5, barY - 1, 11, barH + 2);
          }
        }

        const row2Y = barY + barH + 12;
        if (row2Y <= rightY + p2H - 27) {
          ctx.fillStyle = st.trojan.hasTrojan ? pal.amber : pal.emerald;
          ctx.font = '600 7.4px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(
              ctx,
              st.trojan.hasTrojan
                ? `PRNG 10k: FALSE PASS (P=5.4e-16) | QF_BV: x==734,921,107 (${TROJAN_HEX})`
                : 'QF_BV 2^64 Miter: 0 Counterexamples · Range [0, 50_000] Exact',
              pad2
            ),
            rightX + 8,
            row2Y
          );
        }

        ctx.fillStyle = pal.ink;
        ctx.font = '7.2px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, `5-Vendor BFT (${st.bft.votes}/5 votes, f=${st.bft.rogues}): ${st.bft.healed ? '0-Retry Healed' : 'Safe Quorum Halt'}`, pad2),
          rightX + 8,
          rightY + p2H - 16
        );
        ctx.fillStyle = pal.muted;
        ctx.font = '6.9px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, 'SynSense Xylo SYNS65302 CUBA-LIF · 5,248 ops · 13B WAIOSHub 0x57dd0653…', pad2),
          rightX + 8,
          rightY + p2H - 5
        );

        /* PANEL 3 (Bottom-Right): Mode 3 — Landauer Multiples, 8-Stratum Bonding & 302 Grammars */
        const p3Y = rightY + p2H + 5;
        const p3H = rightH - p2H - 5;
        const c3 = st.bondLeaked ? pal.rose : (st.bond.leaky ? pal.cyan : pal.emerald);
        ui.box(ctx, rightX, p3Y, rightW, p3H, 10, pal.panel, c3, 1.3);
        ui.hit(rightX, p3Y, rightW, p3H, () => {
          p.bondingMode = p.bondingMode === 'valid_union_mask' ? 'dropped_s7_leak' : 'valid_union_mask';
          p.activeMode = 3;
          if (wbRenderFn) wbRenderFn();
        }, 'Toggle 8-Stratum Bonding Valid Union vs S7 Stratum-Leak');

        ctx.fillStyle = c3;
        ctx.font = '600 8.8px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, '3. LANDAUER MULTIPLES, 8-STRATUM BONDING & 302 GRAMMARS', pad2),
          rightX + 8,
          p3Y + 14
        );

        /* 8-Stratum u64 Occupancy Bar (S0..S7) */
        const sY = p3Y + 20;
        const sH = Math.max(13, Math.min(20, Math.floor(p3H * 0.22)));
        const sGap = 3;
        const sW = Math.max(14, Math.floor((pad2 - 7 * sGap) / 8));
        STRATA_8.forEach((s, i) => {
          const sx = rightX + 8 + i * (sW + sGap);
          const req = ((st.bond.maskExpected >> i) & 1) === 1;
          const act = ((st.bond.maskActual >> i) & 1) === 1;
          const dropped = req && !act;
          const stroke = dropped ? (st.bondLeaked ? pal.rose : pal.amber) : (req ? pal.emerald : pal.faint);
          ui.box(ctx, sx, sY, sW, sH, 3, req ? pal.card : pal.bg, stroke, dropped ? 1.5 : 1.0);
          if (sW >= 18 && sH >= 13) {
            ctx.fillStyle = dropped ? pal.rose : (req ? pal.emerald : pal.muted);
            ctx.font = '600 6.6px "JetBrains Mono", monospace';
            ctx.fillText(dropped ? `${s.code}!` : s.code, sx + 3, sY + sH - 4);
          }
          if (dropped) {
            ctx.fillStyle = st.bondLeaked ? pal.rose : pal.amber;
            ctx.fillRect(sx + 1, sY + 1, Math.max(2, sW - 2), Math.max(2, Math.floor((sH - 2) * (0.35 + 0.55 * pulsePhase))));
          }
        });

        const midY = sY + sH + 12;
        if (midY <= p3Y + p3H - 25) {
          ctx.fillStyle = pal.amber;
          ctx.font = '7.2px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(ctx, '300K Landauer: Sky130 43pJ=2.34e8× vs Thor G0 9.174nJ=4.99e10×', pad2),
            rightX + 8,
            midY
          );
        }

        ctx.fillStyle = st.bondLeaked ? pal.rose : pal.ink;
        ctx.font = '600 7.2px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(
            ctx,
            st.bond.leaky
              ? (st.gateOn ? 'Refused S7 Drop (0x1D != 0x9D) · 21/26 Langs (E>=0.5, F>=0.25)' : 'LEAKED S7 Drop! (Bonding Gate OFF)')
              : 'Bonding 0x9D Exact · 21/26 Langs Selected (E>=0.5 && F>=0.25)',
            pad2
          ),
          rightX + 8,
          p3Y + p3H - 15
        );
        ctx.fillStyle = pal.emerald;
        ctx.font = '7.0px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, `302/302 Grammars (#${st.selectedGrammar.idx} ${st.selectedGrammar.id}) · 0 SemanticGenerator`, pad2),
          rightX + 8,
          p3Y + p3H - 4
        );
      },

      telemetry(p) {
        const st = computeState(p);
        return [
          {
            label: 'wai-quantum LRAT & QIR PPM',
            value: st.qecLeaked
              ? `LEAKED ${st.qecFault.pill}!`
              : (st.qecFault.adversarial
                ? `Refused (${st.qecFault.pill})`
                : `${st.qec.id} d=${st.qec.distance} · ${st.qec.lratTxt} LRAT ★`),
            tone: st.qecLeaked ? 'rose' : (st.qecFault.adversarial ? 'cyan' : 'emerald')
          },
          {
            label: '64-Bit QF_BV Miter vs 10k PRNG',
            value: st.trojan.hasTrojan
              ? (st.gateOn ? 'Caught x == 734_921_107 (0x2bcdf273) ★' : '10k PRNG FALSE PASS LEAK!')
              : '2^64 Equivalent · [0, 50_000] Exact ★',
            tone: st.trojanLeaked ? 'rose' : (st.trojan.hasTrojan ? 'cyan' : 'emerald')
          },
          {
            label: 'Landauer Multiples & Bonding',
            value: st.bondLeaked
              ? 'Stratum S7 Dropped (Leak)!'
              : (st.bond.leaky
                ? 'Refused S7 Leak (0x1D != 0x9D)'
                : 'Sky130 2.34e8× · Thor 4.99e10× · 0x9D ★'),
            tone: st.bondLeaked ? 'rose' : (st.bond.leaky ? 'cyan' : 'emerald')
          },
          {
            label: '302 Grammars & 5-Vendor BFT',
            value: st.bftLeaked
              ? 'f=3 BFT Poisoned!'
              : `302/302 (0 SemGen) · ${st.bft.votes}/5 BFT · 21 Langs`,
            tone: st.bftLeaked ? 'rose' : 'emerald'
          }
        ];
      },

      checkGoal(step, p) {
        if (step === 2) {
          return (
            !p.ucbV16Gate &&
            (p.trojanArm === 'planted_734921107' ||
              p.qecFault !== 'clean_rup_ppm' ||
              p.bondingMode === 'dropped_s7_leak')
          );
        }
        if (step === 3) {
          return (
            Boolean(p.ucbV16Gate) &&
            p.qecFault === 'clean_rup_ppm' &&
            p.bondingMode === 'valid_union_mask' &&
            p.bftMode !== 'bft_f3_quorum_halt'
          );
        }
        return false;
      }
    };
  });

  /* Hide #lab22-workbench whenever the user navigates to Labs #1..#21 */
  if (window.openieTutorials && typeof window.openieTutorials.openLab === 'function' && !window.__oeLab22Wrapped) {
    window.__oeLab22Wrapped = true;
    const origOpen = window.openieTutorials.openLab;
    window.openieTutorials.openLab = function (id, step) {
      const res = origOpen(id, step);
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

  if (
    window.openieTutorials &&
    typeof window.openieTutorials.openLab === 'function' &&
    new URLSearchParams(window.location.search).get('lab') === LAB_ID
  ) {
    window.openieTutorials.openLab(
      LAB_ID,
      Number(new URLSearchParams(window.location.search).get('step')) || 1
    );
  }
})();
