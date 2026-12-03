/* OpenIE Interactive Tutorials Hub — Lab 25: UCB v2.3.0 (@ 3514d91), Study #37 @sense 7-Carrier BCI + ERN Veto, Study #38 Computational RAID & Horizon H66 44-PD seL4 */
(function () {
  const REG = window.OE_TUTORIALS || window.OPENIE_LABS;
  if (!REG) return;
  window.OPENIE_LABS = REG;

  const LAB_ID = 'lab-25-ucb-v2-3-sensory-bci-raid-h66';

  const SENSORY_EXAMPLES = [
    {
      id: 'ex01_deictic',
      label: '01 · Cupboard->Cup Deictic (MechanicalDeictic · @joule=None ★)',
      carrier: 'MechanicalDeictic',
      ernTriggered: false,
      hasJoule: false,
      admittedSolid: true,
      note: 'Pointing + container scene resolves cup-inside-cupboard across 32/32 Referent Triangle trials (vs 0/32 bare 1D words).'
    },
    {
      id: 'ex02_ern_veto',
      label: '02 · BCI ERN Error Veto (ElectrophysiologicalNeural · 80-150ms Veto ★)',
      carrier: 'ElectrophysiologicalNeural',
      ernTriggered: true,
      hasJoule: false,
      admittedSolid: false,
      note: 'Sub-150 ms biological Error-Related Negativity (ERN) blocks bad solidification on 8/8 veto trials before actuator release.'
    },
    {
      id: 'ex03_semg_grip',
      label: '03 · Wrist sEMG Continuous Grip (BioelectricSomatic · 64B LIQB1)',
      carrier: 'BioelectricSomatic',
      ernTriggered: false,
      hasJoule: false,
      admittedSolid: true,
      note: 'Preserves continuous grip stiffness + twin-spatial zero-word intent without 86.26% (86.3%) 1D keyboard channel collapse.'
    },
    {
      id: 'ex04_raid_gemm',
      label: '04 · RAID Verify-First GEMM (SharedSceneContext · @joule=Some)',
      carrier: 'SharedSceneContext',
      ernTriggered: false,
      hasJoule: true,
      admittedSolid: true,
      note: 'Couples @sense SharedSceneContext with optional @joule runtime envelope (Lean 4 L9 injective with or without @joule).'
    }
  ];

  const RAID_MODES = [
    {
      id: 'freivalds_lcc',
      label: 'Freivalds Fp61 + LCC K=4/N=8 + resolve_bft_quorum_5 ★',
      forgedEscapes: 0,
      energyMult: 0.4004,
      makespanMs: 10
    },
    {
      id: 'fixed_abft_equal',
      label: 'Fixed-Vector ABFT Checksum + Naive Equal Split (Bypassed!)',
      forgedEscapes: 10000,
      energyMult: 1.0,
      makespanMs: 102
    },
    {
      id: 'static_5way',
      label: 'Static 5-Way BFT Replication (5.00x Energy Overhead)',
      forgedEscapes: 0,
      energyMult: 5.0,
      makespanMs: 28
    }
  ];

  // Exact 6 C-linked CST grammars from /data/treesitter-cst-conformance.json (163+122+125+114+107+59 = 690 concrete named productions)
  const CST_GRAMMARS = [
    { id: 'rust', prods: 163, atoms: 20, fp: '0x010b0140401a8b6f', lstar: '0x3ff' },
    { id: 'python', prods: 122, atoms: 18, fp: '0x010b0140001a8b6e', lstar: '0x3bf' },
    { id: 'c', prods: 125, atoms: 17, fp: '0x010b0100401a8b6a', lstar: '0x39f' },
    { id: 'javascript', prods: 114, atoms: 19, fp: '0x010b0140001a8b6f', lstar: '0x3bf' },
    { id: 'go', prods: 107, atoms: 17, fp: '0x010a0101001a8b6b', lstar: '0x1bf' },
    { id: 'bash', prods: 59, atoms: 18, fp: '0x05080111001a8b6e', lstar: '0x07f' }
  ];

  const CRYPTO_PROFILES = [
    ['cnsa2', 'CNSA 2.0 (ML-KEM-1024 + ML-DSA-87 + SHA-384 ★)'],
    ['eu_cra', 'EU CRA Sovereign Profile (Ed25519 + ML-DSA + EAT)'],
    ['sm3_sm4', 'OSCCA SM3 / SM4 Sovereign Profile'],
    ['kpqc', 'KpqC Post-Quantum Lattice Profile'],
    ['hybrid_jcr1', 'JCR-1 Hybrid ML-DSA-65 + RFC 8032 Ed25519']
  ];

  function computeState(p) {
    const channelMode = p.channelMode || 'liqb1_sense_7';
    const isSense = channelMode === 'liqb1_sense_7';
    const exObj = SENSORY_EXAMPLES.find((e) => e.id === p.senseExample) || SENSORY_EXAMPLES[1];
    const ernVetoOn = Boolean(p.ernVeto);
    const raidMode = p.raidScheme || 'freivalds_lcc';
    const isRaidOptimal = raidMode === 'freivalds_lcc';
    const isAbftBypass = raidMode === 'fixed_abft_equal';
    const faultNodes = Number(p.faultNodes ?? 2);
    const gateOn = Boolean(p.ucbV23Gate);
    const cryptoProf = p.cryptoProfile || 'cnsa2';
    const cstIdx = Math.max(0, CST_GRAMMARS.findIndex((g) => g.id === p.cstGrammar));

    const refScore = isSense ? 32 : 0;
    const scbi120Score = isSense ? 120 : 4;
    const capacityLossPct = isSense ? 0.0 : 86.26;
    const ernVetoSafe = ernVetoOn && isSense;
    const badSolidificationBlocked = ernVetoSafe ? 8 : 0;
    const ernPrematureLeak = !ernVetoSafe;

    const abftEscapes = isAbftBypass && !gateOn ? 10000 : (isAbftBypass ? 10000 : 0);
    const bftQuorum5Healed = gateOn && faultNodes <= 2;
    const unhealedFaults = faultNodes > 2 ? faultNodes - 2 : (!gateOn && faultNodes > 0 ? faultNodes : 0);
    const raidMakespanMs = isRaidOptimal ? 10 : (isAbftBypass ? 102 : 28);
    const raidEnergyVs5Way = isRaidOptimal ? 0.4004 : (isAbftBypass ? 0.2011 : 1.0);

    const epochMuxCycles = gateOn ? 1 : 44;
    const txReclaimSlots = gateOn ? 64 : 8;

    const anyHazard = !isSense || !ernVetoOn || isAbftBypass || !gateOn || unhealedFaults > 0 || abftEscapes > 0;
    const allSealed = isSense && ernVetoOn && isRaidOptimal && gateOn && faultNodes <= 2 && abftEscapes === 0 && unhealedFaults === 0;

    return {
      isSense,
      exObj,
      ernVetoOn,
      raidMode,
      isRaidOptimal,
      isAbftBypass,
      faultNodes,
      gateOn,
      cryptoProf,
      cstGram: CST_GRAMMARS[cstIdx] || CST_GRAMMARS[0],
      refScore,
      scbi120Score,
      capacityLossPct,
      ernVetoSafe,
      badSolidificationBlocked,
      ernPrematureLeak,
      abftEscapes,
      bftQuorum5Healed,
      unhealedFaults,
      raidMakespanMs,
      raidEnergyVs5Way,
      epochMuxCycles,
      txReclaimSlots,
      anyHazard,
      allSealed
    };
  }

  function ensureStyles() {
    if (document.getElementById('oe-lab25-styles')) return;
    const style = document.createElement('style');
    style.id = 'oe-lab25-styles';
    style.textContent = `
      .wb25-shell{margin-top:.85rem;padding:.95rem;border-radius:14px;border:1px solid var(--tut-border,#223047);background:rgba(10,16,30,.55)}
      html[data-theme="light"] .wb25-shell{background:rgba(248,250,252,.95)}
      .wb25-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(235px,1fr));gap:.75rem;margin-top:.65rem}
      .wb25-card{padding:.75rem;border-radius:10px;border:1px solid var(--tut-border,#223047);background:rgba(15,23,42,.55);font-size:.76rem;line-height:1.5}
      html[data-theme="light"] .wb25-card{background:#ffffff;color:#0f172a}
      .wb25-pill-row{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.45rem}
      .wb25-pill{padding:.28rem .58rem;border-radius:999px;border:1px solid var(--tut-border,#223047);background:transparent;color:inherit;font-family:var(--font-mono,monospace);font-size:.68rem;cursor:pointer;min-height:36px}
      .wb25-pill[aria-pressed="true"]{border-color:#22d3ee;background:rgba(34,211,238,.14);font-weight:700}
    `;
    document.head.appendChild(style);
  }

  let wbRoot = null;
  let wbRenderFn = null;

  function isActive() {
    const active = document.querySelector('.tut-lab-item.active');
    if (active) return active.getAttribute('data-lab-id') === LAB_ID;
    try {
      return new URL(window.location.href).searchParams.get('lab') === LAB_ID;
    } catch (_) {
      return false;
    }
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
          <strong style="font-family:var(--font-mono,monospace);font-size:.78rem">UCB v2.3.0 (@ 3514d91 · 27 Crates) &middot; Study #37 @sense BCI &middot; Study #38 Computational RAID &middot; Horizon H66 (@ 5b0bbc2)</strong>
          <span style="font-family:var(--font-mono,monospace);font-size:.7rem;color:${st.allSealed ? '#34d399' : '#fb7185'}">
            ${st.allSealed ? 'PASS · 32/32 Referent + 8/8 ERN Veto · Freivalds Fp61 + LCC K=4/N=8 · 44-PD H66 O(1)' : 'HAZARD ACTIVE · Inspect 1D BCI Collapse / Disabled ERN Veto / Forged ABFT'}
          </span>
        </div>
        <div class="wb25-grid">
          <div class="wb25-card">
            <div style="font-family:var(--font-mono,monospace);font-weight:700;margin-bottom:.35rem">1. Mode 1 · @sense 7-Carrier Referent Triangle &amp; ERN Veto</div>
            <div>${st.isSense ? `64B LIQB1 @sense (${st.exObj.carrier}) passes 32/32 Referent Triangle &amp; 120/120 intent trials (86.3% BCI-to-text capacity loss avoided; Lean 4 L9–L10; @joule=${st.exObj.hasJoule ? 'Some' : 'None'}; ERN Veto=${st.ernVetoOn ? '8/8 Bad Solidification Blocked' : 'OFF — Unsafe Solidification!'}).` : '1D word-stream collapse destroys 86.26% (86.3%) mean BCI capacity across 9 flagship systems: 0/32 Referent passes (4/120 trials) and ERN vetoes lost.'}</div>
            <div class="wb25-pill-row">
              ${SENSORY_EXAMPLES.map((ex, i) => `<button type="button" class="wb25-pill" data-wb25-ex="${ex.id}" aria-pressed="${st.exObj.id === ex.id}">Ex 0${i + 1} · ${ex.carrier.slice(0, 12)}</button>`).join('')}
            </div>
            <div style="margin-top:.4rem;font-family:var(--font-mono,monospace);font-size:.68rem">${st.exObj.note}</div>
          </div>
          <div class="wb25-card">
            <div style="font-family:var(--font-mono,monospace);font-weight:700;margin-bottom:.35rem">2. Mode 2 · #![no_std] Computational RAID (10/10 Targets)</div>
            <div>${st.isRaidOptimal ? 'Post-commit secret-seed Freivalds over Fp61 (2^61-1) catches 10,000/10,000 nullspace ABFT bypasses at 1.0057x energy; LCC K=4/N=8 Lagrange coded striping + resolve_bft_quorum_5 heal 2 Byzantine faults across 28/28 pairs in 10 ms.' : st.isAbftBypass ? 'Fixed-vector Huang-Abraham ABFT passes 10,000/10,000 adversarial nullspace deltas while naive equal split stalls at 102 ms across the 250x link cliff!' : 'Static 5-way BFT heals f=2 faults (resolve_bft_quorum_5) but burns 5.00x energy vs 0.4004x LCC / -72.89% Escalating 3->5.'}</div>
            <div style="margin-top:.4rem;font-family:var(--font-mono,monospace);font-size:.68rem">
              Forged Escapes=${st.abftEscapes} · Faults=${st.faultNodes} (Unhealed=${st.unhealedFaults}) · LP Makespan=${st.raidMakespanMs} ms · 10/10 Zero-Bit Targets
            </div>
          </div>
          <div class="wb25-card">
            <div style="font-family:var(--font-mono,monospace);font-weight:700;margin-bottom:.35rem">3. Mode 3 · ucb-treesitter (6 C CST / 690 Prods) &amp; Horizon H66</div>
            <div>Links 6 C tree-sitter 0.26 CST grammars (rust 163, python 122, c 125, javascript 114, go 107, bash 59 = 690 concrete named productions at 100% node-types.json coverage; 411 census / 366 UCB) + Horizon H66 (@ 5b0bbc2) 44-PD seL4 O(1) EpochMux, 64-slot VirtIO TX, 7-board boot, 5-cipher CryptoProfile, DICE/PUF EAT, 36L Qwen3 MMR, +12 Lean theorems.</div>
            <div class="wb25-pill-row">
              ${CST_GRAMMARS.map((g) => `<button type="button" class="wb25-pill" data-wb25-cst="${g.id}" aria-pressed="${st.cstGram.id === g.id}">${g.id} (${g.prods})</button>`).join('')}
            </div>
            <div style="margin-top:.4rem;font-family:var(--font-mono,monospace);font-size:.68rem">
              CST [${st.cstGram.id}]: ${st.cstGram.prods} prods -> ${st.cstGram.atoms} atoms (${st.cstGram.fp}) · EpochMux=${st.epochMuxCycles === 1 ? 'O(1) 44-PD' : 'Ungated'} · VirtIO TX=${st.txReclaimSlots}
            </div>
          </div>
        </div>`;

      wbRoot.querySelectorAll('[data-wb25-ex]').forEach((btn) => {
        btn.addEventListener('click', () => {
          params.senseExample = btn.getAttribute('data-wb25-ex') || 'ex02_ern_veto';
          notifyChange();
        });
      });
      wbRoot.querySelectorAll('[data-wb25-cst]').forEach((btn) => {
        btn.addEventListener('click', () => {
          params.cstGrammar = btn.getAttribute('data-wb25-cst') || 'rust';
          notifyChange();
        });
      });
    };

    wbRenderFn();
  }

  REG.register(LAB_ID, function () {
    let phase = 0;
    const params = {
      channelMode: 'liqb1_sense_7',
      senseExample: 'ex02_ern_veto',
      ernVeto: true,
      raidScheme: 'freivalds_lcc',
      faultNodes: 2,
      cstGrammar: 'rust',
      cryptoProfile: 'cnsa2',
      ucbV23Gate: true
    };

    function sync() {
      if (wbRenderFn) wbRenderFn();
      if (window.openieTutorials && typeof window.openieTutorials.setParam === 'function') {
        // Controls stay synchronized via core renderControls when clicked on canvas
      }
    }

    setTimeout(() => mountWorkbench(params, sync), 0);

    return {
      params,
      controls: [
        {
          key: 'channelMode',
          type: 'select',
          label: 'Mode 1 · Organism-to-Silicon Input Channel',
          options: [
            ['liqb1_sense_7', '64B LIQB1 @sense 7-Carrier Referent (32/32 · -86.3% Loss Avoided ★)'],
            ['bci_1d_words', '1D Word-Stream Collapse (0/32 · 86.3% BCI Capacity Loss)']
          ]
        },
        {
          key: 'ernVeto',
          type: 'toggle',
          label: 'Mode 1 · Biological ERN Veto (Block Bad Solidification)'
        },
        {
          key: 'raidScheme',
          type: 'select',
          label: 'Mode 2 · Computational RAID Scheme',
          options: RAID_MODES.map((rm) => [rm.id, rm.label])
        },
        {
          key: 'faultNodes',
          type: 'range',
          label: 'Mode 2 · Byzantine Faults (LCC K=4/N=8 & Quorum-5)',
          min: 0,
          max: 3,
          step: 1
        },
        {
          key: 'cstGrammar',
          type: 'select',
          label: 'Mode 3 · ucb-treesitter C CST Grammar (690 Prods)',
          options: CST_GRAMMARS.map((g) => [g.id, `${g.id} (${g.prods} concrete named prods · 100% covered)`])
        },
        {
          key: 'cryptoProfile',
          type: 'select',
          label: 'Mode 3 · Horizon H66 44-PD Sovereign CryptoProfile',
          options: CRYPTO_PROFILES
        },
        {
          key: 'ucbV23Gate',
          type: 'toggle',
          label: 'UCB v2.3.0 RAID + Quorum-5 + H66 O(1) EpochMux Gate'
        }
      ],

      onParamChange() {
        if (wbRenderFn) wbRenderFn();
      },

      applyPreset(step, p) {
        if (step === 2) {
          p.channelMode = 'bci_1d_words';
          p.senseExample = 'ex02_ern_veto';
          p.ernVeto = false;
          p.raidScheme = 'fixed_abft_equal';
          p.faultNodes = 2;
          p.ucbV23Gate = false;
        } else if (step === 3) {
          p.channelMode = 'liqb1_sense_7';
          p.senseExample = 'ex02_ern_veto';
          p.ernVeto = true;
          p.raidScheme = 'freivalds_lcc';
          p.faultNodes = 2;
          p.cstGrammar = 'rust';
          p.cryptoProfile = 'cnsa2';
          p.ucbV23Gate = true;
        }
        if (wbRenderFn) wbRenderFn();
      },

      step(dt) {
        phase = (phase + dt * 0.75) % 1;
        if (wbRoot) wbRoot.hidden = !isActive();
      },

      draw(ctx, W, H, pal, p, ui) {
        ui.clearBg(ctx, W, H, pal);
        const st = computeState(p);
        ui.badge(
          ctx,
          8,
          8,
          `UCB v2.3.0 @ 3514d91 (27 Crates) · @sense 7-Carrier + ERN · RAID Fp61/LCC · H66 44-PD`,
          st.allSealed ? pal.emerald : pal.amber,
          pal
        );

        const pad = 10;
        const top = 36;
        const colW = Math.floor((W - pad * 4) / 3);
        const boxH = Math.max(125, H - top - 14);

        // Column 1: Mode 1 — @sense 7-Carrier Referent Triangle & Biological ERN Veto
        const c1Col = st.isSense && st.ernVetoOn ? pal.cyan : pal.rose;
        ui.box(ctx, pad, top, colW, boxH, 10, pal.panel, c1Col, 1.3);
        ui.hit(pad, top, colW, boxH, () => {
          p.ernVeto = !p.ernVeto;
          if (p.ernVeto) p.channelMode = 'liqb1_sense_7';
          if (wbRenderFn) wbRenderFn();
        }, 'Toggle ERN veto');
        ctx.fillStyle = c1Col;
        ctx.font = '600 8.5px "JetBrains Mono", monospace';
        ctx.fillText(st.isSense && st.ernVetoOn ? 'MODE 1: @sense + ERN VETO SEALED' : '1D COLLAPSE / UNGATED BAD SOLID', pad + 8, top + 16);

        const c1Lines = [
          [`Referent Passes: ${st.refScore}/32 (${st.scbi120Score}/120)`, st.isSense ? pal.emerald : pal.rose],
          [`BCI Loss Avoided: ${st.isSense ? '86.3% Kept ★' : '-86.3% Lost!'}`, st.isSense ? pal.emerald : pal.rose],
          [`ERN Error Veto: ${st.ernVetoSafe ? '8/8 Bad Solid Blocked ★' : 'OFF (Bad Solid Leaks!)'}`, st.ernVetoSafe ? pal.emerald : pal.rose],
          [`Carrier: ${st.exObj.carrier.slice(0, 21)}`, pal.cyan],
          [`Lean L9/L10 · @joule=${st.exObj.hasJoule ? 'Some' : 'None'} · 42 DOIs`, pal.ink]
        ];
        c1Lines.forEach(([txt, col], idx) => {
          ctx.fillStyle = col;
          ctx.font = '7.6px "JetBrains Mono", monospace';
          ctx.fillText(txt, pad + 8, top + 35 + idx * 19);
        });

        // Animated Referent Triangle mini-diagram inside Column 1 bottom
        const triY = top + boxH - 18;
        const pulseR = 3 + 1.5 * Math.abs(Math.sin(phase * Math.PI * 2));
        ctx.fillStyle = st.ernVetoSafe ? pal.emerald : pal.rose;
        ctx.beginPath();
        ctx.arc(pad + 18, triY, pulseR, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.muted;
        ctx.font = '7px "JetBrains Mono", monospace';
        ctx.fillText(st.ernVetoSafe ? '64B LIQB1 [ERN Latch ARMED]' : '1D ASCII [ERN Veto DISABLED]', pad + 28, triY + 3);

        // Column 2: Mode 2 — #![no_std] Computational RAID (Freivalds Fp61 + LCC K=4/N=8 + BFT Quorum-5)
        const x2 = pad * 2 + colW;
        const c2Col = st.abftEscapes === 0 && st.unhealedFaults === 0 && st.isRaidOptimal ? pal.emerald : pal.rose;
        ui.box(ctx, x2, top, colW, boxH, 10, pal.panel, c2Col, 1.3);
        ui.hit(x2, top, colW, boxH, () => {
          p.raidScheme = p.raidScheme === 'freivalds_lcc' ? 'fixed_abft_equal' : 'freivalds_lcc';
          if (wbRenderFn) wbRenderFn();
        }, 'Toggle RAID mode');
        ctx.fillStyle = c2Col;
        ctx.font = '600 8.5px "JetBrains Mono", monospace';
        ctx.fillText(st.isRaidOptimal && st.gateOn ? 'MODE 2: RAID Fp61 + LCC K=4/N=8' : 'ABFT BYPASS / UNHEALED FAULTS', x2 + 8, top + 16);

        const c2Lines = [
          [`Freivalds Fp61 Escapes: ${st.abftEscapes}/10,000`, st.abftEscapes === 0 ? pal.emerald : pal.rose],
          [`LCC K=4/N=8 + Quorum5: ${st.faultNodes}f -> ${st.unhealedFaults} unhealed`, st.unhealedFaults === 0 ? pal.emerald : pal.rose],
          [`LP Stripe Makespan: ${st.raidMakespanMs} ms (vs 102 ms)`, st.raidMakespanMs <= 10 ? pal.emerald : pal.amber],
          [`Energy vs 5-Way: ${(st.raidEnergyVs5Way * 100).toFixed(1)}% (-72.9% H0)`, pal.cyan],
          ['10/10 Zero-Bit Targets · M3U+Zen5+i9', pal.ink]
        ];
        c2Lines.forEach(([txt, col], idx) => {
          ctx.fillStyle = col;
          ctx.font = '7.6px "JetBrains Mono", monospace';
          ctx.fillText(txt, x2 + 8, top + 35 + idx * 19);
        });

        // Animated 8-shard LCC stripe bar inside Column 2
        const stripeY = top + boxH - 22;
        const shardW = Math.max(8, Math.floor((colW - 24) / 8) - 2);
        for (let i = 0; i < 8; i++) {
          const isFaulted = i < st.faultNodes;
          const sCol = isFaulted ? (st.unhealedFaults === 0 ? pal.amber : pal.rose) : (i < 4 ? pal.cyan : pal.emerald);
          ui.box(ctx, x2 + 8 + i * (shardW + 2), stripeY, shardW, 11, 3, sCol, 'transparent', 0);
        }

        // Column 3: Mode 3 — ucb-treesitter (6 C CST / 690 Prods) + Horizon H66 (44-PD seL4 O(1) EpochMux)
        const x3 = pad * 3 + colW * 2;
        const c3Col = st.gateOn ? pal.emerald : pal.amber;
        ui.box(ctx, x3, top, colW, boxH, 10, pal.panel, c3Col, 1.3);
        ui.hit(x3, top, colW, boxH, () => {
          const curIdx = CST_GRAMMARS.findIndex((g) => g.id === p.cstGrammar);
          p.cstGrammar = CST_GRAMMARS[(curIdx + 1) % CST_GRAMMARS.length].id;
          if (wbRenderFn) wbRenderFn();
        }, 'Cycle CST grammar');
        ctx.fillStyle = c3Col;
        ctx.font = '600 8.5px "JetBrains Mono", monospace';
        ctx.fillText('MODE 3: 6 C CST (690) + H66 44-PD', x3 + 8, top + 16);

        const g = st.cstGram;
        const c3Lines = [
          ['ucb-treesitter: 6 C CST · 690/690 (100%)', pal.emerald],
          [`CST [${g.id}]: ${g.prods} prods -> ${g.atoms} N64 (${g.lstar})`, pal.cyan],
          ['Polyglot 5-Lang: 0x00080000000a0b6a · 411 Census', pal.ink],
          [`H66 44-PD seL4: ${st.epochMuxCycles === 1 ? 'O(1) EpochMux + 64 TX' : 'Ungated O(N) Scan'}`, st.gateOn ? pal.emerald : pal.rose],
          [`Crypto: ${st.cryptoProf} · 7-Board · +12 Lean`, pal.amber]
        ];
        c3Lines.forEach(([txt, col], idx) => {
          ctx.fillStyle = col;
          ctx.font = '7.6px "JetBrains Mono", monospace';
          ctx.fillText(txt, x3 + 8, top + 35 + idx * 19);
        });

        // O(1) EpochMux pulse indicator in Column 3 bottom
        const muxX = x3 + 8 + Math.floor((colW - 28) * phase);
        ui.box(ctx, x3 + 8, top + boxH - 20, colW - 16, 9, 3, pal.bg, pal.faint, 0.8);
        ui.box(ctx, muxX, top + boxH - 19, 12, 7, 2, st.gateOn ? pal.emerald : pal.rose, 'transparent', 0);
      },

      telemetry(p) {
        const st = computeState(p);
        return [
          {
            label: 'Mode 1 · @sense + ERN Veto',
            value: st.isSense && st.ernVetoOn ? '32/32 Ref · 8/8 ERN Blocked ★' : `0/32 Word (-86.3% BCI) / ERN=${st.ernVetoOn ? 'ON' : 'OFF'}`,
            tone: st.isSense && st.ernVetoOn ? 'emerald' : 'rose'
          },
          {
            label: 'Mode 2 · RAID Fp61 + LCC',
            value: st.abftEscapes === 0 && st.unhealedFaults === 0 && st.isRaidOptimal
              ? `0 Forged · K=4/N=8 + BFT5 (${st.raidMakespanMs} ms) ★`
              : `${st.abftEscapes} Forged · ${st.unhealedFaults} Unhealed`,
            tone: st.abftEscapes === 0 && st.unhealedFaults === 0 && st.isRaidOptimal ? 'emerald' : 'rose'
          },
          {
            label: 'Mode 3 · ucb-treesitter CST',
            value: `6 C CST · 690/690 (${st.cstGram.id}=${st.cstGram.prods}) ★`,
            tone: 'cyan'
          },
          {
            label: 'Horizon H66 (@ 5b0bbc2)',
            value: st.gateOn ? '44-PD seL4 O(1) EpochMux · 64 TX ★' : 'Ungated Epoch Scan',
            tone: st.gateOn ? 'emerald' : 'rose'
          }
        ];
      },

      checkGoal(step, p) {
        const st = computeState(p);
        if (step === 2) return !st.isSense || !st.ernVetoOn || st.abftEscapes > 0 || st.unhealedFaults > 0;
        if (step === 3) return st.allSealed;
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
        if (targetId === LAB_ID && wbRenderFn) wbRenderFn();
      }, 0);
    }
  });
})();
