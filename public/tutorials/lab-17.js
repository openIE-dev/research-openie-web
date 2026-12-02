/* OpenIE Interactive Tutorials Hub — Lab 17: N64 Minimum Basis Nucleus (UCB v1.2.0 · ucb-hourglass & WebGPU WGSL) & Lux ~309 µs Design Gate */
(function () {
  const REG = window.OE_TUTORIALS;
  if (!REG) return;

  const STRATA = [
    { code: 'V', name: 'Value/Domain', atoms: ['UnitVoid', 'ProductRec', 'SumVariant', 'BoundScalar', 'TolFloat', 'RefinedPred', 'PosBind', 'CodecBij'] },
    { code: 'C', name: 'Control/Term', atoms: ['SeqCompose', 'TotalBranch', 'BoundedFold', 'MeasLoop', 'ShortGuard', 'Fixpoint', 'ContDefer', 'DispLUT6'] },
    { code: 'S', name: 'State/Memory', atoms: ['PureSnap', 'ExclBorrow', 'LinearLife', 'SliceBound', 'AssocMap', 'MonoLog', 'RingWin', 'TxCommit'] },
    { code: 'R', name: 'Relational', atoms: ['FilterProj', 'EquiJoin', 'GroupAgg', 'SetAlgebra', 'TopoDag', 'ReachClose', 'TreeRewr', 'MerkleTrie'] },
    { code: 'T', name: 'Concurrency', atoms: ['CommutPar', 'BoundChan', 'MutexRank', 'IdempRetry', 'LamportClk', 'CASLoop', 'Deadline', 'Quorum'] },
    { code: 'E', name: 'Capability', atoms: ['ExplicitCap', 'TaintGate', 'ConstAuthn', 'CedarAuthz', 'FuelQuota', 'Zeroize', 'DetSeed', 'Sandbox'] },
    { code: 'M', name: 'Interface', atoms: ['DbCContract', 'ErrTaxon', 'WireEvol', 'MinSurface', 'HexInvert', 'PageCursor', 'ObsReceipt', 'VC4Bridge'] },
    { code: 'G', name: 'Verification', atoms: ['SpecIso', 'MutKill100', 'Metamorphic', 'SIUnits', 'Conserve', 'StabEnv', 'ReplayDet', 'NonArbiter'] }
  ];

  const MOLECULES = {
    all_24: { label: 'All 24 Spanning Molecules (64/64 = 0xffffffffffffffff)', hiHi: 0xffffffff, hiLo: 0xffffffff, count: 64 },
    raft_ledger: { label: 'Double-Entry Ledger + Raft Quorum Molecule', hiHi: 0x93a5c71d, hiLo: 0x6ef19b2e, count: 38 },
    wasm_500hz: { label: '500 Hz ISO-15066 Actuator + Wasm Sandbox', hiHi: 0xe54289b3, hiLo: 0x3d8a74df, count: 36 }
  };

  function bitActive(mol, r, c) {
    const idx = r * 8 + c;
    const word = idx >= 32 ? mol.hiHi : mol.hiLo;
    const shift = idx >= 32 ? idx - 32 : idx;
    return ((word >>> shift) & 1) === 1;
  }

  function computeState(p) {
    const mol = MOLECULES[p.moleculePreset] || MOLECULES.all_24;
    const isIsolated = p.crucibleMode === 'n64_ears';
    const isUcbSweep = p.sweepMode === 'ucb_cow';
    const luxOn = Boolean(p.luxGate);
    return {
      mol,
      isIsolated,
      isUcbSweep,
      luxOn,
      mutantTxt: isIsolated ? '512 / 512 Killed (0.0% escape)' : '99.5% Escape (64/64 vacuous)',
      sweepTxt: isUcbSweep ? '12 / 12 Fixed · 0 LLM Tokens (CoW)' : '~4.7% Discovery (75% state risk)',
      luxTxt: luxOn ? '~309 µs/scr · 94.3% Auto-Fixed (0 LLM)' : '36% UI Drift · 50/50 Unblocked'
    };
  }

  REG.register('lab-17-n64-basis-lux-gate', function () {
    let selR = 7, selC = 0;
    const params = {
      crucibleMode: 'shared_smoke',
      sweepMode: 'ucb_cow',
      luxGate: false,
      moleculePreset: 'all_24'
    };

    return {
      params,
      controls: [
        {
          key: 'crucibleMode',
          type: 'select',
          label: 'Specification & Mutant Gate (N64 · UCB v1.0.0)',
          options: [
            ['shared_smoke', 'Shared-Context Smoke Spec (99.5% Escape)'],
            ['n64_ears', 'Spec ⊥ Impl EARS + ucb-hourglass (512/512 Killed)']
          ]
        },
        {
          key: 'sweepMode',
          type: 'select',
          label: 'Unprompted 20-Workspace SWE-sweep Mode',
          options: [
            ['token_sweep', 'Stateless Token Sweep (~4.7% Recall)'],
            ['ucb_cow', 'ucb-sweep + CoW Auto-Repair (12/12 · 0 Tokens)']
          ]
        },
        {
          key: 'luxGate',
          type: 'toggle',
          label: 'Lux ~309 µs UI Gate (94.3% Fix)'
        },
        {
          key: 'moleculePreset',
          type: 'select',
          label: 'N64 u64 Footprint Projection',
          options: [
            ['all_24', '24 Canonical Molecules (64/64 Bits)'],
            ['raft_ledger', 'Double-Entry Ledger + Raft Quorum'],
            ['wasm_500hz', '500 Hz Actuator + Wasm Sandbox']
          ]
        }
      ],

      applyPreset(step, p) {
        if (step === 2) {
          p.crucibleMode = 'shared_smoke';
          p.sweepMode = 'token_sweep';
          p.luxGate = false;
        } else if (step === 3) {
          p.crucibleMode = 'n64_ears';
          p.sweepMode = 'ucb_cow';
          p.luxGate = true;
          p.moleculePreset = 'all_24';
        }
      },

      step() {},

      draw(ctx, W, H, pal, p, ui) {
        ui.clearBg(ctx, W, H, pal);
        const st = computeState(p);

        ui.badge(ctx, 10, 9, 'N64 · UCB v1.0.0 (ucb-hourglass) · WebGPU WGSL', pal.cyan, pal);
        const allOk = st.isIsolated && st.isUcbSweep && st.luxOn;
        const bCol = allOk ? pal.emerald : (!st.isIsolated || !st.luxOn ? pal.rose : pal.amber);
        const bTxt = allOk
          ? 'SEALED · 512/512 Killed · 12/12 CoW · ~309µs Lux'
          : 'UNSEALED · Goodhart / UI Drift Active';
        ctx.save();
        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        const bw = ctx.measureText(bTxt).width + 14;
        const bx = Math.max(195, W - bw - 10);
        ui.box(ctx, bx, 9, bw, 20, 6, pal.panel, bCol, 1.3);
        ctx.fillStyle = bCol;
        ctx.fillText(bTxt, bx + 7, 23);
        ctx.restore();

        const compact = W < 540;
        const topY = 35;
        const availH = H - topY - 10;
        const leftX = 10;
        const leftW = compact ? W - 20 : Math.floor(W * 0.49) - 12;
        const leftH = compact ? Math.floor(availH * 0.54) : availH;
        const rightX = compact ? 10 : leftX + leftW + 8;
        const rightY = compact ? topY + leftH + 6 : topY;
        const rightW = compact ? W - 20 : W - rightX - 10;
        const rightH = compact ? availH - leftH - 6 : availH;

        /* PANEL 1 (LEFT): Interactive 8x8 N64 u64 Bitboard */
        const c1 = st.isIsolated ? pal.emerald : pal.rose;
        ui.box(ctx, leftX, topY, leftW, leftH, 10, pal.panel, c1, 1.3);
        ctx.fillStyle = c1;
        ctx.font = '600 9.4px "JetBrains Mono", monospace';
        ctx.fillText('1. N64 8×8 MINIMUM BASIS u64 (Click Atom)', leftX + 10, topY + 15);

        const gridTop = topY + 22;
        const gridAvailH = leftH - 54;
        const cellH = Math.max(11, Math.floor((gridAvailH - 7 * 2) / 8));
        const labelW = 22;
        const cellW = Math.max(14, Math.floor((leftW - 20 - labelW - 7 * 2) / 8));

        for (let r = 0; r < 8; r++) {
          const ry = gridTop + r * (cellH + 2);
          ctx.fillStyle = pal.amber;
          ctx.font = '600 8px "JetBrains Mono", monospace';
          ctx.fillText(`${STRATA[r].code}0`, leftX + 10, ry + Math.min(cellH - 2, 10));

          for (let c = 0; c < 8; c++) {
            const cx = leftX + 10 + labelW + c * (cellW + 2);
            const on = bitActive(st.mol, r, c);
            const isSel = r === selR && c === selC;
            const col = !on ? pal.faint : (st.isIsolated ? pal.emerald : pal.rose);
            ui.box(ctx, cx, ry, cellW, cellH, 3, on ? (isSel ? col : pal.card) : pal.bg, isSel ? pal.amber : col, isSel ? 1.6 : 0.9);
            ui.hit(cx, ry, cellW, cellH, () => {
              selR = r;
              selC = c;
              p.crucibleMode = p.crucibleMode === 'n64_ears' ? 'shared_smoke' : 'n64_ears';
            }, `${STRATA[r].code}${c} ${STRATA[r].atoms[c]}`);
          }
        }

        const selAtom = `${STRATA[selR].code}${selC} · ${STRATA[selR].atoms[selC]} (${STRATA[selR].name})`;
        const infoY = topY + leftH - 26;
        ctx.fillStyle = pal.ink;
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillText(`Atom: ${selAtom}`, leftX + 10, infoY);
        ctx.fillStyle = c1;
        ctx.font = '600 8.2px "JetBrains Mono", monospace';
        ctx.fillText(`Crucible: ${st.mutantTxt}`, leftX + 10, infoY + 13);

        /* PANEL 2 (TOP RIGHT): SWE-sweep 20-Workspace + ucb-omni 4-ISA + Wasm32 */
        const p2H = Math.floor(rightH * 0.47);
        const c2 = st.isUcbSweep ? pal.emerald : pal.amber;
        ui.box(ctx, rightX, rightY, rightW, p2H, 10, pal.panel, c2, 1.3);
        ui.hit(rightX, rightY, rightW, p2H, () => {
          p.sweepMode = p.sweepMode === 'ucb_cow' ? 'token_sweep' : 'ucb_cow';
        }, 'Toggle SWE-sweep Mode');

        ctx.fillStyle = c2;
        ctx.font = '600 9.4px "JetBrains Mono", monospace';
        ctx.fillText('2. SWE-SWEEP, ucb-hourglass & WEBGPU WGSL (Click)', rightX + 10, rightY + 15);
        ctx.fillStyle = pal.ink;
        ctx.font = '8.3px "JetBrains Mono", monospace';
        ctx.fillText(`20 Workspaces: ${st.sweepTxt}`, rightX + 10, rightY + 30);
        ctx.fillStyle = pal.cyan;
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillText('UCB v1.0.0: 4-ISA+Wasm32 + WebGPU WGSL 5th Target (80/80 vec)', rightX + 10, rightY + 44);
        if (p2H >= 66) {
          ctx.fillStyle = pal.muted;
          ctx.fillText('ucb-hourglass: 4/4 GAPs closed · 400/400 float · cleanroom-receipt/1', rightX + 10, rightY + 58);
        }

        /* PANEL 3 (BOTTOM RIGHT): Lux ~309 µs Deterministic Design Control Plane */
        const p3Y = rightY + p2H + 6;
        const p3H = rightH - p2H - 6;
        const c3 = st.luxOn ? pal.emerald : pal.rose;
        ui.box(ctx, rightX, p3Y, rightW, p3H, 10, pal.panel, c3, 1.3);
        ui.hit(rightX, p3Y, rightW, p3H, () => { p.luxGate = !p.luxGate; }, 'Toggle Lux ~309 µs Design Gate');

        ctx.fillStyle = c3;
        ctx.font = '600 9.4px "JetBrains Mono", monospace';
        ctx.fillText('3. LUX DESIGN CONTROL PLANE (~309 µs · Click)', rightX + 10, p3Y + 15);
        ctx.fillStyle = pal.muted;
        ctx.font = '7.9px "JetBrains Mono", monospace';
        ctx.fillText('W3C DTCG ↔ Figma ↔ Penpot ↔ DESIGN.md ↔ Google A2UI 1.0', rightX + 10, p3Y + 28);

        const rules = ['WCAG 2.2', 'DTCG Tok', '4px Grid', 'A2UI Safe'];
        const rw = Math.floor((rightW - 26) / 4);
        if (p3H >= 68) {
          rules.forEach((rl, ri) => {
            const rx = rightX + 10 + ri * (rw + 2);
            ui.box(ctx, rx, p3Y + 34, rw, 17, 4, pal.bg, c3, 0.95);
            ctx.fillStyle = c3;
            ctx.font = '600 7.4px "JetBrains Mono", monospace';
            ctx.fillText(rl, rx + 4, p3Y + 45);
          });
        }

        const lFootY = p3Y + p3H - 11;
        ctx.fillStyle = c3;
        ctx.font = '600 8.2px "JetBrains Mono", monospace';
        ctx.fillText(
          st.luxOn
            ? '0/50 False Blocks · 50/50 Caught · 94.3% Auto-Fixed (0 LLM)'
            : 'lux-gate OFF: 36% AI UI Design-System Violations Leak!',
          rightX + 10,
          lFootY
        );
      },

      telemetry(p) {
        const st = computeState(p);
        return [
          {
            label: 'N64 · UCB v1.0.0 (ucb-hourglass)',
            value: `${st.mol.count}/64 · +WebGPU WGSL (80/80)`,
            tone: 'cyan'
          },
          {
            label: 'Spec ⊥ Impl Mutant Crucible',
            value: st.isIsolated ? '512 / 512 Killed (100%)' : '99.5% Mutant Escape',
            tone: st.isIsolated ? 'emerald' : 'rose'
          },
          {
            label: 'Unprompted SWE-sweep',
            value: st.isUcbSweep ? '12/12 CoW Fixed (0 LLM)' : '~4.7% Token Recall',
            tone: st.isUcbSweep ? 'emerald' : 'amber'
          },
          {
            label: 'Lux ~309 µs Design Gate',
            value: st.luxOn ? '94.3% Auto-Fix (0/50 false)' : 'OFF (36% UI drift)',
            tone: st.luxOn ? 'emerald' : 'rose'
          }
        ];
      },

      checkGoal(step, p) {
        if (step === 2) {
          return p.crucibleMode === 'shared_smoke' && p.sweepMode === 'token_sweep' && !p.luxGate;
        }
        if (step === 3) {
          return p.crucibleMode === 'n64_ears' && p.sweepMode === 'ucb_cow' && Boolean(p.luxGate);
        }
        return false;
      }
    };
  });
})();
