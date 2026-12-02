/* OpenIE Interactive Tutorials Hub — Lab 19: Six-Tier Formulaic Mastery & Physical-AI Code + Simulation Dreaming (Kit #21 @ 652b5b6) */
(function () {
  const REG = window.OE_TUTORIALS;
  if (!REG) return;

  const Q32_DIGEST = 'd8dd7d3813f887d4';
  const THOR_RECEIPT_B3 = '751f39c1a73c21d1';

  const TIERS = {
    tier1_llm: {
      id: 'tier1_llm',
      num: 1,
      short: 'Tier 1 · LLM Token Rollout',
      bytes: '5.03 GB',
      rps: 0.72,
      rpj: 0.008353,
      driftPct: 42.0,
      safeSolved: 0,
      safeTotal: 16,
      collisions: 11,
      note: 'Qwen3-8B CUDA · 119.71 J/rollout · flat UTF-8 token guessing'
    },
    tier2_world_model: {
      id: 'tier2_world_model',
      num: 2,
      short: 'Tier 2 · Neural World Model',
      bytes: '278.5 KB',
      rps: 204.16,
      rpj: 7.5925,
      driftPct: 38.806,
      safeSolved: 0,
      safeTotal: 32,
      collisions: 24,
      note: 'Still not a formula · 1-step MSE 0.0103 hides 38.81% 200-step drift'
    },
    tier4_compute: {
      id: 'tier4_compute',
      num: 4,
      short: 'Tier 3/4 · 374 B Formula + Q32.32',
      bytes: '374 B',
      rps: 18145.54,
      rpj: 640.1491,
      driftPct: 0.189,
      safeSolved: 0,
      safeTotal: 32,
      collisions: 19,
      note: '205× lower drift + bit-exact Q32.32, but 1 fixed PD law clips obstacle'
    },
    tier5_searchable: {
      id: 'tier5_searchable',
      num: 5,
      short: 'Tier 5 · Searchable World Dreamer',
      bytes: '4.47 KB',
      rps: 36731.77,
      rpj: 1311.7932,
      driftPct: 0.189,
      safeSolved: 32,
      safeTotal: 32,
      collisions: 0,
      note: '172.77× worlds/J vs World Model · CBF prunes 307,200/409,600 @ tick 38.9'
    },
    tier6_lut: {
      id: 'tier6_lut',
      num: 6,
      short: 'Tier 6 · Crystallized O(1) LUT ★',
      bytes: '256.0 KB',
      rps: 12730602.94,
      rpj: 431345.5815,
      driftPct: 0.189,
      safeSolved: 32,
      safeTotal: 32,
      collisions: 0,
      note: '65,536 cells · 0.982 ns & 28.98 nJ VIN/query · 5.16×10^7× vs LLM'
    }
  };

  const SCENARIOS = {
    1: { id: 1, label: 'Scenario #01 · Outer-Annulus Reach', start: [0.18, -0.35], goal: [1.12, 0.34], swirlSign: 1 },
    9: { id: 9, label: 'Scenario #09 · High-Shoulder Bypass', start: [0.10, -0.22], goal: [1.24, 0.18], swirlSign: 1 },
    17: { id: 17, label: 'Scenario #17 · Lower-Elbow Sweep', start: [0.95, 0.42], goal: [0.14, -0.28], swirlSign: -1 }
  };

  const L1 = 0.30;
  const L2 = 0.28;
  const OBS = { x: 0.34, y: 0.25, r: 0.095 };

  function fk(q1, q2) {
    const x1 = L1 * Math.cos(q1);
    const y1 = L1 * Math.sin(q1);
    const x2 = x1 + L2 * Math.cos(q1 + q2);
    const y2 = y1 + L2 * Math.sin(q1 + q2);
    return { x1, y1, x2, y2 };
  }

  function samplePose(tierId, scen, payloadPct, u, cbfOn) {
    const s = SCENARIOS[scen] || SCENARIOS[1];
    const q10 = s.start[0];
    const q20 = s.start[1];
    const q1g = s.goal[0];
    const q2g = s.goal[1];
    const massSkew = Number(payloadPct) * 0.0045;
    const ease = u * u * (3 - 2 * u);

    if (tierId === 'tier1_llm') {
      const qStep = Math.floor(u * 9) / 9;
      const q1 = q10 + (q1g - q10) * 0.62 * qStep + 0.16 * Math.sin(qStep * 11.0);
      const q2 = q20 + (q2g - q20) * 0.55 * qStep - 0.22 * Math.cos(qStep * 7.0) - massSkew;
      return { real: fk(q1, q2), ghost: null };
    }

    if (tierId === 'tier2_world_model') {
      // Ghost trajectory (neural world model believes it bows safely above obstacle)
      const bowGhost = 0.42 * s.swirlSign * Math.sin(Math.PI * u);
      const gq1 = q10 + (q1g - q10) * ease + bowGhost;
      const gq2 = q20 + (q2g - q20) * ease - 0.55 * bowGhost;
      // Actual physics under 38.806% compounding drift sags right through the obstacle cylinder
      const drift = u * u * (0.52 + Math.abs(massSkew));
      const rq1 = q10 + (q1g - q10) * ease - 0.18 * s.swirlSign * Math.sin(Math.PI * u) - 0.35 * drift;
      const rq2 = q20 + (q2g - q20) * ease + 0.24 * Math.sin(Math.PI * u) - 0.48 * drift;
      return { real: fk(rq1, rq2), ghost: fk(gq1, gq2) };
    }

    if (tierId === 'tier4_compute') {
      // Exact Q32.32 physics, zero drift, but unsearched straight PD line clips obstacle
      const q1 = q10 + (q1g - q10) * ease - massSkew * (1 - u);
      const q2 = q20 + (q2g - q20) * ease;
      return { real: fk(q1, q2), ghost: null };
    }

    // Tier 5 (Searchable World) & Tier 6 (Crystallized LUT): nonlinear computed-torque + repulsive swirl clears obstacle cleanly across ±18% payload
    const safeArc = (cbfOn ? 0.56 : 0.48) * s.swirlSign * Math.sin(Math.PI * u);
    const q1 = q10 + (q1g - q10) * ease + safeArc;
    const q2 = q20 + (q2g - q20) * ease - 0.78 * safeArc;
    return { real: fk(q1, q2), ghost: null };
  }

  function computeMetrics(p) {
    const t = TIERS[p.tierMode] || TIERS.tier6_lut;
    const cbfOn = Boolean(p.cbfPrune);
    let rpj = t.rpj;
    let rps = t.rps;
    if (p.tierMode === 'tier5_searchable' && !cbfOn) {
      // Without CBF early-abort at tick 38.93/80, all 409,600 branches run full 80 ticks (~2.05× slower / lower worlds/J)
      rpj = +(t.rpj * (38.93 / 80.0)).toFixed(2);
      rps = +(t.rps * (38.93 / 80.0)).toFixed(2);
    }
    const collided = t.collisions > 0;
    const optimalLocked = p.tierMode === 'tier6_lut' && cbfOn && Number(p.payloadPct) === 18;
    return { tier: t, cbfOn, rpj, rps, collided, optimalLocked };
  }

  REG.register('lab-19-formulaic-dreaming-lut', function () {
    let phase = 0;

    const params = {
      tierMode: 'tier6_lut',
      scenarioId: 1,
      payloadPct: 18,
      cbfPrune: true
    };

    return {
      params,
      controls: [
        {
          key: 'tierMode',
          type: 'select',
          label: 'Mastery Hierarchy Tier (Kit #21 @ 652b5b6)',
          options: [
            ['tier1_llm', 'Tier 1 · LLM Token Rollout (0.0084 r/J · 0/16 safe)'],
            ['tier2_world_model', 'Tier 2 · Neural World Model (7.59 r/J · 38.8% drift · 0/32)'],
            ['tier4_compute', 'Tier 3/4 · 374 B Formula + Q32.32 (640.15 r/J · No Search)'],
            ['tier5_searchable', 'Tier 5 · Searchable World Dreamer (1,311.79 w/J · 32/32)'],
            ['tier6_lut', 'Tier 6 · Crystallized O(1) LUT ★ (431,345.6 h/J · 28.98 nJ)']
          ]
        },
        {
          key: 'scenarioId',
          type: 'select',
          numeric: true,
          label: 'Obstacle-Straddling Reach Scenario',
          options: [
            [1, 'Scenario #01 · Outer-Annulus Reach'],
            [9, 'Scenario #09 · High-Shoulder Bypass'],
            [17, 'Scenario #17 · Lower-Elbow Sweep']
          ]
        },
        {
          key: 'payloadPct',
          type: 'select',
          numeric: true,
          label: 'Tip Payload Mass Perturbation (±18% Envelope)',
          options: [
            [-18, '-18% Light Payload (0.78 kg)'],
            [0, '0% Nominal Payload (0.95 kg)'],
            [18, '+18% Heavy Payload (1.12 kg ★)']
          ]
        },
        {
          key: 'cbfPrune',
          type: 'toggle',
          label: 'CBF + Simon-Kadane Early Abort'
        }
      ],

      applyPreset(step, p) {
        if (step === 2) {
          p.tierMode = 'tier2_world_model';
          p.payloadPct = 18;
          p.cbfPrune = false;
        } else if (step === 3) {
          p.tierMode = 'tier6_lut';
          p.payloadPct = 18;
          p.cbfPrune = true;
        }
      },

      step(dt, _simTime, p) {
        const speed = p.tierMode === 'tier1_llm' ? 0.24 : (p.tierMode === 'tier6_lut' ? 0.62 : 0.44);
        phase = (phase + dt * speed) % 1;
      },

      draw(ctx, W, H, pal, p, ui) {
        ui.clearBg(ctx, W, H, pal);
        const m = computeMetrics(p);
        const scen = SCENARIOS[p.scenarioId] || SCENARIOS[1];

        ui.badge(ctx, 10, 9, 'Kit #21 @ 652b5b6 · Jetson Thor TI INA238 measured_j', pal.cyan, pal);

        const bCol = m.collided ? pal.rose : (p.tierMode === 'tier6_lut' ? pal.emerald : pal.cyan);
        const bTxt = m.collided
          ? `COLLISION / DRIFT · ${m.tier.short} (${m.tier.safeSolved}/${m.tier.safeTotal} safe)`
          : (p.tierMode === 'tier6_lut'
            ? `SEALED O(1) LUT · 28.98 nJ/q · 5.16×10^7× vs LLM · 32/32 Safe`
            : `SEARCHABLE WORLD · 1,311.8 w/J (172.8× vs World Model) · 32/32 Safe`);

        ctx.save();
        ctx.font = '600 9.2px "JetBrains Mono", monospace';
        const bw = ctx.measureText(bTxt).width + 14;
        const bx = Math.max(220, W - bw - 10);
        ui.box(ctx, bx, 9, bw, 20, 6, pal.panel, bCol, 1.3);
        ctx.fillStyle = bCol;
        ctx.fillText(bTxt, bx + 7, 23);
        ctx.restore();

        const compact = W < 560;
        const topY = 35;
        const availH = H - topY - 10;
        const leftX = 10;
        const leftW = compact ? W - 20 : Math.floor(W * 0.49) - 12;
        const leftH = compact ? Math.floor(availH * 0.52) : availH;
        const rightX = compact ? 10 : leftX + leftW + 8;
        const rightY = compact ? topY + leftH + 6 : topY;
        const rightW = compact ? W - 20 : W - rightX - 10;
        const rightH = compact ? availH - leftH - 6 : availH;

        /* LEFT PANEL: Live 2-DOF Manipulator + Counterfactual Dreaming / LUT Grid */
        const p1Col = m.collided ? pal.rose : (p.tierMode === 'tier6_lut' ? pal.emerald : pal.cyan);
        ui.box(ctx, leftX, topY, leftW, leftH, 10, pal.panel, p1Col, 1.3);
        ui.hit(leftX, topY, leftW, leftH, () => {
          const order = ['tier1_llm', 'tier2_world_model', 'tier4_compute', 'tier5_searchable', 'tier6_lut'];
          p.tierMode = order[(order.indexOf(p.tierMode) + 1) % order.length];
        }, 'Click to cycle Tier 1 -> Tier 2 -> Tier 4 -> Tier 5 -> Tier 6');

        ctx.fillStyle = p1Col;
        ctx.font = '600 9.2px "JetBrains Mono", monospace';
        ctx.fillText('1. 2-DOF MANIPULATOR & DREAMING MANIFOLD (Click)', leftX + 10, topY + 15);

        const cx = leftX + Math.floor(leftW * 0.28);
        const cy = topY + Math.floor(leftH * 0.72);
        const scale = Math.min(leftW * 0.92, leftH * 0.88);
        const toPx = (xm, ym) => [cx + xm * scale, cy - ym * scale];

        // Optional Tier 6 LUT cell lattice overlay
        if (p.tierMode === 'tier6_lut') {
          ctx.save();
          ctx.strokeStyle = pal.faint;
          ctx.lineWidth = 0.6;
          const stepPx = Math.max(14, Math.floor(scale * 0.08));
          for (let gx = leftX + 14; gx < leftX + leftW - 14; gx += stepPx) {
            ctx.beginPath(); ctx.moveTo(gx, topY + 26); ctx.lineTo(gx, topY + leftH - 28); ctx.stroke();
          }
          for (let gy = topY + 26; gy < topY + leftH - 28; gy += stepPx) {
            ctx.beginPath(); ctx.moveTo(leftX + 14, gy); ctx.lineTo(leftX + leftW - 14, gy); ctx.stroke();
          }
          ctx.restore();
        }

        // Counterfactual fan in Tier 5
        if (p.tierMode === 'tier5_searchable') {
          const fanArcs = [-0.28, -0.14, 0.0, 0.18, 0.36];
          fanArcs.forEach((arcGain) => {
            ctx.save();
            ctx.beginPath();
            const maxSteps = m.cbfOn ? 11 : 22;
            for (let k = 0; k <= maxSteps; k++) {
              const uu = k / 22;
              const q1 = scen.start[0] + (scen.goal[0] - scen.start[0]) * uu + arcGain * Math.sin(Math.PI * uu);
              const q2 = scen.start[1] + (scen.goal[1] - scen.start[1]) * uu - 0.5 * arcGain * Math.sin(Math.PI * uu);
              const pos = fk(q1, q2);
              const [px, py] = toPx(pos.x2, pos.y2);
              if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.strokeStyle = pal.rose;
            ctx.globalAlpha = 0.38;
            ctx.setLineDash([3, 3]);
            ctx.lineWidth = 1.1;
            ctx.stroke();
            ctx.restore();
          });
        }

        // Obstacle cylinder
        const [ox, oy] = toPx(OBS.x, OBS.y);
        const orad = Math.max(10, OBS.r * scale);
        ctx.save();
        ctx.beginPath();
        ctx.arc(ox, oy, orad, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(244, 63, 94, 0.18)';
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = pal.rose;
        ctx.stroke();
        ctx.fillStyle = pal.rose;
        ctx.font = '600 7.5px "JetBrains Mono", monospace';
        ctx.fillText('OBS', ox - 9, oy + 3);
        ctx.restore();

        // Goal pose
        const goalFk = fk(scen.goal[0], scen.goal[1]);
        const [gx, gy] = toPx(goalFk.x2, goalFk.y2);
        ctx.save();
        ctx.beginPath();
        ctx.arc(gx, gy, 7, 0, Math.PI * 2);
        ctx.strokeStyle = pal.emerald;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.fillStyle = pal.emerald;
        ctx.font = '600 7.5px "JetBrains Mono", monospace';
        ctx.fillText('GOAL', gx + 9, gy + 3);
        ctx.restore();

        // Trace path up to current phase
        const poseNow = samplePose(p.tierMode, p.scenarioId, p.payloadPct, phase, m.cbfOn);
        if (poseNow.ghost) {
          ctx.save();
          ctx.beginPath();
          for (let k = 0; k <= 24; k++) {
            const uu = (k / 24) * phase;
            const g = samplePose(p.tierMode, p.scenarioId, p.payloadPct, uu, m.cbfOn).ghost;
            const [px, py] = toPx(g.x2, g.y2);
            if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = pal.amber;
          ctx.setLineDash([4, 3]);
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.restore();
        }

        ctx.save();
        ctx.beginPath();
        for (let k = 0; k <= 28; k++) {
          const uu = (k / 28) * phase;
          const r = samplePose(p.tierMode, p.scenarioId, p.payloadPct, uu, m.cbfOn).real;
          const [px, py] = toPx(r.x2, r.y2);
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = p1Col;
        ctx.lineWidth = 2.0;
        ctx.stroke();
        ctx.restore();

        // Draw 2-link arm
        const [b0x, b0y] = toPx(0, 0);
        const [j1x, j1y] = toPx(poseNow.real.x1, poseNow.real.y1);
        const [eex, eey] = toPx(poseNow.real.x2, poseNow.real.y2);
        ctx.save();
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(b0x, b0y); ctx.lineTo(j1x, j1y); ctx.lineTo(eex, eey); ctx.stroke();
        ctx.fillStyle = pal.cyan;
        ctx.beginPath(); ctx.arc(b0x, b0y, 4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(j1x, j1y, 3.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = p1Col;
        ctx.beginPath(); ctx.arc(eex, eey, 4.8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.fillStyle = pal.muted;
        ctx.font = '7.7px "JetBrains Mono", monospace';
        ctx.fillText(
          poseNow.ghost
            ? 'Amber dashed = World Model hallucination · Solid rose = True physics crash'
            : `${m.tier.note}`,
          leftX + 10,
          topY + leftH - 8
        );

        /* TOP-RIGHT PANEL: 200-Step Symplectic Energy Drift & CBF Early-Abort */
        const p2H = Math.floor(rightH * 0.46);
        const c2 = p.tierMode === 'tier2_world_model' || p.tierMode === 'tier1_llm' ? pal.rose : pal.emerald;
        ui.box(ctx, rightX, rightY, rightW, p2H, 10, pal.panel, c2, 1.3);
        ui.hit(rightX, rightY, rightW, p2H, () => {
          p.cbfPrune = !p.cbfPrune;
        }, 'Toggle CBF + Simon-Kadane Early Branch Pruning');

        ctx.fillStyle = c2;
        ctx.font = '600 9.1px "JetBrains Mono", monospace';
        ctx.fillText('2. 200-STEP DRIFT: WORLD MODEL vs 374 B FORMULA', rightX + 10, rightY + 15);

        const plotX = rightX + 12;
        const plotY = rightY + 24;
        const plotW = rightW - 24;
        const plotH = Math.max(36, p2H - 50);
        ui.box(ctx, plotX, plotY, plotW, plotH, 4, pal.bg, pal.faint, 0.8);

        // World Model 38.806% super-linear drift curve
        ctx.save();
        ctx.beginPath();
        for (let i = 0; i <= 32; i++) {
          const u = i / 32;
          const x = plotX + 4 + u * (plotW - 8);
          const y = plotY + plotH - 5 - Math.pow(u, 1.65) * (plotH - 12);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = pal.rose;
        ctx.lineWidth = p.tierMode === 'tier2_world_model' ? 2.2 : 1.2;
        ctx.stroke();

        // Formulaic 0.189% flat symplectic curve
        ctx.beginPath();
        const flatY = plotY + plotH - 6;
        ctx.moveTo(plotX + 4, flatY);
        ctx.lineTo(plotX + plotW - 4, flatY - 1.2);
        ctx.strokeStyle = pal.emerald;
        ctx.lineWidth = p.tierMode !== 'tier2_world_model' && p.tierMode !== 'tier1_llm' ? 2.2 : 1.3;
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = pal.rose;
        ctx.font = '7.5px "JetBrains Mono", monospace';
        ctx.fillText('World Model (278 KB): 38.806% drift', plotX + 6, plotY + 12);
        ctx.fillStyle = pal.emerald;
        ctx.fillText(`374 B Formula: 0.189% drift (205× lower) · Q32 ${Q32_DIGEST.slice(0, 8)}…`, plotX + 6, plotY + plotH - 10);

        ctx.fillStyle = m.cbfOn ? pal.cyan : pal.amber;
        ctx.font = '600 7.7px "JetBrains Mono", monospace';
        ctx.fillText(
          m.cbfOn
            ? 'CBF Pruning ON: 307,200 / 409,600 branches aborted @ tick 38.93/80'
            : 'CBF Pruning OFF: unpruned full-horizon evaluation (~2.05× higher J)',
          rightX + 10,
          rightY + p2H - 6
        );

        /* BOTTOM-RIGHT PANEL: Six-Tier Log10 Rollouts / VIN Joule Ladder */
        const p3Y = rightY + p2H + 6;
        const p3H = rightH - p2H - 6;
        const c3 = p.tierMode === 'tier6_lut' ? pal.emerald : pal.amber;
        ui.box(ctx, rightX, p3Y, rightW, p3H, 10, pal.panel, c3, 1.3);
        ui.hit(rightX, p3Y, rightW, p3H, () => {
          p.tierMode = p.tierMode === 'tier2_world_model' ? 'tier5_searchable' : (p.tierMode === 'tier5_searchable' ? 'tier6_lut' : 'tier2_world_model');
        }, 'Click to compare World Model -> Searchable World -> LUT');

        ctx.fillStyle = c3;
        ctx.font = '600 9.1px "JetBrains Mono", monospace';
        ctx.fillText('3. LOG10 ROLLOUTS / VIN JOULE (THOR TI INA238)', rightX + 10, p3Y + 15);

        const ladder = [
          { id: 'tier1_llm', lbl: 'T1 · LLM (5.03 GB)', val: '0.0084 r/J', logFrac: 0.06 },
          { id: 'tier2_world_model', lbl: 'T2 · World Model', val: '7.59 r/J', logFrac: 0.38 },
          { id: 'tier4_compute', lbl: 'T3/4 · Formula + Q32', val: '45.2 -> 640.1 r/J', logFrac: 0.63 },
          { id: 'tier5_searchable', lbl: 'T5 · Searchable World', val: `${p.tierMode === 'tier5_searchable' ? m.rpj.toFixed(1) : '1,311.8'} w/J`, logFrac: 0.72 },
          { id: 'tier6_lut', lbl: 'T6 · O(1) LUT ★', val: '431,345.6 h/J', logFrac: 1.0 }
        ];

        const bStart = p3Y + 21;
        const rowStep = Math.max(14, Math.floor((p3H - 28) / ladder.length));
        const barMaxW = Math.max(60, rightW - 180);

        ladder.forEach((row, idx) => {
          const ry = bStart + idx * rowStep;
          if (ry + 10 > p3Y + p3H - 4) return;
          const active = p.tierMode === row.id;
          const col = active ? (row.id === 'tier1_llm' || row.id === 'tier2_world_model' ? pal.rose : pal.emerald) : pal.muted;
          ctx.fillStyle = active ? pal.ink : pal.muted;
          ctx.font = (active ? '600 ' : '') + '7.4px "JetBrains Mono", monospace';
          ctx.fillText(row.lbl, rightX + 10, ry + 8);

          const bxBar = rightX + 112;
          ui.box(ctx, bxBar, ry + 2, barMaxW, 6, 3, pal.bg, pal.faint, 0.6);
          ctx.fillStyle = col;
          ctx.fillRect(bxBar + 1, ry + 3, Math.max(4, (barMaxW - 2) * row.logFrac), 4);

          const vw = ctx.measureText(row.val).width;
          ctx.fillText(row.val, rightX + rightW - 8 - vw, ry + 8);
        });
      },

      telemetry(p) {
        const m = computeMetrics(p);
        return [
          {
            label: 'Thor VIN Rollouts / J',
            value: `${m.rpj >= 1000 ? m.rpj.toLocaleString(undefined, { maximumFractionDigits: 1 }) : m.rpj} / J`,
            tone: p.tierMode === 'tier6_lut' || p.tierMode === 'tier5_searchable' ? 'emerald' : (m.collided ? 'rose' : 'amber')
          },
          {
            label: '200-Step Energy Drift',
            value: `${m.tier.driftPct}% (${p.tierMode === 'tier2_world_model' ? 'Drifts!' : '205× Lower'})`,
            tone: m.tier.driftPct > 5 ? 'rose' : 'emerald'
          },
          {
            label: 'Obstacle Safety (±18%)',
            value: `${m.tier.safeSolved} / ${m.tier.safeTotal} Safe (${m.tier.collisions} hits)`,
            tone: m.collided ? 'rose' : 'emerald'
          },
          {
            label: 'Representation & Digest',
            value: `${m.tier.bytes} · ${Q32_DIGEST.slice(0, 8)}…`,
            tone: 'cyan'
          }
        ];
      },

      checkGoal(step, p) {
        if (step === 2) {
          return p.tierMode === 'tier2_world_model' && Number(p.payloadPct) === 18;
        }
        if (step === 3) {
          return p.tierMode === 'tier6_lut' && Boolean(p.cbfPrune) && Number(p.payloadPct) === 18;
        }
        return false;
      }
    };
  });

  if (
    window.openieTutorials &&
    typeof window.openieTutorials.openLab === 'function' &&
    new URLSearchParams(window.location.search).get('lab') === 'lab-19-formulaic-dreaming-lut'
  ) {
    window.openieTutorials.openLab(
      'lab-19-formulaic-dreaming-lut',
      Number(new URLSearchParams(window.location.search).get('step')) || 1
    );
  }
})();
