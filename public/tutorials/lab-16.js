/* OpenIE Interactive Tutorials Hub — Lab 16: Post-POSIX SLS, 4,352-Bit Kulisch & 41-PD seL4 Horizon H64 + 0 ns PPS0 Quorum */
(function () {
  const REG = window.OE_TUTORIALS;
  if (!REG) return;

  const SLS_BLAKE3 = 'b46ddf6f21a9044cef98';
  const H63_SRV_DIG = '0x961c78cefed12e3e';

  const IO_MODES = {
    posix_copy: {
      label: 'POSIX read() + Heap Unpack',
      bindTime: '91.98 µs',
      heapBytes: '41,824 B malloc',
      syscalls: '4 syscalls + VFS copy',
      speedup: '1.0× baseline',
      ok: false
    },
    sls_zc1: {
      label: 'WAIOS-SLS-ZC1 Zero-Copy Extent',
      bindTime: '2.92 ns',
      heapBytes: '0 B heap copy',
      syscalls: '0 syscalls (capability view)',
      speedup: '31,532× faster (M3 Ultra)',
      ok: true
    }
  };

  const SUMMAND_VECTORS = {
    adv_left: {
      label: '[+1e16, +1.0, −1e16]',
      trueSum: '1.0000000000000000',
      f64Sum: '0.0 (100% signal lost!)',
      kulischSum: '1.0 (Exact [u64; 68])',
      f64Bad: true
    },
    ledger_141d: {
      label: '[+1e120, +1, +2.87e-21, −1e120, −1] J',
      trueSum: '+2.8709267 × 10⁻²¹ J',
      f64Sum: '−1.0 J (Negative energy!)',
      kulischSum: '+2.8709267 × 10⁻²¹ J (0.5 ULP)',
      f64Bad: true
    },
    lucky_adj: {
      label: '[+1e16, −1e16, +1.0] (Adjacent)',
      trueSum: '1.0000000000000000',
      f64Sum: '1.0 (Order-fragile luck)',
      kulischSum: '1.0 (Exact across all orders)',
      f64Bad: false
    }
  };

  function computeState(p) {
    const io = IO_MODES[p.ioMode] || IO_MODES.sls_zc1;
    const vec = SUMMAND_VECTORS[p.summandOrder] || SUMMAND_VECTORS.adv_left;
    const isKulisch = p.accumMode === 'kulisch_4352';
    const sumOut = isKulisch ? vec.kulischSum : vec.f64Sum;
    const sumBroken = !isKulisch && vec.f64Bad;
    const ptpOffsetNs = p.ptpServo ? 0 : -24960;
    const slotSubdist = p.ptpServo ? 'PPS0 0 ns · q24_raw_dist_o = 0' : 'q12_subdist_n = 512 (H62)';
    const loaderImg = p.ptpServo ? '41-PD H64 · 3.70 MiB (0 ns PPS0)' : '15.72 MiB (Unservoed)';
    return { io, vec, isKulisch, sumOut, sumBroken, ptpOffsetNs, slotSubdist, loaderImg };
  }

  REG.register('lab-16-post-posix-kulisch-sel4', function () {
    const params = {
      ioMode: 'sls_zc1',
      accumMode: 'naive_f64',
      summandOrder: 'adv_left',
      ptpServo: false
    };

    return {
      params,
      controls: [
        {
          key: 'ioMode',
          type: 'select',
          label: 'State & Weight Attachment Regime',
          options: [
            ['posix_copy', 'POSIX VFS read() + Heap Unpack (91.98 µs)'],
            ['sls_zc1', 'Post-POSIX WAIOS-SLS-ZC1 Extent (2.92 ns · 0 B)']
          ]
        },
        {
          key: 'accumMode',
          type: 'select',
          label: 'Accumulator Precision (Ring R8)',
          options: [
            ['naive_f64', 'Naive IEEE-754 f64 (53-Bit Significand)'],
            ['kulisch_4352', '4,352-Bit Kulisch Superaccumulator ([u64; 68])']
          ]
        },
        {
          key: 'summandOrder',
          type: 'select',
          label: 'Summand Vector & Arrival Order',
          options: [
            ['adv_left', 'Order A: [+1e16, +1.0, −1e16]'],
            ['ledger_141d', '141-Decade Joule Ledger (+1e120..+2.87e-21)'],
            ['lucky_adj', 'Order B: [+1e16, −1e16, +1.0]']
          ]
        },
        {
          key: 'ptpServo',
          type: 'toggle',
          label: 'Horizon H64 41-PD + 0 ns PPS0'
        }
      ],

      applyPreset(step, p) {
        if (step === 2) {
          p.ioMode = 'posix_copy';
          p.accumMode = 'naive_f64';
          p.summandOrder = 'adv_left';
          p.ptpServo = false;
        } else if (step === 3) {
          p.ioMode = 'sls_zc1';
          p.accumMode = 'kulisch_4352';
          p.ptpServo = true;
        }
      },

      step() {},

      draw(ctx, W, H, pal, p, ui, simTime) {
        ui.clearBg(ctx, W, H, pal);
        const st = computeState(p);

        ui.badge(ctx, 10, 9, 'Post-POSIX · Ring R8 · Horizon H64 (41-PD)', pal.cyan, pal);
        const allOk = st.io.ok && st.isKulisch && p.ptpServo;
        const headCol = allOk ? pal.emerald : (st.sumBroken || !p.ptpServo ? pal.rose : pal.amber);
        const headTxt = allOk
          ? 'SEALED · 2.92ns SLS · Exact Kulisch · 0ns PPS0 H64'
          : `UNSEALED · ${st.sumBroken ? 'f64 Rounded to 0.0' : 'Check PPS0/SLS'}`;
        ctx.save();
        ctx.font = '600 9.6px "JetBrains Mono", monospace';
        const hw = ctx.measureText(headTxt).width + 14;
        const hx = Math.max(195, W - hw - 10);
        ui.box(ctx, hx, 9, hw, 20, 6, pal.panel, headCol, 1.3);
        ctx.fillStyle = headCol;
        ctx.fillText(headTxt, hx + 7, 23);
        ctx.restore();

        const compact = W < 540;
        const topY = 35;
        const availH = H - topY - 10;
        const leftX = 10;
        const leftW = compact ? W - 20 : Math.floor(W * 0.50) - 14;
        const p1H = Math.floor((compact ? availH * 0.52 : availH) * 0.44);
        const p2Y = topY + p1H + 6;
        const p2H = (compact ? Math.floor(availH * 0.52) : availH) - p1H - 6;

        const rightX = compact ? 10 : leftX + leftW + 8;
        const rightY = compact ? topY + p1H + p2H + 12 : topY;
        const rightW = compact ? W - 20 : W - rightX - 10;
        const rightH = compact ? H - rightY - 8 : availH;

        /* PANEL 1: Post-POSIX WAIOS-SLS-ZC1 vs POSIX Copies */
        const c1 = st.io.ok ? pal.emerald : pal.rose;
        ui.box(ctx, leftX, topY, leftW, p1H, 10, pal.panel, c1, 1.2);
        ui.hit(leftX, topY, leftW, p1H, () => {
          p.ioMode = p.ioMode === 'sls_zc1' ? 'posix_copy' : 'sls_zc1';
        }, 'Toggle Zero-Copy SLS vs POSIX Deserialization');

        ctx.fillStyle = c1;
        ctx.font = '600 9.4px "JetBrains Mono", monospace';
        ctx.fillText('1. POST-POSIX SINGLE-LEVEL STORE (Click)', leftX + 10, topY + 15);
        ctx.fillStyle = pal.ink;
        ctx.font = '8.4px "JetBrains Mono", monospace';
        ctx.fillText(`${st.io.label} -> ${st.io.bindTime}`, leftX + 10, topY + 30);
        ctx.fillStyle = pal.muted;
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillText(`${st.io.syscalls} · ${st.io.heapBytes} · ${SLS_BLAKE3.slice(0, 10)}…`, leftX + 10, topY + 44);

        const barW = leftW - 20;
        const barY = topY + 52;
        if (barY + 10 < topY + p1H) {
          ui.box(ctx, leftX + 10, barY, barW, 8, 3, pal.bg, pal.faint, 0.8);
          ctx.fillStyle = c1;
          ctx.fillRect(leftX + 11, barY + 1, st.io.ok ? 6 : barW - 2, 6);
        }

        /* PANEL 2: 4,352-Bit Kulisch [u64; 68] vs IEEE-754 f64 Absorption */
        const c2 = st.isKulisch ? pal.emerald : (st.sumBroken ? pal.rose : pal.amber);
        ui.box(ctx, leftX, p2Y, leftW, p2H, 10, pal.panel, c2, 1.3);
        ui.hit(leftX, p2Y, leftW, p2H, () => {
          p.accumMode = p.accumMode === 'kulisch_4352' ? 'naive_f64' : 'kulisch_4352';
        }, 'Toggle 4,352-Bit Kulisch Superaccumulator');

        ctx.fillStyle = c2;
        ctx.font = '600 9.4px "JetBrains Mono", monospace';
        ctx.fillText('2. 4,352-BIT KULISCH SUPERACCUMULATOR (Click)', leftX + 10, p2Y + 15);
        ctx.fillStyle = pal.muted;
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillText(`Input: ${st.vec.label}`, leftX + 10, p2Y + 29);

        /* Draw 68-word dyadic lane strip */
        const stripY = p2Y + 36;
        const cells = 17;
        const cw = Math.max(8, Math.floor((leftW - 20 - (cells - 1) * 2) / cells));
        for (let i = 0; i < cells; i++) {
          const cx = leftX + 10 + i * (cw + 2);
          const hot = i === 2 || i === 8 || i === 14;
          const cellCol = st.isKulisch
            ? (hot ? pal.emerald : pal.cyan)
            : (i === 2 ? pal.rose : pal.faint);
          ui.box(ctx, cx, stripY, cw, 12, 2, hot && st.isKulisch ? cellCol : pal.bg, cellCol, 0.9);
        }

        ctx.fillStyle = pal.ink;
        ctx.font = '8.2px "JetBrains Mono", monospace';
        ctx.fillText(`True Mathematical Sum: ${st.vec.trueSum}`, leftX + 10, stripY + 25);
        ctx.fillStyle = c2;
        ctx.font = '600 8.5px "JetBrains Mono", monospace';
        ctx.fillText(`Computed: ${st.sumOut}`, leftX + 10, stripY + 39);

        /* PANEL 3: Horizon H63 39-PD seL4 + Bidirectional IEEE 1588-2008 PTP Servo */
        const c3 = p.ptpServo ? pal.emerald : pal.amber;
        ui.box(ctx, rightX, rightY, rightW, rightH, 10, pal.panel, c3, 1.3);
        ui.hit(rightX, rightY, rightW, rightH, () => { p.ptpServo = !p.ptpServo; }, 'Toggle Horizon H63 Bidirectional PTP Servo');

        ctx.fillStyle = c3;
        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        ctx.fillText('3. HORIZON H64 · 41-PD seL4 & 0 ns PPS0 (Click)', rightX + 10, rightY + 16);
        ctx.fillStyle = pal.muted;
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillText('41-PD Microkit + 0 ns PPS0 Trigger + Bidir PTP (40 ns) + QnnContext', rightX + 10, rightY + 29);

        /* PTP Clock Offset Convergence Curve */
        const plotX = rightX + 12;
        const plotY = rightY + 38;
        const plotW = rightW - 24;
        const plotH = Math.max(48, Math.min(86, rightH - 110));
        ui.box(ctx, plotX, plotY, plotW, plotH, 6, pal.bg, pal.faint, 1);

        const zeroY = plotY + Math.floor(plotH * 0.28);
        ctx.strokeStyle = pal.faint;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(plotX + 4, zeroY);
        ctx.lineTo(plotX + plotW - 4, zeroY);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = p.ptpServo ? pal.emerald : pal.rose;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let k = 0; k <= 24; k++) {
          const u = k / 24;
          const px = plotX + 6 + u * (plotW - 12);
          let py;
          if (p.ptpServo) {
            const decay = Math.exp(-5.2 * u);
            py = zeroY + decay * (plotH * 0.62) + Math.sin(u * 10 + simTime * 2) * 1.2 * decay;
          } else {
            py = plotY + plotH * 0.84 + Math.sin(u * 6 + simTime * 3) * 3;
          }
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        const infoY = plotY + plotH + 14;
        ctx.font = '8.3px "JetBrains Mono", monospace';
        ctx.fillStyle = p.ptpServo ? pal.emerald : pal.rose;
        ctx.fillText(
          p.ptpServo
            ? 'Horizon H64: 0 ns PPS0 trigger · Bidir PTP +40 ns (624×)'
            : 'One-Way TX Only: −24,960 ns unservoed clock offset!',
          rightX + 12,
          infoY
        );
        ctx.fillStyle = pal.ink;
        ctx.fillText(`Sub-Lattice: ${st.slotSubdist}`, rightX + 12, infoY + 15);
        if (infoY + 30 < rightY + rightH - 4) {
          ctx.fillStyle = pal.cyan;
          ctx.fillText(`seL4: ${st.loaderImg} · I1=128µJ · ${H63_SRV_DIG.slice(0, 12)}…`, rightX + 12, infoY + 30);
        }
      },

      telemetry(p) {
        const st = computeState(p);
        return [
          {
            label: 'SLS Extent Bind Latency',
            value: st.io.ok ? '2.92 ns (0 syscalls · 0 B)' : '91.98 µs (41.8 KB copy)',
            tone: st.io.ok ? 'emerald' : 'rose'
          },
          {
            label: 'Accumulator Readout',
            value: st.isKulisch ? st.vec.kulischSum.split(' (')[0] + ' (Exact)' : st.vec.f64Sum.split(' (')[0],
            tone: st.isKulisch ? 'emerald' : (st.sumBroken ? 'rose' : 'amber')
          },
          {
            label: 'PPS0 Trigger & PTP Servo',
            value: p.ptpServo ? '0 ns PPS0 · 40 ns PTP (624×)' : '−24,960 ns (unservoed)',
            tone: p.ptpServo ? 'emerald' : 'rose'
          },
          {
            label: 'Horizon H64 41-PD seL4',
            value: p.ptpServo ? '41-PD · 3.70 MiB · dist_o = 0' : '15.72 MiB · subdist = 512',
            tone: p.ptpServo ? 'emerald' : 'amber'
          }
        ];
      },

      checkGoal(step, p) {
        if (step === 2) {
          return p.ioMode === 'posix_copy' && p.accumMode === 'naive_f64' && p.summandOrder !== 'lucky_adj' && !p.ptpServo;
        }
        if (step === 3) {
          return p.ioMode === 'sls_zc1' && p.accumMode === 'kulisch_4352' && Boolean(p.ptpServo);
        }
        return false;
      }
    };
  });
})();
