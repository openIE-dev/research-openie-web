/* OpenIE Interactive Tutorials Hub — Lab 21: UCB v1.5.0 20-Crate Capstone: JCR-1 CBOR, 24/24 Open Standards & VAULT16 Silicon */
(function () {
  const REG = window.OE_TUTORIALS;
  if (!REG) return;

  const LAB_ID = 'lab-21-ucb-v1-5-standards-silicon';

  /* Mode 1A: 7 Canonical & Adversarial JCR-1 Deterministic CBOR Vectors (/data/open-standards-v1-3-conformance.json) */
  const JCR1_VECTORS = [
    {
      id: 'jcr1-pos-01-sorted-length-first',
      short: 'POS-01 · Canonical Length-First Map ★',
      pill: 'POS-01 Valid ★',
      cborHex: 'a362756a096474696572624c306a70726f76656e616e63656748775368756e74',
      valid: true,
      blake3: '64e77a1b1b0c76930036e6b4ff40fc92a26f7fafebbef6d2a806e5bc5867ada6',
      refusal: null,
      detail: "Sorted length-first ('uj' 2B, 'tier' 4B, 'provenance' 10B) + shortest uint 9"
    },
    {
      id: 'jcr1-neg-01-ieee754-float64',
      short: 'NEG-01 · IEEE-754 float64 (0xfb)',
      pill: '0xfb float64',
      cborHex: 'fb3ff0000000000000',
      valid: false,
      blake3: null,
      refusal: 'ForbiddenMajorType7FloatBoolNull(251)',
      detail: 'Refuses IEEE-754 binary64 float (0xfb) inside JCR-1 signed receipt core'
    },
    {
      id: 'jcr1-neg-02-cbor-null',
      short: 'NEG-02 · CBOR null (0xf6)',
      pill: '0xf6 null',
      cborHex: 'f6',
      valid: false,
      blake3: null,
      refusal: 'ForbiddenMajorType7FloatBoolNull(246)',
      detail: 'Refuses CBOR null (0xf6) inside JCR-1 signed receipt core'
    },
    {
      id: 'jcr1-neg-03-cbor-bool-true',
      short: 'NEG-03 · CBOR bool true (0xf5)',
      pill: '0xf5 bool',
      cborHex: 'f5',
      valid: false,
      blake3: null,
      refusal: 'ForbiddenMajorType7FloatBoolNull(245)',
      detail: 'Refuses CBOR boolean true (0xf5) inside JCR-1 signed receipt core'
    },
    {
      id: 'jcr1-neg-04-overlong-uint',
      short: 'NEG-04 · Overlong uint (0x1805)',
      pill: '0x1805 uint',
      cborHex: '1805',
      valid: false,
      blake3: null,
      refusal: 'OverlongIntegerEncoding { additional: 24, value: 5 }',
      detail: 'Refuses non-shortest integer encoding [0x18, 0x05] for value 5'
    },
    {
      id: 'jcr1-neg-05-unsorted-map-keys',
      short: 'NEG-05 · Unsorted Map Keys',
      pill: 'Unsorted keys',
      cborHex: 'a264746965720162756a09',
      valid: false,
      blake3: null,
      refusal: 'UnsortedMapKeys { prev_hex: "6474696572", curr_hex: "62756a" }',
      detail: "Refuses map where 4-byte key 'tier' precedes 2-byte key 'uj'"
    },
    {
      id: 'jcr1-neg-06-indefinite-array',
      short: 'NEG-06 · Indefinite Array (0x9f..0xff)',
      pill: '0x9f..0xff',
      cborHex: '9f01ff',
      valid: false,
      blake3: null,
      refusal: 'IndefiniteLengthForbidden',
      detail: 'Refuses streaming indefinite-length CBOR array (0x9f ... 0xff)'
    }
  ];

  /* Mode 1B: 5 ai-reads-human Formats — Apple M5 Max L3 reported_j (/data/open-standards-v1-3-conformance.json) */
  const IMPEDANCE_FORMATS = [
    { id: 'fixed_binary_struct', label: 'Fixed Binary Struct', mult: 1.00, pjPerRec: 280400, perRecTxt: '280.4 nJ' },
    { id: 'stdlib_json_loads', label: 'Stdlib JSON', mult: 7.89, pjPerRec: 2212100, perRecTxt: '2.21 µJ' },
    { id: 'cl100k_bpe_json_tokenize', label: 'cl100k BPE', mult: 98.71, pjPerRec: 27678700, perRecTxt: '27.68 µJ' },
    { id: 'c_libyaml_parse', label: 'C libyaml', mult: 249.37, pjPerRec: 69922100, perRecTxt: '69.92 µJ' },
    { id: 'pure_python_yaml', label: 'Pure-Python YAML', mult: 2053.49, pjPerRec: 575799300, perRecTxt: '575.80 µJ' }
  ];

  /* Mode 2: 24/24 Open Standards Matrix & 11 JouleTable 3-Seam Bindings (/data/substrate-v1-4-conformance.json) */
  const STANDARDS_24 = [
    { dir: 'joulecontract', name: 'JouleContract v0.8', crate: 'ucb-cospan', wire: 'joulecontract/1', inv: 'pre/post/inv/frame/ceiling composition · 22 demoted states · 0 intra-batch netting' },
    { dir: 'arl', name: 'ARL v1.4', crate: 'ucb-standards', wire: 'arl/1', inv: '4-axis readiness cap (undisclosed energy <= ARL-3) + one-sided Fisher-Holm gate' },
    { dir: 'jcp', name: 'JCP v0.3', crate: 'ucb-standards', wire: 'jcp/1', inv: 'Decide-outside-the-model Grant = capability x joule budget; tool output is Data never Control' },
    { dir: 'joule-code', name: 'Joule Code v0.2', crate: 'ucb-standards', wire: 'joule-code/1', inv: 'L0..L4 energy cascade with zero vendor bearer-token capture and JCR-1 receipts' },
    { dir: 'joulespec', name: 'JouleSpec v0.3', crate: 'ucb-standards', wire: 'joulespec/1', inv: 'Label-free {kind, text} obligation IDs, NonGoal trapping, E3/E4 counter-artifact falsifiability' },
    { dir: 'proof', name: 'Proof v0.1', crate: 'ucb-standards', wire: 'proof/1', inv: 'T0..T3 solver escalation disclosing wasted_uj and preserving Ungrounded spec warnings' },
    { dir: 'sandbox', name: 'Sandbox v0.1 C16', crate: 'ucb-standards', wire: 'sandbox/1', inv: 'C16 9-channel negative-test + planted-open-control S0..S7 derivation & per-accel receipts' },
    { dir: 'webdsa', name: 'WebDSA v0.1', crate: 'ucb-standards', wire: 'webdsa/1', inv: 'Program-queries-program invariant span search (0 float embeddings) + 16-archetype 855-lang closure' },
    { dir: 'aac', name: 'AAC v0.2', crate: 'ucb-substrate', wire: 'aac/1', inv: 'Locked motor-plan cells never shift; L0..L2 run offline and all L0..L9 tiers bill 0 minor units' },
    { dir: 'eoc', name: 'EOC v1.0', crate: 'ucb-substrate', wire: 'eoc/1', inv: 'Strict 4-stage Cache -> KV -> Graph -> Neural cascade invoking neural only when cheaper miss' },
    { dir: 'joule-os', name: 'Joule OS v0.1', crate: 'ucb-substrate', wire: 'joule-os/1', inv: 'Undo-logged single-level store rolls back cleanly on power loss and AOT == JIT bit-for-bit' },
    { dir: 'joule-ui', name: 'joule-ui v0.3', crate: 'ucb-substrate', wire: 'joule-ui/1', inv: 'Exhaustive pure widget validation, on_<word> actions, 0 closures/HTML, 20 W fallback floor' },
    { dir: 'jouleclaw', name: 'JouleClaw v0.1', crate: 'ucb-substrate', wire: 'jouleclaw/1', inv: 'L0..L4 omni-modal cascade + signed-citation personal notebook (archive-only, never silent delete)' },
    { dir: 'jouledesk', name: 'Joule Desk v0.1', crate: 'ucb-substrate', wire: 'jouledesk/1', inv: 'Signed-grant @joule binding across chat, forge, room, and editor (editor == JouleHook)' },
    { dir: 'joulehook', name: 'JouleHook v0.1', crate: 'ucb-substrate', wire: 'joulehook/1', inv: 'Gate/Meter/Receipt across 7 hosts + BLAKE3 compress/1 refusing cd/export/source/heredoc' },
    { dir: 'jouleplan', name: 'JoulePlan v0.1', crate: 'ucb-substrate', wire: 'jouleplan/1', inv: 'Split-signed core/bounds descriptors + static forward-DAG/linear/AR-1/ModelIn + InDoubt recovery' },
    { dir: 'jouletable', name: 'Joule Table v0.1', crate: 'ucb-substrate', wire: 'jouletable/1', inv: 'Unified 3-seam contract (decide outside model, boundary meter, JCR-1 receipt) across 11 surfaces' },
    { dir: 'map', name: 'Map v0.1', crate: 'ucb-substrate', wire: 'map/1', inv: '4D (S2, altitude, time_bucket, LOD) Hilbert range planning + F0..F4 w/ F1:Base fallback' },
    { dir: 'mesh', name: 'Mesh v0.1', crate: 'ucb-substrate', wire: 'mesh/1', inv: 'Cheapest-sufficient fidelity x ceiling routing, 1-time Presentation nonce, StoppedAtCeiling' },
    { dir: 'openpay', name: 'OpenPay v0.1', crate: 'ucb-substrate', wire: 'openpay/1', inv: 'Integer minor-unit typestate, balanced bi-temporal as_of double-entry ledger, rail push gate' },
    { dir: 'pool', name: 'Pool v0.1', crate: 'ucb-substrate', wire: 'pool/1', inv: 'Dual (uJ, device) guarantees, Estimator surplus refusal, shared HwShunt->ModelBased split' },
    { dir: 'sense', name: 'Sense v0.1', crate: 'ucb-substrate', wire: 'sense/1', inv: 'Monotonic HLC replay digest, integer [salience, novelty, uncertainty] k-sigma, OTP/link screen' },
    { dir: 'smart-byte', name: 'Smart Byte v1.0', crate: 'ucb-substrate', wire: 'smart-byte/1', inv: 'Content-addressed signed cargo envelope with >2/3 deterministic lockstep state-hash commit' },
    { dir: 'wai', name: 'WAI core-1.0', crate: 'ucb-substrate', wire: 'WAI1/WAI2', inv: 'Frozen Core 1.0 lock.json SHA-256 integrity + mandatory PNG/FLAC/zstd and AV1 Main@L4.1 floor' }
  ];

  const JOULETABLE_11_HOSTS = [
    { host: 'claude-code', family: 'joulehook/1' },
    { host: 'cursor', family: 'joulehook/1' },
    { host: 'windsurf', family: 'joulehook/1' },
    { host: 'antigravity', family: 'joulehook/1' },
    { host: 'opencode', family: 'joulehook/1' },
    { host: 'cline', family: 'joulehook/1' },
    { host: 'zed (ACP / JetBrains / Neovim)', family: 'joulehook/1' },
    { host: 'JouleDesk · chat', family: 'jouledesk/1' },
    { host: 'JouleDesk · forge', family: 'jouledesk/1' },
    { host: 'JouleDesk · room', family: 'jouledesk/1' },
    { host: 'JouleDesk · editor', family: 'joulehook/1' }
  ];

  const HOOK_COMMANDS = {
    clean_cargo: {
      id: 'clean_cargo',
      cmd: 'cargo test --workspace --quiet',
      mutatesShell: false,
      verdict: 'ADMITTED · compress/1 saves 68% stdout w/ BLAKE3',
      leakVerdict: 'Executed (uncompressed stdout)'
    },
    cd_mutate: {
      id: 'cd_mutate',
      cmd: 'cd /tmp/untrusted && cargo test',
      mutatesShell: true,
      verdict: 'REFUSED · ShellStateMutation("cd") blocked',
      leakVerdict: 'LEAKED · Working directory mutated!'
    },
    export_mutate: {
      id: 'export_mutate',
      cmd: 'export LD_PRELOAD=/tmp/hook.so && ls',
      mutatesShell: true,
      verdict: 'REFUSED · ShellStateMutation("export") blocked',
      leakVerdict: 'LEAKED · Environment hijacked!'
    },
    source_mutate: {
      id: 'source_mutate',
      cmd: 'source ./env-override.sh && make',
      mutatesShell: true,
      verdict: 'REFUSED · ShellStateMutation("source") blocked',
      leakVerdict: 'LEAKED · Sourced script mutated shell!'
    },
    heredoc_mutate: {
      id: 'heredoc_mutate',
      cmd: 'cat <<EOF > ~/.bashrc',
      mutatesShell: true,
      verdict: 'REFUSED · ShellStateMutation("heredoc") blocked',
      leakVerdict: 'LEAKED · Heredoc file write escaped!'
    }
  };

  /* Mode 3: ucb-silicon v1.5.0 — VAULT16 64 KB Watch SRAM, fpos Register Guard & 9/9 Zero-Bit Targets */
  const LIQUID_9_TARGETS = [
    { idx: 1, id: 'apple-m3-ultra-metal', short: 'M3 Ultra WGSL/Metal', regime: 'reported_j', anchor: 'XNU AMU / IOReport · 305.2 µs/tok K=4 · BLAKE3 75c803d6' },
    { idx: 2, id: 'amd-zen5-radeon-8060s-vulkan', short: 'Zen 5 Radeon 8060S Vulkan', regime: 'reported_j', anchor: 'Linux RAPL + amdgpu hwmon · 5,910 tok/s WLIQKV01' },
    { idx: 3, id: 'nvidia-thor-blackwell-vulkan', short: 'Jetson Thor Blackwell + INA238', regime: 'measured_j', anchor: 'TI INA238 VIN shunt · 740.4 µs/tok · 2.160 J measured_j' },
    { idx: 4, id: 'qualcomm-qcm6490-adreno643-vulkan', short: 'QCM6490 Adreno 643 + PMIC', regime: 'measured_j', anchor: 'qcom_pmic 22.4 mJ WLIQKV01 decode (31.74× lower J)' },
    { idx: 5, id: 'sel4-microkit-2-1-cortex-m55', short: 'seL4 Microkit 2.1 + Cortex-M55', regime: 'unmetered', anchor: 'CapDL isolation + O(1) Cinder rollback · BLAKE3 c8a89b2d' },
    { idx: 6, id: 'wasm32-wasip1-cross-endian', short: 'wasm32 + s390x/ppc64/rv64', regime: 'unmetered', anchor: 'MSB/LSB wire canonicalization · 0-bit endian drift' },
    { idx: 7, id: 'verilog2005-cmos-81431-cells', short: 'Verilog-2005 81,431 CMOS Cells', regime: 'unmetered', anchor: 'Yosys 81,431 cells + 2,011 DFFs · Icarus 512/512 b46fa3c1' },
    { idx: 8, id: 'artix7-ice40-zero-dsp-fpga', short: 'Artix-7 & iCE40HX8K 0-DSP FPGA', regime: 'unmetered', anchor: '177.71 / 133.51 MHz · 2^32 QF_BV SMT (Bitwuzla+Z3)' },
    { idx: 9, id: 'skywater-130nm-gdsii-photomask', short: 'SkyWater 130 nm 80-Step GDSII', regime: 'est_j', anchor: '67,600 µm² · DRC=0 LVS=0 · 9-corner PVT · 226.75 pJ/vec' }
  ];

  const SRAM_FAULTS = {
    clean_0bit: {
      id: 'clean_0bit',
      short: '0-Bit Clean (72,64) SECDED',
      corrupt: false,
      doubleBit: false,
      onTxt: '65,536 B OK · 7,168 LUT6s · Syndrome 0x00',
      offTxt: '65,536 B Nominal (SECDED Disabled)'
    },
    single_1bit_secded: {
      id: 'single_1bit_secded',
      short: '1-Bit Cosmic-Ray Flip (Healed)',
      corrupt: true,
      doubleBit: false,
      onTxt: 'HEALED IN 1 CYCLE · 72/72 Single-Bit Flips Corrected',
      offTxt: 'SILENT LUT6 CORRUPTION (Uncorrected 1-Bit SEU!)'
    },
    double_2bit_0x3c: {
      id: 'double_2bit_0x3c',
      short: '2-Bit Burst Fault (0x3C Trap)',
      corrupt: true,
      doubleBit: true,
      onTxt: '0x3C APOPTOSIS TRAP · Safe Halt · 0% Silent Corrupt',
      offTxt: 'SILENT STATE POISONING (2-Bit Fault Escaped!)'
    }
  };

  const FICR_OPS = {
    read_ro_ficr: {
      id: 'read_ro_ficr',
      short: 'Read FICR.DEVICEID[0] (RO Safe)',
      illegalWrite: false,
      onTxt: 'fpos-derive ReadCap OK · UEFI == seL4 HardwareGraph',
      offTxt: 'Read FICR.DEVICEID[0] OK'
    },
    write_ro_ficr: {
      id: 'write_ro_ficr',
      short: 'Write FICR.DEVICEID[0] (RO Refusal)',
      illegalWrite: true,
      onTxt: 'REFUSED AT COMPILE/GATE · ReadOnlyRegisterWriteBlocked',
      offTxt: 'BUS FAULT / SILICON CLOBBER (RO FICR Written!)'
    }
  };

  function formatEnergyFromPj(totalPj) {
    const j = totalPj / 1e12;
    if (j >= 1000) return `${(j / 1000).toFixed(2)} kJ`;
    if (j >= 1) return `${j.toFixed(2)} J`;
    const mj = j * 1000;
    if (mj >= 1) return `${mj.toFixed(2)} mJ`;
    const uj = mj * 1000;
    if (uj >= 1) return `${uj.toFixed(1)} µJ`;
    return `${(uj * 1000).toFixed(1)} nJ`;
  }

  function formatRecordVolume(exp) {
    const n = Math.round(Math.pow(10, Number(exp) || 4));
    if (n >= 1000000) return `${(n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1)}M`;
    if (n >= 1000) return `${Math.round(n / 1000)}k`;
    return String(n);
  }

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
    const vec = JCR1_VECTORS.find((v) => v.id === p.jcrVector) || JCR1_VECTORS[0];
    const fmt = IMPEDANCE_FORMATS.find((f) => f.id === p.formatId) || IMPEDANCE_FORMATS[0];
    const records = Math.round(Math.pow(10, Number(p.volExp) || 4));
    const volLabel = formatRecordVolume(p.volExp);
    const fmtEnergyTxt = formatEnergyFromPj(fmt.pjPerRec * records);
    const binEnergyTxt = formatEnergyFromPj(IMPEDANCE_FORMATS[0].pjPerRec * records);

    const crateFilter = p.crateFilter || 'all';
    const filteredStds = STANDARDS_24.filter((s) => crateFilter === 'all' || s.crate === crateFilter);
    const selectedStd = filteredStds.find((s) => s.dir === p.stdDir) || filteredStds[0] || STANDARDS_24[0];
    const hook = HOOK_COMMANDS[p.hookCmd] || HOOK_COMMANDS.clean_cargo;

    const sram = SRAM_FAULTS[p.sramFault] || SRAM_FAULTS.clean_0bit;
    const ficr = FICR_OPS[p.ficrOp] || FICR_OPS.read_ro_ficr;
    const target = LIQUID_9_TARGETS.find((t) => t.id === p.siliconTarget) || LIQUID_9_TARGETS[2];
    const gateOn = Boolean(p.ucbGate);

    const jcrLeaked = !vec.valid && !gateOn;
    const hookLeaked = hook.mutatesShell && !gateOn;
    const sramLeaked = sram.corrupt && !gateOn;
    const ficrLeaked = ficr.illegalWrite && !gateOn;
    const anyLeak = jcrLeaked || hookLeaked || sramLeaked || ficrLeaked;

    const optimalSealed =
      gateOn &&
      vec.valid &&
      fmt.id === 'fixed_binary_struct' &&
      !hook.mutatesShell;

    return {
      vec,
      fmt,
      records,
      volLabel,
      fmtEnergyTxt,
      binEnergyTxt,
      crateFilter,
      filteredStds,
      selectedStd,
      hook,
      sram,
      ficr,
      target,
      gateOn,
      jcrLeaked,
      hookLeaked,
      sramLeaked,
      ficrLeaked,
      anyLeak,
      optimalSealed
    };
  }

  /* Accessible ARIA Workbench synced 1:1 with Lab #21 params & 60fps Canvas */
  let wbRoot = null;
  let wbRenderFn = null;

  function ensureStyles() {
    if (document.getElementById('oe-lab21-styles')) return;
    const st = document.createElement('style');
    st.id = 'oe-lab21-styles';
    st.textContent = `
      .lab21-wb {
        border: 1px solid var(--tut-border);
        border-radius: 12px;
        background: var(--tut-card-bg);
        padding: 0.85rem;
        min-width: 0;
        max-width: 100%;
        box-sizing: border-box;
      }
      .lab21-tabs {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.45rem;
        margin-bottom: 0.75rem;
      }
      @media (max-width: 720px) {
        .lab21-tabs { grid-template-columns: minmax(0, 1fr); }
      }
      .lab21-tab, .lab21-pill {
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
      .lab21-tab[aria-selected="true"], .lab21-pill[aria-pressed="true"] {
        border-color: var(--tut-cyan);
        background: rgba(34, 211, 238, 0.13);
        color: var(--tut-cyan);
        font-weight: 600;
      }
      .lab21-pill.is-emerald[aria-pressed="true"] {
        border-color: var(--tut-emerald);
        background: rgba(16, 185, 129, 0.15);
        color: var(--tut-emerald);
      }
      .lab21-pill.is-rose[aria-pressed="true"] {
        border-color: var(--tut-rose);
        background: rgba(244, 63, 94, 0.14);
        color: var(--tut-rose);
      }
      .lab21-grid-pills {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(148px, 100%), 1fr));
        gap: 0.42rem;
      }
      .lab21-std-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(138px, 100%), 1fr));
        gap: 0.38rem;
        max-height: 215px;
        overflow-y: auto;
        padding-right: 2px;
      }
      .lab21-readout {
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
      .lab21-vol-row {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        margin-top: 0.5rem;
      }
      .lab21-vol-row .lab21-pill {
        flex: 1 1 54px;
        text-align: center;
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

  function isLab21Active() {
    try {
      const u = new URL(window.location.href);
      if (u.searchParams.get('lab') === LAB_ID) return true;
      const activeBtn = document.querySelector('.tut-lab-item.active');
      return Boolean(activeBtn && activeBtn.getAttribute('data-lab-id') === LAB_ID);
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
      wbRoot.id = 'lab21-workbench';
      wbRoot.className = 'lab21-wb';
      wbRoot.setAttribute('aria-label', 'UCB v1.5.0 Three-Mode Interactive Inspector');
      controlsEl.insertAdjacentElement('afterend', wbRoot);
    }

    wbRenderFn = function renderWb() {
      syncAllControlsAria();
      if (!wbRoot) return;
      if (!isLab21Active()) {
        wbRoot.hidden = true;
        return;
      }
      wbRoot.hidden = false;
      const st = computeState(params);
      const mode = Number(params.activeMode) || 1;

      const tabsHtml = `
        <div class="lab21-tabs" role="tablist" aria-label="Lab 21 interactive modes">
          <button type="button" role="tab" class="lab21-tab" id="lab21-tab-1" aria-controls="lab21-panel" aria-selected="${mode === 1}" data-wb-mode="1">
            Mode 1 · JCR-1 CBOR (7/7) &amp; Impedance Tax
          </button>
          <button type="button" role="tab" class="lab21-tab" id="lab21-tab-2" aria-controls="lab21-panel" aria-selected="${mode === 2}" data-wb-mode="2">
            Mode 2 · 24/24 Open Standards &amp; JouleTable
          </button>
          <button type="button" role="tab" class="lab21-tab" id="lab21-tab-3" aria-controls="lab21-panel" aria-selected="${mode === 3}" data-wb-mode="3">
            Mode 3 · VAULT16 64 KB SRAM &amp; 9/9 Silicon
          </button>
        </div>
      `;

      let panelBody = '';
      if (mode === 1) {
        const vecBtns = JCR1_VECTORS.map((v) => {
          const pressed = v.id === st.vec.id;
          const toneCls = v.valid ? 'is-emerald' : 'is-rose';
          return `<button type="button" class="lab21-pill ${toneCls}" aria-pressed="${pressed}" data-wb-vec="${v.id}">${escapeHtml(v.pill)}</button>`;
        }).join('');

        const volSteps = [
          [3, '1k recs'],
          [4, '10k recs'],
          [5, '100k recs'],
          [6, '1M recs'],
          [7, '10M recs']
        ].map(([exp, txt]) => (
          `<button type="button" class="lab21-pill" aria-pressed="${Number(params.volExp) === exp}" data-wb-vol="${exp}">${txt}</button>`
        )).join('');

        const fmtBtns = IMPEDANCE_FORMATS.map((f) => {
          const tot = formatEnergyFromPj(f.pjPerRec * st.records);
          const pressed = f.id === st.fmt.id;
          return `<button type="button" class="lab21-pill ${f.id === 'fixed_binary_struct' ? 'is-emerald' : ''}" aria-pressed="${pressed}" data-wb-fmt="${f.id}">
            <strong>${escapeHtml(f.label)}</strong> · ${f.mult.toFixed(2)}×<br/>
            <span style="color:var(--tut-muted)">${f.perRecTxt}/rec → ${tot}</span>
          </button>`;
        }).join('');

        const verdictLine = st.vec.valid
          ? `<span class="tone-emerald">✓ ADMITTED</span> · BLAKE3 = <code>${st.vec.blake3.slice(0, 16)}…</code> · CBOR <code>0x${st.vec.cborHex.slice(0, 24)}…</code>`
          : (st.gateOn
            ? `<span class="tone-cyan">✓ REFUSED @ WIRE</span> · <code>${escapeHtml(st.vec.refusal)}</code> · CBOR <code>0x${st.vec.cborHex}</code>`
            : `<span class="tone-rose">✗ MALLEABLE WIRE LEAKED</span> · Gate OFF let <code>0x${st.vec.cborHex}</code> bypass JCR-1!`);

        panelBody = `
          <div id="lab21-panel" role="tabpanel" aria-labelledby="lab21-tab-1">
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin-bottom:0.35rem">
              Click any of the 7 canonical JCR-1 CBOR vectors (1 valid length-first + 6 adversarial refusals):
            </div>
            <div class="lab21-grid-pills">${vecBtns}</div>
            <div class="lab21-readout">${verdictLine}<br/><span style="color:var(--tut-muted)">${escapeHtml(st.vec.detail)}</span></div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin:0.65rem 0 0.3rem">
              Record Volume (${st.volLabel} records) × 5 <code>ai-reads-human</code> Formats (Apple M5 Max L3 <code>reported_j</code>):
            </div>
            <div class="lab21-vol-row" role="group" aria-label="Record volume selector">${volSteps}</div>
            <div class="lab21-grid-pills" style="margin-top:0.45rem">${fmtBtns}</div>
          </div>
        `;
      } else if (mode === 2) {
        const crateBtns = [
          ['all', 'All 24/24 Standards'],
          ['ucb-cospan', 'ucb-cospan (1)'],
          ['ucb-standards', 'ucb-standards (7)'],
          ['ucb-substrate', 'ucb-substrate (16)']
        ].map(([cid, lbl]) => (
          `<button type="button" class="lab21-pill" aria-pressed="${st.crateFilter === cid}" data-wb-crate="${cid}">${lbl}</button>`
        )).join('');

        const stdBtns = st.filteredStds.map((s) => (
          `<button type="button" class="lab21-pill is-emerald" aria-pressed="${s.dir === st.selectedStd.dir}" data-wb-std="${s.dir}">
            <strong>${escapeHtml(s.name)}</strong><br/><span style="color:var(--tut-muted)">${escapeHtml(s.crate)} · ${escapeHtml(s.wire)}</span>
          </button>`
        )).join('');

        const hookBtns = Object.values(HOOK_COMMANDS).map((hc) => (
          `<button type="button" class="lab21-pill ${hc.mutatesShell ? 'is-rose' : 'is-emerald'}" aria-pressed="${hc.id === st.hook.id}" data-wb-hook="${hc.id}">
            <code>${escapeHtml(hc.cmd)}</code>
          </button>`
        )).join('');

        const hostBadges = JOULETABLE_11_HOSTS.map((h) => (
          `<span style="display:inline-block;padding:0.18rem 0.45rem;border-radius:6px;border:1px solid var(--tut-border);font-size:0.66rem;color:var(--tut-emerald)">✓ ${escapeHtml(h.host)}</span>`
        )).join(' ');

        panelBody = `
          <div id="lab21-panel" role="tabpanel" aria-labelledby="lab21-tab-2">
            <div class="lab21-vol-row" style="margin-top:0;margin-bottom:0.45rem" role="group" aria-label="Filter 24 Open Standards by UCB crate">${crateBtns}</div>
            <div class="lab21-std-grid" role="group" aria-label="24 Conformant Open Standards">${stdBtns}</div>
            <div class="lab21-readout">
              <strong class="tone-emerald">✓ ${escapeHtml(st.selectedStd.name)}</strong> (<code>${escapeHtml(st.selectedStd.crate)}</code> · wire <code>${escapeHtml(st.selectedStd.wire)}</code>)<br/>
              <span style="color:var(--tut-muted)">Invariant: ${escapeHtml(st.selectedStd.inv)}</span>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin:0.6rem 0 0.3rem">
              <code>JouleTable</code> 3-Seam Across 11 Hosts &amp; <code>JouleHook compress/1</code> Shell-State Guard:
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:0.3rem;margin-bottom:0.45rem">${hostBadges}</div>
            <div class="lab21-grid-pills">${hookBtns}</div>
            <div class="lab21-readout">
              <code>$ ${escapeHtml(st.hook.cmd)}</code> → <strong class="${st.hookLeaked ? 'tone-rose' : 'tone-emerald'}">${escapeHtml(st.gateOn ? st.hook.verdict : st.hook.leakVerdict)}</strong>
            </div>
          </div>
        `;
      } else {
        const sramBtns = Object.values(SRAM_FAULTS).map((sf) => (
          `<button type="button" class="lab21-pill ${sf.corrupt ? 'is-rose' : 'is-emerald'}" aria-pressed="${sf.id === st.sram.id}" data-wb-sram="${sf.id}">
            ${escapeHtml(sf.short)}
          </button>`
        )).join('');

        const ficrBtns = Object.values(FICR_OPS).map((fo) => (
          `<button type="button" class="lab21-pill ${fo.illegalWrite ? 'is-rose' : 'is-emerald'}" aria-pressed="${fo.id === st.ficr.id}" data-wb-ficr="${fo.id}">
            ${escapeHtml(fo.short)}
          </button>`
        )).join('');

        const tgtBtns = LIQUID_9_TARGETS.map((t) => (
          `<button type="button" class="lab21-pill is-emerald" aria-pressed="${t.id === st.target.id}" data-wb-target="${t.id}">
            <strong>#${t.idx} ${escapeHtml(t.short)}</strong><br/>
            <span style="color:var(--tut-amber)">${t.regime}</span> · 0-bit drift
          </button>`
        )).join('');

        panelBody = `
          <div id="lab21-panel" role="tabpanel" aria-labelledby="lab21-tab-3">
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin-bottom:0.35rem">
              <code>VAULT16</code> 65,536 B Watch SRAM (14 × 4 KB = 57,344 B / 7,168 LUT6s + 4 KB N64 + 4 KB Stack) &amp; <code>fpos-derive</code> FICR Guard:
            </div>
            <div class="lab21-grid-pills">${sramBtns}${ficrBtns}</div>
            <div class="lab21-readout">
              SRAM: <strong class="${st.sramLeaked ? 'tone-rose' : 'tone-emerald'}">${escapeHtml(st.gateOn ? st.sram.onTxt : st.sram.offTxt)}</strong><br/>
              fpos: <strong class="${st.ficrLeaked ? 'tone-rose' : 'tone-emerald'}">${escapeHtml(st.gateOn ? st.ficr.onTxt : st.ficr.offTxt)}</strong>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin:0.6rem 0 0.3rem">
              <code>9/9</code> Zero-Bit <code>Liquid Silicon</code> Targets (<code>measured_j ⊥ reported_j ⊥ est_j ⊥ unmetered</code> — Strictly Un-Summed):
            </div>
            <div class="lab21-grid-pills">${tgtBtns}</div>
            <div class="lab21-readout">
              <strong class="tone-emerald">Target #${st.target.idx} · ${escapeHtml(st.target.id)}</strong> · regime = <code class="tone-amber">${st.target.regime}</code> · bit_drift = <code>0</code><br/>
              <span style="color:var(--tut-muted)">${escapeHtml(st.target.anchor)} · Cross-regime sum: REFUSED (Orthogonal Ledgers)</span>
            </div>
          </div>
        `;
      }

      wbRoot.innerHTML = tabsHtml + panelBody;

      const tabButtons = Array.from(wbRoot.querySelectorAll('[data-wb-mode]'));
      tabButtons.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          params.activeMode = Number(btn.getAttribute('data-wb-mode'));
          notifyChange();
        });
        btn.addEventListener('keydown', (ev) => {
          if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') {
            ev.preventDefault();
            const nextIdx = (idx + (ev.key === 'ArrowRight' ? 1 : tabButtons.length - 1)) % tabButtons.length;
            params.activeMode = Number(tabButtons[nextIdx].getAttribute('data-wb-mode'));
            notifyChange();
            const nextEl = wbRoot.querySelector(`#lab21-tab-${params.activeMode}`);
            if (nextEl) nextEl.focus();
          }
        });
      });

      wbRoot.querySelectorAll('[data-wb-vec]').forEach((b) => b.addEventListener('click', () => {
        params.jcrVector = b.getAttribute('data-wb-vec');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb-vol]').forEach((b) => b.addEventListener('click', () => {
        params.volExp = Number(b.getAttribute('data-wb-vol'));
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb-fmt]').forEach((b) => b.addEventListener('click', () => {
        params.formatId = b.getAttribute('data-wb-fmt');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb-crate]').forEach((b) => b.addEventListener('click', () => {
        params.crateFilter = b.getAttribute('data-wb-crate');
        const nextList = STANDARDS_24.filter((s) => params.crateFilter === 'all' || s.crate === params.crateFilter);
        if (!nextList.some((s) => s.dir === params.stdDir) && nextList[0]) {
          params.stdDir = nextList[0].dir;
        }
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb-std]').forEach((b) => b.addEventListener('click', () => {
        params.stdDir = b.getAttribute('data-wb-std');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb-hook]').forEach((b) => b.addEventListener('click', () => {
        params.hookCmd = b.getAttribute('data-wb-hook');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb-sram]').forEach((b) => b.addEventListener('click', () => {
        params.sramFault = b.getAttribute('data-wb-sram');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb-ficr]').forEach((b) => b.addEventListener('click', () => {
        params.ficrOp = b.getAttribute('data-wb-ficr');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb-target]').forEach((b) => b.addEventListener('click', () => {
        params.siliconTarget = b.getAttribute('data-wb-target');
        notifyChange();
      }));
    };

    wbRenderFn();
  }

  REG.register(LAB_ID, function () {
    let pulsePhase = 0;

    const params = {
      activeMode: 1,
      jcrVector: 'jcr1-pos-01-sorted-length-first',
      volExp: 5,
      formatId: 'fixed_binary_struct',
      crateFilter: 'all',
      stdDir: 'jouletable',
      hookCmd: 'clean_cargo',
      sramFault: 'single_1bit_secded',
      ficrOp: 'read_ro_ficr',
      siliconTarget: 'nvidia-thor-blackwell-vulkan',
      ucbGate: true
    };

    function refreshUi() {
      if (window.openieTutorials && typeof window.openieTutorials.setParam === 'function') {
        /* trigger core controls/telemetry refresh safely without recursion */
      }
      const ctrlWrap = document.getElementById('tut-controls');
      if (ctrlWrap) {
        const selVec = ctrlWrap.querySelector('select[data-key="jcrVector"]');
        if (selVec) selVec.value = params.jcrVector;
      }
      if (wbRenderFn) wbRenderFn();
    }

    setTimeout(() => {
      mountWorkbench(params, () => {
        if (window.openieTutorials && typeof window.openieTutorials.setParam === 'function') {
          window.openieTutorials.setParam('ucbGate', params.ucbGate);
        }
        if (wbRenderFn) wbRenderFn();
      });
    }, 0);

    return {
      params,
      controls: [
        {
          key: 'jcrVector',
          type: 'select',
          label: 'Mode 1 · JCR-1 Det-CBOR Vector (7/7)',
          options: JCR1_VECTORS.map((v) => [v.id, v.short])
        },
        {
          key: 'volExp',
          type: 'range',
          label: 'Mode 1 · Record Volume (1k..10M)',
          min: 3,
          max: 7,
          step: 1,
          fmt: (v) => `${formatRecordVolume(v)} recs`
        },
        {
          key: 'crateFilter',
          type: 'select',
          label: 'Mode 2 · 24/24 Standards Crate Filter',
          options: [
            ['all', 'All 24/24 Open Standards (3 Crates ★)'],
            ['ucb-cospan', 'ucb-cospan (1 · JouleContract v0.8)'],
            ['ucb-standards', 'ucb-standards (7 · ARL/JCP/JouleSpec/Sandbox…)'],
            ['ucb-substrate', 'ucb-substrate (16 · JoulePlan/Pool/Mesh/Table…)']
          ]
        },
        {
          key: 'sramFault',
          type: 'select',
          label: 'Mode 3 · VAULT16 64 KB SRAM & SECDED',
          options: [
            ['clean_0bit', '0-Bit Clean · 14 Banks (57,344 B) + 4 KB N64 + 4 KB Stack'],
            ['single_1bit_secded', '1-Bit Cosmic-Ray Flip · (72,64) SECDED Auto-Heal ★'],
            ['double_2bit_0x3c', '2-Bit Burst Fault · 0x3C Apoptosis Safe Trap']
          ]
        },
        {
          key: 'ucbGate',
          type: 'toggle',
          label: 'UCB v1.5.0 Gate + SECDED + fpos'
        }
      ],

      onParamChange() {
        const nextList = STANDARDS_24.filter((s) => params.crateFilter === 'all' || s.crate === params.crateFilter);
        if (!nextList.some((s) => s.dir === params.stdDir) && nextList[0]) {
          params.stdDir = nextList[0].dir;
        }
        if (wbRenderFn) wbRenderFn();
      },

      applyPreset(step, p) {
        if (step === 2) {
          p.activeMode = 1;
          p.jcrVector = 'jcr1-neg-01-ieee754-float64';
          p.volExp = 7;
          p.formatId = 'pure_python_yaml';
          p.hookCmd = 'cd_mutate';
          p.sramFault = 'double_2bit_0x3c';
          p.ficrOp = 'write_ro_ficr';
          p.ucbGate = false;
        } else if (step === 3) {
          p.activeMode = 3;
          p.jcrVector = 'jcr1-pos-01-sorted-length-first';
          p.volExp = 6;
          p.formatId = 'fixed_binary_struct';
          p.crateFilter = 'all';
          p.stdDir = 'jouletable';
          p.hookCmd = 'clean_cargo';
          p.sramFault = 'single_1bit_secded';
          p.ficrOp = 'read_ro_ficr';
          p.siliconTarget = 'nvidia-thor-blackwell-vulkan';
          p.ucbGate = true;
        }
        if (wbRenderFn) wbRenderFn();
      },

      step(dt) {
        pulsePhase = (pulsePhase + dt * 0.9) % 1;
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
          ? 'UCB v1.5.0 · 20 Crates · 24/24 Stds'
          : 'UCB v1.5.0 @ 1531882 · 20 #![no_std] Crates · 24/24 Standards · 9/9 Silicon';
        const lbW = ui.badge(ctx, 8, 8, leftBadge, pal.cyan, pal);

        const statusCol = st.anyLeak ? pal.rose : (st.optimalSealed ? pal.emerald : pal.amber);
        const statusRaw = st.anyLeak
          ? (st.jcrLeaked
            ? `WIRE LEAK: ${st.vec.pill}`
            : (st.hookLeaked
              ? 'SHELL MUTATION LEAKED (cd/export)'
              : (st.sramLeaked ? 'VAULT16 SRAM CORRUPTION!' : 'RO FICR WRITE FAULT!')))
          : (st.optimalSealed
            ? `SEALED · BLAKE3 64e77a1b… · 24/24 Stds · 64 KB VAULT16`
            : `GATE ON · ${st.fmt.label} (${st.fmtEnergyTxt} @ ${st.volLabel})`);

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

        /* PANEL 1: Mode 1 — JCR-1 Det-CBOR 7 Vectors + 5-Format Impedance Tax */
        const c1 = st.jcrLeaked ? pal.rose : (st.vec.valid ? pal.emerald : pal.cyan);
        ui.box(ctx, p1X, topY, p1W, p1H, 10, pal.panel, c1, 1.3);
        ui.hit(p1X, topY, p1W, Math.min(54, p1H), () => {
          const idx = JCR1_VECTORS.findIndex((v) => v.id === p.jcrVector);
          p.jcrVector = JCR1_VECTORS[(idx + 1) % JCR1_VECTORS.length].id;
          p.activeMode = 1;
          if (wbRenderFn) wbRenderFn();
        }, 'Cycle 7 JCR-1 Deterministic CBOR Vectors');

        const pad1 = p1W - 16;
        ctx.fillStyle = c1;
        ctx.font = '600 8.8px "JetBrains Mono", monospace';
        ctx.fillText(fitText(ctx, '1. JCR-1 DET-CBOR (7/7) & IMPEDANCE TAX', pad1), p1X + 8, topY + 14);

        ctx.fillStyle = pal.ink;
        ctx.font = '600 7.8px "JetBrains Mono", monospace';
        ctx.fillText(fitText(ctx, st.vec.short, pad1), p1X + 8, topY + 26);

        const verdictStr = st.vec.valid
          ? `BLAKE3: ${st.vec.blake3.slice(0, 16)}… (Canonical)`
          : (st.gateOn ? `REFUSED: ${st.vec.refusal}` : `LEAKED 0x${st.vec.cborHex} (Gate OFF!)`);
        ctx.fillStyle = st.vec.valid ? pal.emerald : (st.gateOn ? pal.cyan : pal.rose);
        ctx.font = '7.4px "JetBrains Mono", monospace';
        ctx.fillText(fitText(ctx, verdictStr, pad1), p1X + 8, topY + 38);

        if (!compact) {
          /* 7 clickable vector dots */
          const dotY = topY + 46;
          const dotW = Math.floor(pad1 / JCR1_VECTORS.length);
          JCR1_VECTORS.forEach((v, idx) => {
            const dx = p1X + 8 + idx * dotW;
            const sel = v.id === st.vec.id;
            const col = v.valid ? pal.emerald : pal.rose;
            ui.box(ctx, dx, dotY, Math.max(16, dotW - 3), 13, 4, sel ? pal.card : pal.bg, sel ? col : pal.faint, sel ? 1.3 : 0.8);
            ctx.fillStyle = sel ? col : pal.muted;
            ctx.font = '600 6.8px "JetBrains Mono", monospace';
            ctx.fillText(v.valid ? 'P1' : `N${idx}`, dx + 4, dotY + 9.5);
            ui.hit(dx, dotY, dotW, 15, () => {
              p.jcrVector = v.id;
              p.activeMode = 1;
              if (wbRenderFn) wbRenderFn();
            }, `Select ${v.short}`);
          });

          /* 5 Impedance-Tax Format Bars (Log10 scale, M5 Max L3 reported_j) */
          const barTop = dotY + 22;
          const availBarsH = p1H - (barTop - topY) - 18;
          const rowH = Math.max(18, Math.floor(availBarsH / IMPEDANCE_FORMATS.length));
          const maxLog = Math.log10(2053.49);

          IMPEDANCE_FORMATS.forEach((f, idx) => {
            const by = barTop + idx * rowH;
            if (by + 14 > topY + p1H - 12) return;
            const isSel = f.id === st.fmt.id;
            const totTxt = formatEnergyFromPj(f.pjPerRec * st.records);
            const frac = f.mult <= 1 ? 0.09 : Math.min(1, 0.09 + 0.91 * (Math.log10(f.mult) / maxLog));
            const bCol = idx === 0 ? pal.emerald : (idx <= 1 ? pal.cyan : (idx <= 3 ? pal.amber : pal.rose));

            ctx.fillStyle = isSel ? pal.ink : pal.muted;
            ctx.font = isSel ? '600 7.3px "JetBrains Mono", monospace' : '7.1px "JetBrains Mono", monospace';
            ctx.fillText(
              fitText(ctx, `${f.label}: ${f.mult.toFixed(2)}× · ${totTxt}`, pad1),
              p1X + 8,
              by + 6
            );
            ui.box(ctx, p1X + 8, by + 8, pad1, 6, 3, pal.bg, isSel ? bCol : pal.faint, isSel ? 1.1 : 0.7);
            ctx.fillStyle = bCol;
            ctx.fillRect(p1X + 9, by + 9, Math.max(5, Math.floor((pad1 - 2) * frac)), 4);
            ui.hit(p1X + 8, by - 2, pad1, rowH, () => {
              p.formatId = f.id;
              p.activeMode = 1;
              if (wbRenderFn) wbRenderFn();
            }, `Select ${f.label}`);
          });

          ctx.fillStyle = pal.muted;
          ctx.font = '7px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(ctx, `Vol=${st.volLabel} recs · Apple M5 Max L3 reported_j (Bin=${st.binEnergyTxt})`, pad1),
            p1X + 8,
            topY + p1H - 5
          );
        } else {
          ctx.fillStyle = pal.amber;
          ctx.font = '7.3px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(ctx, `${st.volLabel} recs · ${st.fmt.label}: ${st.fmtEnergyTxt} reported_j (${st.fmt.mult}×)`, pad1),
            p1X + 8,
            Math.min(topY + p1H - 5, topY + 51)
          );
        }

        /* PANEL 2 (Top-Right): Mode 2 — 24/24 Open Standards & 11-Host JouleTable */
        const p2H = Math.floor(rightH * 0.48);
        const c2 = st.hookLeaked ? pal.rose : pal.emerald;
        ui.box(ctx, rightX, rightY, rightW, p2H, 10, pal.panel, c2, 1.3);
        const pad2 = rightW - 16;

        ctx.fillStyle = c2;
        ctx.font = '600 8.8px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, `2. 24/24 OPEN STANDARDS & JOULETABLE (${st.filteredStds.length} shown)`, pad2),
          rightX + 8,
          rightY + 14
        );

        /* 24-cell mini conformance matrix (8 cols × 3 rows) */
        const cols = 8;
        const cellGap = 3;
        const cellW = Math.max(12, Math.floor((pad2 - (cols - 1) * cellGap) / cols));
        const gridH = Math.max(24, Math.min(48, p2H - 54));
        const cellH = Math.max(8, Math.floor((gridH - 2 * cellGap) / 3));
        const gridTop = rightY + 20;

        STANDARDS_24.forEach((s, i) => {
          const r = Math.floor(i / cols);
          const c = i % cols;
          const cx = rightX + 8 + c * (cellW + cellGap);
          const cy = gridTop + r * (cellH + cellGap);
          const inFilter = st.crateFilter === 'all' || s.crate === st.crateFilter;
          const isSel = s.dir === st.selectedStd.dir;
          const stroke = isSel ? pal.amber : (inFilter ? pal.emerald : pal.faint);
          ui.box(ctx, cx, cy, cellW, cellH, 3, inFilter ? pal.card : pal.bg, stroke, isSel ? 1.4 : 0.9);
          if (!compact && cellH >= 12) {
            ctx.fillStyle = inFilter ? (isSel ? pal.amber : pal.emerald) : pal.muted;
            ctx.font = '6.4px "JetBrains Mono", monospace';
            ctx.fillText(fitText(ctx, s.dir.slice(0, 5), cellW - 3), cx + 2, cy + cellH - 3);
          }
          ui.hit(cx, cy, cellW, cellH, () => {
            p.stdDir = s.dir;
            p.activeMode = 2;
            if (wbRenderFn) wbRenderFn();
          }, `Inspect ${s.name}`);
        });

        ctx.fillStyle = pal.ink;
        ctx.font = '600 7.5px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, `${st.selectedStd.name} (${st.selectedStd.crate}) · 11/11 JouleTable Hosts`, pad2),
          rightX + 8,
          rightY + p2H - 16
        );
        ctx.fillStyle = st.hookLeaked ? pal.rose : pal.muted;
        ctx.font = '7.1px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, `compress/1: ${st.gateOn ? st.hook.verdict : st.hook.leakVerdict}`, pad2),
          rightX + 8,
          rightY + p2H - 5
        );

        /* PANEL 3 (Bottom-Right): Mode 3 — VAULT16 64 KB SRAM & 9/9 Zero-Bit Silicon */
        const p3Y = rightY + p2H + 5;
        const p3H = rightH - p2H - 5;
        const c3 = (st.sramLeaked || st.ficrLeaked) ? pal.rose : pal.emerald;
        ui.box(ctx, rightX, p3Y, rightW, p3H, 10, pal.panel, c3, 1.3);
        ui.hit(rightX, p3Y, rightW, p3H, () => {
          const order = ['clean_0bit', 'single_1bit_secded', 'double_2bit_0x3c'];
          p.sramFault = order[(order.indexOf(p.sramFault) + 1) % order.length];
          p.activeMode = 3;
          if (wbRenderFn) wbRenderFn();
        }, 'Cycle VAULT16 64 KB SRAM SECDED Fault Mode');

        ctx.fillStyle = c3;
        ctx.font = '600 8.8px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, '3. VAULT16 64 KB SRAM & 9/9 SILICON TARGETS', pad2),
          rightX + 8,
          p3Y + 14
        );

        /* Proportional 16-block (14 Vault + 1 N64 + 1 Stack = 65,536 B) SRAM bar */
        const sramY = p3Y + 20;
        const sramH = Math.max(12, Math.min(20, Math.floor(p3H * 0.2)));
        const segGap = 2;
        const segW = Math.max(6, Math.floor((pad2 - 15 * segGap) / 16));
        for (let b = 0; b < 16; b++) {
          const bx = rightX + 8 + b * (segW + segGap);
          let col = pal.emerald;
          if (b === 14) col = pal.cyan;
          if (b === 15) col = pal.amber;
          if (b === 6 && st.sram.corrupt) {
            col = st.sramLeaked ? pal.rose : (st.sram.doubleBit ? pal.amber : pal.cyan);
          }
          ui.box(ctx, bx, sramY, segW, sramH, 2, pal.card, col, 1.1);
          if (b === 6 && st.sram.corrupt) {
            ctx.fillStyle = col;
            ctx.fillRect(bx + 1, sramY + 1, Math.max(2, segW - 2), Math.max(2, Math.floor((sramH - 2) * (0.45 + 0.5 * pulsePhase))));
          }
        }

        const midLineY = sramY + sramH + 12;
        if (midLineY <= p3Y + p3H - 24) {
          ctx.fillStyle = pal.ink;
          ctx.font = '7.3px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(ctx, '57,344B (14×4KB · 7,168 LUT6) + 4KB N64 + 4KB Stack = 65,536B', pad2),
            rightX + 8,
            midLineY
          );
        }

        ctx.fillStyle = st.sramLeaked ? pal.rose : pal.cyan;
        ctx.font = '600 7.3px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, st.gateOn ? st.sram.onTxt : st.sram.offTxt, pad2),
          rightX + 8,
          p3Y + p3H - 15
        );
        ctx.fillStyle = pal.muted;
        ctx.font = '7.1px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, `9/9 Zero-Bit Targets · #${st.target.idx} (${st.target.regime}) · Never Cross-Summed`, pad2),
          rightX + 8,
          p3Y + p3H - 4
        );
      },

      telemetry(p) {
        const st = computeState(p);
        return [
          {
            label: 'JCR-1 Det-CBOR & Impedance',
            value: st.vec.valid
              ? `BLAKE3 64e77a1b… · ${st.fmt.mult.toFixed(2)}× (${st.fmtEnergyTxt})`
              : (st.gateOn ? `Refused (${st.vec.pill})` : `LEAKED ${st.vec.pill}!`),
            tone: st.jcrLeaked ? 'rose' : (st.vec.valid ? 'emerald' : 'cyan')
          },
          {
            label: 'Open Standards & JouleTable',
            value: st.hookLeaked
              ? 'Shell Mutation Leaked!'
              : '24/24 Conformant · 11/11 Hosts ★',
            tone: st.hookLeaked ? 'rose' : 'emerald'
          },
          {
            label: 'VAULT16 64 KB SRAM & fpos',
            value: (st.sramLeaked || st.ficrLeaked)
              ? 'SRAM / RO FICR Corrupted!'
              : (st.sram.doubleBit ? '0x3C Trap Safe · 65,536 B' : '7,168 LUT6s · SECDED + FICR OK'),
            tone: (st.sramLeaked || st.ficrLeaked) ? 'rose' : 'emerald'
          },
          {
            label: '9/9 Zero-Bit Liquid Silicon',
            value: `#${st.target.idx} ${st.target.regime} · 0-Bit Drift (⊥ Un-Summed)`,
            tone: 'emerald'
          }
        ];
      },

      checkGoal(step, p) {
        if (step === 2) {
          return (
            !p.ucbGate &&
            (p.jcrVector !== 'jcr1-pos-01-sorted-length-first' ||
              p.hookCmd !== 'clean_cargo' ||
              p.sramFault !== 'clean_0bit' ||
              p.ficrOp === 'write_ro_ficr')
          );
        }
        if (step === 3) {
          return (
            Boolean(p.ucbGate) &&
            p.jcrVector === 'jcr1-pos-01-sorted-length-first' &&
            p.formatId === 'fixed_binary_struct' &&
            p.hookCmd === 'clean_cargo'
          );
        }
        return false;
      }
    };
  });

  /* Hide #lab21-workbench whenever the user navigates to Labs #1..#20 */
  if (window.openieTutorials && typeof window.openieTutorials.openLab === 'function' && !window.__oeLab21Wrapped) {
    window.__oeLab21Wrapped = true;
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
