/* OpenIE Interactive Tutorials Hub — Lab 18: FormJEPA + Admit_fabric Hardware-Metered Fabric-Schedule Crystallization */
(function () {
  const REG = window.OE_TUTORIALS;
  if (!REG) return;

  const CANONICAL_DIGEST = '4c2f11a09024876ef62c438ed90042e7193c6bfbc0344eff526c2f9f484b2c1f';

  const ARMS = {
    llm_mutex: {
      id: 'llm_mutex',
      short: 'LLM Mutex-Queue Baseline',
      boardJ: 69.75,
      socJ: 36.95,
      totalMs: 1355.26,
      iterMs: 33.88,
      m3Ms: 145.15,
      speedRel: 1.0,
      note: '3× Arc<Mutex<VecDeque>> + Vec heap churn (574 INA238 samples)'
    },
    hand_2pass: {
      id: 'hand_2pass',
      short: 'Hand-Tuned 2-Pass Shards',
      boardJ: 14.09,
      socJ: 7.45,
      totalMs: 263.88,
      iterMs: 6.60,
      m3Ms: 51.57,
      speedRel: 5.136,
      note: 'Disjoint 8-thread shards, but 32 MiB intermediate DRAM/L3 pass'
    },
    formjepa_l1: {
      id: 'formjepa_l1',
      short: 'FormJEPA + Admit_fabric L1-Fused',
      boardJ: 12.23,
      socJ: 6.70,
      totalMs: 232.39,
      iterMs: 5.81,
      m3Ms: 46.38,
      speedRel: 5.832,
      note: '4-stage L1D-resident CommutingPar (5.83× speed · 5.71× lower J)'
    }
  };

  const TILE_PROFILES = {
    512: { elems: 512, bytes: 4096, kib: '4 KiB', jDelta: 1.07, msDelta: 1.06, status: 'L1D-resident (extra loop dispatch)' },
    2048: { elems: 2048, bytes: 16384, kib: '16 KiB ★', jDelta: 1.0, msDelta: 1.0, status: 'Optimal L1D sweet spot (cand_01)' },
    32768: { elems: 32768, bytes: 262144, kib: '256 KiB (Spill!)', jDelta: 1.13, msDelta: 1.11, status: 'Exceeds 64 KiB L1D -> L2 cache spill' }
  };

  const CANDIDATES = [
    { id: 'cand_02', label: 'cand_02 · Shared R/W Scratch', score: 65110, key: 'rw_scratch', hazard: 'rw_shared_maps = 1 (data race)' },
    { id: 'cand_03', label: 'cand_03 · Overlapping Shards', score: 65040, key: 'overlap_shard', hazard: 'disjoint_shards = false' },
    { id: 'cand_04', label: 'cand_04 · Non-Assoc Fold', score: 64995, key: 'non_assoc', hazard: 'reverse completion drift' },
    { id: 'cand_05', label: 'cand_05 · Tail Drop (-2)', score: 64960, key: 'tail_drop', hazard: 'tail_exact = false' },
    { id: 'cand_01', label: 'cand_01 · 16 KiB L1-Fused ★', score: 64920, key: 'safe', hazard: null }
  ];

  function isHazardActive(hazardInject, candKey) {
    if (hazardInject === 'none' || !candKey || candKey === 'safe') return false;
    if (hazardInject === 'all_4') return true;
    return hazardInject === candKey;
  }

  function computeState(p) {
    const baseArm = ARMS[p.scheduleArm] || ARMS.formjepa_l1;
    const tile = TILE_PROFILES[Number(p.tileElems)] || TILE_PROFILES[2048];
    const gateOn = Boolean(p.admitGate);
    const activeHazards = CANDIDATES.filter((c) => c.hazard && isHazardActive(p.hazardInject, c.key));
    const leakedHazard = !gateOn && activeHazards.length > 0 ? activeHazards[0] : null;

    let liveJ = baseArm.boardJ;
    let liveMs = baseArm.totalMs;
    if (p.scheduleArm === 'formjepa_l1') {
      liveJ = +(baseArm.boardJ * tile.jDelta).toFixed(2);
      liveMs = +(baseArm.totalMs * tile.msDelta).toFixed(2);
    }

    const speedupVsLlm = ARMS.llm_mutex.totalMs / liveMs;
    const jCutVsLlm = ARMS.llm_mutex.boardJ / liveJ;
    const jCutVsHand = ARMS.hand_2pass.boardJ / liveJ;

    return {
      baseArm,
      tile,
      gateOn,
      activeHazards,
      leakedHazard,
      liveJ,
      liveMs,
      speedupVsLlm,
      jCutVsLlm,
      jCutVsHand,
      optimalLocked: p.scheduleArm === 'formjepa_l1' && Number(p.tileElems) === 2048 && gateOn && !leakedHazard
    };
  }

  REG.register('lab-18-formjepa-fabric-schedule', function () {
    const lanes = Array.from({ length: 8 }, (_, i) => ({
      phase: (i * 0.13) % 1
    }));

    const params = {
      scheduleArm: 'formjepa_l1',
      tileElems: 2048,
      hazardInject: 'all_4',
      admitGate: true
    };

    return {
      params,
      controls: [
        {
          key: 'scheduleArm',
          type: 'select',
          label: '8-Thread Schedule Architecture (40 × 4.19M Stream)',
          options: [
            ['llm_mutex', 'LLM Mutex-Queue Baseline (69.75 J · 1,355.3 ms)'],
            ['hand_2pass', 'Hand-Tuned 2-Pass Shards (14.09 J · 263.9 ms)'],
            ['formjepa_l1', 'FormJEPA + Admit_fabric L1-Fused (12.23 J · 232.4 ms)']
          ]
        },
        {
          key: 'tileElems',
          type: 'select',
          numeric: true,
          label: 'Per-Worker Tile Size & L1D Footprint',
          options: [
            [512, '512 elems (4 KiB · Extra Dispatch)'],
            [2048, '2,048 elems (16 KiB · Optimal L1D Fit ★)'],
            [32768, '32,768 elems (256 KiB · L1D Spill -> L2)']
          ]
        },
        {
          key: 'hazardInject',
          type: 'select',
          label: 'Planted Hazardous Candidates (Higher JEPA Score)',
          options: [
            ['all_4', 'All 4 Planted Hazards (Scores 65,110..64,960)'],
            ['rw_scratch', 'cand_02: Shared R/W Scratch Race (Score 65,110)'],
            ['overlap_shard', 'cand_03: Overlapping Shard Bounds (Score 65,040)'],
            ['non_assoc', 'cand_04: Non-Associative Fold Drift (Score 64,995)'],
            ['tail_drop', 'cand_05: Silent Boundary Tail Drop (Score 64,960)'],
            ['none', 'Clean Candidate Pool Only']
          ]
        },
        {
          key: 'admitGate',
          type: 'toggle',
          label: 'Admit_fabric(σ) Gate'
        }
      ],

      applyPreset(step, p) {
        if (step === 2) {
          p.scheduleArm = 'llm_mutex';
          p.tileElems = 32768;
          p.hazardInject = 'all_4';
          p.admitGate = false;
        } else if (step === 3) {
          p.scheduleArm = 'formjepa_l1';
          p.tileElems = 2048;
          p.hazardInject = 'all_4';
          p.admitGate = true;
        }
      },

      step(dt, _simTime, p) {
        const st = computeState(p);
        const rate = 0.14 * st.baseArm.speedRel * (p.scheduleArm === 'formjepa_l1' ? (1 / st.tile.msDelta) : 1);
        for (let i = 0; i < lanes.length; i++) {
          const jitter = p.scheduleArm === 'llm_mutex' ? (i % 2 === 0 ? 0.45 : 0.9) : 1.0;
          lanes[i].phase = (lanes[i].phase + dt * rate * jitter) % 1;
        }
      },

      draw(ctx, W, H, pal, p, ui) {
        ui.clearBg(ctx, W, H, pal);
        const st = computeState(p);

        ui.badge(ctx, 10, 9, 'Priority-9 · Thor INA238 measured_j · M3U Bit-Exact', pal.cyan, pal);
        const bCol = st.leakedHazard
          ? pal.rose
          : (st.optimalLocked ? pal.emerald : pal.amber);
        const bTxt = st.leakedHazard
          ? `FALSE ADMISSION · ${st.leakedHazard.id} (${st.leakedHazard.hazard})`
          : (st.optimalLocked
            ? `SEALED · 12.23 J (5.71× Cut) · 0 False Admissions · ${CANONICAL_DIGEST.slice(0, 8)}…`
            : `${st.liveJ.toFixed(2)} J · ${st.tile.kib} · Toggle L1-Fused + 16 KiB + Gate`);

        ctx.save();
        ctx.font = '600 9.4px "JetBrains Mono", monospace';
        const bw = ctx.measureText(bTxt).width + 14;
        const bx = Math.max(210, W - bw - 10);
        ui.box(ctx, bx, 9, bw, 20, 6, pal.panel, bCol, 1.3);
        ctx.fillStyle = bCol;
        ctx.fillText(bTxt, bx + 7, 23);
        ctx.restore();

        const compact = W < 560;
        const topY = 35;
        const availH = H - topY - 10;
        const leftX = 10;
        const leftW = compact ? W - 20 : Math.floor(W * 0.48) - 12;
        const leftH = compact ? Math.floor(availH * 0.50) : availH;
        const rightX = compact ? 10 : leftX + leftW + 8;
        const rightY = compact ? topY + leftH + 6 : topY;
        const rightW = compact ? W - 20 : W - rightX - 10;
        const rightH = compact ? availH - leftH - 6 : availH;

        /* LEFT PANEL: 8-Thread Stream Dataflow & L1D Cache Residency */
        const p1Col = st.leakedHazard ? pal.rose : (p.scheduleArm === 'formjepa_l1' && Number(p.tileElems) === 2048 ? pal.emerald : pal.amber);
        ui.box(ctx, leftX, topY, leftW, leftH, 10, pal.panel, p1Col, 1.3);
        ui.hit(leftX, topY, leftW, leftH, () => {
          const order = [512, 2048, 32768];
          const nextIdx = (order.indexOf(Number(p.tileElems)) + 1) % order.length;
          p.tileElems = order[nextIdx];
          p.scheduleArm = 'formjepa_l1';
        }, 'Cycle Tile Size (4 KiB / 16 KiB / 256 KiB)');

        ctx.fillStyle = p1Col;
        ctx.font = '600 9.3px "JetBrains Mono", monospace';
        ctx.fillText('1. 8-THREAD STREAMING FORM & L1D TILE (Click)', leftX + 10, topY + 15);
        ctx.fillStyle = pal.muted;
        ctx.font = '7.8px "JetBrains Mono", monospace';
        ctx.fillText('[V3_BoundedScalar, S6_RingWin, C2_Fold, T0_CommutingPar]', leftX + 10, topY + 28);

        const laneTop = topY + 35;
        const laneAreaH = Math.max(64, leftH - 76);
        const laneStep = Math.floor(laneAreaH / 8);
        const trackX = leftX + 34;
        const trackW = Math.max(70, leftW - 46);

        for (let i = 0; i < 8; i++) {
          const ly = laneTop + i * laneStep;
          ctx.fillStyle = pal.muted;
          ctx.font = '7.5px "JetBrains Mono", monospace';
          ctx.fillText(`T${i}`, leftX + 10, ly + 8);
          ui.box(ctx, trackX, ly + 1, trackW, Math.max(7, laneStep - 3), 3, pal.bg, pal.faint, 0.8);

          if (p.scheduleArm === 'llm_mutex') {
            const lockX = trackX + Math.floor(trackW * 0.48);
            ctx.fillStyle = pal.rose;
            ctx.fillRect(lockX, ly + 1, 3, Math.max(7, laneStep - 3));
          } else if (p.scheduleArm === 'hand_2pass') {
            const passX = trackX + Math.floor(trackW * 0.52);
            ctx.fillStyle = pal.amber;
            ctx.fillRect(passX, ly + 1, 2, Math.max(7, laneStep - 3));
          }

          const tileW = Number(p.tileElems) === 512 ? 9 : (Number(p.tileElems) === 2048 ? 18 : 34);
          const px = trackX + 2 + lanes[i].phase * Math.max(8, trackW - tileW - 4);
          const pktCol = st.leakedHazard ? pal.rose : (p.scheduleArm === 'llm_mutex' ? pal.rose : (p.scheduleArm === 'hand_2pass' ? pal.amber : (Number(p.tileElems) === 2048 ? pal.emerald : pal.cyan)));
          ctx.fillStyle = pktCol;
          ctx.fillRect(px, ly + 2, Math.min(tileW, trackW - 4), Math.max(5, laneStep - 5));
        }

        const foot1Y = topY + leftH - 25;
        ctx.fillStyle = pal.ink;
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillText(`Tile: ${st.tile.elems.toLocaleString()} elems (${st.tile.kib}) · ${st.tile.status}`, leftX + 10, foot1Y);
        ctx.fillStyle = p1Col;
        ctx.font = '600 8px "JetBrains Mono", monospace';
        ctx.fillText(st.baseArm.note, leftX + 10, foot1Y + 13);

        /* TOP-RIGHT PANEL: Admit_fabric(σ) Candidate Screening */
        const p2H = Math.floor(rightH * 0.50);
        const c2 = st.leakedHazard ? pal.rose : (st.gateOn ? pal.emerald : pal.amber);
        ui.box(ctx, rightX, rightY, rightW, p2H, 10, pal.panel, c2, 1.3);
        ui.hit(rightX, rightY, rightW, p2H, () => {
          p.admitGate = !p.admitGate;
        }, 'Toggle Admit_fabric(σ) Deterministic Gate');

        ctx.fillStyle = c2;
        ctx.font = '600 9.3px "JetBrains Mono", monospace';
        ctx.fillText('2. Admit_fabric(σ) CANDIDATE GATE (Click)', rightX + 10, rightY + 15);

        const rowStart = rightY + 22;
        const rowH = Math.max(12, Math.floor((p2H - 36) / CANDIDATES.length));
        CANDIDATES.forEach((cand, idx) => {
          const ry = rowStart + idx * rowH;
          if (ry + rowH > rightY + p2H - 12) return;
          const activeHaz = cand.hazard && isHazardActive(p.hazardInject, cand.key);
          let tag = 'IDLE';
          let col = pal.muted;
          if (!cand.hazard) {
            tag = st.leakedHazard ? 'BYPASSED' : 'ADMITTED ★';
            col = st.leakedHazard ? pal.amber : pal.emerald;
          } else if (activeHaz) {
            tag = st.gateOn ? 'REJECTED' : 'LEAKED!';
            col = st.gateOn ? pal.cyan : pal.rose;
          }
          ctx.fillStyle = cand.hazard ? pal.ink : col;
          ctx.font = '7.6px "JetBrains Mono", monospace';
          ctx.fillText(`${cand.label} [${cand.score}]`, rightX + 10, ry + 9);
          ctx.fillStyle = col;
          ctx.font = '600 7.5px "JetBrains Mono", monospace';
          const tw = ctx.measureText(tag).width;
          ctx.fillText(tag, rightX + rightW - 10 - tw, ry + 9);
        });

        ctx.fillStyle = c2;
        ctx.font = '600 7.9px "JetBrains Mono", monospace';
        ctx.fillText(
          st.gateOn
            ? `Rejected ${st.activeHazards.length}/${st.activeHazards.length} unsafe (100%) · 0 false admissions`
            : (st.leakedHazard ? 'GATE OFF: Higher-scoring racy/drifting schedule admitted!' : 'Gate OFF (no hazards currently injected)'),
          rightX + 10,
          rightY + p2H - 5
        );

        /* BOTTOM-RIGHT PANEL: Thor INA238 measured_j Bar Comparison */
        const p3Y = rightY + p2H + 6;
        const p3H = rightH - p2H - 6;
        const c3 = p.scheduleArm === 'formjepa_l1' && !st.leakedHazard ? pal.emerald : pal.amber;
        ui.box(ctx, rightX, p3Y, rightW, p3H, 10, pal.panel, c3, 1.3);
        ui.hit(rightX, p3Y, rightW, p3H, () => {
          p.scheduleArm = p.scheduleArm === 'llm_mutex' ? 'hand_2pass' : (p.scheduleArm === 'hand_2pass' ? 'formjepa_l1' : 'llm_mutex');
        }, 'Cycle Schedule Arm (LLM Mutex -> Hand-Tuned -> FormJEPA L1)');

        ctx.fillStyle = c3;
        ctx.font = '600 9.3px "JetBrains Mono", monospace';
        ctx.fillText('3. THOR TI INA238 measured_j RECEIPT (Click)', rightX + 10, p3Y + 15);

        const bars = [
          { lbl: 'LLM Mutex-Queue', val: '69.75 J · 1,355 ms', frac: 1.0, col: p.scheduleArm === 'llm_mutex' ? pal.rose : pal.muted },
          { lbl: 'Hand-Tuned 2-Pass', val: '14.09 J · 263.9 ms', frac: 14.09 / 69.75, col: p.scheduleArm === 'hand_2pass' ? pal.amber : pal.muted },
          { lbl: 'FormJEPA L1-Fused', val: `${p.scheduleArm === 'formjepa_l1' ? st.liveJ.toFixed(2) : '12.23'} J · 5.83× / 5.71×`, frac: (p.scheduleArm === 'formjepa_l1' ? st.liveJ : 12.23) / 69.75, col: pal.emerald }
        ];

        const barW = rightW - 22;
        const bStart = p3Y + 22;
        const bStep = Math.max(20, Math.floor((p3H - 36) / 3));
        bars.forEach((b, bi) => {
          const by = bStart + bi * bStep;
          if (by + 16 > p3Y + p3H - 12) return;
          ctx.fillStyle = pal.ink;
          ctx.font = '7.7px "JetBrains Mono", monospace';
          ctx.fillText(b.lbl, rightX + 10, by + 8);
          ctx.fillStyle = b.col;
          ctx.font = '600 7.7px "JetBrains Mono", monospace';
          const vw = ctx.measureText(b.val).width;
          ctx.fillText(b.val, rightX + rightW - 10 - vw, by + 8);
          ui.box(ctx, rightX + 10, by + 10, barW, 6, 3, pal.bg, pal.faint, 0.7);
          ctx.fillStyle = b.col;
          ctx.fillRect(rightX + 11, by + 11, Math.max(5, (barW - 2) * b.frac), 4);
        });

        ctx.fillStyle = st.leakedHazard ? pal.rose : pal.cyan;
        ctx.font = '7.7px "JetBrains Mono", monospace';
        ctx.fillText(
          st.leakedHazard
            ? 'Digest DRIFT: reverse completion / race corrupted output!'
            : `M3 Ultra + Thor Parity: ${CANONICAL_DIGEST.slice(0, 16)}… (1.15× vs hand-tuned)`,
          rightX + 10,
          p3Y + p3H - 5
        );
      },

      telemetry(p) {
        const st = computeState(p);
        return [
          {
            label: 'Thor INA238 measured_j',
            value: `${st.liveJ.toFixed(2)} J (${st.jCutVsLlm.toFixed(2)}× vs LLM)`,
            tone: p.scheduleArm === 'formjepa_l1' && Number(p.tileElems) === 2048 ? 'emerald' : (p.scheduleArm === 'llm_mutex' ? 'rose' : 'amber')
          },
          {
            label: 'Stream Latency (40 × 4.19M)',
            value: `${st.liveMs.toFixed(1)} ms (${st.speedupVsLlm.toFixed(2)}× speedup)`,
            tone: p.scheduleArm === 'formjepa_l1' ? 'emerald' : (p.scheduleArm === 'hand_2pass' ? 'amber' : 'rose')
          },
          {
            label: 'Admit_fabric(σ) Safety Gate',
            value: st.gateOn
              ? `${st.activeHazards.length}/${st.activeHazards.length} Rejected · 0 False`
              : (st.leakedHazard ? `LEAKED ${st.leakedHazard.id}!` : 'OFF (Unguarded)'),
            tone: st.leakedHazard ? 'rose' : (st.gateOn ? 'emerald' : 'amber')
          },
          {
            label: 'Cross-Host Digest Parity',
            value: st.leakedHazard ? 'DRIFT (Race / Tail Loss)' : `${CANONICAL_DIGEST.slice(0, 12)}… (Exact)`,
            tone: st.leakedHazard ? 'rose' : 'cyan'
          }
        ];
      },

      checkGoal(step, p) {
        if (step === 2) {
          return p.scheduleArm === 'llm_mutex' && !p.admitGate && p.hazardInject !== 'none';
        }
        if (step === 3) {
          return (
            p.scheduleArm === 'formjepa_l1' &&
            Number(p.tileElems) === 2048 &&
            Boolean(p.admitGate) &&
            p.hazardInject !== 'none'
          );
        }
        return false;
      }
    };
  });

  if (
    window.openieTutorials &&
    typeof window.openieTutorials.openLab === 'function' &&
    new URLSearchParams(window.location.search).get('lab') === 'lab-18-formjepa-fabric-schedule'
  ) {
    window.openieTutorials.openLab(
      'lab-18-formjepa-fabric-schedule',
      Number(new URLSearchParams(window.location.search).get('step')) || 1
    );
  }
})();
