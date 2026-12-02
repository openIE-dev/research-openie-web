/* OpenIE Interactive Tutorials Hub — Lab 20: UCB v1.2.0 Cospan Unit Linker, N=64 MDL Proof & Sub-16ms Edit-Time LSP */
(function () {
  const REG = window.OE_TUTORIALS;
  if (!REG) return;

  const COSPAN_CASES = {
    clean_cospan: {
      id: 'clean_cospan',
      short: 'Clean SI + Envelope Cospan',
      siVec: '[+1, +1, −2, 0, 0, 0, 0]',
      siUnit: 'N (kg·m·s⁻² · ISO/TS 15066 Force)',
      scaleTxt: '1 / 1 (1.000000× exact)',
      envelopeTxt: '[0.0, 6.90] N ⊆ [0.0, 140.0] N · Linear q=1 · Vest 1:1',
      defect: null,
      verdictOn: 'ADMITTED AT LINK TIME ★',
      verdictOff: 'LINKED (Clean)',
      note: 'All 5 ucb-cospan pillars verified: SI + scale + envelope + WIT + Vest'
    },
    mars_orbiter: {
      id: 'mars_orbiter',
      short: 'Mars Climate Orbiter: lbf·s → N·s',
      siVec: '[+1, +1, −1, 0, 0, 0, 0]',
      siUnit: 'Impulse (lbf·s emitter vs N·s thruster)',
      scaleTxt: '44482216152605 / 10¹³ (×4.44822 mismatch!)',
      envelopeTxt: '[0, 100] lbf·s ≠ [0, 100] N·s (4.45× under-reported Δv)',
      defect: 'Rational scale ≠ 1/1 (4.44822× lbf·s vs N·s)',
      verdictOn: 'REJECTED · Adapter ×4.44822 Synthesized',
      verdictOff: 'SILENT ORBIT LOSS (4.45× impulse drift!)',
      note: 'Caught before flight: rational scale pushout synthesizes exact ×4.44822 adapter'
    },
    ariane5_overflow: {
      id: 'ariane5_overflow',
      short: 'Ariane 5: 64-bit float → 16-bit int',
      siVec: '[+1, 0, −1, 0, 0, 0, 0]',
      siUnit: 'Velocity Bias BH (m·s⁻¹)',
      scaleTxt: '1 / 1 (SI matches, range overflows!)',
      envelopeTxt: 'f64 [-65536, +65536] ⊈ i16 [-32768, +32767] (BH=32768.4)',
      defect: 'Range envelope [-65536, 65536] ⊈ i16 [-32768, 32767]',
      verdictOn: 'REJECTED · i16 Envelope Overflow Blocked',
      verdictOff: 'OPERAND TRAP @ T+37s (i16 overflow!)',
      note: 'Caught at link time: sender interval [−65536, +65536] exceeds i16 codomain'
    },
    wit_double_free: {
      id: 'wit_double_free',
      short: 'WIT Linear Handle Double-Free',
      siVec: '[0, 0, 0, 0, 0, 0, 0]',
      siUnit: 'WIT own<resource> Linear Capability',
      scaleTxt: '1 / 1 (Multiplicity q: 1 → 2 drops!)',
      envelopeTxt: 'borrow<h> aliased across host drop(own<h>) · q = −1',
      defect: 'WIT linear handle consumed twice (use-after-free)',
      verdictOn: 'REJECTED · WIT Linear Cospan Violation',
      verdictOff: 'HOST HANDLE CORRUPTION (Double-Free!)',
      note: 'Caught at component link: 4/4 WIT linear-handle lifecycle bugs refused'
    },
    vest_smuggling: {
      id: 'vest_smuggling',
      short: 'Vest Malleable Wire Smuggling',
      siVec: '[0, 0, 0, 0, 0, 0, 0]',
      siUnit: 'Binary Wire Frame (Parser ⇄ Serializer)',
      scaleTxt: '1 / 1 (Non-bijective: 2 wires → 1 value!)',
      envelopeTxt: 'Overlong varint 0x80 0x00 + trailing slack bytes smuggled',
      defect: 'Vest roundtrip bijection broken (malleable wire)',
      verdictOn: 'REJECTED · Non-Canonical Wire Blocked',
      verdictOff: 'SIGNATURE BYPASS (Malleable Frame!)',
      note: 'Caught at wire boundary: 4/4 adversarial Vest mutations refused'
    }
  };

  /* Lean 4.36.0 twoPartMdlBits (data/basis-optimality.lean) + leave-one-out residual over 286 grammars */
  const MDL_POINTS = [
    { n: 48, bits: 29440, unspanned: 16, grammarsOk: 198, wordTag: 'u64 (incomplete)', note: '16 missing generators → AST escape blowup across 88/286 grammars' },
    { n: 56, bits: 24320, unspanned: 8, grammarsOk: 241, wordTag: 'u64 (incomplete)', note: '8 missing generators → concurrency/capability residual > 0' },
    { n: 63, bits: 19544, unspanned: 1, grammarsOk: 279, wordTag: 'u64 (leave-1-out)', note: 'Leave-one-out theorem: 1 dropped atom breaks molecules24 & 7 grammars' },
    { n: 64, bits: 17920, unspanned: 0, grammarsOk: 286, wordTag: 'Single u64 ★', note: 'Lean 4.36.0 rfl + Kani global MDL minimum (64×192 + 88×64 = 17,920 b)' },
    { n: 65, bits: 23720, unspanned: 0, grammarsOk: 286, wordTag: 'u128 spill (2×u64)', note: '65th atom spills single u64 register → +5,800-bit MDL jump (23,720 b)' },
    { n: 66, bits: 23888, unspanned: 0, grammarsOk: 286, wordTag: 'u128 spill (2×u64)', note: '66×192 + 88×128 − 48 = 23,888 bits (strictly > 17,920)' },
    { n: 67, bits: 24056, unspanned: 0, grammarsOk: 286, wordTag: 'u128 spill (2×u64)', note: '67×192 + 88×128 − 72 = 24,056 bits (redundant composite atom)' },
    { n: 68, bits: 24224, unspanned: 0, grammarsOk: 286, wordTag: 'u128 spill (2×u64)', note: '68×192 + 88×128 − 96 = 24,224 bits (mdl_n64_strictly_beats_65_to_68)' },
    { n: 72, bits: 24896, unspanned: 0, grammarsOk: 286, wordTag: 'u128 spill (2×u64)', note: '72×192 + 88×128 − 192 = 24,896 bits (+6,976 bits redundant code)' }
  ];

  const LOOP_MODES = {
    g0_1khz_clean: {
      id: 'g0_1khz_clean',
      short: 'Sub-16ms LSP + G0 1 kHz',
      lspMs: 2.4,
      wcetMs: 0.042,
      actEnergy: '9.17 nJ/act (INA3221 measured_j)',
      loopHazardous: false,
      note: '2.4 ms < 16 ms keystroke LSP · 0.042 ms ≤ 1.0 ms WCET · 0 escaped errors'
    },
    llm_in_1khz: {
      id: 'llm_in_1khz',
      short: 'Proposer Jitter in 1 kHz Loop',
      lspMs: 2.8,
      wcetMs: 38.4,
      actEnergy: '0.357 J/act (38.9M× higher!)',
      loopHazardous: true,
      note: 'R1 refuses stochastic proposer inside 1 kHz (1.0 ms) actuator loop!'
    },
    posthoc_ci: {
      id: 'posthoc_ci',
      short: 'Post-Hoc Batch CI Only',
      lspMs: 420.0,
      wcetMs: 4.6,
      actEnergy: 'Unbounded retry waste',
      loopHazardous: true,
      note: '420 ms >> 16 ms keystroke budget · defects escape editor into batch CI'
    }
  };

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
    const cospan = COSPAN_CASES[p.cospanCase] || COSPAN_CASES.clean_cospan;
    const mdl = MDL_POINTS.find((x) => x.n === Number(p.basisN)) || MDL_POINTS[3];
    const loop = LOOP_MODES[p.loopMode] || LOOP_MODES.g0_1khz_clean;
    const gateOn = Boolean(p.cospanGate);

    const cospanLeaked = Boolean(cospan.defect) && !gateOn;
    const loopLeaked = loop.loopHazardous && !gateOn;
    const mdlSuboptimal = mdl.n !== 64;
    const mdlBroken = mdl.unspanned > 0;
    const anyLeak = cospanLeaked || loopLeaked || mdlBroken;

    const optimalSealed =
      gateOn &&
      mdl.n === 64 &&
      loop.id === 'g0_1khz_clean';

    return {
      cospan,
      mdl,
      loop,
      gateOn,
      cospanLeaked,
      loopLeaked,
      mdlSuboptimal,
      mdlBroken,
      anyLeak,
      optimalSealed
    };
  }

  REG.register('lab-20-ucb-cospan-fabric-mdl', function () {
    let pulsePhase = 0;

    const params = {
      cospanCase: 'clean_cospan',
      basisN: 64,
      loopMode: 'g0_1khz_clean',
      cospanGate: true
    };

    return {
      params,
      controls: [
        {
          key: 'cospanCase',
          type: 'select',
          label: 'Mode 1 · ucb-cospan Interface Pair',
          options: [
            ['clean_cospan', 'Clean SI + Envelope Cospan (1/1 N · ADMITTED ★)'],
            ['mars_orbiter', 'Mars Climate Orbiter: lbf·s → N·s (×4.44822 Scale)'],
            ['ariane5_overflow', 'Ariane 5: 64-bit float → 16-bit signed int Overflow'],
            ['wit_double_free', 'WIT Linear Handle Double-Free (own<T> Drop ×2)'],
            ['vest_smuggling', 'Vest Malleable Wire Smuggling (Overlong Varint)']
          ]
        },
        {
          key: 'basisN',
          type: 'select',
          numeric: true,
          label: 'Mode 2 · Basis Cardinality N (Lean 4.36.0 MDL & 286 Grammars)',
          options: [
            [48, 'N = 48 (16 Unspanned · 29,440 b w/ Escape Residual)'],
            [56, 'N = 56 (8 Unspanned · 24,320 b w/ Escape Residual)'],
            [63, 'N = 63 (Leave-1-Out: 1 Unspanned · Residual > 0)'],
            [64, 'N = 64 (17,920 Bits · Lean 4.36.0 Global Optimum ★)'],
            [65, 'N = 65 (23,720 Bits · Spills Single u64 Word)'],
            [66, 'N = 66 (23,888 Bits · Superbasis Overhead)'],
            [67, 'N = 67 (24,056 Bits · Superbasis Overhead)'],
            [68, 'N = 68 (24,224 Bits · Superbasis Overhead)'],
            [72, 'N = 72 (24,896 Bits · Redundant Composite Atoms)']
          ]
        },
        {
          key: 'loopMode',
          type: 'select',
          label: 'Mode 3 · Sub-16ms LSP & R1 1 kHz Control-Loop Gate',
          options: [
            ['g0_1khz_clean', '2.4 ms Edit-Time LSP + G0 9.17 nJ/act in 1 kHz Loop ★'],
            ['llm_in_1khz', 'LLM Proposer in 1 kHz Loop (38.4 ms >> 1.0 ms WCET)'],
            ['posthoc_ci', 'Post-Hoc Batch CI Stall (420 ms >> 16 ms Edit Budget)']
          ]
        },
        {
          key: 'cospanGate',
          type: 'toggle',
          label: 'ucb-cospan + R1 Gate'
        }
      ],

      applyPreset(step, p) {
        if (step === 2) {
          p.cospanCase = 'mars_orbiter';
          p.basisN = 63;
          p.loopMode = 'llm_in_1khz';
          p.cospanGate = false;
        } else if (step === 3) {
          p.cospanCase = 'clean_cospan';
          p.basisN = 64;
          p.loopMode = 'g0_1khz_clean';
          p.cospanGate = true;
        }
      },

      step(dt) {
        pulsePhase = (pulsePhase + dt * 0.85) % 1;
      },

      draw(ctx, W, H, pal, p, ui) {
        ui.clearBg(ctx, W, H, pal);
        const st = computeState(p);

        const compact = W < 560;
        const leftBadgeTxt = compact
          ? 'UCB v1.2.0 · 286 Grammars'
          : 'UCB v1.2.0 @ 478b769 · 17 Crates · 286 Grammars';
        const lbW = ui.badge(ctx, 8, 8, leftBadgeTxt, pal.cyan, pal);

        const rightCol = st.anyLeak
          ? pal.rose
          : (st.optimalSealed ? pal.emerald : pal.amber);
        const rightRaw = st.anyLeak
          ? (st.cospanLeaked
            ? `LEAKED: ${st.cospan.short}`
            : (st.mdlBroken
              ? `RESIDUAL > 0: N=${st.mdl.n} (${st.mdl.unspanned} unspanned)`
              : `1 kHz OVERRUN: ${st.loop.wcetMs} ms > 1.0 ms`))
          : (st.optimalSealed
            ? 'SEALED · N=64 (17,920 b) · 2.4ms LSP · 9.17 nJ G0'
            : `N=${st.mdl.n} (${st.mdl.bits.toLocaleString()} b) · Lock N=64 + 1 kHz G0`);

        ctx.save();
        ctx.font = '600 9.2px "JetBrains Mono", monospace';
        const maxRightW = Math.max(90, W - lbW - 24);
        const rightTxt = fitText(ctx, rightRaw, maxRightW - 14);
        const rw = ctx.measureText(rightTxt).width + 14;
        const rx = Math.max(lbW + 14, W - rw - 8);
        if (rx + rw <= W - 4) {
          ui.box(ctx, rx, 8, rw, 20, 6, pal.panel, rightCol, 1.2);
          ctx.fillStyle = rightCol;
          ctx.fillText(rightTxt, rx + 7, 22);
        }
        ctx.restore();

        const topY = 34;
        const availH = H - topY - 8;
        const leftX = 8;
        const leftW = compact ? W - 16 : Math.floor(W * 0.49) - 10;
        const leftH = compact ? Math.floor(availH * 0.36) : availH;
        const rightX = compact ? 8 : leftX + leftW + 8;
        const rightY = compact ? topY + leftH + 5 : topY;
        const rightW = compact ? W - 16 : W - rightX - 8;
        const rightH = compact ? availH - leftH - 5 : availH;

        /* PANEL 1: Mode 1 — ucb-cospan Link-Time Interface Verifier */
        const c1 = st.cospanLeaked
          ? pal.rose
          : (!st.cospan.defect ? pal.emerald : pal.cyan);
        ui.box(ctx, leftX, topY, leftW, leftH, 10, pal.panel, c1, 1.3);
        const caseOrder = ['clean_cospan', 'mars_orbiter', 'ariane5_overflow', 'wit_double_free', 'vest_smuggling'];
        ui.hit(leftX, topY, leftW, leftH, () => {
          const next = caseOrder[(caseOrder.indexOf(p.cospanCase) + 1) % caseOrder.length];
          p.cospanCase = next;
        }, 'Cycle Mode 1 ucb-cospan Interface Pair');

        ctx.fillStyle = c1;
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.fillText(fitText(ctx, '1. ucb-cospan LINK VERIFIER (Click)', leftW - 16), leftX + 8, topY + 14);

        const padW = leftW - 16;
        if (compact) {
          ctx.fillStyle = pal.ink;
          ctx.font = '600 8px "JetBrains Mono", monospace';
          ctx.fillText(fitText(ctx, st.cospan.short, padW), leftX + 8, topY + 27);
          ctx.fillStyle = pal.muted;
          ctx.font = '7.6px "JetBrains Mono", monospace';
          ctx.fillText(fitText(ctx, `SI[7]: ${st.cospan.siVec} · ${st.cospan.scaleTxt}`, padW), leftX + 8, topY + 39);
          ctx.fillText(fitText(ctx, st.cospan.envelopeTxt, padW), leftX + 8, topY + 51);
          ctx.fillStyle = c1;
          ctx.font = '600 7.9px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(ctx, st.gateOn ? st.cospan.verdictOn : st.cospan.verdictOff, padW),
            leftX + 8,
            Math.min(topY + leftH - 6, topY + 65)
          );
        } else {
          ctx.fillStyle = pal.ink;
          ctx.font = '600 8.5px "JetBrains Mono", monospace';
          ctx.fillText(fitText(ctx, st.cospan.short, padW), leftX + 8, topY + 29);

          /* Cospan diagram A -> Apex <- B */
          const diagY = topY + 38;
          const diagH = Math.max(40, Math.min(58, Math.floor(leftH * 0.19)));
          const boxW = Math.floor((padW - 24) / 3);
          const midX = leftX + 8 + boxW + 12;
          const bX = midX + boxW + 12;

          ui.box(ctx, leftX + 8, diagY, boxW, diagH, 6, pal.card, pal.cyan, 1);
          ui.box(ctx, midX, diagY, boxW, diagH, 6, pal.card, c1, 1.3);
          ui.box(ctx, bX, diagY, boxW, diagH, 6, pal.card, pal.amber, 1);

          ctx.font = '600 7.5px "JetBrains Mono", monospace';
          ctx.fillStyle = pal.cyan;
          ctx.fillText(fitText(ctx, 'Port A', boxW - 8), leftX + 12, diagY + 13);
          ctx.fillStyle = c1;
          ctx.fillText(fitText(ctx, st.gateOn ? 'Apex Gate' : 'Gate OFF', boxW - 8), midX + 4, diagY + 13);
          ctx.fillStyle = pal.amber;
          ctx.fillText(fitText(ctx, 'Port B', boxW - 8), bX + 4, diagY + 13);

          ctx.font = '7.2px "JetBrains Mono", monospace';
          ctx.fillStyle = pal.muted;
          ctx.fillText(fitText(ctx, 'Emit/Own', boxW - 8), leftX + 12, diagY + 27);
          ctx.fillStyle = c1;
          ctx.fillText(fitText(ctx, st.cospan.defect ? (st.gateOn ? 'BLOCK' : 'LEAK!') : 'ADMIT', boxW - 8), midX + 4, diagY + 27);
          ctx.fillStyle = pal.muted;
          ctx.fillText(fitText(ctx, 'Recv/Drop', boxW - 8), bX + 4, diagY + 27);

          ui.arrow(ctx, leftX + 8 + boxW, diagY + Math.floor(diagH / 2), midX, diagY + Math.floor(diagH / 2), pal.cyan, 1.4);
          ui.arrow(ctx, bX, diagY + Math.floor(diagH / 2), midX + boxW, diagY + Math.floor(diagH / 2), pal.amber, 1.4);

          const infoStart = diagY + diagH + 14;
          const rows = [
            ['7-Base SI [L,M,T,I,Θ,N,J]', st.cospan.siVec, pal.cyan],
            ['Physical / Wire Domain', st.cospan.siUnit, pal.ink],
            ['Rational Scale Factor', st.cospan.scaleTxt, st.cospan.id === 'mars_orbiter' ? pal.rose : pal.emerald],
            ['Envelope & Linearity', st.cospan.envelopeTxt, st.cospan.defect && st.cospan.id !== 'mars_orbiter' ? pal.rose : pal.emerald]
          ];
          const rStep = Math.max(26, Math.floor((leftH - (infoStart - topY) - 34) / rows.length));
          rows.forEach(([k, v, col], idx) => {
            const ry = infoStart + idx * rStep;
            if (ry + 18 > topY + leftH - 24) return;
            ctx.fillStyle = pal.muted;
            ctx.font = '7.3px "JetBrains Mono", monospace';
            ctx.fillText(fitText(ctx, k, padW), leftX + 8, ry);
            ctx.fillStyle = col;
            ctx.font = '600 7.8px "JetBrains Mono", monospace';
            ctx.fillText(fitText(ctx, v, padW), leftX + 8, ry + 11);
          });

          ctx.fillStyle = c1;
          ctx.font = '600 8.1px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(ctx, st.gateOn ? st.cospan.verdictOn : st.cospan.verdictOff, padW),
            leftX + 8,
            topY + leftH - 18
          );
          ctx.fillStyle = pal.muted;
          ctx.font = '7.4px "JetBrains Mono", monospace';
          ctx.fillText(fitText(ctx, st.cospan.note, padW), leftX + 8, topY + leftH - 6);
        }

        /* PANEL 2 (Top-Right): Mode 2 — Lean 4.36.0 N=64 MDL Curve & 286-Grammar Projection */
        const p2H = Math.floor(rightH * 0.52);
        const c2 = st.mdl.n === 64 ? pal.emerald : (st.mdl.unspanned > 0 ? pal.rose : pal.amber);
        ui.box(ctx, rightX, rightY, rightW, p2H, 10, pal.panel, c2, 1.3);

        ctx.fillStyle = c2;
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.fillText(fitText(ctx, '2. LEAN 4.36 N=64 MDL & 286 GRAMMARS (Click)', rightW - 16), rightX + 8, rightY + 14);

        const chartX = rightX + 12;
        const chartW = Math.max(80, rightW - 24);
        const chartTop = rightY + 22;
        const chartH = Math.max(30, p2H - 52);
        const minBits = 16500;
        const maxBits = 30500;

        /* Clickable N columns along the MDL curve */
        const colW = chartW / MDL_POINTS.length;
        const pts = MDL_POINTS.map((pt, idx) => {
          const cx = chartX + (idx + 0.5) * colW;
          const norm = (pt.bits - minBits) / (maxBits - minBits);
          const cy = chartTop + chartH - Math.max(4, Math.min(chartH - 4, norm * (chartH - 10)));
          ui.hit(chartX + idx * colW, chartTop - 2, colW, chartH + 14, () => {
            p.basisN = pt.n;
          }, `Select Basis Cardinality N = ${pt.n}`);
          return { ...pt, cx, cy };
        });

        ctx.save();
        ctx.strokeStyle = pal.cyan;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        pts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.cx, pt.cy);
          else ctx.lineTo(pt.cx, pt.cy);
        });
        ctx.stroke();

        pts.forEach((pt) => {
          const isSel = pt.n === st.mdl.n;
          const dotCol = pt.n === 64 ? pal.emerald : (pt.unspanned > 0 ? pal.rose : pal.amber);
          ctx.beginPath();
          ctx.arc(pt.cx, pt.cy, isSel ? 5.2 : 3.2, 0, Math.PI * 2);
          ctx.fillStyle = dotCol;
          ctx.fill();
          if (isSel) {
            ctx.strokeStyle = pal.ink;
            ctx.lineWidth = 1.3;
            ctx.stroke();
          }
          ctx.fillStyle = isSel ? dotCol : pal.muted;
          ctx.font = isSel ? '600 7.4px "JetBrains Mono", monospace' : '7px "JetBrains Mono", monospace';
          const lbl = String(pt.n);
          const lw = ctx.measureText(lbl).width;
          ctx.fillText(lbl, pt.cx - lw / 2, chartTop + chartH + 10);
        });
        ctx.restore();

        ctx.fillStyle = c2;
        ctx.font = '600 7.7px "JetBrains Mono", monospace';
        const mdlLine = `N=${st.mdl.n}: ${st.mdl.bits.toLocaleString()} bits · ${st.mdl.grammarsOk}/286 grammars · unspanned=${st.mdl.unspanned}`;
        ctx.fillText(fitText(ctx, mdlLine, rightW - 16), rightX + 8, rightY + p2H - 15);
        ctx.fillStyle = pal.muted;
        ctx.font = '7.2px "JetBrains Mono", monospace';
        ctx.fillText(fitText(ctx, st.mdl.note, rightW - 16), rightX + 8, rightY + p2H - 4);

        /* PANEL 3 (Bottom-Right): Mode 3 — Sub-16ms Edit-Time LSP & R1 1 kHz WCET Gate */
        const p3Y = rightY + p2H + 5;
        const p3H = rightH - p2H - 5;
        const c3 = st.loopLeaked
          ? pal.rose
          : (st.loop.id === 'g0_1khz_clean' ? pal.emerald : pal.cyan);
        ui.box(ctx, rightX, p3Y, rightW, p3H, 10, pal.panel, c3, 1.3);
        const loopOrder = ['g0_1khz_clean', 'llm_in_1khz', 'posthoc_ci'];
        ui.hit(rightX, p3Y, rightW, p3H, () => {
          const next = loopOrder[(loopOrder.indexOf(p.loopMode) + 1) % loopOrder.length];
          p.loopMode = next;
        }, 'Cycle Mode 3 Sub-16ms LSP & R1 1 kHz Loop Mode');

        ctx.fillStyle = c3;
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.fillText(fitText(ctx, '3. SUB-16ms LSP & R1 1 kHz WCET (Click)', rightW - 16), rightX + 8, p3Y + 14);

        const barTrackW = Math.max(70, rightW - 18);
        const b1Y = p3Y + 23;
        const bStep = Math.max(20, Math.floor((p3H - 36) / 2));

        /* Bar A: Keystroke Edit-Time LSP vs 16.0 ms frame budget */
        const lspFrac = Math.min(1, st.loop.lspMs / 16.0);
        const lspOk = st.loop.lspMs <= 16.0;
        ctx.fillStyle = pal.ink;
        ctx.font = '7.5px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, `Edit-Time LSP: ${st.loop.lspMs.toFixed(1)} ms / 16.0 ms frame`, barTrackW),
          rightX + 8,
          b1Y + 6
        );
        ui.box(ctx, rightX + 8, b1Y + 9, barTrackW, 7, 3, pal.bg, pal.faint, 0.8);
        ctx.fillStyle = lspOk ? pal.emerald : pal.rose;
        const animLsp = lspOk ? Math.max(6, (barTrackW - 2) * lspFrac) : (barTrackW - 2);
        ctx.fillRect(rightX + 9, b1Y + 10, animLsp, 5);

        /* Bar B: Physical-AI 1 kHz (1.00 ms) R1 Control-Loop WCET */
        const b2Y = b1Y + bStep;
        const wcetOk = st.loop.wcetMs <= 1.0;
        const wcetFrac = wcetOk ? Math.max(0.06, st.loop.wcetMs / 1.0) : 1.0;
        const wcetLabel = wcetOk
          ? `1 kHz R1 Loop: ${st.loop.wcetMs.toFixed(3)} ms ≤ 1.0 ms · 9.17 nJ/act`
          : (st.gateOn
            ? `1 kHz R1 Gate: ${st.loop.wcetMs.toFixed(1)} ms REFUSED (> 1.0 ms WCET)`
            : `1 kHz OVERRUN: ${st.loop.wcetMs.toFixed(1)} ms >> 1.0 ms DEADLINE!`);
        if (b2Y + 16 <= p3Y + p3H - 12) {
          ctx.fillStyle = pal.ink;
          ctx.font = '7.5px "JetBrains Mono", monospace';
          ctx.fillText(fitText(ctx, wcetLabel, barTrackW), rightX + 8, b2Y + 6);
          ui.box(ctx, rightX + 8, b2Y + 9, barTrackW, 7, 3, pal.bg, pal.faint, 0.8);
          ctx.fillStyle = wcetOk ? pal.emerald : (st.gateOn ? pal.cyan : pal.rose);
          const pulseW = wcetOk
            ? Math.max(8, (barTrackW - 2) * wcetFrac)
            : (st.gateOn ? Math.floor((barTrackW - 2) * 0.18) : (barTrackW - 2) * (0.65 + 0.35 * pulsePhase));
          ctx.fillRect(rightX + 9, b2Y + 10, Math.min(barTrackW - 2, pulseW), 5);
        }

        ctx.fillStyle = c3;
        ctx.font = '600 7.5px "JetBrains Mono", monospace';
        ctx.fillText(fitText(ctx, st.loop.note, rightW - 16), rightX + 8, p3Y + p3H - 4);
      },

      telemetry(p) {
        const st = computeState(p);
        return [
          {
            label: 'ucb-cospan Link Verifier',
            value: st.cospan.defect
              ? (st.gateOn ? 'Blocked @ Link (0 Escape)' : 'LEAKED Interface Fault!')
              : 'Admitted (SI 7-Vec + Env)',
            tone: st.cospanLeaked ? 'rose' : (!st.cospan.defect ? 'emerald' : 'cyan')
          },
          {
            label: 'Lean 4.36 MDL & 286 Grammars',
            value: `N=${st.mdl.n} · ${st.mdl.bits.toLocaleString()} b · ${st.mdl.grammarsOk}/286`,
            tone: st.mdl.n === 64 ? 'emerald' : (st.mdl.unspanned > 0 ? 'rose' : 'amber')
          },
          {
            label: 'Edit-Time LSP Budget (<16 ms)',
            value: `${st.loop.lspMs.toFixed(1)} ms (${st.loop.lspMs <= 16 ? '0 Escaped' : 'Frame Stall!'})`,
            tone: st.loop.lspMs <= 16 ? 'emerald' : 'rose'
          },
          {
            label: 'R1 1 kHz WCET & INA3221 G0',
            value: st.loop.wcetMs <= 1.0
              ? '0.042 ms · 9.17 nJ/act ★'
              : (st.gateOn ? 'Proposer Refused in 1 kHz' : '38.4 ms WCET Overrun!'),
            tone: st.loop.wcetMs <= 1.0 ? 'emerald' : (st.gateOn ? 'cyan' : 'rose')
          }
        ];
      },

      checkGoal(step, p) {
        if (step === 2) {
          return (
            !p.cospanGate &&
            (p.cospanCase !== 'clean_cospan' || Number(p.basisN) !== 64 || p.loopMode !== 'g0_1khz_clean')
          );
        }
        if (step === 3) {
          return (
            Boolean(p.cospanGate) &&
            Number(p.basisN) === 64 &&
            p.loopMode === 'g0_1khz_clean'
          );
        }
        return false;
      }
    };
  });

  if (
    window.openieTutorials &&
    typeof window.openieTutorials.openLab === 'function' &&
    new URLSearchParams(window.location.search).get('lab') === 'lab-20-ucb-cospan-fabric-mdl'
  ) {
    window.openieTutorials.openLab(
      'lab-20-ucb-cospan-fabric-mdl',
      Number(new URLSearchParams(window.location.search).get('step')) || 1
    );
  }
})();
