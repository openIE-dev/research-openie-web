/* OpenIE Interactive Tutorials Hub — Lab 23: UCB v2.0.0 24-Crate Capstone & Derived Ideal Language (candidate L*_φ): BondWord(u32), ucb-arrive 270/270 & Landauer v3 selected23 */
(function () {
  const REG = window.OE_TUTORIALS;
  if (!REG) return;

  const LAB_ID = 'lab-23-ucb-v2-0-threebody-arrive-lstar';

  /* Mode 1: BondWord(u32) 256B Port-and-Effect Calculus, BOND-F3 144/144 Mutant Crucible & 144/144 Landed(m,L) (/data/bonding-arrive-v1-9-conformance.json & /data/bond-interfaces-64.jsonl) */
  const MOLECULES = [
    {
      id: 'mol-01-content-addressed-lru-cache',
      short: 'mol-01 · Content-Addressed LRU Cache (55,020 pJ ★)',
      pill: 'mol-01 · CAS LRU ★',
      atoms: ['V1:0x00002408', 'S6:0x0080840a', 'R7:0x00018653', 'G0:0x00100857'],
      fpHex: '0x4000000080510040',
      cidPrefix: '522f3b5ccc0d5bac',
      joulePj: 55020,
      note: 'Decision D2: ext(S6)=false for internal ring window state; I1..I5 hold across all 6 target languages.'
    },
    {
      id: 'mol-02-resilient-idempotent-http-client',
      short: 'mol-02 · Resilient Idempotent HTTP Client (D3 I4)',
      pill: 'mol-02 · HTTP Retry',
      atoms: ['C4:0x00046151', 'T3:0x220a0454', 'E0:0x00040955', 'G2:0x10182857'],
      fpHex: '0x4400010808001000',
      cidPrefix: 'a84c19e0f41277d3',
      joulePj: 55020,
      note: 'Decision D3: C4 ShortCircuitGuard moved from [C4] witness slot to data-path guard so G-only witness I4 holds 24/24.'
    },
    {
      id: 'mol-10-fenced-quorum-state-machine',
      short: 'mol-10 · Fenced Quorum State Machine (D1 ⊗ vs &)',
      pill: 'mol-10 · Quorum FSM',
      atoms: ['S7:0x2080c50a', 'T0:0x0202840c', 'T7:0x2202870c', 'G6:0x0012c857'],
      fpHex: '0x4000008100800100',
      cidPrefix: 'c1907b3a82de4109',
      joulePj: 55020,
      note: 'Decision D1: splits parallel composition into disjoint CommutingPar (⊗) vs shared-carrier COORD (&).'
    },
    {
      id: 'mol-24-lut6-downward-compiled-router',
      short: 'mol-24 · LUT6 Downward-Compiled Router (O(1))',
      pill: 'mol-24 · LUT6 Router',
      atoms: ['V3:0x00002108', 'C7:0x00006151', 'E4:0x00040955', 'G1:0x10110857'],
      fpHex: '0x0200100000008008',
      cidPrefix: 'f3129d884ab012e4',
      joulePj: 9170,
      note: 'Compiles guarded dispatch into bounded LUT6 routing with 6/6 BOND-F3 mutants killed (0 survived).'
    }
  ];

  const BOND_MUTANTS = {
    clean_well_bonded: {
      id: 'clean_well_bonded',
      short: 'Clean BondWord(u32) DAG · I1–I5 Verified ★',
      pill: 'Clean I1–I5 (24/24) ★',
      adversarial: false,
      killedBy: 'Admitted (0 violations)',
      onVerdict: 'WELL-BONDED · I1 homomorphic · I2 local writes (64/64) · I3 mediated · I4 G-only · I5 AC-canonical',
      offVerdict: 'Nominal BondTerm DAG (adversarial mutant check disabled)',
      detail: '256-byte BondWord(u32) table checks 16,383 nodes in linear O(n) time with 0 untypable SWE-sweep repairs.'
    },
    seq_sort_mismatch: {
      id: 'seq_sort_mismatch',
      short: 'BOND-F3 #1 · Port Sort Mismatch in Seq (;)',
      pill: 'Sort Mismatch (;)',
      adversarial: true,
      killedBy: 'check_bond typechecker (120/144)',
      onVerdict: 'KILLED @ check_bond · PortSortMismatch { out_sort: Digest, expected_in: Coll } (144/144 killed)',
      offVerdict: 'ILL-SORTED WIRE ESCAPED · Digest piped into Coll consumer without check_bond!',
      detail: 'Sequential composition f ; g requires out_sort(f) compatible with in_sort(g) in the packed u32 word.'
    },
    parallel_shared_write_race: {
      id: 'parallel_shared_write_race',
      short: 'BOND-F3 #2 · Shared Write Mask in Disjoint (⊗)',
      pill: 'Disjoint ⊗ Write Race',
      adversarial: true,
      killedBy: 'check_bond wr_mask (120/144)',
      onVerdict: 'KILLED @ check_bond · DisjointParHazard { wr_overlap: 0x04 } (Decision D1 ⊗ vs & enforced)',
      offVerdict: 'DATA RACE ESCAPED · Overlapping S-stratum writes merged under disjoint ⊗!',
      detail: 'Disjoint parallel ⊗ forbids overlapping wr_mask bits (wr_a & (wr_b | rd_b) != 0); shared state must use &.'
    },
    unmediated_ext_i3: {
      id: 'unmediated_ext_i3',
      short: 'BOND-F3 #3 · Unmediated ext=true Boundary (I3)',
      pill: 'Unmediated ext=true (I3)',
      adversarial: true,
      killedBy: 'check_bond I3 mediation (120/144)',
      onVerdict: 'KILLED @ check_bond · UnmediatedExternalEffect { atom: T1_BoundedChannel, missing_cap_e: true }',
      offVerdict: 'CAPABILITY BYPASS ESCAPED · External effect T1/S2 executed without E0..E7 mediation!',
      detail: 'Invariant I3 (Complete Mediation, 24/24): every ext=true atom requires dominating E-stratum capability mediation.'
    },
    non_g_witness_i4: {
      id: 'non_g_witness_i4',
      short: 'BOND-F3 #4 · Non-G Witness [C4] Smuggled (I4)',
      pill: 'Non-G Witness [C4] (I4)',
      adversarial: true,
      killedBy: 'check_bond I4 witness (120/144)',
      onVerdict: 'KILLED @ check_bond · NonGateWitnessForbidden { atom: C4_ShortCircuitGuard, sigma: 1 != 7 }',
      offVerdict: 'FAKE PROOF WITNESS ESCAPED · Control guard [C4] posed as G-stratum verification!',
      detail: 'Invariant I4 (24/24): bracketed witness slots [w] admit only sigma=7 (G0..G7) verification generators.'
    },
    behavioral_gate_mutant: {
      id: 'behavioral_gate_mutant',
      short: 'BOND-F3 #6 · Same-Sort Operand Swap (G1 Gate)',
      pill: 'Same-Sort Swap (24/144)',
      adversarial: true,
      killedBy: 'G1 behavioral gate (+24 -> 144/144)',
      onVerdict: 'KILLED @ G1_MutantKillCompleteness · Type-valid swap caught by Spec ⊥ Impl oracle (144/144 = 100.0%)',
      offVerdict: 'SEMANTIC SWAP ESCAPED · Pure sort check passed without G1 behavioral crucible!',
      detail: '120/144 mutants die in pure check_bond; the remaining 24/144 same-sort edits die in G1 (0 survived, CP95 <= 0.0206).'
    }
  };

  const LANDED_LANGS = [
    { id: 'rust', label: 'Rust', exact: 24 },
    { id: 'python', label: 'Python', exact: 24 },
    { id: 'typescript', label: 'TypeScript', exact: 24 },
    { id: 'c', label: 'C99', exact: 24 },
    { id: 'go', label: 'Go', exact: 24 },
    { id: 'wat', label: 'WebAssembly (WAT)', exact: 24 }
  ];

  /* Mode 2: Table 4 (selected21) vs Fleming-Wallace Geometric-Mean Landauer v3 (selected23) & TBS-F1..TBS-F6 (/data/landauer-v3-40.jsonl & /data/threebody-v2-0-conformance.json) */
  const LANDAUER_COHORT_SAMPLE = [
    { lang: 'C', eMilli: 622, v2: 1.00, v3: 1.00, cls: 'A', v2In: true, v3In: true, flip: false, note: 'Anchor (lambda_I=1.00, sigma=1.00)' },
    { lang: 'Rust', eMilli: 867, v2: 1.03, v3: 1.04, cls: 'A', v2In: true, v3In: true, flip: false, note: 'lambda_I=1.30 * sigma=0.80 = 1.04' },
    { lang: 'C++', eMilli: 800, v2: 1.34, v3: 1.30, cls: 'A', v2In: true, v3In: true, flip: false, note: '10 CLBG raw-log tasks' },
    { lang: 'Go', eMilli: 733, v2: 3.23, v3: 2.44, cls: 'A', v2In: true, v3In: true, flip: false, note: 'lambda_I=1.63 * sigma=1.50 = 2.45' },
    { lang: 'OCaml', eMilli: 778, v2: 2.40, v3: 2.51, cls: 'A', v2In: true, v3In: true, flip: false, note: '9 CLBG raw-log tasks' },
    { lang: 'F#', eMilli: 756, v2: 4.13, v3: 2.67, cls: 'A', v2In: false, v3In: true, flip: false, delta: 'PROMOTED (4.13 -> 2.67)', note: 'Outlier regex-redux skew removed by geomean' },
    { lang: 'JavaScript', eMilli: 689, v2: 4.45, v3: 3.26, cls: 'A', v2In: false, v3In: true, flip: true, delta: 'PROMOTED · Boundary (4.45 -> 3.26)', note: 'V8 JIT · lambda_I=5.37 * sigma=0.61' },
    { lang: 'TypeScript', eMilli: 778, v2: 21.50, v3: 3.74, cls: 'A', v2In: false, v3In: true, flip: true, delta: 'PROMOTED · Boundary (21.50 -> 3.74)', note: '6 comparable tasks; Table-4 unweighted outlier fixed' },
    { lang: 'Haskell', eMilli: 800, v2: 3.10, v3: 3.82, cls: 'A', v2In: true, v3In: true, flip: true, delta: 'RETAINED · Boundary (3.10 -> 3.82)', note: 'Near rho <= 4.0 cutoff (boundary-sensitive)' },
    { lang: 'Dart', eMilli: 711, v2: 3.83, v3: 4.48, cls: 'A', v2In: true, v3In: false, flip: true, delta: 'DEMOTED · Boundary (3.83 -> 4.48)', note: 'Crosses rho > 4.0 under Fleming–Wallace geomean' },
    { lang: 'Python', eMilli: 733, v2: 75.88, v3: 31.80, cls: 'A', v2In: false, v3In: false, flip: false, note: 'Demoted in both (lambda_I=73.0 * sigma=0.44)' },
    { lang: 'SQL', eMilli: 511, v2: null, v3: null, cls: 'D', v2In: false, v3In: false, flip: false, note: 'Class D non-convertible declarative DSL' }
  ];

  const TBS_FALSIFIERS = [
    {
      id: 'TBS-F1',
      edge: 'Directed Cycle Ratchet (Theory -> Language -> Fabric -> Theory)',
      summary: 'One verified G0 reuse turn cuts unchecked handoffs (18 -> 0) and dynamic energy (357,259 uJ -> 9.17 nJ Thor INA3221 measured_j).'
    },
    {
      id: 'TBS-F2',
      edge: 'Intent <-> Language (7-Stratum Expressiveness vs Node Count)',
      summary: '7-stratum expressiveness E(L) separates verification/concurrency-complete languages from high-node-count markup/DSLs.'
    },
    {
      id: 'TBS-F3',
      edge: 'Intent <-> Language (Kolmogorov Proxy 448‰ vs Shannon 312‰)',
      summary: 'Homomorphic A3 byte-to-BondTerm compression separates ceremonial boilerplate (448‰) from uniform-entropy sugar (312‰).'
    },
    {
      id: 'TBS-F4',
      edge: 'Intent <-> Language (Open-Vocabulary Residual Honesty)',
      summary: 'F-4 retired: constructs outside f(theta, gamma, S) surface in explicit residual_node_types (0 hidden across 350 grammars).'
    },
    {
      id: 'TBS-F5',
      edge: 'Tri-Interface Completeness (Intent-Language / Language-Fabric / Market-Selection)',
      summary: 'Every audited handoff defect maps uniquely to Intent-Language, Language-Fabric, or Vendor Market-Selection.'
    },
    {
      id: 'TBS-F6',
      edge: 'Market-Selection (265 Primitives / 34 Families / 33 Silicon / 232 Gaps)',
      summary: 'Closing empty Periodic Stack cells (8088 440 ms -> TMS320C25 217 us FFT; Tier-6 LUT 28.98 nJ) beats popular-slice emulation.'
    }
  ];

  /* Mode 3: Study #35 Three Distinct Objects & Computational Floors phi (/data/lstar/reconciliation-ledger.json & l-star-*.json) */
  const THREE_OBJECTS = {
    census_131_theta88: {
      id: 'census_131_theta88',
      pill: '131 Census v1 (θ≈8.8% G1 · Retired Headline)',
      short: 'Object 1 · Census v1: 131 Surface AST Names (θ ≈ 8.8% G1 Cutoff)',
      cardinalityTxt: '131 @ θ≈8.8% → 45±1 @ θ=25% → 17–19 usage-weighted',
      isDerived: false,
      role: 'Historical intermediate Tree-sitter AST mapping table (retired as universal destination)',
      verdict: 'FALSIFIED AS UNIVERSAL DESTINATION (IDL-F1/F2/F4/F11/F12): depends on arbitrary θ≈8.8% cutoff (21/240 grammars) and duplicates for/while/do-while surface sugar.'
    },
    n64_ir_basis: {
      id: 'n64_ir_basis',
      pill: '64 N64 Generators (8×8 BondWord Compiler IR)',
      short: 'Object 2 · 64 N64 Semantic Generators (UCB v2.0.0 @ 26f9f2a)',
      cardinalityTxt: '64 Fixed-Width Generators (8 Strata × 8 · 17,920-bit MDL)',
      isDerived: true,
      role: 'Deterministic Cleanroom / UCB compiler lowering algebra in one u64 bitmask + 256B BondWord(u32) table',
      verdict: 'CONDITIONAL IR OPTIMUM: Lean 4.36.0 proves 64-bit u64 MDL optimality over the pinned 131-row matrix—an intermediate lowering IR, not a claim of 64 user-facing primitives.'
    },
    candidate_lstar_phi: {
      id: 'candidate_lstar_phi',
      pill: 'candidate L*_φ (Derived Formula · Still Refining) ★',
      short: 'Object 3 · candidate L*_φ = argmin Λ(C) (First-Principles Formula ★)',
      cardinalityTxt: '~5 (Turing) to ~10–12 (Finite+Interaction+Landauer)',
      isDerived: true,
      role: 'Differential (U, O, R) ruler across 12,117 languages (323 scored, 11,794 catalogued_and_unscored, 0 invented)',
      verdict: 'WAVE-1 CANDIDATE (S1/S10/S11/S16/S21, 19 bit-identical artifacts): zero frequency threshold θ; keeps c iff non-macro-expressible (Felleisen) or ρ_enc(c) > κ = 4.0.'
    }
  };

  const LSTAR_FLOORS = [
    {
      id: 'finite-interaction-landauer',
      pill: 'Working Floor · Finite + Interaction + Landauer (~10–12) ★',
      short: 'Finite-State + Interaction + Landauer (Working Floor: ~10–12 Open / 11 @ κ=4)',
      expOnly: 8,
      withKappa: 11,
      intervalTxt: '~10–12 open (8 expressiveness + products/sums ρ_enc=7.08× > κ=4.0)',
      primitives: 'guarded_choice, reactive_time_loop, effect_handler_delimited, lambda_abstraction, algebraic_product_sum_recursive (7.08× warm M5 Max > κ=4), reference_cell (4.85×), parallel_composition, channel_interaction, capability_token (0|1), abstract_existential_type, refinement_spec (0|1)',
      survival: 'PASSES IDL-F5 & IDL-F6: models real finite-memory transducers coupled to external channels, paying >= k_B T ln 2 per erased bit.'
    },
    {
      id: 'turing-1936',
      pill: 'Turing / Church 1936 (~5 Expressiveness / 7 @ κ=4)',
      short: 'Untyped Turing / Church / Kleene 1936 (~5 Expressiveness / 7 @ κ=4)',
      expOnly: 5,
      withKappa: 7,
      intervalTxt: '5 expressiveness-only (7 when κ=4 admits data + branch)',
      primitives: 'lambda_abstraction, guarded_choice (>2.7× Church bool), unbounded_recursion_or_loop, reference_cell (Felleisen 1991), control_operator_delimited (Felleisen 1991)',
      survival: 'FAILS IDL-F6 ON SHIPPED SILICON: omits concurrency, channel interaction (encoded via fictional infinite tape), existential sealing, and verification.'
    },
    {
      id: 'reversible-landauer',
      pill: 'Reversible Bennett / Toffoli (9 Exp / 12 @ κ=4)',
      short: 'Reversible / Landauer-Bounded Floor (Bennett 1973 / Toffoli 1980: 9 / 12)',
      expOnly: 9,
      withKappa: 12,
      intervalTxt: '9 expressiveness / 12 @ κ=4 (explicit_priced_erase separated)',
      primitives: 'bijective_guarded_swap, reversible_time_loop, linear_lambda, linear_product_sum, reversible_update_xor_add, explicit_priced_erase, parallel_composition, linear_channel, capability_linear_handle, existential_type, invertibility_spec',
      survival: 'THERMODYNAMIC FLOOR: decomposes destructive overwrite into zero-floor bijective update + explicit k_B T ln 2 bit erasure (FIPS 197 S-box 256/256 bijective).'
    },
    {
      id: 'energy-landscape',
      pill: 'S21 Energy-Landscape Hopfield / Ising (9 / 10)',
      short: 'Non-Discrete Energy-Landscape Floor (Hopfield 1982 / Ising 2016: +settle)',
      expOnly: 9,
      withKappa: 10,
      intervalTxt: '9 / 10 primitives (adds physical settle_relaxation beside step)',
      primitives: 'energy_barrier_branch, settle_relaxation (dx/dt = -grad H), outer_epoch_step, hamiltonian_coupling, spin_phase_field, readout_threshold_erase, coupled_field_parallelism, boundary_clamp_channel, sealed_sub_hamiltonian, spectral_gap_bound',
      survival: 'S21 SUBSTRATE CHECK PASS: all 7 strata survive on non-discrete Ising/Hopfield hardware when settle joins step and stack handlers stay on the outer orchestrator.'
    }
  ];

  const DEPTH_LEVELS = [
    { id: 'plain', label: '1 · Plain' },
    { id: 'visual', label: '2 · Visual' },
    { id: 'builder', label: '3 · Builder' },
    { id: 'formal', label: '4 · Full Spec' }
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

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function readDocDepth() {
    const d = (document.documentElement.getAttribute('data-gw-depth') || document.documentElement.getAttribute('data-reading-depth') || 'visual').toLowerCase();
    return ['plain', 'visual', 'builder', 'formal'].includes(d) ? d : 'visual';
  }

  function computeState(p) {
    const mol = MOLECULES.find((m) => m.id === p.moleculeId) || MOLECULES[0];
    const mutant = BOND_MUTANTS[p.bondMutant] || BOND_MUTANTS.clean_well_bonded;
    const landedLang = LANDED_LANGS.find((l) => l.id === p.landedLang) || LANDED_LANGS[0];
    const isV3 = p.landauerRule !== 'v2_table4';
    const langFocus = LANDAUER_COHORT_SAMPLE.find((r) => r.lang === p.focusLang) || LANDAUER_COHORT_SAMPLE[6];
    const tbs = TBS_FALSIFIERS.find((f) => f.id === p.tbsId) || TBS_FALSIFIERS[5];
    const obj = THREE_OBJECTS[p.lstarObject] || THREE_OBJECTS.candidate_lstar_phi;
    const floor = LSTAR_FLOORS.find((f) => f.id === p.lstarFloor) || LSTAR_FLOORS[0];
    const gateOn = Boolean(p.ucbV20Gate);

    const mutantLeaked = mutant.adversarial && !gateOn;
    const table4Skew = !isV3;
    const censusConflated = obj.id === 'census_131_theta88' && !gateOn;
    const anyLeak = mutantLeaked || censusConflated;

    const optimalSealed =
      gateOn &&
      !mutant.adversarial &&
      isV3 &&
      obj.id === 'candidate_lstar_phi' &&
      floor.id === 'finite-interaction-landauer';

    return {
      mol,
      mutant,
      landedLang,
      isV3,
      langFocus,
      tbs,
      obj,
      floor,
      gateOn,
      mutantLeaked,
      table4Skew,
      censusConflated,
      anyLeak,
      optimalSealed
    };
  }

  let wbRoot = null;
  let wbRenderFn = null;

  function ensureStyles() {
    if (document.getElementById('oe-lab23-styles')) return;
    const st = document.createElement('style');
    st.id = 'oe-lab23-styles';
    st.textContent = `
      .lab23-wb {
        border: 1px solid var(--tut-border);
        border-radius: 12px;
        background: var(--tut-card-bg);
        padding: 0.85rem;
        min-width: 0;
        max-width: 100%;
        box-sizing: border-box;
      }
      .lab23-top-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.45rem;
        margin-bottom: 0.65rem;
      }
      .lab23-depth-group {
        display: flex;
        flex-wrap: wrap;
        gap: 0.35rem;
        min-width: 0;
        max-width: 100%;
      }
      .lab23-tabs {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.45rem;
        margin-bottom: 0.75rem;
      }
      @media (max-width: 740px) {
        .lab23-tabs { grid-template-columns: minmax(0, 1fr); }
      }
      .lab23-tab, .lab23-pill, .lab23-depth-btn {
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
      .lab23-depth-btn {
        padding: 0.35rem 0.58rem;
        font-size: 0.68rem;
        text-align: center;
        flex: 1 1 auto;
      }
      .lab23-tab[aria-selected="true"],
      .lab23-pill[aria-pressed="true"],
      .lab23-depth-btn[aria-pressed="true"] {
        border-color: var(--tut-cyan);
        background: rgba(34, 211, 238, 0.13);
        color: var(--tut-cyan);
        font-weight: 600;
      }
      .lab23-pill.is-emerald[aria-pressed="true"] {
        border-color: var(--tut-emerald);
        background: rgba(16, 185, 129, 0.15);
        color: var(--tut-emerald);
      }
      .lab23-pill.is-amber[aria-pressed="true"] {
        border-color: var(--tut-amber);
        background: rgba(245, 158, 11, 0.15);
        color: var(--tut-amber);
      }
      .lab23-pill.is-rose[aria-pressed="true"] {
        border-color: var(--tut-rose);
        background: rgba(244, 63, 94, 0.14);
        color: var(--tut-rose);
      }
      .lab23-grid-pills {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(144px, 100%), 1fr));
        gap: 0.42rem;
        min-width: 0;
        max-width: 100%;
      }
      .lab23-lang-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(126px, 100%), 1fr));
        gap: 0.38rem;
        min-width: 0;
        max-width: 100%;
      }
      .lab23-readout {
        margin-top: 0.58rem;
        padding: 0.6rem 0.72rem;
        border-radius: 8px;
        border: 1px solid var(--tut-border);
        background: var(--tut-panel-bg);
        font-family: var(--font-mono);
        font-size: 0.73rem;
        line-height: 1.45;
        min-width: 0;
        max-width: 100%;
        box-sizing: border-box;
        overflow-wrap: anywhere;
      }
      .lab23-plain-note {
        margin-bottom: 0.6rem;
        padding: 0.58rem 0.72rem;
        border-radius: 8px;
        border-left: 3px solid var(--tut-amber);
        background: var(--tut-panel-bg);
        font-size: 0.8rem;
        line-height: 1.5;
        color: var(--tut-text);
        min-width: 0;
        max-width: 100%;
        box-sizing: border-box;
        overflow-wrap: anywhere;
      }
    `;
    document.head.appendChild(st);
  }

  function isLab23Active() {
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
      wbRoot.id = 'lab23-workbench';
      wbRoot.className = 'lab23-wb';
      wbRoot.setAttribute('aria-label', 'UCB v2.0.0 BondWord(u32), Landauer v3 selected23 & Study #35 candidate L*_phi Inspector');
      controlsEl.insertAdjacentElement('afterend', wbRoot);
    }

    wbRenderFn = function renderWb() {
      syncAllControlsAria();
      if (!wbRoot) return;
      if (!isLab23Active()) {
        wbRoot.hidden = true;
        return;
      }
      wbRoot.hidden = false;
      const st = computeState(params);
      const mode = Number(params.activeMode) || 1;
      const depth = params.viewDepth || readDocDepth();

      const depthBtns = DEPTH_LEVELS.map((d) => (
        `<button type="button" class="lab23-depth-btn" aria-pressed="${depth === d.id}" data-wb23-depth="${d.id}">${escapeHtml(d.label)}</button>`
      )).join('');

      const plainLead = depth === 'plain'
        ? `<div class="lab23-plain-note"><strong class="tone-amber">In Plain Words:</strong> Instead of trusting common syntax habits (<code>131</code> counted AST names), <code>UCB v2.0.0</code> checks that every software piece plugs into the next safely (<code>BondWord(u32)</code> killing <code>144/144</code> wiring bugs), measures geometric-mean energy fairly across tasks (<code>selected23</code>), and derives the smallest non-wasteful building-block set (<code>candidate L*_&phi;</code>) for a stated computer model.</div>`
        : '';

      const tabsHtml = `
        <div class="lab23-top-bar">
          <span style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted)">
            UCB v2.0.0 (@ 26f9f2a · 24 Crates · 350 Grammars) &amp; Study #35 Wave-1
          </span>
          <div class="lab23-depth-group" role="group" aria-label="Four-depth progressive disclosure">${depthBtns}</div>
        </div>
        ${plainLead}
        <div class="lab23-tabs" role="tablist" aria-label="Lab 23 interactive modes">
          <button type="button" role="tab" class="lab23-tab" id="lab23-tab-1" aria-controls="lab23-panel" aria-selected="${mode === 1}" data-wb23-mode="1">
            Mode 1 · BondWord(u32), 144/144 BOND-F3 &amp; Landed(m,L)
          </button>
          <button type="button" role="tab" class="lab23-tab" id="lab23-tab-2" aria-controls="lab23-panel" aria-selected="${mode === 2}" data-wb23-mode="2">
            Mode 2 · Landauer v3 selected23 &amp; TBS-F1..F6 (265/34/232)
          </button>
          <button type="button" role="tab" class="lab23-tab" id="lab23-tab-3" aria-controls="lab23-panel" aria-selected="${mode === 3}" data-wb23-mode="3">
            Mode 3 · Three Distinct Objects: 131 vs 64 N64 vs candidate L*_&phi;
          </button>
        </div>
      `;

      let panelBody = '';
      if (mode === 1) {
        const molBtns = MOLECULES.map((m) => (
          `<button type="button" class="lab23-pill is-emerald" aria-pressed="${m.id === st.mol.id}" data-wb23-mol="${m.id}">
            <strong>${escapeHtml(m.pill)}</strong><br/>
            <span style="color:var(--tut-muted)"><code>${escapeHtml(m.fpHex)}</code></span>
          </button>`
        )).join('');

        const mutBtns = Object.values(BOND_MUTANTS).map((bm) => (
          `<button type="button" class="lab23-pill ${bm.adversarial ? 'is-rose' : 'is-emerald'}" aria-pressed="${bm.id === st.mutant.id}" data-wb23-mut="${bm.id}">
            <strong>${escapeHtml(bm.pill)}</strong><br/>
            <span style="color:var(--tut-muted)">${escapeHtml(bm.killedBy)}</span>
          </button>`
        )).join('');

        const langBtns = LANDED_LANGS.map((l) => (
          `<button type="button" class="lab23-pill is-emerald" aria-pressed="${l.id === st.landedLang.id}" data-wb23-llang="${l.id}">
            <strong>${escapeHtml(l.label)}</strong> · ${l.exact}/24<br/>
            <span style="color:var(--tut-muted)">cid_eq=true · &alpha;_drift=0</span>
          </button>`
        )).join('');

        const verdictTone = st.mutantLeaked ? 'tone-rose' : (st.mutant.adversarial ? 'tone-cyan' : 'tone-emerald');
        const builderSpecHtml = (depth === 'builder' || depth === 'formal')
          ? `<div class="lab23-readout">
              <strong class="tone-cyan">${depth === 'formal' ? 'Formal Spec &amp; Lean 4.36.0 Invariants (12 Theorems · 0 sorry)' : 'Builder Receipt &amp; CLI Verification'}</strong><br/>
              ${depth === 'formal'
                ? `<code>BondWord(u32)</code> packs <code>(sigma, in_sort, out_sort, rd_mask, wr_mask, ext)</code> in <code>256 B</code> (<code>/data/bond-interfaces-64.jsonl</code> SHA-256 <code>ed9a7f1e…</code>) · <code>I1</code> <code>&Phi;(a &oplus; b) = &Phi;(a) | &Phi;(b)</code> · <code>I2</code> <code>wr_mask(g) &sube; {sigma(g)}</code> (<code>64/64</code>) · <code>I3</code> complete mediation (<code>24/24</code>) · <code>I4</code> G-only witness (<code>24/24</code>) · <code>I5</code> AC canonical CID · Clopper–Pearson 95% upper escape <code>&le; 0.02059</code>.`
                : `<code>cargo test -p ucb-arrive --release</code> · <code>/data/bonding-arrive-v1-9-conformance.json</code> (BLAKE3 <code>6501f169…</code>) · <code>ucb-arrive</code> closes 7 missing Constellation-270 names (<code>Austral, Ezhil, Nadeshiko, Alusus, PARI/GP, FORM, Cadabra</code> &rarr; <code>270/270</code>, ledger head <code>61511511…</code>, <code>350/350</code> grammars in v2.0.0).`}
            </div>`
          : '';

        panelBody = `
          <div id="lab23-panel" role="tabpanel" aria-labelledby="lab23-tab-1">
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin-bottom:0.35rem">
              Select a canonical software molecule (<code>24/24</code> well-bonded across <code>256 B</code> <code>BondWord(u32)</code> interfaces):
            </div>
            <div class="lab23-grid-pills">${molBtns}</div>
            <div class="lab23-readout">
              <strong class="tone-emerald">✓ ${escapeHtml(st.mol.id)}</strong> · footprint <code>${escapeHtml(st.mol.fpHex)}</code> · CID <code>${escapeHtml(st.mol.cidPrefix)}…</code><br/>
              <span style="color:var(--tut-muted)">Packed words: <code>${escapeHtml(st.mol.atoms.join(' · '))}</code> · <code>measured_j</code> ref: <code>${st.mol.joulePj.toLocaleString()} pJ</code> (Thor INA3221 G0) · ${escapeHtml(st.mol.note)}</span>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin:0.62rem 0 0.3rem">
              Inject a <code>BOND-F3</code> single-edit composition mutant (<code>144 / 144</code> killed = <code>120</code> pure <code>check_bond</code> + <code>24</code> G1 gate, <code>0</code> escaped):
            </div>
            <div class="lab23-grid-pills">${mutBtns}</div>
            <div class="lab23-readout">
              <strong class="${verdictTone}">${escapeHtml(st.gateOn ? st.mutant.onVerdict : st.mutant.offVerdict)}</strong><br/>
              <span style="color:var(--tut-muted)">${escapeHtml(st.mutant.detail)}</span>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin:0.62rem 0 0.3rem">
              <code>Landed(m, L)</code> 6-Language Round-Trip Acceptance (<code>24 &times; 6 = 144 / 144</code> exact) &amp; <code>ucb-arrive</code> <code>270/270</code> Closure:
            </div>
            <div class="lab23-lang-grid">${langBtns}</div>
            <div class="lab23-readout">
              <strong class="tone-emerald">✓ Landed(${escapeHtml(st.mol.pill)}, ${escapeHtml(st.landedLang.label)}) = EXACT (${st.landedLang.exact}/24 · 144/144 total)</strong> · <code>cid_eq = true</code> · <code>strata_exact = [true; 8]</code> · <code>residual_unmapped = []</code>
            </div>
            ${builderSpecHtml}
          </div>
        `;
      } else if (mode === 2) {
        const ruleBtns = [
          ['v2_table4', 'Table 4 Arithmetic Mean (selected21 · Skewed)', 'is-amber'],
          ['v3_geomean', 'ucb-threebody Fleming–Wallace Geomean v3 (selected23 ★)', 'is-emerald']
        ].map(([rid, lbl, cls]) => (
          `<button type="button" class="lab23-pill ${cls}" aria-pressed="${(rid === 'v3_geomean') === st.isV3}" data-wb23-rule="${rid}">
            <strong>${escapeHtml(lbl)}</strong>
          </button>`
        )).join('');

        const langCards = LANDAUER_COHORT_SAMPLE.map((r) => {
          const rho = st.isV3 ? r.v3 : r.v2;
          const inc = st.isV3 ? r.v3In : r.v2In;
          const rhoTxt = rho === null ? 'n/a (DSL)' : `${rho.toFixed(2)}×`;
          const badgeCls = r.flip ? 'is-amber' : (inc ? 'is-emerald' : 'is-rose');
          return `<button type="button" class="lab23-pill ${badgeCls}" aria-pressed="${r.lang === st.langFocus.lang}" data-wb23-flang="${escapeHtml(r.lang)}">
            <strong>${escapeHtml(r.lang)} · ${rhoTxt}</strong><br/>
            <span style="color:var(--tut-muted)">${inc ? (st.isV3 ? 'selected23 ✓' : 'selected21 ✓') : 'demoted/DSL'}${r.flip ? ' · flip!' : ''}</span>
          </button>`;
        }).join('');

        const tbsBtns = TBS_FALSIFIERS.map((f) => (
          `<button type="button" class="lab23-pill is-emerald" aria-pressed="${f.id === st.tbs.id}" data-wb23-tbs="${f.id}">
            <strong>${escapeHtml(f.id)} · PASS ★</strong><br/>
            <span style="color:var(--tut-muted)">${escapeHtml(f.edge.split('(')[0].trim())}</span>
          </button>`
        )).join('');

        const builderSpec2 = (depth === 'builder' || depth === 'formal')
          ? `<div class="lab23-readout">
              <strong class="tone-cyan">${depth === 'formal' ? 'Fleming–Wallace Invariance &amp; Two-Factor Decomposition' : 'Builder Ledger &amp; Sensitivity Sweep'}</strong><br/>
              ${depth === 'formal'
                ? `Normalized ratio aggregation requires the geometric mean (Fleming &amp; Wallace 1986): arithmetic means over normalized benchmarks flip rankings when reference weights shift. Two-factor decomposition <code>&rho; &approx; &lambda;_I &middot; &sigma;</code> separates dynamic op inflation <code>&lambda;_I</code> from energy-per-op <code>&sigma;</code>; Felleisen macro kernel keeps all <code>64</code> atoms irreducible while desugaring <code>5</code> surface constructs.`
                : `<code>/data/landauer-v3-40.jsonl</code> (BLAKE3 <code>71aeb3cd…</code>) vs <code>/data/landauer-40-cohort.jsonl</code> (BLAKE3 <code>4a84c297…</code>): Class A=24, B=1 (Java), C=14, D=1 (SQL); cutoff sensitivity at <code>&rho;_max &isin; {2, 3, 4, 6, 10}</code> yields <code>[13, 20, 23, 26, 26]</code>; Rosetta (<code>@ 1d475861</code>, 37 langs) usage-weighted <code>N_core = 17–19</code> (G1) &amp; <code>14–16</code> (G2).`}
            </div>`
          : '';

        panelBody = `
          <div id="lab23-panel" role="tabpanel" aria-labelledby="lab23-tab-2">
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin-bottom:0.35rem">
              Toggle Pereira <code>Table 4</code> (<code>selected21</code>) vs. <code>ucb-threebody</code> Raw-Log Geometric-Mean Landauer <code>v3</code> (<code>selected23</code>, <code>E &ge; 0.50 &and; &rho; &le; 4.0</code>):
            </div>
            <div class="lab23-grid-pills">${ruleBtns}</div>
            <div class="lab23-readout">
              <strong class="${st.isV3 ? 'tone-emerald' : 'tone-amber'}">${st.isV3 ? '✓ Landauer v3 Geometric Mean (selected23 · 40-Language Cohort)' : '⚠ Legacy Table 4 Arithmetic Mean (selected21 · Single-Task Outlier Skew)'}</strong><br/>
              <span style="color:var(--tut-muted)">Promoted in v3: <strong>F# (4.13 &rarr; 2.67)</strong>, <strong>JavaScript (4.45 &rarr; 3.26)</strong>, <strong>TypeScript (21.50 &rarr; 3.74)</strong> · Demoted past &rho;&le;4: <strong>Dart (3.83 &rarr; 4.48)</strong> · Boundary-sensitive: <code>{Haskell 3.82, JavaScript 3.26, TypeScript 3.74, Dart 4.48}</code></span>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin:0.62rem 0 0.3rem">
              Inspect Cohort Anchors &amp; Boundary-Flip Languages (<code>greensoftwarelab/Energy-Languages @ 1356528</code>):
            </div>
            <div class="lab23-lang-grid">${langCards}</div>
            <div class="lab23-readout">
              <strong class="tone-cyan">${escapeHtml(st.langFocus.lang)}</strong> (Class ${st.langFocus.cls}, <code>E = ${(st.langFocus.eMilli / 1000).toFixed(3)}</code>) · v2 Table 4: <code>${st.langFocus.v2 === null ? 'n/a' : st.langFocus.v2.toFixed(2) + '×'}</code> &rarr; v3 Geomean: <code>${st.langFocus.v3 === null ? 'n/a' : st.langFocus.v3.toFixed(2) + '×'}</code> ${st.langFocus.delta ? `· <strong class="tone-amber">${escapeHtml(st.langFocus.delta)}</strong>` : ''}<br/>
              <span style="color:var(--tut-muted)">${escapeHtml(st.langFocus.note)}</span>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin:0.62rem 0 0.3rem">
              Study #34 Three-Body Ratchet Falsifiers <code>TBS-F1..TBS-F6</code> &amp; Periodic Stack (<code>265</code> Primitives / <code>34</code> Families / <code>232</code> Hardware Gaps):
            </div>
            <div class="lab23-grid-pills">${tbsBtns}</div>
            <div class="lab23-readout">
              <strong class="tone-emerald">✓ ${escapeHtml(st.tbs.id)} ADMITTED</strong> · <span>${escapeHtml(st.tbs.edge)}</span><br/>
              <span style="color:var(--tut-muted)">${escapeHtml(st.tbs.summary)}</span>
            </div>
            ${builderSpec2}
          </div>
        `;
      } else {
        const objBtns = Object.values(THREE_OBJECTS).map((o) => (
          `<button type="button" class="lab23-pill ${o.id === 'census_131_theta88' ? 'is-amber' : 'is-emerald'}" aria-pressed="${o.id === st.obj.id}" data-wb23-obj="${o.id}">
            <strong>${escapeHtml(o.pill)}</strong><br/>
            <span style="color:var(--tut-muted)">${escapeHtml(o.cardinalityTxt)}</span>
          </button>`
        )).join('');

        const floorBtns = LSTAR_FLOORS.map((fl) => (
          `<button type="button" class="lab23-pill ${fl.id === 'turing-1936' ? 'is-amber' : 'is-emerald'}" aria-pressed="${fl.id === st.floor.id}" data-wb23-floor="${fl.id}">
            <strong>${escapeHtml(fl.pill)}</strong><br/>
            <span style="color:var(--tut-muted)">${escapeHtml(fl.intervalTxt)}</span>
          </button>`
        )).join('');

        const builderSpec3 = (depth === 'builder' || depth === 'formal')
          ? `<div class="lab23-readout">
              <strong class="tone-cyan">${depth === 'formal' ? 'Constrained Landauer Minimization Formula (Study #35)' : 'Wave-1 Replayable Artifacts (/data/lstar/manifest.json)'}</strong><br/>
              ${depth === 'formal'
                ? `<code>L*_&phi; = argmin_{C &sube; U} &Lambda;(C)</code> subject to <code>cover(C) = S</code> (7 semantic strata), <code>Floor_&phi;(C)</code>, and <code>&forall;c &isin; C: c &notin; MacroExp(C \\ {c}) &or; &rho;_enc(c) &gt; &kappa;</code> (<code>&kappa; = 4.0</code>). Warm C Church-pair closure encoding pays <code>7.08&times; &gt; 4.0</code> on Apple M5 Max <code>macmon</code> IOReport <code>reported_j</code>, admitting algebraic product/sum by energy.`
                : `<code>python3 scripts/lstar/run_wave1_tracks.py --verify-replay</code> verifies <code>19</code> bit-identical Wave-1 artifacts across Tracks <code>S1, S10, S11, S16, S21</code>, scoring <code>323</code> languages on <code>(U, O, R)</code> with <code>11,794</code> <code>catalogued_and_unscored</code> (0 invented values) and closing all <code>7/7</code> reconciliation items (<code>265/34/232</code>, <code>350</code> grammars).`}
            </div>`
          : '';

        panelBody = `
          <div id="lab23-panel" role="tabpanel" aria-labelledby="lab23-tab-3">
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin-bottom:0.35rem">
              Compare Study #35&rsquo;s <strong>Three Distinct Objects</strong> (never conflate historical census <code>131</code>, <code>64</code> IR bits, and derived <code>candidate L*_&phi;</code>):
            </div>
            <div class="lab23-grid-pills">${objBtns}</div>
            <div class="lab23-readout">
              <strong class="${st.censusConflated ? 'tone-rose' : (st.obj.id === 'census_131_theta88' ? 'tone-amber' : 'tone-emerald')}">${escapeHtml(st.obj.short)}</strong><br/>
              <span style="color:var(--tut-muted)">Role: ${escapeHtml(st.obj.role)}</span><br/>
              <span>${escapeHtml(st.obj.verdict)}</span>
            </div>
            <div style="font-family:var(--font-mono);font-size:0.68rem;color:var(--tut-muted);margin:0.62rem 0 0.3rem">
              Select Computational Floor <code>&phi;</code> for <code>candidate L*_&phi;</code> (Track S1 &amp; S21 · <code>/data/lstar/l-star-*.json</code>):
            </div>
            <div class="lab23-grid-pills">${floorBtns}</div>
            <div class="lab23-readout">
              <strong class="${st.floor.id === 'turing-1936' ? 'tone-amber' : 'tone-emerald'}">${escapeHtml(st.floor.short)}</strong> · Expressiveness-only: <code>${st.floor.expOnly}</code> · With <code>&kappa;=4.0</code> energy term: <code>${st.floor.withKappa}</code><br/>
              <span style="color:var(--tut-muted)">Primitives: <code>${escapeHtml(st.floor.primitives)}</code></span><br/>
              <span>${escapeHtml(st.floor.survival)}</span>
            </div>
            ${builderSpec3}
          </div>
        `;
      }

      wbRoot.innerHTML = tabsHtml + panelBody;

      wbRoot.querySelectorAll('[data-wb23-depth]').forEach((b) => b.addEventListener('click', () => {
        const nextD = b.getAttribute('data-wb23-depth') || 'visual';
        params.viewDepth = nextD;
        document.documentElement.setAttribute('data-gw-depth', nextD);
        document.documentElement.setAttribute('data-reading-depth', nextD);
        try { localStorage.setItem('oe-reading-depth', nextD); } catch (_) {}
        notifyChange();
      }));

      const tabButtons = Array.from(wbRoot.querySelectorAll('[data-wb23-mode]'));
      tabButtons.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          params.activeMode = Number(btn.getAttribute('data-wb23-mode'));
          notifyChange();
        });
        btn.addEventListener('keydown', (ev) => {
          if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') {
            ev.preventDefault();
            const nextIdx = (idx + (ev.key === 'ArrowRight' ? 1 : tabButtons.length - 1)) % tabButtons.length;
            params.activeMode = Number(tabButtons[nextIdx].getAttribute('data-wb23-mode'));
            notifyChange();
            const nextEl = wbRoot.querySelector(`#lab23-tab-${params.activeMode}`);
            if (nextEl) nextEl.focus();
          }
        });
      });

      wbRoot.querySelectorAll('[data-wb23-mol]').forEach((b) => b.addEventListener('click', () => {
        params.moleculeId = b.getAttribute('data-wb23-mol');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb23-mut]').forEach((b) => b.addEventListener('click', () => {
        params.bondMutant = b.getAttribute('data-wb23-mut');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb23-llang]').forEach((b) => b.addEventListener('click', () => {
        params.landedLang = b.getAttribute('data-wb23-llang');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb23-rule]').forEach((b) => b.addEventListener('click', () => {
        params.landauerRule = b.getAttribute('data-wb23-rule');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb23-flang]').forEach((b) => b.addEventListener('click', () => {
        params.focusLang = b.getAttribute('data-wb23-flang');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb23-tbs]').forEach((b) => b.addEventListener('click', () => {
        params.tbsId = b.getAttribute('data-wb23-tbs');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb23-obj]').forEach((b) => b.addEventListener('click', () => {
        params.lstarObject = b.getAttribute('data-wb23-obj');
        notifyChange();
      }));
      wbRoot.querySelectorAll('[data-wb23-floor]').forEach((b) => b.addEventListener('click', () => {
        params.lstarFloor = b.getAttribute('data-wb23-floor');
        notifyChange();
      }));
    };

    wbRenderFn();
  }

  REG.register(LAB_ID, function () {
    let pulsePhase = 0;

    const params = {
      activeMode: 1,
      viewDepth: readDocDepth(),
      moleculeId: 'mol-01-content-addressed-lru-cache',
      bondMutant: 'clean_well_bonded',
      landedLang: 'rust',
      landauerRule: 'v3_geomean',
      focusLang: 'TypeScript',
      tbsId: 'TBS-F6',
      lstarObject: 'candidate_lstar_phi',
      lstarFloor: 'finite-interaction-landauer',
      ucbV20Gate: true
    };

    function refreshUi() {
      if (window.openieTutorials && typeof window.openieTutorials.setParam === 'function') {
        window.openieTutorials.setParam('ucbV20Gate', params.ucbV20Gate);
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
          key: 'bondMutant',
          type: 'select',
          label: 'Mode 1 · BondWord(u32) & BOND-F3 Mutant',
          options: Object.values(BOND_MUTANTS).map((m) => [m.id, m.short])
        },
        {
          key: 'landauerRule',
          type: 'select',
          label: 'Mode 2 · Landauer Cohort Rule (40 Langs)',
          options: [
            ['v3_geomean', 'ucb-threebody Fleming–Wallace Geomean v3 (selected23 ★)'],
            ['v2_table4', 'Legacy Table 4 Arithmetic Mean (selected21 · Skewed)']
          ]
        },
        {
          key: 'lstarObject',
          type: 'select',
          label: 'Mode 3 · Study #35 Three Distinct Objects',
          options: Object.values(THREE_OBJECTS).map((o) => [o.id, o.short])
        },
        {
          key: 'lstarFloor',
          type: 'select',
          label: 'Mode 3 · Computational Floor φ (L*_φ)',
          options: LSTAR_FLOORS.map((f) => [f.id, f.short])
        },
        {
          key: 'ucbV20Gate',
          type: 'toggle',
          label: 'UCB v2.0.0 BondWord + Landauer v3 + L*_φ Gate'
        }
      ],

      onParamChange() {
        if (wbRenderFn) wbRenderFn();
      },

      applyPreset(step, p) {
        if (step === 2) {
          p.activeMode = 1;
          p.bondMutant = 'unmediated_ext_i3';
          p.landauerRule = 'v2_table4';
          p.focusLang = 'TypeScript';
          p.lstarObject = 'census_131_theta88';
          p.lstarFloor = 'turing-1936';
          p.ucbV20Gate = false;
        } else if (step === 3) {
          p.activeMode = 3;
          p.bondMutant = 'clean_well_bonded';
          p.landedLang = 'rust';
          p.landauerRule = 'v3_geomean';
          p.focusLang = 'TypeScript';
          p.tbsId = 'TBS-F6';
          p.lstarObject = 'candidate_lstar_phi';
          p.lstarFloor = 'finite-interaction-landauer';
          p.ucbV20Gate = true;
        }
        if (wbRenderFn) wbRenderFn();
      },

      step(dt) {
        pulsePhase = (pulsePhase + dt * 0.9) % 1;
        if (!isLab23Active()) {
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
          ? 'UCB v2.0.0 · 24 Crates · 350 Grammars · L*_φ'
          : 'UCB v2.0.0 @ 26f9f2a · 24 Crates · 350 Grammars · BondWord(u32) + Landauer v3 + candidate L*_φ';
        const lbW = ui.badge(ctx, 8, 8, leftBadge, pal.cyan, pal);

        const statusCol = st.anyLeak ? pal.rose : (st.optimalSealed ? pal.emerald : pal.amber);
        const statusRaw = st.anyLeak
          ? (st.mutantLeaked
            ? `BOND MUTANT ESCAPED: ${st.mutant.pill}`
            : '131 CENSUS CONFLATED AS DESTINATION!')
          : (st.optimalSealed
            ? 'SEALED · 144/144 Bond + Landed · selected23 · candidate L*_φ (~10–12)'
            : (st.mutant.adversarial
              ? `KILLED @ Gate: ${st.mutant.pill} (144/144)`
              : `${st.isV3 ? 'selected23' : 'Table4 (21)'} · ${st.obj.id === 'candidate_lstar_phi' ? st.floor.id : st.obj.id}`));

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
        const p1W = compact ? W - 16 : Math.floor(W * 0.47) - 10;
        const p1H = compact ? Math.floor(availH * 0.34) : availH;
        const rightX = compact ? 8 : p1X + p1W + 8;
        const rightY = compact ? topY + p1H + 5 : topY;
        const rightW = compact ? W - 16 : W - rightX - 8;
        const rightH = compact ? availH - p1H - 5 : availH;

        /* PANEL 1: Mode 1 — BondWord(u32) 256B Calculus, 144/144 BOND-F3 & 144/144 Landed(m,L) */
        const c1 = st.mutantLeaked ? pal.rose : (st.mutant.adversarial ? pal.cyan : pal.emerald);
        ui.box(ctx, p1X, topY, p1W, p1H, 10, pal.panel, c1, 1.3);
        ui.hit(p1X, topY, p1W, Math.min(54, p1H), () => {
          const keys = Object.keys(BOND_MUTANTS);
          const idx = keys.indexOf(p.bondMutant);
          p.bondMutant = keys[(idx + 1) % keys.length];
          p.activeMode = 1;
          if (wbRenderFn) wbRenderFn();
        }, 'Cycle BondWord(u32) Clean & BOND-F3 Single-Edit Mutants');

        const pad1 = p1W - 16;
        ctx.fillStyle = c1;
        ctx.font = '600 8.6px "JetBrains Mono", monospace';
        ctx.fillText(fitText(ctx, '1. BONDWORD(u32), 144/144 BOND-F3 & 270/270 ARRIVE', pad1), p1X + 8, topY + 14);

        ctx.fillStyle = pal.ink;
        ctx.font = '600 7.6px "JetBrains Mono", monospace';
        ctx.fillText(fitText(ctx, `${st.mol.pill} · ${st.mol.fpHex} · CID ${st.mol.cidPrefix.slice(0, 10)}…`, pad1), p1X + 8, topY + 26);

        ctx.fillStyle = c1;
        ctx.font = '7.2px "JetBrains Mono", monospace';
        ctx.fillText(fitText(ctx, st.gateOn ? st.mutant.onVerdict : st.mutant.offVerdict, pad1), p1X + 8, topY + 38);

        if (!compact) {
          /* 4 Atom BondWord(u32) nodes + port arrows */
          const nodeY = topY + 47;
          const nw = Math.max(36, Math.floor((pad1 - 18) / 4));
          st.mol.atoms.forEach((aw, i) => {
            const nx = p1X + 8 + i * (nw + 6);
            const [sym, hex] = aw.split(':');
            const brokenWire = st.mutant.adversarial && i === 2;
            const boxCol = brokenWire ? (st.mutantLeaked ? pal.rose : pal.amber) : pal.emerald;
            ui.box(ctx, nx, nodeY, nw, 24, 5, pal.bg, boxCol, brokenWire ? 1.5 : 1.0);
            ctx.fillStyle = boxCol;
            ctx.font = '600 7.1px "JetBrains Mono", monospace';
            ctx.fillText(fitText(ctx, sym, nw - 6), nx + 4, nodeY + 10);
            ctx.fillStyle = pal.muted;
            ctx.font = '6.4px "JetBrains Mono", monospace';
            ctx.fillText(fitText(ctx, hex, nw - 6), nx + 4, nodeY + 20);
            if (i < 3) {
              ui.arrow(ctx, nx + nw + 1, nodeY + 12, nx + nw + 5, nodeY + 12, boxCol, 1.3, brokenWire);
            }
          });

          /* 6 Landed(m, L) 24x6 = 144/144 round-trip pills */
          const lGridY = nodeY + 32;
          const lCols = 3;
          const lw = Math.floor((pad1 - 8) / lCols);
          LANDED_LANGS.forEach((ll, idx) => {
            const col = idx % lCols;
            const row = Math.floor(idx / lCols);
            const lx = p1X + 8 + col * (lw + 4);
            const ly = lGridY + row * 22;
            if (ly + 19 <= topY + p1H - 36) {
              const sel = ll.id === st.landedLang.id;
              ui.box(ctx, lx, ly, lw, 19, 4, sel ? pal.card : pal.bg, sel ? pal.cyan : pal.emerald, sel ? 1.3 : 0.8);
              ctx.fillStyle = sel ? pal.cyan : pal.emerald;
              ctx.font = '600 6.8px "JetBrains Mono", monospace';
              ctx.fillText(fitText(ctx, `${ll.label} 24/24 ✓`, lw - 6), lx + 4, ly + 12.5);
              ui.hit(lx, ly, lw, 19, () => {
                p.landedLang = ll.id;
                p.activeMode = 1;
                if (wbRenderFn) wbRenderFn();
              }, `Inspect Landed(m, ${ll.label}) 24/24 round-trip`);
            }
          });

          ctx.fillStyle = pal.cyan;
          ctx.font = '600 7.0px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(ctx, 'BOND-F3: 144/144 killed (120 check_bond + 24 G1 · 0 survived)', pad1),
            p1X + 8,
            topY + p1H - 18
          );
          ctx.fillStyle = pal.emerald;
          ctx.font = '6.8px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(ctx, 'ucb-arrive: 270/270 Constellation closed · 350/350 v2.0 grammars (0 res)', pad1),
            p1X + 8,
            topY + p1H - 6
          );
        } else {
          ctx.fillStyle = pal.emerald;
          ctx.font = '7.0px "JetBrains Mono", monospace';
          ctx.fillText(
            fitText(ctx, '144/144 BOND-F3 killed · 144/144 Landed(24x6) · 350/350 grammars', pad1),
            p1X + 8,
            Math.min(topY + p1H - 5, topY + 51)
          );
        }

        /* PANEL 2 (Top-Right): Mode 2 — Landauer v3 selected23 vs Table 4 selected21 & TBS-F1..F6 */
        const p2H = Math.floor(rightH * 0.49);
        const c2 = st.isV3 ? pal.emerald : pal.amber;
        ui.box(ctx, rightX, rightY, rightW, p2H, 10, pal.panel, c2, 1.3);
        ui.hit(rightX, rightY, rightW, p2H, () => {
          p.landauerRule = p.landauerRule === 'v3_geomean' ? 'v2_table4' : 'v3_geomean';
          p.activeMode = 2;
          if (wbRenderFn) wbRenderFn();
        }, 'Toggle Landauer v3 Fleming–Wallace Geomean (selected23) vs Table 4 (selected21)');

        const pad2 = rightW - 16;
        ctx.fillStyle = c2;
        ctx.font = '600 8.5px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(
            ctx,
            st.isV3
              ? '2. LANDAUER v3 GEOMEAN (selected23) & 265/34/232 STACK'
              : '2. LEGACY TABLE 4 ARITHMETIC (selected21 · OUTLIER SKEW)',
            pad2
          ),
          rightX + 8,
          rightY + 14
        );

        /* Boundary-flip visual bars: F#, JS, TS, Haskell, Dart against rho = 4.00 line */
        const boundarySet = [
          ['F#', 4.13, 2.67],
          ['JS', 4.45, 3.26],
          ['TS', 21.50, 3.74],
          ['Hs', 3.10, 3.82],
          ['Dart', 3.83, 4.48]
        ];
        const bTop = rightY + 20;
        const bH = Math.max(16, Math.min(34, p2H - 52));
        if (bH >= 16) {
          const bw = Math.floor((pad2 - 16) / 5);
          boundarySet.forEach(([nm, v2, v3], idx) => {
            const bx = rightX + 8 + idx * (bw + 4);
            const val = st.isV3 ? v3 : v2;
            const admitted = val <= 4.0;
            const fillRatio = Math.min(1, val / 6.0);
            const barCol = admitted ? pal.emerald : pal.amber;
            ui.box(ctx, bx, bTop, bw, bH, 4, pal.bg, barCol, 0.9);
            const fh = Math.max(3, Math.floor((bH - 4) * fillRatio));
            ctx.fillStyle = barCol;
            ctx.fillRect(bx + 2, bTop + bH - 2 - fh, Math.max(4, bw - 4), fh);
            ctx.fillStyle = pal.ink;
            ctx.font = '600 6.5px "JetBrains Mono", monospace';
            ctx.fillText(fitText(ctx, `${nm}:${val.toFixed(2)}`, bw - 4), bx + 2, bTop + 9);
          });
        }

        ctx.fillStyle = pal.ink;
        ctx.font = '7.1px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(
            ctx,
            st.isV3
              ? 'Promoted: F# 2.67 · JS 3.26 · TS 3.74 | Demoted: Dart 4.48 (>4.0)'
              : 'Table 4 skew: F# 4.13 · JS 4.45 · TS 21.50 excluded; Dart 3.83 in',
            pad2
          ),
          rightX + 8,
          rightY + p2H - 16
        );
        ctx.fillStyle = pal.cyan;
        ctx.font = '6.9px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, `${st.tbs.id} PASS · Periodic Stack 265/34/232 (33 silicon · 232 gaps)`, pad2),
          rightX + 8,
          rightY + p2H - 5
        );

        /* PANEL 3 (Bottom-Right): Mode 3 — Study #35 Three Distinct Objects & candidate L*_phi */
        const p3Y = rightY + p2H + 5;
        const p3H = rightH - p2H - 5;
        const c3 = st.censusConflated ? pal.rose : (st.obj.id === 'census_131_theta88' ? pal.amber : pal.emerald);
        ui.box(ctx, rightX, p3Y, rightW, p3H, 10, pal.panel, c3, 1.3);
        ui.hit(rightX, p3Y, rightW, p3H, () => {
          const order = ['census_131_theta88', 'n64_ir_basis', 'candidate_lstar_phi'];
          p.lstarObject = order[(order.indexOf(p.lstarObject) + 1) % order.length];
          p.activeMode = 3;
          if (wbRenderFn) wbRenderFn();
        }, 'Cycle Study #35 Three Distinct Objects: 131 Census v1 vs 64 N64 IR vs candidate L*_phi');

        ctx.fillStyle = c3;
        ctx.font = '600 8.5px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(ctx, '3. THREE DISTINCT OBJECTS: 131 vs 64 N64 vs candidate L*_φ', pad2),
          rightX + 8,
          p3Y + 14
        );

        const oY = p3Y + 20;
        const oH = Math.max(15, Math.min(22, Math.floor(p3H * 0.25)));
        const oW = Math.floor((pad2 - 8) / 3);
        [
          ['census_131_theta88', '131 Census (θ≈8.8%)', pal.amber],
          ['n64_ir_basis', '64 N64 IR (u64)', pal.cyan],
          ['candidate_lstar_phi', `L*_φ (${st.floor.withKappa} @ κ=4)`, pal.emerald]
        ].forEach(([oid, lbl, col], i) => {
          const ox = rightX + 8 + i * (oW + 4);
          const active = st.obj.id === oid;
          const stroke = (oid === 'census_131_theta88' && st.censusConflated) ? pal.rose : (active ? col : pal.faint);
          ui.box(ctx, ox, oY, oW, oH, 4, active ? pal.card : pal.bg, stroke, active ? 1.5 : 0.8);
          ctx.fillStyle = active ? col : pal.muted;
          ctx.font = '600 6.6px "JetBrains Mono", monospace';
          ctx.fillText(fitText(ctx, lbl, oW - 6), ox + 3, oY + oH - 5);
        });

        ctx.fillStyle = pal.ink;
        ctx.font = '600 7.1px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(
            ctx,
            `Floor φ=${st.floor.id}: ${st.floor.expOnly} exp / ${st.floor.withKappa} @ κ=4 (Church pair 7.08× > 4)`,
            pad2
          ),
          rightX + 8,
          p3Y + p3H - 16
        );
        ctx.fillStyle = st.censusConflated ? pal.rose : pal.emerald;
        ctx.font = '6.9px "JetBrains Mono", monospace';
        ctx.fillText(
          fitText(
            ctx,
            st.censusConflated
              ? 'CONFLATION ERROR: 131 moves to 45±1 @ θ=25% (IDL-F1 falsified)!'
              : 'Wave-1 S1/S10/S11/S16/S21 · 19 artifacts · 323/(12,117) (U,O,R) scored',
            pad2
          ),
          rightX + 8,
          p3Y + p3H - 5
        );
      },

      telemetry(p) {
        const st = computeState(p);
        return [
          {
            label: 'BondWord(u32) & BOND-F3',
            value: st.mutantLeaked
              ? `LEAKED: ${st.mutant.pill}!`
              : (st.mutant.adversarial
                ? `Killed @ Gate (144/144)`
                : '24/24 I1–I5 · 144/144 Killed ★'),
            tone: st.mutantLeaked ? 'rose' : (st.mutant.adversarial ? 'cyan' : 'emerald')
          },
          {
            label: 'Landed(m,L) & ucb-arrive',
            value: `144/144 (${st.landedLang.label}) · 270/270 · 350 Grammars ★`,
            tone: 'emerald'
          },
          {
            label: 'Landauer Cohort & Periodic Stack',
            value: st.isV3
              ? 'v3 Geomean selected23 · 265/34/232 ★'
              : 'Table 4 selected21 (Outlier Skew)',
            tone: st.isV3 ? 'emerald' : 'amber'
          },
          {
            label: 'Study #35 Ideal Language',
            value: st.censusConflated
              ? '131 Census Conflated (IDL-F1)!'
              : (st.obj.id === 'candidate_lstar_phi'
                ? `candidate L*_φ (${st.floor.expOnly}..${st.floor.withKappa} on ${st.floor.id.split('-')[0]}) ★`
                : st.obj.pill),
            tone: st.censusConflated ? 'rose' : (st.obj.id === 'candidate_lstar_phi' ? 'emerald' : 'cyan')
          }
        ];
      },

      checkGoal(step, p) {
        if (step === 2) {
          return (
            !p.ucbV20Gate &&
            (p.bondMutant !== 'clean_well_bonded' ||
              p.lstarObject === 'census_131_theta88' ||
              p.landauerRule === 'v2_table4')
          );
        }
        if (step === 3) {
          return (
            Boolean(p.ucbV20Gate) &&
            p.bondMutant === 'clean_well_bonded' &&
            p.landauerRule === 'v3_geomean' &&
            p.lstarObject === 'candidate_lstar_phi' &&
            p.lstarFloor === 'finite-interaction-landauer'
          );
        }
        return false;
      }
    };
  });

  /* Hide #lab23-workbench whenever the user navigates to Labs #1..#22 */
  if (window.openieTutorials && typeof window.openieTutorials.openLab === 'function' && !window.__oeLab23Wrapped) {
    window.__oeLab23Wrapped = true;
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

  if (typeof MutationObserver !== 'undefined') {
    const mo = new MutationObserver(() => {
      if (wbRoot && !wbRoot.hidden && wbRenderFn) wbRenderFn();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-gw-depth', 'data-reading-depth'] });
  }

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
