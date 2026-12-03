# Track S1 Independence & Non-Macro-Expressibility Dossier (`candidate L*_phi`)

**Pinned Date:** `2026-12-02`  
**Working Floor:** `finite-interaction-landauer` (Milner 1993; Wegner 1997; Landauer 1961)  
**Formula:**

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C: \text{Indep}(c, C)$$

$$\text{Indep}(c, C) \iff c \notin \text{MacroExp}(C \setminus \{c\}) \;\lor\; \rho_{\text{enc}}(c) > \kappa$$

---

## 1. Summary of Pruning & Admission Witnesses (Working Floor)

| Primitive `c` | Stratum | `c notin MacroExp(C \ {c})`? | Measured/Lower-Bound `rho_enc(c)` | Verdict (`kappa = 4.0`) | Formal / Empirical Witness |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `guarded_choice` | `control` | Independent (unless untyped lambda encodes booleans) | `2.72x` (`x86_64` RAPL gross) to `7.08x` (`arm64` warm) | **Admitted (Derived)** | Without sum case analysis, state observations cannot alter subsequent transitions; Church-boolean dispatch fails energy gate. |
| `reactive_time_loop` | `control` | Independent | Infinite (straight-line DAG has finite depth) | **Admitted (Derived; shape depends on `phi`)** | Bounded-depth straight-line composition cannot serve an unbounded event stream; on `finite-interaction-landauer`, unbounded in time only (matches Linux `eBPF` bounded per-event step + reactive outer stream). |
| `effect_handler_delimited` | `control` | Independent (Felleisen 1991) | `~3.4x` CPS whole-program transform | **Candidate (Outer discrete floor)** | Local syntactic macros over pure `lambda + choice + state` cannot express abortive exceptions, generators, or async suspension without global CPS conversion (Felleisen 1991; Plotkin & Pretnar 2013). Flagged by `S21` as discrete-stack-specific. |
| `lambda_abstraction` | `data` | Independent | Structural baseline | **Admitted (Derived)** | Parameterized naming and composition of behavior; SKI combinator elimination inflates term size super-linearly (`S17`). |
| `algebraic_product_sum_recursive` | `data` | Macro-expressible in untyped `lambda` | `7.08x` (`M5 Max` warm) / `2.72x` (`i9-13900H` gross) + heap alloc | **Admitted by Energy Term (`rho_enc > kappa`)** | Church/Scott encodings represent pairs and sums via higher-order closures, incurring heap allocation and indirect branch penalties across all 5 machine IRs (`S11`). |
| `reference_cell_explicit_state` | `state` | Independent (Felleisen 1991, Thm 3.10) | `~4.85x` global state-threading | **Admitted (Derived)** | Destructive cell assignment cannot be locally macro-expressed in functional cores without rewriting every intermediate caller into state-passing style. |
| `parallel_composition` | `concurrency` | Independent on `Gandy` & `Interaction` floors | Global scheduler required otherwise | **Admitted on Working Floor** | Independent physical loci evolve simultaneously (`Gandy 1980`); serializing them into deterministic coroutines requires a global whole-program transform. |
| `channel_interaction` | `concurrency` | Independent (Milner 1993; Wegner 1997) | Unexpressible as closed function | **Admitted on Working Floor** | Open reactive transducers receive environment inputs arriving over time, which cannot be pre-encoded onto a closed static Turing input tape (`IDL-F6`). |
| `capability_authority_token` | `capability` | Open (`0` or `1`) | `~1.05x` (if lexical subset) | **Open (`0` or `1`)** | Object-capability safety holds with `0` extra runtime primitives if ambient authority is excluded from `lambda + ref + existential` (`Wasm` import discipline), or `1` primitive if dynamic attenuation seals are reified (`IDL-F4`). |
| `abstract_existential_type` | `interface` | Independent (Mitchell & Plotkin 1988) | Representation exposure without sealing | **Admitted (Derived)** | Information hiding and representation independence require existential type abstraction (`exists t. tau`) and cannot be recovered from unsealed records/lambdas. |
| `refinement_or_proposition_type` | `verification` | Independent | Uncheckable if erased to comments | **Candidate (Language vs Toolchain)** | Machine-checkable contracts (`Wadler 2015`); open whether carried inside surface language grammar (`Lean`/`Dafny`) or paired sidecar Form obligation (`RCE`/`eBPF`). |

---

## 2. Six Turing-Framing Survival Verdicts

1. **Finite state:** Shipped silicon has finite bits; unbounded memory is an environmental `channel_interaction` (`allocate`/`mmap`), not internal infinite tape. *Turing framing fails Test 1 as an internal machine model.*
2. **Energy per erased bit:** Irreversible overwrite dissipates $\ge k_B T \ln 2$ (`2.871e-21 J/bit` at `300 K`). Unbounded tape erasures are unpriced in Turing 1936. *Fails Test 2 without Landauer accounting.*
3. **Time:** Physical operations per joule are bounded (`Margolus & Levitin 1998`; `Lloyd 2000`), and decidable bounded-time fragments (`Linux eBPF`, `RCE G0..G4`) already cover kernel packet filtering, codecs, and verified protocol gates.
4. **Interaction:** Reactive servers, robot controllers, and OS hypervisors (`seL4`) cannot be expressed as closed tape-to-tape functions without global environment encodings. *Fails Test 4.*
5. **Substrate independence:** Continuous ODEs (`Bournez, Graca & Pouly 2017`) and Ising/oscillator relaxations (`Hopfield 1982`, `Inagaki et al. 2016`) preserve all `7` strata at the capability level while introducing `'settle'` alongside `'step'`.
6. **Decision rule:** Publish `L*_phi` under both `turing-1936` (`~5` primitives) and `finite-interaction-landauer` (`~10-12` primitives) alongside `energy-landscape` (`S21`) so the cost of every floor assumption stays auditable.
