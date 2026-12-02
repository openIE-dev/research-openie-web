/* OpenIE Interactive Tutorials Hub — Lab 15: Phases 1–9 Liquid Silicon, SkyWater 130nm GDSII + 46,918-MOSFET SPICE, Titans 100%-Accept & KV Teleportation */
(function () {
  const REG = window.OE_TUTORIALS;
  if (!REG) return;

  const RTL_GOLDEN_BLAKE3 = 'b46fa3c15ffebac5832d2f3875f063dd5d369162a4247bfb6199d0e2473585d1';
  const KV_TELEPORT_BLAKE3 = '3e59fcdab5a466a837ed1237dfeda3c015789e79f8b67f2bf6b1c8e3e876641b';
  const MILL_BLAKE3 = 'c8a89b2d3cca8f9a8443b04e804b43c0ec0637c05a4945791f7f5864a0252966';

  const PE_MODES = {
    cold_fp16: {
      id: 'cold_fp16',
      label: 'Unpinned Cold Float / Unpack',
      latUs: 306.04,
      speedup: '1.00× baseline',
      substratesOk: '1 / 7 (Cross-Vendor Float Drift)',
      rtlCells: 'DSP/FPU heavy (non-exact)',
      digest: 'DRIFT: vendor FMA rounding split',
      exact: false
    },
    mill_core: {
      id: 'mill_core',
      label: 'Solidified WAIOS-SLS-ZC1 + Titans 100%',
      latUs: 24.95,
      speedup: '12.26× Qwen3-8B · Titans 100%-accept collapse',
      substratesOk: '6 / 7 Software + Bare-Metal Exact',
      rtlCells: '41,568 B Q24 · Titans 100% spec-collapse',
      digest: MILL_BLAKE3,
      exact: true
    },
    verilog_pe: {
      id: 'verilog_pe',
      label: 'Phase-7 SkyWater 130nm GDSII PE',
      latUs: 5.0,
      speedup: 'II=1 · DRC=0/LVS=0 · Titans 100%-accept',
      substratesOk: '7 / 7 Substrates + SkyWater 130nm GDSII',
      rtlCells: '81,431 Cells · SkyWater 130nm GDSII (DRC=0/LVS=0)',
      digest: RTL_GOLDEN_BLAKE3,
      exact: true
    }
  };

  const DECODE_TARGETS = {
    zen5: {
      id: 'zen5',
      short: 'M3 Ultra -> AMD Zen 5',
      prefillMs: 2.11,
      prefillUj: 314,
      usPerTok: 169.2,
      tokPerSec: 5910,
      decodeMj: 710.76,
      meter: 'LinuxRaplCounter (reported_j)',
      ratioLabel: '1.00× desktop throughput baseline'
    },
    qcm6490: {
      id: 'qcm6490',
      short: 'M3 Ultra -> Qualcomm QCM6490',
      prefillMs: 2.06,
      prefillUj: 524,
      usPerTok: 713.3,
      tokPerSec: 1402,
      decodeMj: 22.39,
      meter: 'qcom_pmic @ 2.89 W (reported_j)',
      ratioLabel: '31.74× lower Decode Joules!'
    }
  };

  const SUBSTRATE_BADGES = [
    'M3U Metal',
    'Zen5 RADV',
    'Thor INA238',
    'QCM6490',
    'seL4/M55',
    'WASM32',
    'CMOS RTL'
  ];

  function computeState(p) {
    const pe = PE_MODES[p.peMode] || PE_MODES.verilog_pe;
    const dec = DECODE_TARGETS[p.decodeTarget] || DECODE_TARGETS.qcm6490;
    const sdcCorrupted = Boolean(p.cosmicFault) && !p.rrnsHeal;
    const healedCount = p.cosmicFault && p.rrnsHeal ? '512 / 512 Healed (0 retries)' : (p.rrnsHeal ? 'Armed (6-Moduli d_H>=3)' : (p.cosmicFault ? 'CORRUPTED (Residue #2)' : 'Unguarded'));
    const jouleCutX = DECODE_TARGETS.zen5.decodeMj / dec.decodeMj;
    return { pe, dec, sdcCorrupted, healedCount, jouleCutX };
  }

  REG.register('lab-15-liquid-silicon-rtl-kv', function () {
    const packets = Array.from({ length: 18 }, (_, i) => ({
      phase: i / 18,
      lane: i % 3
    }));

    const params = {
      peMode: 'mill_core',
      decodeTarget: 'zen5',
      cosmicFault: false,
      rrnsHeal: true
    };

    return {
      params,
      controls: [
        {
          key: 'peMode',
          type: 'select',
          label: 'Solidification & Hardware Lowering Mode',
          options: [
            ['cold_fp16', 'Cold Float / Unpack (306.0 µs · Float Drift)'],
            ['mill_core', 'Solidified WAIOS-SLS-ZC1 + Titans 100%-Accept (24.95 µs)'],
            ['verilog_pe', 'Phase-7 SkyWater 130nm GDSII PE (DRC=0/LVS=0 · 81,431 Cells)']
          ]
        },
        {
          key: 'decodeTarget',
          type: 'select',
          label: 'Disaggregated Qwen3-8B Decode Target (WLIQKV01)',
          options: [
            ['qcm6490', 'M3 Ultra -> Qualcomm QCM6490 (22.4 mJ · 31.74× Lower J)'],
            ['zen5', 'M3 Ultra -> AMD Zen 5 (710.8 mJ · 5,910 tok/s)']
          ]
        },
        {
          key: 'cosmicFault',
          type: 'toggle',
          label: 'Cosmic-Ray Bit-Flip'
        },
        {
          key: 'rrnsHeal',
          type: 'toggle',
          label: 'RRNS 6-Moduli Heal'
        }
      ],

      applyPreset(step, p) {
        if (step === 2) {
          p.peMode = 'cold_fp16';
          p.decodeTarget = 'zen5';
          p.cosmicFault = true;
          p.rrnsHeal = false;
        } else if (step === 3) {
          p.peMode = 'verilog_pe';
          p.decodeTarget = 'qcm6490';
          p.cosmicFault = true;
          p.rrnsHeal = true;
        }
      },

      step(dt) {
        for (let i = 0; i < packets.length; i++) {
          packets[i].phase = (packets[i].phase + dt * 0.48) % 1;
        }
      },

      draw(ctx, W, H, pal, p, ui, simTime) {
        ui.clearBg(ctx, W, H, pal);
        const st = computeState(p);

        /* Top Status Banner */
        ui.badge(ctx, 10, 9, 'Phase 7 · SkyWater 130nm GDSII · Titans 100%', pal.cyan, pal);
        const okAll = st.pe.exact && !st.sdcCorrupted && p.decodeTarget === 'qcm6490' && p.peMode === 'verilog_pe';
        const bannerCol = st.sdcCorrupted || !st.pe.exact ? pal.rose : (okAll ? pal.emerald : pal.amber);
        const bannerTxt = st.sdcCorrupted
          ? 'SDC FAULT · Unhealed SRAM Flip!'
          : (!st.pe.exact ? 'FLOAT DRIFT · Non-Exact Reduction' : `7/7 EXACT · ${RTL_GOLDEN_BLAKE3.slice(0, 10)}…`);
        ctx.save();
        ctx.font = '600 9.8px "JetBrains Mono", monospace';
        const bw = ctx.measureText(bannerTxt).width + 14;
        const bx = Math.max(190, W - bw - 10);
        ui.box(ctx, bx, 9, bw, 20, 6, pal.panel, bannerCol, 1.3);
        ctx.fillStyle = bannerCol;
        ctx.fillText(bannerTxt, bx + 7, 23);
        ctx.restore();

        const compact = W < 540;
        const topY = 35;
        const availH = H - topY - 10;

        /* LEFT / TOP PANEL: 7-Substrate Strip + 5-Stage Verilog-2005 PE + RRNS */
        const leftX = 10;
        const leftW = compact ? W - 20 : Math.floor(W * 0.50) - 14;
        const leftH = compact ? Math.floor(availH * 0.52) : availH;
        const rightX = compact ? 10 : leftX + leftW + 8;
        const rightY = compact ? topY + leftH + 6 : topY;
        const rightW = compact ? W - 20 : W - rightX - 10;
        const rightH = compact ? availH - leftH - 6 : availH;

        const p1Col = !st.pe.exact || st.sdcCorrupted ? pal.rose : (p.peMode === 'verilog_pe' ? pal.emerald : pal.cyan);
        ui.box(ctx, leftX, topY, leftW, leftH, 10, pal.panel, p1Col, 1.3);
        ui.hit(leftX, topY, leftW, Math.floor(leftH * 0.62), () => {
          p.peMode = p.peMode === 'cold_fp16' ? 'verilog_pe' : (p.peMode === 'verilog_pe' ? 'mill_core' : 'cold_fp16');
        }, 'Cycle Solidification / Verilog-2005 PE Mode');

        ctx.fillStyle = p1Col;
        ctx.font = '600 9.6px "JetBrains Mono", monospace';
        ctx.fillText('1. LIQUID_SILICON_PE & 7 SUBSTRATES (Click)', leftX + 10, topY + 16);

        /* 7 Substrate Chips */
        const chipGap = 3;
        const chipW = Math.max(32, Math.floor((leftW - 20 - chipGap * 6) / 7));
        SUBSTRATE_BADGES.forEach((sb, idx) => {
          const cx = leftX + 10 + idx * (chipW + chipGap);
          const cy = topY + 23;
          const active = st.pe.exact && (p.peMode === 'verilog_pe' || idx < 6) && !st.sdcCorrupted;
          const cCol = active ? (idx === 6 ? pal.amber : pal.emerald) : (idx === 0 && !st.sdcCorrupted ? pal.amber : pal.rose);
          ui.box(ctx, cx, cy, chipW, 18, 4, pal.bg, cCol, active ? 1.2 : 0.8);
          ctx.fillStyle = cCol;
          ctx.font = '600 7.2px "JetBrains Mono", monospace';
          ctx.fillText(sb.slice(0, compact ? 5 : 9), cx + 3, cy + 12);
        });

        /* 5-Stage II=1 Pipeline Visualization */
        const pipeY = topY + 48;
        const stages = ['Ternary', 'Bfly L0', 'Bfly L1', 'Bfly L2', 'Bfly L3'];
        const stW = Math.floor((leftW - 24 - 16) / 5);
        stages.forEach((sn, si) => {
          const sx = leftX + 10 + si * (stW + 4);
          const pulse = p.peMode === 'verilog_pe' ? (Math.floor(simTime * 6) % 5 === si) : false;
          const sCol = !st.pe.exact ? pal.rose : (pulse ? pal.amber : pal.cyan);
          ui.box(ctx, sx, pipeY, stW, 24, 5, pulse ? pal.card : pal.bg, sCol, pulse ? 1.5 : 1);
          ctx.fillStyle = sCol;
          ctx.font = '600 7.6px "JetBrains Mono", monospace';
          ctx.fillText(sn, sx + 4, pipeY + 15);
        });

        ctx.fillStyle = pal.ink;
        ctx.font = '8.4px "JetBrains Mono", monospace';
        ctx.fillText(`${st.pe.label} · ${st.pe.rtlCells}`, leftX + 10, pipeY + 38);
        ctx.fillStyle = st.pe.exact ? pal.emerald : pal.rose;
        ctx.fillText(
          p.peMode === 'verilog_pe'
            ? `SkyWater 130nm GDSII (DRC=0/LVS=0) · Titans 100%-accept (${RTL_GOLDEN_BLAKE3.slice(0, 10)}…)`
            : `${st.pe.speedup} · ${st.pe.digest.slice(0, 28)}`,
          leftX + 10,
          pipeY + 52
        );

        /* RRNS 6-Moduli Cosmic-Ray Self-Healing Box */
        const rrY = topY + leftH - 46;
        if (rrY > pipeY + 58) {
          const rrCol = st.sdcCorrupted ? pal.rose : (p.rrnsHeal ? pal.emerald : pal.amber);
          ui.box(ctx, leftX + 8, rrY, leftW - 16, 38, 7, pal.card, rrCol, 1.1);
          ui.hit(leftX + 8, rrY, leftW - 16, 38, () => { p.rrnsHeal = !p.rrnsHeal; }, 'Toggle RRNS 6-Moduli Healing');
          ctx.fillStyle = rrCol;
          ctx.font = '600 8.5px "JetBrains Mono", monospace';
          ctx.fillText(`RRNS {251,253,255,256,241,247}: ${st.healedCount}`, leftX + 15, rrY + 15);
          ctx.fillStyle = pal.muted;
          ctx.font = '7.8px "JetBrains Mono", monospace';
          ctx.fillText('Click to toggle d_H >= 3 single-cycle residue fault recovery (0 retries)', leftX + 15, rrY + 29);
        }

        /* RIGHT / BOTTOM PANEL: Disaggregated Qwen3-8B KV Teleportation (WLIQKV01) */
        const isEdge = p.decodeTarget === 'qcm6490';
        const p2Col = isEdge ? pal.emerald : pal.amber;
        ui.box(ctx, rightX, rightY, rightW, rightH, 10, pal.panel, p2Col, 1.3);
        ui.hit(rightX, rightY, rightW, rightH, () => {
          p.decodeTarget = p.decodeTarget === 'qcm6490' ? 'zen5' : 'qcm6490';
        }, 'Toggle Remote Decode Target (Zen 5 vs QCM6490)');

        ctx.fillStyle = p2Col;
        ctx.font = '600 9.6px "JetBrains Mono", monospace';
        ctx.fillText('2. DISAGGREGATED QWEN3-8B KV TELEPORT (Click)', rightX + 10, rightY + 16);

        ctx.fillStyle = pal.muted;
        ctx.font = '8.2px "JetBrains Mono", monospace';
        ctx.fillText(`WLIQKV01 · 133,473 B Zero-Copy · 16-Tok Prefill -> 8-Tok Decode`, rightX + 10, rightY + 29);

        /* Animated Prefill -> Wire -> Decode Bridge */
        const nodeY = rightY + 38;
        const boxW = Math.max(76, Math.floor((rightW - 56) * 0.38));
        ui.box(ctx, rightX + 10, nodeY, boxW, 38, 7, pal.bg, pal.cyan, 1.1);
        ctx.fillStyle = pal.cyan;
        ctx.font = '600 8px "JetBrains Mono", monospace';
        ctx.fillText('M3 Ultra Prefill', rightX + 16, nodeY + 14);
        ctx.fillStyle = pal.ink;
        ctx.fillText(`${st.dec.prefillMs}ms · ${st.dec.prefillUj}µJ`, rightX + 16, nodeY + 28);

        const dstX = rightX + rightW - 10 - boxW;
        ui.box(ctx, dstX, nodeY, boxW, 38, 7, pal.bg, p2Col, 1.3);
        ctx.fillStyle = p2Col;
        ctx.font = '600 8px "JetBrains Mono", monospace';
        ctx.fillText(isEdge ? 'QCM6490 Edge' : 'AMD Zen 5', dstX + 6, nodeY + 14);
        ctx.fillStyle = pal.ink;
        ctx.fillText(`${st.dec.decodeMj.toFixed(1)}mJ · ${st.dec.tokPerSec}t/s`, dstX + 6, nodeY + 28);

        const wireX1 = rightX + 12 + boxW;
        const wireX2 = dstX - 2;
        ui.arrow(ctx, wireX1, nodeY + 19, wireX2, nodeY + 19, p2Col, 1.6, false);
        packets.forEach((pk, pi) => {
          if (pi % 2 !== 0) return;
          const wx = wireX1 + pk.phase * Math.max(8, wireX2 - wireX1 - 6);
          ctx.fillStyle = pal.amber;
          ctx.beginPath();
          ctx.arc(wx, nodeY + 13 + pk.lane * 5, 1.8, 0, Math.PI * 2);
          ctx.fill();
        });

        /* Side-by-Side Decode Joule Comparison Bars (reported_j) */
        const cmpY = nodeY + 48;
        const barMaxW = rightW - 22;
        const rows = [
          {
            lbl: 'M3U -> Zen 5 RAPL (5,910 tok/s)',
            val: '710.8 mJ reported_j',
            frac: 1.0,
            col: !isEdge ? pal.amber : pal.muted
          },
          {
            lbl: 'M3U -> QCM6490 PMIC (1,402 tok/s)',
            val: '22.4 mJ (31.74× lower J!)',
            frac: 22.392 / 710.763,
            col: pal.emerald
          }
        ];

        rows.forEach((r, ri) => {
          const ry = cmpY + ri * 31;
          if (ry + 24 > rightY + rightH - 6) return;
          ctx.fillStyle = pal.ink;
          ctx.font = '8px "JetBrains Mono", monospace';
          ctx.fillText(r.lbl, rightX + 10, ry + 9);
          ctx.fillStyle = r.col;
          ctx.font = '600 8px "JetBrains Mono", monospace';
          const vw = ctx.measureText(r.val).width;
          ctx.fillText(r.val, rightX + rightW - 10 - vw, ry + 9);
          ui.box(ctx, rightX + 10, ry + 13, barMaxW, 8, 3, pal.bg, pal.faint, 0.8);
          ctx.fillStyle = r.col;
          ctx.fillRect(rightX + 11, ry + 14, Math.max(5, (barMaxW - 2) * r.frac), 6);
        });

        const footY = rightY + rightH - 13;
        if (footY > cmpY + 64) {
          ctx.fillStyle = pal.emerald;
          ctx.font = '8px "JetBrains Mono", monospace';
          ctx.fillText(`KV Parity: ${KV_TELEPORT_BLAKE3.slice(0, 18)}… (100% bit-exact)`, rightX + 10, footY);
        }
      },

      telemetry(p) {
        const st = computeState(p);
        return [
          {
            label: 'Phase-7 GDSII & Titans',
            value: p.peMode === 'verilog_pe' ? 'SkyWater 130nm DRC=0/LVS=0 · 100%' : (p.peMode === 'mill_core' ? '24.95 µs · Titans 100%-accept' : '306.0 µs Cold Float'),
            tone: p.peMode === 'verilog_pe' ? 'emerald' : (p.peMode === 'mill_core' ? 'cyan' : 'rose')
          },
          {
            label: 'Icarus / WGSL Parity',
            value: st.sdcCorrupted ? 'CORRUPTED (Unhealed)' : (st.pe.exact ? `512/512 · ${RTL_GOLDEN_BLAKE3.slice(0, 8)}…` : 'Float Drift Split'),
            tone: st.sdcCorrupted || !st.pe.exact ? 'rose' : 'emerald'
          },
          {
            label: 'Remote 8-Tok Decode (reported_j)',
            value: p.decodeTarget === 'qcm6490' ? '22.4 mJ PMIC (31.74× cut)' : '710.8 mJ RAPL (5,910 t/s)',
            tone: p.decodeTarget === 'qcm6490' ? 'emerald' : 'amber'
          },
          {
            label: 'RRNS Cosmic-Ray Gate',
            value: st.healedCount,
            tone: st.sdcCorrupted ? 'rose' : (p.rrnsHeal ? 'emerald' : 'amber')
          }
        ];
      },

      checkGoal(step, p) {
        if (step === 2) {
          return p.peMode === 'cold_fp16' && (Boolean(p.cosmicFault) && !p.rrnsHeal);
        }
        if (step === 3) {
          return p.peMode === 'verilog_pe' && p.decodeTarget === 'qcm6490' && Boolean(p.rrnsHeal);
        }
        return false;
      }
    };
  });
})();
