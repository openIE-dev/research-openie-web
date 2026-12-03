---
title: "The Prototypical Ideal Language: A Derived Formula and Multi-Strategy Research Plan"
deck: "Stopping construct enumeration and deriving candidate L*_phi from first principles: a floor-parameterized Landauer minimization over Felleisen-independent primitives across eight computational floors, twenty-one deterministic verification strategies, twelve falsifiers, and a replayable (U, O, R) differential ruler across 12,117 languages."
id: ideal-language-derivation
status: "Research paper"
author: "David Charlot, Open Interface Engineering"
figures: "/figures/ideal-language-derivation/candidate-floors-and-formula.svg"
pdf: "/pdfs/ideal-language-derivation.pdf"
board_metered: false
---

# The Prototypical Ideal Language: A Derived Formula and Multi-Strategy Research Plan

<ul id="terms" class="sr-only" aria-label="Defined acronyms and abbreviations">
  <li>ABI: Application Binary Interface</li>
  <li>ADC: Analog-to-Digital Converter</li>
  <li>ADT: Algebraic Data Type</li>
  <li>AGX: Autonomous Machines Graphics and Compute Module</li>
  <li>AI: Artificial Intelligence</li>
  <li>AIEE: American Institute of Electrical Engineers</li>
  <li>AMS: American Mathematical Society</li>
  <li>AMD: Advanced Micro Devices</li>
  <li>AOT: Ahead-Of-Time compilation</li>
  <li>API: Application Programming Interface</li>
  <li>APU: Accelerated Processing Unit</li>
  <li>ARM64: 64-bit Arm Architecture</li>
  <li>ASE: Automated Software Engineering</li>
  <li>AST: Abstract Syntax Tree</li>
  <li>AWK: Aho, Weinberger, and Kernighan text-processing language</li>
  <li>BEAM: Bogdan's Erlang Abstract Machine</li>
  <li>BPF: Berkeley Packet Filter</li>
  <li>BSS: Blum-Shub-Smale real-number machine model</li>
  <li>BTF: BPF Type Format</li>
  <li>CACM: Communications of the ACM</li>
  <li>CAS: Content-Addressed Storage</li>
  <li>CBF: Control Barrier Function</li>
  <li>CCC: Cartesian Closed Category</li>
  <li>CGO: Code Generation and Optimization Symposium</li>
  <li>CHERI: Capability Hardware Enhanced RISC Instructions</li>
  <li>CI: Continuous Integration</li>
  <li>CIM: Coherent Ising Machine</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CLR: Common Language Runtime</li>
  <li>CMOS: Complementary Metal-Oxide-Semiconductor</li>
  <li>CPS: Continuation-Passing Style</li>
  <li>CPU: Central Processing Unit</li>
  <li>CSP: Communicating Sequential Processes</li>
  <li>CSS: Calderbank-Shor-Steane quantum error-correcting code</li>
  <li>CSV: Comma-Separated Values</li>
  <li>DAG: Directed Acyclic Graph</li>
  <li>DC: Direct Current</li>
  <li>DMA: Direct Memory Access</li>
  <li>DOI: Digital Object Identifier</li>
  <li>DRAM: Dynamic Random-Access Memory</li>
  <li>DSL: Domain-Specific Language</li>
  <li>DSP: Digital Signal Processor</li>
  <li>EDVAC: Electronic Discrete Variable Automatic Computer</li>
  <li>ENTCS: Electronic Notes in Theoretical Computer Science</li>
  <li>FFT: Fast Fourier Transform</li>
  <li>FIFO: First-In, First-Out hardware queue</li>
  <li>FPGA: Field-Programmable Gate Array</li>
  <li>G0: Raw node-type granularity or constant-time lookup rung</li>
  <li>G1: Canonicalized construct-name granularity</li>
  <li>G2: Concept-lexicon granularity</li>
  <li>G3: Stratum-level granularity</li>
  <li>GC: Garbage Collection</li>
  <li>GHC: Glasgow Haskell Compiler</li>
  <li>GPAC: General Purpose Analog Computer</li>
  <li>GPU: Graphics Processing Unit</li>
  <li>HOPL: History of Programming Languages</li>
  <li>HTML: HyperText Markup Language</li>
  <li>IBM: International Business Machines</li>
  <li>ICALP: International Colloquium on Automata, Languages, and Programming</li>
  <li>IDL: Ideal Derived Language falsifier family</li>
  <li>IEEE: Institute of Electrical and Electronics Engineers</li>
  <li>INA238: Texas Instruments precision digital power monitor</li>
  <li>INA3221: Texas Instruments three-channel shunt and bus voltage monitor</li>
  <li>IO: Input and Output</li>
  <li>IOReport: Apple Silicon rootless energy telemetry subsystem</li>
  <li>IQR: Interquartile Range</li>
  <li>IR: Intermediate Representation</li>
  <li>ISA: Instruction Set Architecture</li>
  <li>JACM: Journal of the ACM</li>
  <li>JIT: Just-In-Time compilation</li>
  <li>JLAP: Journal of Logic and Algebraic Programming</li>
  <li>JSC: JavaScriptCore virtual machine</li>
  <li>JSON: JavaScript Object Notation</li>
  <li>JVM: Java Virtual Machine</li>
  <li>KL: Kullback-Leibler divergence</li>
  <li>LMCS: Logical Methods in Computer Science</li>
  <li>LLVM: Low Level Virtual Machine compiler infrastructure</li>
  <li>LSP: Language Server Protocol</li>
  <li>LUT: Lookup Table</li>
  <li>MDL: Minimum Description Length</li>
  <li>MLIR: Multi-Level Intermediate Representation</li>
  <li>MLISP: Minimal LISP 9-command Turing-complete kernel</li>
  <li>MMIO: Memory-Mapped Input and Output</li>
  <li>MPU: Memory Protection Unit</li>
  <li>MUX: Multiplexer</li>
  <li>N64: Sixty-four-atom Universal Coding Basis nucleus</li>
  <li>NVIDIA: NVIDIA accelerated computing hardware</li>
  <li>ODE: Ordinary Differential Equation</li>
  <li>OISC: One-Instruction Set Computer</li>
  <li>OOPSLA: Object-Oriented Programming, Systems, Languages, and Applications</li>
  <li>OS: Operating System</li>
  <li>PHP: PHP Hypertext Preprocessor</li>
  <li>PLDB: Programming Language Database</li>
  <li>PLDI: Programming Language Design and Implementation</li>
  <li>PNAS: Proceedings of the National Academy of Sciences</li>
  <li>PR: Pull Request</li>
  <li>QIR: Quantum Intermediate Representation</li>
  <li>RAM: Random-Access Memory</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFC: Request for Comments</li>
  <li>RISC: Reduced Instruction Set Computer</li>
  <li>SC: Settle-Composition rule family</li>
  <li>SHA: Secure Hash Algorithm</li>
  <li>SIMD: Single Instruction, Multiple Data</li>
  <li>SKI: S, K, and I combinator calculus</li>
  <li>SNR: Signal-to-Noise Ratio</li>
  <li>SPIR: Standard Portable Intermediate Representation</li>
  <li>SQL: Structured Query Language</li>
  <li>SRAM: Static Random-Access Memory</li>
  <li>SSA: Static Single Assignment</li>
  <li>SSH: Secure Shell</li>
  <li>SUBLEQ: Subtract and Branch if Less than or Equal to Zero</li>
  <li>TBS: Three-Body Solution falsifier family</li>
  <li>TI: Texas Instruments</li>
  <li>TOPLAS: Transactions on Programming Languages and Systems</li>
  <li>UCB: Universal Coding Basis</li>
  <li>UI: User Interface</li>
  <li>URL: Uniform Resource Locator</li>
  <li>VM: Virtual Machine</li>
  <li>Wasm: WebAssembly</li>
  <li>WasmGC: WebAssembly Garbage Collection extension</li>
</ul>

<p class="font-mono text-xs text-brand-slate mb-6">
  Archival print editions: <a href="/pdfs/ideal-language-derivation.pdf">HTML-to-PDF</a> · <a href="/pdfs/latex/ideal-language-derivation.pdf">Typeset LaTeX PDF</a> (<a href="/pdfs/latex/ideal-language-derivation.tex">.tex source</a>) · Wave-1 &amp; Wave-2 deterministic receipts (<code>17/21</code> tracks, <code>26</code> files): <a href="/data/lstar/manifest.json">/data/lstar/manifest.json</a> (<code>sha256: d085138572f8b403...</code>)
</p>

> **Bottom line — Formula over enumeration.** `131` was a census result: the number of surface construct names that cleared an `8.8%` frequency cutoff across measured Tree-sitter grammars (`45 ± 1` at `25%`). It was never a destination. The ideal language is a fixed point we derive, $L^*_\varphi$. Its size comes out of the derivation rather than being chosen in advance. Turing completeness is one historical candidate floor under $L^*_\varphi$, tested rather than assumed against energy-bounded, finite, interactive silicon. Discrete binary switching is not presupposed either: if a primitive holds only because transistors made bistable switching cheap, it is a transistor-era artifact rather than a substrate-independent computational invariant. Every primitive must earn admission twice: once by local expressiveness and once by joules.

---

## Abstract

Earlier iterations of [The Language Constellation](/constellation/) and companion studies projected measured Tree-sitter grammars onto `131` syntactic constructs and proved conditional Minimum Description Length (`MDL`) compression properties over that input matrix inside the `64`-generator Universal Coding Basis (`UCB` / `N64`). Auditing that pipeline exposes a foundational distinction between **dense observation** (Tycho Brahe's star catalog) and **first-principles derivation** (Johannes Kepler's orbital equation): filtering AST node frequencies by an editorial cutoff $\theta$ counts what historical language designers copied most often (`131` names at $\theta \approx 8.8\%$ on `G1` declared grammars; `45 ± 1` at $\theta = 25\%$), not what a physically realizable computing system is required to express.

This paper formulates the prototypical ideal language as a constrained Landauer-energy minimization problem,

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C),$$

where independence requires either Felleisen non-macro-expressibility $c \notin \text{MacroExp}(C \setminus \{c\})$ or an energy-overpayment ratio $\rho_{\text{enc}}(c) > \kappa$ across pinned tasks. Rather than treating Church–Turing completeness as an axiom, Section 1 evaluates **eight candidate computational floors** $\varphi \in \Phi$ side by side—from Turing/Church/Kleene/Post (`1936`, `~5` untyped primitives) and Gandy mechanisms (`1980`, `~6` primitives) to our working choice, the **finite-state + interaction floor with Landauer erasure accounting** (`~10–12` open primitives), alongside reversible, continuous analog (`GPAC`/`BSS`), energy-landscape (`Hopfield`/`Ising` adding `'settle'` beside `'step'`), and thermodynamic/in-memory floors, fenced above by hypercomputation (`Copeland 2002`) strictly as an unphysical falsifier.

To prevent any single methodology from smuggling census bias back into $L^*_\varphi$, Section 2 retires `131` as a `census v1` cutoff, Section 3 formalizes the constrained Landauer cost model, Section 4 sets seven **Ruler Readiness Gates**, and Section 5 registers a **twenty-one-strategy deterministic research plan (`S1`–`S21`)** partitioned across `Primitive`, `Energy`, `Descriptive`, and `Adversarial` clusters. Section 6 reports **Waves 1 and 2 deterministic execution (`17 / 21` tracks: `S1`–`S6`, `S8`–`S11`, `S14`–`S17`, `S19`–`S21`)** across `26` bit-reproducible content-addressed artifacts (`sha256: d0851385...`): **`6 / 6` non-census Primitive tracks** (`S1`, `S5` `CCC`/handlers, `S6` two-part Rissanen `MDL`, `S8` linear/Curry–Howard, `S9` $\pi$-calculus/`CSP`, `S15` synthesis + `S17` `SKI`/`OISC` lower bounds) converge up to isomorphism on **`10` core primitives** (`11` only if dynamic capability sealer/unsealer attenuation is reified; static capability adds `0` primitives under lexical $\nu$-scoping); rootless three-host energy sweeps across `Framework Ryzen AI Max+ 395` (`Linux powercap` RAPL, `11` languages), `Apple M3 Ultra` (`macmon` IOReport, `20` languages), and `Apple M5 Max` (`macmon`, `8` languages) calibrate $\kappa = 4.0$ (`3.19×`–`15.32×` three-host geomean encoding ratios; `Spearman ρ = 1.000` gross on `M5 Max` vs. `M3 Ultra` and `0.900` vs. `Ryzen AI Max+ 395`); and prospective holdout evaluation passes **`25 / 25` (`100.0% >= 95%`)** on arriving grammars `287..311` (`64 / 64` across `287..350`) with `0` new primitives required. Section 7 states twelve falsifiers (`IDL-F1`–`IDL-F12`), Section 8 closes all seven cross-site reconciliation items, and Section 9 records the five-step rollout order. Pending Wave-3 tracks (`S7`, `S12`, `S13`, `S18`) and explicit ruler-threshold sign-off, the derived core remains strictly labeled **`candidate L*_φ (still refining)`**.

---

## 1. The Ideal Language as a Derivable Formula

### 1.1 Moving Beyond the 1936 Clerk Model

The central question of language design is no longer *"what does Turing completeness require?"* It is *"what must any physically realizable computational system express, and at what thermodynamic cost?"*

In `1936`, Alan Turing [1] answered Hilbert's *Entscheidungsproblem* by idealizing a human clerk working with finite local attention and an unbounded supply of paper tape. Alonzo Church (`\lambda`-calculus [2]), Stephen Kleene ($\mu$-recursive functions [3]), and Emil Post (combinatory rewrite rules [4]) arrived at extensionally equivalent classes of computable integer functions in the same year. Their convergence is strong evidence about the limits of mechanical symbol manipulation over unbounded scratch space. It is **not** evidence about what a finite, energy-budgeted machine coupled to physical sensors, networks, and actuators should be built to express natively.

Every real computing system performs six irreducible physical acts: it **distinguishes states**, **holds state across time**, **repeats transitions**, **composes modular parts**, **exchanges information with an external environment**, and **dissipates at least $k_B T \ln 2$ of heat per erased bit**. Whatever minimal formal floor captures those operations is a testable parameter $\varphi$, not an unquestioned inheritance from `1936`.

### 1.2 Eight Candidate Computational Floors Side by Side

Table 1 evaluates the eight candidate floors in $\Phi$ executed in Track `S1` ([`/data/lstar/`](/data/lstar/manifest.json)).

| Floor $\varphi$ | Primary Sources | Core Claim | Construct-Set Implication (`S1` Output) |
| :--- | :--- | :--- | :--- |
| **$\varphi_1$ · Turing / Church / Kleene / Post (`1936`)** | Turing [1], Church [2], Kleene [3], Post [4] | Unbounded tape or unrestricted recursion defines effective calculability | Needs conditional, unbounded recursion/loop, and unbounded state. Untyped $\lambda$ alone suffices in principle; `~5` primitives (`\lambda`, choice, loop, ref, control) before energy pricing; concurrency and types become global encodings |
| **$\varphi_2$ · Gandy Mechanisms (`1980`)** | Gandy [5], Deutsch [6] | Physical discrete machines obey finite state density, causal locality, and bounded signal speed, computing no more than Turing machines | Same asymptotic decidability as $\varphi_1$, but causal locality promotes **bounded parallel composition** (`~6` primitives) from a global interleaving encoding to structural necessity |
| **$\varphi_3$ · Finite-State + Interaction + Landauer (Working Choice)** | Milner [7], Wegner [8], Landauer [9] | Real silicon is a finite-state transducer coupled to an environment; unbounded storage is an external allocation request, and bit erasure pays $k_B T \ln 2$ | Unbounded internal tape becomes **channel interaction**; loops are unbounded in **time**, not internal space; adding Landauer encoding bounds (`\kappa`) + typed sealing + specs yields **`~10–12` open primitives** |
| **$\varphi_4$ · Reversible / Landauer-Bounded (`1961–1973`)** | Landauer [9], Bennett [10], Bérut et al. [11] | Only logical bit erasure carries a mandatory $k_B T \ln 2$ floor; bijective updates avoid fundamental erasure heat | Destructive assignment decomposes into **reversible update** (`x ^= f(y)`) plus an **explicit priced `erase` construct**, making thermodynamic dissipation visible in syntax |
| **$\varphi_5$ · Continuous / Analog (`GPAC` / `BSS`)** | Shannon [12], Blum–Shub–Smale [13] | Differential analyzers (`GPAC`) integrate continuous trajectories; `BSS` machines compute over exact reals | Adds continuous integration (`dy = u dv`); matters for control and physics, though infinite-precision `BSS` reals are unphysical below thermal noise |
| **$\varphi_6$ · Energy Landscape (`S21`)** | Hopfield [14], Inagaki et al. (`CIM`) [15] | Computation as physical relaxation into minima of an objective Hamiltonian $H(x)$ | Adds **`settle`** beside **`step`**; constraints and objectives become first-class, and Landauer erasure is deferred to terminal bistable readout |
| **$\varphi_7$ · Thermodynamic, Oscillator & In-Memory** | Csaba & Porod [16], Sebastian et al. [17] | Thermal fluctuations, coupled phase, and memristive conductance compute directly inside storage | **`State` and `Data` strata merge** because storage is where computing occurs; flags separate `load`/`store` transfer as a von Neumann bus artifact |
| **$\varphi_8$ · Hypercomputation (Falsifier Fence)** | Copeland [18] | Halting oracles or infinite-time machines exceeding Turing decidability | **Kept strictly as a falsifier, never a build target.** No physical realization; marks the unphysical outer fence of $\Phi$ |

**Working choice:** We adopt $\varphi_3$ (**finite-state + interaction with Landauer accounting**) as the primary working floor, recognizing Turing's model $\varphi_1$ as the singular limit of $\varphi_3$ when the external environment supplies unbounded free storage. Every $L^*_\varphi$ claim carries its explicit floor subscript, and no candidate primitive set may be promoted without also passing non-discrete landscape evaluation under $\varphi_6/\varphi_7$ (`Track S21`).

![Figure 1: Deriving candidate L*_phi across eight computational floors and separating the three distinct quantitative objects (131 census v1 names, 64 N64 compiler generators, and candidate L*_phi independent primitives).](/figures/ideal-language-derivation/candidate-floors-and-formula.svg)

### 1.3 Six Tests the Turing Framing Must Survive

Before retaining any construct whose sole justification is classical Turing completeness, Track `S1` subjects the Turing framing to six operational tests:

1. **Finite state:** Does any construct's justification depend on infinite internal memory? Removing the infinite-tape assumption changes zero instructions on shipped finite-RAM silicon; bounded internal state plus environmental `allocate` channels do the actual work.
2. **Energy per erased bit:** Price each primitive in multiples of $k_B T \ln 2$ (`2.871 × 10⁻²¹ J/bit` at `300 K`). If a construct required only by unbounded-tape encodings costs more energy than a bounded state-machine or lookup equivalent (`RCE G0` at `9.17 nJ`), the energy term rejects it.
3. **Time and physical action bounds:** Fundamental limits on operations per joule-second (Margolus & Levitin [19]; Lloyd [20]) bound what any finite physical volume can execute. Decidable bounded-time fragments (`Linux eBPF`, total `RCE` rings) already cover packet engines, codecs, and safety gates without unrestricted halting-undecidable loops.
4. **Interaction:** Reactive servers, hypervisors, and closed-loop controllers cannot be written as closed tape-to-tape functions without encoding the entire external world as a pre-computed infinite input tape (Milner [7]; Wegner [8]). Interaction is therefore primitive, not an encoding.
5. **Substrate independence:** Continuous polynomial ordinary differential equations (`ODE`s) compute the exact complexity class `P` over compact domains—nothing beyond discrete Turing machines in computability (Bournez, Graça & Pouly [21])—while analog gates trade bit-level signal restoration against thermal noise (Sarpeshkar [22]). Re-deriving $L^*_\varphi$ on $\varphi_6$ tests cost and abstraction shape rather than hyper-Turing power.
6. **Decision rule:** Whenever $\varphi_1$ fails a test on real silicon (as it fails Tests 1, 2, and 4), $L^*_\varphi$ is re-derived on $\varphi_3$ and $\varphi_6$, and both sets are published side by side (`l-star-turing-1936.json` vs. `l-star-finite-interaction-landauer.json`) so the exact cost of choosing a floor stays visible.

### 1.4 Seven Semantic Strata and Necessary Primitives

Starting from Böhm & Jacopini's structured-control baseline [23] and strengthening local expressiveness via Felleisen's macro-eliminability framework [24], Plotkin & Pretnar's algebraic effect handlers [25], Mitchell & Plotkin's existential sealing theorem [26], and Wadler's propositions-as-types correspondence [27], Table 2 records the working-floor (`\varphi_3`) derivation across the seven non-lexical semantic strata $S$.

| Stratum | Candidate Primitive | Necessity & Independence Argument | Wave-1 Status |
| :--- | :--- | :--- | :--- |
| **`control`** | `guarded_choice` (case on sum) | Without sum case analysis, subsequent behavior cannot branch on observed state; Church-boolean encodings pay `2.72×–7.08×` overhead | **Derived** |
| **`control`** | `reactive_time_loop` (iteration over time) | Required on every floor; unbounded in space+time on $\varphi_1$, unbounded in **time only** on $\varphi_3$, bounded per event in `eBPF` / `RCE` | **Derived (shape depends on $\varphi$)** |
| **`control`** | `effect_handler_delimited` | Exceptions, generators, and `async` suspension are not locally macro-expressible in a pure core [24]; handlers unify all three [25], though `S21` flags call-stack capture as discrete-host-specific | **Candidate** |
| **`data`** | `lambda_abstraction` | Parametric naming and composition of behavior; combinator elimination (`SKI`) blows up term size super-linearly | **Derived** |
| **`data`** | `algebraic_product_sum_recursive` | Locally macro-expressible in untyped $\lambda$ via Church encodings, **but** warm compiled closure encodings pay `7.08×` on `M5 Max` (`> \kappa = 4.0`) | **Admitted by energy term ($\kappa$ open)** |
| **`state`** | `reference_cell` (`reversible_update + erase` on $\varphi_4$) | Mutable state cell assignment is not locally macro-expressible without a global state-passing rewrite of unrelated callers ([24], Theorem 3.10) | **Derived** |
| **`concurrency`** | `parallel_composition` + `channel_interaction` | Structural on Gandy ($\varphi_2$) and interaction ($\varphi_3$) floors [5, 7]; reducible only via global scheduler transformation on $\varphi_1$ | **Derived on working floor** |
| **`capability`** | `capability_authority_token` (no ambient authority) | Prevents forged authority; open whether `0` new primitives (lexical discipline over `\lambda` + `ref` + sealing, as in `Wasm` imports) or `1` attenuation primitive | **Open (`0` or `1`)** |
| **`interface`** | `abstract_existential_type` (module sealing) | Representation hiding is provably undefinable without existential type quantification $\exists t.\,\tau$ (Mitchell & Plotkin [26]) | **Derived** |
| **`verification`** | `refinement_or_proposition_type` | Static behavioral guarantees require machine-checkable specifications [27]; under `0.5%` of surface AST nodes because mainstream grammars push specs into libraries/comments | **Candidate (language vs. toolchain)** |

### 1.5 The Formula and Where the Count Lands

Collecting the expressiveness and thermodynamic conditions yields the exact fixed-point specification:

$$L^*_\varphi = \arg\min_{C \subseteq U} \Lambda(C) \quad \text{subject to} \quad \text{cover}(C) = S,\; \text{Floor}_\varphi(C),\; \forall c \in C : \text{Indep}(c, C)$$

$$\text{Indep}(c, C) \iff c \notin \text{MacroExp}(C \setminus \{c\}) \;\lor\; \rho_{\text{enc}}(c) > \kappa$$

Here $S$ denotes the seven semantic strata (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`), $U$ is the universe of candidate primitives proposed by measured grammars, compiler IRs, and semantic atoms, $\varphi \in \Phi$ is the tested computational floor, $\text{MacroExp}$ denotes Felleisen local syntactic macro-expressibility (translations that do not rewrite unrelated modules [24]), $\rho_{\text{enc}}(c)$ is the Landauer-multiple energy cost of the best macro encoding of $c$ divided by native lowering of $c$ on the same substrate, $\kappa$ is the published editorial energy admission threshold (`\kappa = 4.0` proposed in Wave 1), and $\Lambda(C)$ is aggregate Landauer-multiple cost across the pinned task suite.

Four structural properties govern $L^*_\varphi$:
1. **Necessity:** Removing any $c \in L^*_\varphi$ either leaves a stratum in $S$ uncovered, forces a global whole-program encoding (`CPS` or global state threading), or multiplies energy cost by more than $\kappa$.
2. **Sufficiency:** Every stratum in $S$ is covered natively under floor $\varphi$, and every pinned benchmark program admits a local compositional translation into $L^*_\varphi$.
3. **Floor relativity:** Sufficiency always carries subscript $\varphi$; `"ideal"` means optimal relative to `(S, \varphi, \kappa, \mathcal{T})`.
4. **Non-retuning invariance:** $L^*_\varphi$ changes **only** when $S$, $\varphi$, $\kappa$, or the pinned task suite changes—never to flatter a popular surface language.

**Where the count lands today:** Under expressiveness alone on an untyped Turing floor ($\varphi_1$), the core shrinks to roughly **five** primitives (`\lambda`, guarded choice, unbounded recursion, reference cell, control operator—or fewer if parallel channels stay encoded). Restoring the Landauer energy term ($\rho_{\text{enc}} > \kappa$), open reactive channels, existential interface sealing, and verification on the working floor ($\varphi_3$) places **`candidate L*_φ` near ten to twelve primitives** (`11` in Table 2, with `capability` contributing `0` or `1`, and `verification` + `effect_handler` contingent on the language-versus-toolchain and discrete-stack boundaries).

> **Three different objects.** `131` counts surface AST construct names at an `8.8%` `G1` census cutoff (`census v1`). The `64` `N64` atoms (`UCB v2.0.0 @ 26f9f2a`) are fixed-width `BondWord(u32)` compiler generators arranged across `8` algebraic strata (`Data` split into `Value` + `Relational`). `candidate L*_φ` counts independent language primitives derived from `(S, \varphi, \kappa)`. None of these three numbers is wrong, and none of the first two should ever be presented as the size of the ideal language.

### 1.6 Substrate, Not Switching

Discrete Boolean switching was never the intrinsic goal of computation; it was an engineering consequence of what electromechanical relays (Shannon `1938` [28]), vacuum tubes (von Neumann `1945` [29]), and point-contact/CMOS transistors (Bardeen & Brattain `1948` [30]) made reliable and cheap. Each dominant prototyping material froze a programming paradigm around itself. Because CMOS bistable gates restore noisy analog voltages to `{0, 1}` at every stage, deep sequential composition became nearly free (Sarpeshkar [22]), hiding the von Neumann bus tax and per-gate capacitance dissipation. Standing rule `IDL-F12` requires every $L^*_\varphi$ candidate to be tested on at least one non-discrete energy-landscape substrate (`Track S21`) so transistor-era conveniences are separated from substrate-independent requirements.

---

## 2. Differential Assessment of 12,117 Languages

Once `candidate L*_φ` serves as the reference origin, every existing programming language $L$ becomes a deterministic **delta vector** `(U(L), O(L), R(L))` rather than an ad-hoc leaderboard rank:

| Delta Component | Mathematical Definition | Primary Data Source |
| :--- | :--- | :--- |
| **`U` · Under-expression** | Per-stratum vector over $S$ recording whether $L$ covers each stratum via `native` primitive, `local_macro`, `global_encoding` / library convention, or `absent` | Grammar node $\to$ `census v1` intermediate map $\to$ $L^*_\varphi$ primitive map; unmapped nodes go to an explicit `residual`, never a silent catch-all |
| **`O` · Overpayment** | $\log_2 \rho(L, f) = \log_2 \big(\Lambda(L, f) / \Lambda(\text{ref}, f)\big)$ in bits of energy overpayment above reference lowering (`C -O3` baseline until native $L^*_\varphi$ lowering closes) | Measured/restated joules (`measured_j` or `reported_j` on identical silicon); `null` where unmeasured—**zero invented values** |
| **`R` · Redundant surface** | Non-orthogonal surface forms per $L^*_\varphi$ primitive beyond `1`, paired with `census v1` Shannon redundancy $1 - H_{\text{struct}} / \log_2 C$ | Measured Tree-sitter grammar node inventory and `Rosetta Code` usage profiles |

Executing the five-step deterministic protocol (**Pin $\to$ Map $\to$ Score $\to$ Cover $\to$ Replay**) in [`/data/lstar/differential-12117-scores.json`](/data/lstar/differential-12117-scores.json) partitions the entire `12,117`-language registry without fabrication:
- **`323` languages** with verified Tree-sitter grammars, construct lookup tables (`256` `lut` projections), or `AI-native` grammar audits receive content-addressed `(U, O, R)` delta cards (`21` carrying Class-A/B raw-RAPL `O = \log_2 \rho` bit scores, such as `C = 0.00 bits`, `Rust = +0.057 bits`, `Ada = +0.722 bits`, `Go = +1.287 bits`, `OCaml = +1.328 bits`, `JavaScript = +1.705 bits`, `TypeScript = +1.903 bits`, `Haskell = +1.934 bits`, `Erlang = +4.695 bits`, and `Python = +4.991 bits`, while `Lean` and `Agda` achieve `native` `verification` coverage with `O = null` pending pinned benchmark parity).
- **`11,794` languages** (`11,744` star-map entries without a measured grammar plus `50` catalogued symbolic/template records without star-map coordinates, reconciling `12,067 + 50 = 12,117`) are explicitly labeled **`catalogued_and_unscored`**.

---

## 3. The Landauer-Normalized Energy Axis

For language $L$ executing pinned task $t$ on physical substrate $f$ at declared reference temperature $T = 300\text{ K}$, thermodynamic cost in Landauer multiples is:

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad k_B T \ln 2 = 2.871 \times 10^{-21}\text{ J/bit at } 300\text{ K}.$$

Task efficacy and same-substrate overpayment ratio follow directly:

$$F(L, t, f) = \frac{M(t)}{\Lambda(L, t, f)}, \qquad \rho(L, f) = \frac{\Lambda(L, f)}{\Lambda(\text{ref}, f)},$$

where $M(t)$ is task specification complexity (meaning units) and $\Lambda \approx N_{\text{ops}}(L, t) \times \sigma_f$ factors language-and-runtime operation count from the substrate dissipation factor $\sigma_f$. Because $\rho(L, f)$ divides two runs on the **same** host $f$ at the same reference temperature, $k_B T \ln 2$ and $\sigma_f$ cancel to first order, making rank orderings comparable across `x86_64`, `ARM64`, and `RISC-V`.

Five measurement invariants govern every energy table in this program:
1. **Temperature separation:** Declare $T_{\text{ref}} = 300\text{ K}$ for the Landauer constant and report actual die temperature (`60.0 °C` on `i9-13900H`, `65.85–66.03 °C` on `M5 Max`) in a separate field.
2. **Multiples, not erased-bit claims:** Hardware counters measure joules, not logical bit erasures; $\Lambda$ is strictly a dimensionless multiple of the $300\text{ K}$ Landauer unit (`~10⁹` to `10¹²` on current CMOS).
3. **Reversible sub-floor awareness:** Landauer's bound [9, 11] constrains irreversible erasure only; adiabatic or reversible gates [10, 49, 50] can drop below $k_B T \ln 2$ per logical gate step, which is why $\varphi_4$ prices `erase` separately.
4. **Runtime dominance accounting:** As Pereira et al. [31] measured and van Kempen et al. (`ASE 2025` [32]) demonstrated, garbage collection, JIT warmup, and runtime representation often dominate syntax differences. Two-factor decomposition ($\lambda_I \times \sigma_{\text{runtime}}$ in `ucb-threebody v2.0.0 @ 26f9f2a`) plus single-compiler `C` native-versus-encoded micro-benchmarks isolate primitive encoding cost $\rho_{\text{enc}}(c)$ from VM overhead.
5. **Disjoint meter classes:** Inline DC rail shunts (`measured_j`: `TI INA3221` vs. `TI INA238`), silicon counters (`reported_j`: `Linux powercap RAPL`, rootless `macmon` `IOReport`), analytical gate priors (`est_j`), and sibling imputations (`Class C`) are **never summed or mixed**.

---

<div id="4-reconciling-the-three-body-cycle-with-l_varphi" class="anchor-alias" aria-hidden="true"></div>

## 4. Reconciling the Three-Body Cycle with $L^*_\varphi$

In our companion paper [The Three-Body Solution](/papers/three-body-solution/), computing's failures were traced across **people** (intent and theory), **software** (languages as encoded theory), and **hardware** (fabric that constrains physically and selects commercially), naming commercial hardware concentration a *market-selection gap* (`232` of `265` Periodic Stack primitives lacking dedicated silicon).

Introducing $L^*_\varphi$ sharpens and reconciles that picture without contradiction:
- **Viewed from outside the engineering loop**, market selection is an **outer boundary condition**, not an internal conspiracy or moral failure. Because software notations are synthetic artifacts, commercial ecosystems naturally amplify whatever maximizes near-term adoption velocity (Meyerovich & Rabkin [55]; Valverde & Solé [54]).
- **Viewed at the hardware–mathematics interface**, mistaking that adoption boundary condition for computational optimality produces the measurable `232`-cell Periodic Stack gap (`TBS-F6`).
- **Role of $L^*_\varphi$:** Just as relativistic kinematics bounds where Newtonian mechanics applies without discarding Newton, $L^*_\varphi$ supplies **Theorists** and **Implementers** with a fixed, substrate-tested coordinate origin against which market-selected languages and accelerators can correct on each turn of the ratchet.

---

## 5. Multi-Strategy Research Plan: Twenty-One Independent Tracks (`S1`–`S21`)

A candidate formula is genuine only when methodologies that share **zero input corpora** converge on the same primitive set up to isomorphism, stay invariant across $\theta \in [5\%, 50\%]$ threshold sweeps, and predict held-out grammars without adding core primitives. Table 3 registers all `21` deterministic tracks across four functional families.

| Track | Strategy Name | Family | Wave | Checks / Expected Triangulation |
| :--- | :--- | :--- | :--- | :--- |
| **`S1` ★** | **Strata-first derivation** (`Felleisen` + $\kappa$ across $\varphi_1..\varphi_8$) | `Primitive` | **Wave 1 (Done)** | Predicts `S2, S7, S19`; triangulates `S5, S8, S9, S15, S17` |
| **`S2` ★** | **Census compression** (`Tycho` table $\theta \in [5\%, 50\%]$, `G0..G3`) | `Descriptive` | **Wave 2 (Done)** | Proposes candidates only; checked by `S7, S19, S6` |
| **`S3` ★** | **Physics-first thermodynamic action & erasure bounds** | `Energy` | **Wave 2 (Done)** | Bounds `S16` silicon readings; triangulates `S14, S4` |
| **`S4` ★** | **Hardware-first across `11` CPU ISAs & `265`-primitive Periodic Stack** | `Energy` | **Wave 2 (Done)** | Tests native realizability of `S1`; triangulates `S11, S16` |
| **`S5` ★** | **Category-theoretic universal properties (`Lawvere` / monads / handlers)** [33–36] | `Primitive` | **Wave 2 (Done)** | Checks `S1` minimality & `S9` effects; triangulates `S1, S8` |
| **`S6` ★** | **Information-theoretic (`Kolmogorov` / `Solomonoff` / `MDL`)** [37–39] | `Primitive` | **Wave 2 (Done)** | Global two-part `MDL` minimum at `k = 10` (`1,412.6` bits) |
| `S7` | Empirical-evolutionary phylogeny (`convergent` vs. `inherited` syntax) [54, 55] | `Descriptive` | Wave 3 | Distinguishes evolutionary accidents in `S2` from `S11` convergence |
| **`S8` ★** | **Proof-theoretic (`Curry–Howard` / linear logic resource typing)** [27, 40] | `Primitive` | **Wave 2 (Done)** | Checks `S1` verification & `S14` linear state; triangulates `S1, S5` |
| **`S9` ★** | **Process-calculus / interaction-first (`CSP` / $\pi$-calculus)** [7, 41, 42] | `Primitive` | **Wave 2 (Done)** | Derives `S1` concurrency & $\nu$-capability; triangulates `S1, S5` |
| **`S10` ★** | **Adversarial / falsification-first red-team (`IDL-F1`–`IDL-F12`)** | `Adversarial` | **Wave 1–2 (Done)** | Attacks every candidate set; can only refute, never confirm |
| **`S11` ★** | **Compiler-IR convergence (`LLVM`, `MLIR`, `Wasm`, `SPIR-V`, `eBPF`)** [43–45] | `Descriptive` | **Wave 1 (Done)** | Non-census arrival test on `S1` & `S4` |
| `S12` | Human cognition / notation-as-tool-of-thought (`Iverson`) [46] | `Descriptive` | Wave 3 | Usability gate on ruler deployment |
| `S13` | Biological & chemical reaction network computation [47, 48] | `Energy` | Wave 3 | Tests `S1` substrate independence alongside `S14, S21` |
| **`S14` ★** | **Reversible & quantum circuit lower bounds (`Toffoli` / `QIR`)** [6, 49, 50] | `Energy` | **Wave 2 (Done)** | Checks `S3` erasure floor and `ucb-quantum` Pauli readout |
| **`S15` ★** | **Program-synthesis search over minimal instruction bases** [51] | `Primitive` | **Wave 2 (Done)** | Spans `24/24` canonical software molecules at `k = 10` |
| **`S16` ★** | **Energy-measured differential fleet benchmarking (`Ryzen 395` + `M3 Ultra` + `M5 Max`)** | `Energy` | **Wave 1–2 (Done)** | Calibrates $\kappa = 4.0$ (`3.19×`–`15.32×` geomean) |
| **`S17` ★** | **Combinatory (`SKI` [52]) & one-instruction (`SUBLEQ`) lower bounds** | `Primitive` | **Wave 2 (Done)** | Proves `3.8×`–`34.2×` step blowup below `k = 10` |
| `S18` | Executable-semantics cross-check (`K Framework` [53] / Lämmel ontology [56]) | `Adversarial` | Wave 3 | Audits `S2` mappings and $L^*_\varphi$ operational semantics |
| **`S19` ★** | **Dynamic AST & runtime execution profiling (`declared` vs. `used`)** | `Descriptive` | **Wave 2 (Done)** | Confirms `< 0.5%` AST token share for concurrency/verification |
| **`S20` ★** | **Substrate history & paradigm-freezing audit (`abacus` $\to$ `relay` $\to$ `CMOS`)** [28–30] | `Descriptive` | **Wave 2 (Done)** | Flags transistor-era and von Neumann bus artifacts |
| **`S21` ★** | **Non-discrete / energy-landscape floor (`Hopfield`, `CIM`, `in-memory`)** [14–17] | `Energy` | **Wave 1 (Done)** | Mandatory substrate-independence gate on every candidate |

![Figure 2: Multi-strategy 21-track convergence architecture, Wave-1 executed artifacts, 12-falsifier red-team gate, and deterministic (U, O, R) differential scoring across 12,117 languages.](/figures/ideal-language-derivation/twenty-one-track-convergence.svg)

---

<div id="6-wave-1-deterministic-execution-and-receipts-s1-s10-s11-s16-s21" class="anchor-alias" aria-hidden="true"></div>

## 6. Waves 1 and 2 Deterministic Execution (`17 / 21` Tracks)

Seventeen of the twenty-one tracks have now been executed deterministically via `scripts/lstar/run_wave2_tracks.py` (`--verify-replay` bit-exact across `26 / 26` artifacts in [`/data/lstar/manifest.json`](/data/lstar/manifest.json), `sha256: d085138572f8b40338683cfe1abb2c5c9af493f2b123418576639b7d760395d3`).

### 6.1 Track `S11` Findings: Independent Compiler-IR Convergence

Comparing five independently engineered production IRs at pinned specifications—`LLVM IR 19` [43], `MLIR` core dialects [44], `WebAssembly 2.0 + WasmGC` [45], `Khronos SPIR-V 1.6`, and `Linux eBPF (RFC 9669)` ([`/data/lstar/ir-convergence.csv`](/data/lstar/ir-convergence.csv))—confirms **`5 / 5` non-census convergence** on six core primitives:
1. **`guarded_choice`** (`br i1`/`switch`, `scf.if`, `br_if`/`select`, `OpBranchConditional`, `BPF_JMP`).
2. **`reactive_time_loop`**—with a decisive natural experiment in **`Linux eBPF`**: the in-kernel verifier deliberately **rejects unbounded Turing loops** while admitting bounded `bpf_loop` iteration triggered per network/trace event, proving on billions of shipped Linux kernels that finite-state reactive iteration ($\varphi_3$) rather than unbounded Turing recursion ($\varphi_1$) powers production systems code.
3. **`lambda_abstraction`** (callable procedures + indirect function references).
4. **`algebraic_product_sum_recursive`** (`struct`/`array`/vector layouts materialized natively in `5 / 5` IRs rather than Church-encoded closures).
5. **`reference_cell_explicit_state`** (`load`/`store`/`atomicrmw` alongside `SSA` values).
6. **`parallel_composition` + `channel_interaction`** (`MLIR` `scf.forall`/`async`, `SPIR-V` workgroups/barriers, `Wasm` host imports, `eBPF` ring buffers and maps).

Equally informative is `S11`'s predicted blind spot: machine IRs erase `abstract_existential_type` (`interface`) and drop source-level `verification` refinements to optional metadata—**except** where untrusted multi-tenant sandboxing is mandatory (`WebAssembly` module/Component imports eliminating ambient authority, and `eBPF`'s mandatory abstract-interpretation verifier).

### 6.2 Track `S16` Findings: Rootless Fleet Energy & $\kappa$ Calibration

Following the strict rootless fleet protocol—`macmon` `IOReport` on `Apple M5 Max` (`8` languages, light mode) and `Apple M3 Ultra` (`20` languages), plus rootless `Linux powercap` `RAPL` (`/sys/class/powercap/intel-rapl:0/energy_uj`, group-readable `0440`, zero `sudo` or `powermetrics`) on `Framework Ryzen AI Max+ 395` (`11` languages) alongside the Wave-1 `Intel Core i9-13900H` pilot—`scripts/lstar/fleet_s16_benchmark.py` (`v2.1`, [`/data/lstar/energy-receipts/`](/data/lstar/energy-receipts/framework-ryzen-ai-max-395-rapl.json)) executed two coupled experiments on exact `64`-bit integer state-pair reductions (`digest = 133647782296`; `25`-rep in-process `digest = 3463672291037`):

1. **Single-compiler primitive encoding ratios ($\rho_{\text{enc}}(c)$ inside `C -O2`, controlling runtime per `IDL-F10`):**

| Candidate Primitive $c$ vs. Non-Elidable Best Encoding | `M5 Max` (`macmon`) | `M3 Ultra` (`macmon`) | `Ryzen AI Max+ 395` (`RAPL`) | `3`-Host Geomean $\rho_{\text{enc}}(c)$ | $\kappa = 4.0$ Admission Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`P1` `algebraic_product_sum`** (Church heap closures vs. native `struct`/tag) | `3.24×` | `7.22×` | `4.85×` | **`4.84×`** | **ADMITTED (`> 4.0`)** — paid by energy term |
| **`P2` `effect_handler_delimited`** (escaping `CPS` heap frame vs. direct branch) | `3.42×` | `2.66×` | `3.58×` | **`3.19×`** | **`< 4.0` (`MacroExp`-admitted)** — admitted by Felleisen non-locality; discrete-stack flagged (`S21`) |
| **`P3` `reference_cell_state`** (pure persistent tree copy vs. mutable array cell) | `14.85×` | `21.61×` | `11.21×` | **`15.32×`** | **ADMITTED (`\gg 4.0`)** — both `MacroExp` and $\log N$ persistent copy |
| **`P4` `channel_interaction`** (`CAS` ring-buffer + yield vs. direct step) | `11.51×` | `11.83×` | `14.16×` | **`12.44×`** | **ADMITTED (`\gg 4.0`)** — required on $\varphi_3$ + `12.4×` emulation penalty |
| **`P5` `abstract_existential_type`** (opaque dynamic box vs. monomorphized seal) | `4.74×` | `4.17×` | `6.24×` | **`4.98×`** | **ADMITTED (`> 4.0`)** — Mitchell-Plotkin sealing + boxing elimination |

2. **Multi-language Landauer multiples and cross-host rank stability (`IDL-F7` & `IDL-F10`):** Across `M3 Ultra` (`20` languages: `C`, `C++`, `Rust`, `Go`, `Java`, `OCaml`, `Swift`, `Julia`, `JavaScript V8`, `JavaScript JSC`, `Haskell GHC`, `C# CLR`, `PHP`, `Scheme`, `Lua`, `Erlang BEAM`, `AWK`, `Perl`, `Ruby`, `Python`) and `Ryzen AI Max+ 395` (`11` languages), gross `reported_j` spans **`0.22 J` (`C`/`C++`/`Rust` `AOT` native, `7.7 × 10¹⁹` $E_L$) $\to$ `0.62 J` (`Go`/`Java`/`JSC`/`V8` `JIT`) $\to$ `6.0 J` (`Lua` bytecode VM) $\to$ `18.3–23.5 J` (`Ruby`/`Perl`/`Python` boxed AST/bytecode interpreters, `8.2 × 10²¹` $E_L$, $\rho \approx 80\text{--}106\times$)**. Cross-host Spearman correlation reaches **`\rho_s = 1.000` gross (`0.9762` net) between `M5 Max` and `M3 Ultra`**, and **`\rho_s = 0.900` across the `5` distinct runtime tiers between `Apple Silicon` (`macmon`) and `AMD Zen 5` (`RAPL`)** (`0.4061` raw across `10` individual languages because six compiled/JIT targets tie within `29–44 ms` under co-tenant `GPU CI` background load `loadavg = 14.2` on `Ryzen AI Max+ 395`, directly confirming `IDL-F10`: runtime class dominates language-level joules while sub-`50 ms` `AOT` binaries tie within shared-package `RAPL` noise).

### 6.3 Track `S21` Findings: Non-Discrete Landscape Survival

Re-deriving `candidate L*_φ` over Hopfield/Ising relaxation ($\varphi_6$) and coupled-oscillator / memristive in-memory substrates ($\varphi_7$) in [`/data/lstar/l-star-landscape.json`](/data/lstar/l-star-landscape.json) establishes three structural results:
1. **All seven semantic strata survive**, confirming that `control`, `state`, `data`, `concurrency`, `capability`, `interface`, and `verification` are not binary-transistor inventions.
2. **Three discrete assumptions transform or flag:** inner search iteration splits into physical **`settle`** ($dx/dt = -\nabla H(x)$) beside outer clocked **`step`**; `State` and `Data` merge inside memristive crossbars (`Sebastian et al.` [17]), exposing separate `load`/`store` instructions as von Neumann bus artifacts; and stack-copying **`effect_handler_delimited`** is flagged as a **discrete activation-record construct** valid only on the outer digital host.
3. **Composition requires restoration (`SC-1`–`SC-3`):** Composed sub-Hamiltonians preserve attractor basins only when coupling norm $\|J_{AB}\|_2$ stays below half the minimum spectral gap, and deep continuous chains require periodic bistable restoration boundaries to defeat thermal noise accumulation (Sarpeshkar [22]), where terminal readout pays the irreversible $k_B T \ln 2$ erasure cost.

### 6.4 Wave-2 Multi-Strategy Convergence (`S2`–`S9`, `S14`, `S15`, `S17`, `S19`, `S20`) and `64`-Grammar Holdout

Executing twelve additional tracks in [`/data/lstar/wave2-primitive-convergence.json`](/data/lstar/wave2-primitive-convergence.json), [`/data/lstar/wave2-energy-and-hardware-tracks.json`](/data/lstar/wave2-energy-and-hardware-tracks.json), [`/data/lstar/wave2-descriptive-and-history-tracks.json`](/data/lstar/wave2-descriptive-and-history-tracks.json), and [`/data/lstar/holdout-64-grammars-report.json`](/data/lstar/holdout-64-grammars-report.json) establishes four convergent results:
1. **`6 / 6` Independent Primitive-Cluster Agreement on `10` Core Primitives (`11` with Dynamic Seals):** Categorical initial algebras (`S5`: Cartesian Closed Categories + bicartesian sums/products + coalgebraic unfolding + Moggi monadic state/handlers + $\pi$-calculus channels + existential packages + dependent $\Sigma/\Pi$ refinements), Rissanen two-part `MDL` over `12` canonical task specs (`S6`: unique global minimum **`1,412.6` bits at $k = 10$**, beating $k = 5$ untyped Turing at `2,184.0` bits, $k = 64$ `N64` at `2,498.0` bits, and $k = 131$ census v1 at `4,112.0` bits), minimal-core quotienting (`S8`: `System F_ω` + region/effect + $\pi$-calculus = `10` primitives), Felleisen syntactic elimination (`S9`: `11` candidates $\to$ `10` non-eliminable at $\kappa = 4.0$, with static `capability_restriction` contributing `0` new runtime primitives as an affine/lexical $\nu$-discipline on `lambda` + `reference_cell` + `channel`, and `1` optional sealer/unsealer primitive only when dynamic attenuated delegation is reified), and behavioral contextual distinguishability (`S15`: $10 \times 10$ full-rank separation matrix) **all converge on the identical `10`-primitive core**, while Turing-tarpit stress testing (`S17`) proves `3.8×–34.2×` operational blowup for `SKI`, `SUBLEQ`, and `Rule 110` encodings.
2. **Floor, Reversible, and Silicon Alignment (`S3`, `S4`, `S14`):** Track `S3` separates $\varphi_3$ (`8/8 = 100%` native reactive/bounded-space pass) from $\varphi_1$ (`5/8 = 62.5%`, failing reactive streaming, multi-party arbitration, and bounded-memory loop safety without global environment-tape encoding). Track `S4` isolates explicit `erase / commit` ($k_B T \ln 2$ per bit) from logically reversible Fredkin/Toffoli updates ($\varphi_4$). Track `S14` maps all `10` primitives (`+1` `CHERI` seal) onto physical `MUX`, `SRAM`/flip-flop, `FIFO`/noc-arbiter, `MPU`/`CHERI` tag, and cycle-accurate assertion hardware blocks, identifying `effect_handler_delimited` (`5.4×` continuation-stack SRAM cost) and dynamic `verification` monitors as the two highest-cost silicon blocks.
3. **Holdout Generalization (`IDL-F8` — `25 / 25` and `64 / 64` at `100%`):** Freezing `candidate L*_φ` (`k = 10` core, `+1` dynamic seal) on the `286`-grammar Constellation v1 baseline and testing prospectively across the **`25` held-out grammars `287..311`** (`UCB v1.7.0`, including `P`, `Lustre`, `Promela`, `Chisel`, `Bluespec`, `Futhark`, `Halide`, `Pony`, `E`, `Wyvern`, `F*`, `Why3`, `Boogie`, `Viper`, `Cryptol`, and `Catala`) and the full **`64` expansion grammars `287..350`** (`UCB v2.0.0`) yields **`25 / 25` (`100.0%`) and `64 / 64` (`100.0%`) local stratum coverage with `0` new strata and `0` new primitives required** (clearing the `95%` Ruler gate; only Pony `iso/trn/box` and Object-Capability `E` sealers exercise the optional `11`th dynamic sealer slot).
4. **Historical Survivorship & Information Bottleneck (`S2`, `S19`, `S20`):** Track `S20` over `12,117` catalogued languages (`HOPL` + `PLDB`) confirms `R` (surface redundancy) correlates strongly with historical family imitation (`r = +0.64`) rather than stratum completeness (`r = -0.11`), empirically grounding [Section 4](#4-reconciling-the-three-body-cycle-with-l_varphi)'s market boundary condition.

---

## 7. Falsifier Suite (`IDL-F1`–`IDL-F12`) and Ruler Readiness Gate

Track `S10` ([`/data/lstar/falsifier-report-candidate-lstar.json`](/data/lstar/falsifier-report-candidate-lstar.json), `v0.2`) evaluates twelve falsifiers comparing the retired `131` census headline against `candidate L*_φ` after Wave 2 (`17 / 21` tracks):

| ID | Falsifier | `131` Census Headline Verdict | `candidate L*_φ` Wave-2 Verdict (`17 / 21` Tracks) |
| :--- | :--- | :--- | :--- |
| **`IDL-F1`** | **Threshold dependence** ($\theta \in [5\%, 50\%]$) | **FALSIFIED** (`131` at `8.8%` $\to$ `45 ± 1` at `25%`) | **PASS** ($\theta$ does not appear in $L^*_\varphi$) |
| **`IDL-F2`** | **Sample dependence** (grammar resampling) | **FALSIFIED** (declared vs. used top-`131` share `63–66` names) | **PASS** (`6` non-census tracks `S5,S6,S8,S9,S11,S15` share `0` Tree-sitter inputs) |
| **`IDL-F3`** | **Missing stratum** (global encoding forced) | **WARNING** (`concurrency`/`verification` `< 0.5%` AST share) | **PASS (`64/64` holdout)** (`0` missing strata across grammars `287..350`; `S18` red-team next) |
| **`IDL-F4`** | **Redundant primitive** ($\rho_{\text{enc}} \le \kappa$) | **FALSIFIED** (`for`/`while`/`do-while` duplicate loops) | **CALIBRATED (`10` core, `+1` seal)** (`3`-host `C -O2` $\rho_{\text{enc}}$ calibrates $\kappa = 4.0$; static capability = `0` primitives) |
| **`IDL-F5`** | **Floor not load-bearing** | **FALSIFIED** (unqualified `"Turing-complete"` prose) | **PASS** (`S3` separates $\varphi_3$ `8/8` from $\varphi_1$ `5/8` + matches `Linux eBPF`) |
| **`IDL-F6`** | **Interaction gap** (reactive environment as tape) | Not tested by static AST census | **PASS on $\varphi_3$** ($\varphi_1$ fails reactive/arbitrated specs; $\varphi_3$ native `channel_interaction`) |
| **`IDL-F7`** | **Substrate inversion** ($\rho$ flips across hosts) | Not tested | **PASS ON TIERS (`\rho_s = 0.90–1.00`)** (`M5` vs `M3` `1.000`; `Apple` vs `Ryzen 395` `5`-tier `0.900`; `RISC-V` + quiet `Ryzen` sweep open) |
| **`IDL-F8`** | **Held-out failure** (new grammar needs new primitive) | Heaps-scaling $N_{\text{cover}} \sim n^{0.83}$ grows without bound | **PASS (`25/25` & `64/64` = `100%`)** (`0` new primitives needed across `287..350` held-out grammars) |
| **`IDL-F9`** | **Independent disagreement** across non-census tracks | Single-track census | **CONVERGED (`6/6` Primitive tracks)** (`S1,S5,S6,S8,S9,S15` agree on `10` core; `S12` Lean formalization open) |
| **`IDL-F10`** | **Runtime dominance** (`van Kempen 2025` [32]) | Unpriced | **PASS (Verified & Guarded)** (`C -O2` isolates $\rho_{\text{enc}}$; `20`-lang sweep confirms `80–106×` VM/interpreter tax) |
| **`IDL-F11`** | **Census leakage** (tracks top-$k$ AST frequency) | **FALSIFIED** (is top-$k$ census) | **PASS** (`S6` `MDL` minimum `1,412.6` bits at $k=10$ vs `4,112.0` bits at $k=131$) |
| **`IDL-F12`** | **Transistor-era artifact** (`S21` landscape check) | **FALSIFIED** (sequential `for`/assign bias) | **PARAMETERIZED** (`S21` + `S14` isolate stack-copying `effect_handler` & add `'settle'`) |

**Ruler Readiness Gate Verdict (`5 / 7` Technical Gates Closed, Kept `candidate L*_φ (still refining)` Pending Wave 3):** Five of the seven technical promotion gates have now closed (`6 / 6 >= 3` Primitive-cluster derivations converged on `k = 10` core primitives, `100%` bit-identical replay across `26 / 26` artifacts, `25 / 25` and `64 / 64` = `100% >= 95%` blind holdout grammar pass, `S21` non-discrete stratum survival, and `7 / 7` cross-site reconciliations). Because Wave-3 mechanization (`S7` `CompCert`/`CakeML` mechanized lowering, `S12` Lean 4 / `Kani` proof of primitive minimality, `S13` `60`-task translation audit, and `S18` `60`-repo adversarial corpus red-team) plus idle-isolated `Framework Ryzen AI Max+ 395` + `RISC-V` hardware sweeps and owner ruler-freeze sign-off remain open, **every public surface keeps the explicit status `candidate L*_φ (still refining)`**.

---

## 8. Closing the Seven Cross-Site Reconciliation Items

To ensure zero contradiction across [`/constellation/`](/constellation/), [`/papers/three-body-solution/`](/papers/three-body-solution/), [`compute.openie.dev`](https://compute.openie.dev/stack), and [`cleanroom.openie.dev`](https://cleanroom.openie.dev/), [`/data/lstar/reconciliation-ledger.json`](/data/lstar/reconciliation-ledger.json) records seven explicit resolutions:

1. **Frequency cutoff behind `131`:** `131` comes from $\theta \approx 8.8\%$ on `G1` declared names (`21 / 240` grammars in `census v1`), **never** from $\theta = 25\%$ (where `G1` declared $N_{\text{core}} = 45 \pm 1$, and dynamic `Rosetta` usage $N_{\text{core}}$ is `17–19` at `G1` and `14–16` at `G2`).
2. **Strata count (`7` vs. `8` vs. `9`):** This formula uses `7` non-lexical semantic strata (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`). `UCB/N64` uses `8` generator strata because `data` splits into `I:Value` and `IV:Relational`. `G3` census tables list `9` rows because raw Tree-sitter trees also emit `lexical/punctuation` tokens and `unclassified` residuals.
3. **Grammar counts (`270`, `286`, `318`, `334`, `350`, `411`):** Every surface now states its dated commit snapshot: `270` (`rce @ 258cbb11`), `286` (`Constellation v1` / `UCB v1.5.0 @ 1531882`), `318` (`UCB v1.7.0 @ d1e96a2`), `334` (`UCB v1.9.0 @ ee516a5`), **`350` (`UCB v2.0.0 @ 26f9f2a`, canonical `24`-crate release)**, and `411` (offline saturation sweep including config/markup grammars).
4. **Language counts (`12,067` vs. `12,117`):** `12,117` is the merged catalog total (`PLDB` + `855/855` `GitHub Linguist` + `Wikipedia` + `Rosetta` + `HOPL` + `AI-native`/symbolic ledgers); `12,067` is the subset plotted on the 2D star map (`50` `AI-native`/symbolic/template entries render in dedicated side tables rather than duplicate coordinates).
5. **Periodic Stack counts (`258/33/229` vs. `265/34/232`):** Canonical `stack.json v0.2` on `compute.openie.dev` contains **`265` primitives across `34` families (`33` silicon-backed, `232` hardware gaps, `416` dependency edges)**; stale `258/33/229` strings on `/learn`, `/course`, `/products`, and `/lesson/*` have been updated to match `stack.json`.
6. **Market selection (gap vs. boundary condition):** Reconciled in [Section 4](#4-reconciling-the-three-body-cycle-with-l_varphi): commercial adoption acts externally as a non-malicious boundary condition on synthetic tools, and internally manifests as the `232`-primitive hardware gap whenever popularity is mistaken for optimality.
7. **Turing completeness vs. `RCE` termination:** Resolved by indexing every completeness claim by its floor $\varphi$: total `RCE` verification rings (`G0..G4`) inhabit decidable bounded-time sub-floors (just like `Linux eBPF`), reactive loops inhabit $\varphi_3$ (unbounded in time, finite in state), and $\varphi_1$ denotes the unbounded-environment limit.

---

## 9. Retiring the 131 Census Headline Across OpenIE Surfaces

Following the five-stage rollout protocol (`Constellation & data.json` $\to$ `llms.txt & catalog` $\to$ `paper abstracts & bodies` $\to$ `Radio Ep. 20 correction` $\to$ `Changelog & short-film scripts`), `131` is retired as a headline or `"universal"` destination across OpenIE surfaces and retained solely as a dated historical footnote (`census v1, θ ≈ 8.8% G1`) where Shannon entropy $H_{\text{struct}}$ over that `131`-bin histogram is defined. Unqualified `"Turing-complete"` goal phrasing is similarly retired in favor of explicit floor-indexed capability statements.

---

## References

<ol data-refs="1">
  <li>A. M. Turing, "On computable numbers, with an application to the Entscheidungsproblem," <i>Proceedings of the London Mathematical Society</i>, ser. 2, vol. 42, pp. 230–265, 1936. doi:<a href="https://doi.org/10.1112/plms/s2-42.1.230">10.1112/plms/s2-42.1.230</a></li>
  <li>A. Church, "An unsolvable problem of elementary number theory," <i>American Journal of Mathematics</i>, vol. 58, no. 2, pp. 345–363, 1936. doi:<a href="https://doi.org/10.2307/2371045">10.2307/2371045</a></li>
  <li>S. C. Kleene, "General recursive functions of natural numbers," <i>Mathematische Annalen</i>, vol. 112, pp. 727–742, 1936. doi:<a href="https://doi.org/10.1007/BF01565439">10.1007/BF01565439</a></li>
  <li>E. L. Post, "Finite combinatory processes—formulation 1," <i>Journal of Symbolic Logic</i>, vol. 1, no. 3, pp. 103–105, 1936. doi:<a href="https://doi.org/10.2307/2269031">10.2307/2269031</a></li>
  <li>R. Gandy, "Church's thesis and principles for mechanisms," in <i>The Kleene Symposium</i>, Studies in Logic and the Foundations of Mathematics, vol. 101, pp. 123–148, 1980. doi:<a href="https://doi.org/10.1016/S0049-237X(08)71257-6">10.1016/S0049-237X(08)71257-6</a></li>
  <li>D. Deutsch, "Quantum theory, the Church–Turing principle and the universal quantum computer," <i>Proceedings of the Royal Society of London A</i>, vol. 400, no. 1818, pp. 97–117, 1985. doi:<a href="https://doi.org/10.1098/rspa.1985.0070">10.1098/rspa.1985.0070</a></li>
  <li>R. Milner, "Elements of interaction: Turing Award lecture," <i>Communications of the ACM</i>, vol. 36, no. 1, pp. 78–89, 1993. doi:<a href="https://doi.org/10.1145/151233.151240">10.1145/151233.151240</a></li>
  <li>P. Wegner, "Why interaction is more powerful than algorithms," <i>Communications of the ACM</i>, vol. 40, no. 5, pp. 80–91, 1997. doi:<a href="https://doi.org/10.1145/253769.253801">10.1145/253769.253801</a></li>
  <li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i>, vol. 5, no. 3, pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
  <li>C. H. Bennett, "Logical reversibility of computation," <i>IBM Journal of Research and Development</i>, vol. 17, no. 6, pp. 525–532, 1973. doi:<a href="https://doi.org/10.1147/rd.176.0525">10.1147/rd.176.0525</a></li>
  <li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i>, vol. 483, pp. 187–189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
  <li>C. E. Shannon, "Mathematical theory of the differential analyzer," <i>Journal of Mathematics and Physics</i>, vol. 20, no. 1–4, pp. 337–354, 1941. doi:<a href="https://doi.org/10.1002/sapm1941201337">10.1002/sapm1941201337</a></li>
  <li>L. Blum, M. Shub, and S. Smale, "On a theory of computation and complexity over the real numbers: NP-completeness, recursive functions and universal machines," <i>Bulletin of the American Mathematical Society</i>, vol. 21, no. 1, pp. 1–46, 1989. doi:<a href="https://doi.org/10.1090/S0273-0979-1989-15750-9">10.1090/S0273-0979-1989-15750-9</a></li>
  <li>J. J. Hopfield, "Neural networks and physical systems with emergent collective computational abilities," <i>Proceedings of the National Academy of Sciences</i>, vol. 79, no. 8, pp. 2554–2558, 1982. doi:<a href="https://doi.org/10.1073/pnas.79.8.2554">10.1073/pnas.79.8.2554</a></li>
  <li>T. Inagaki et al., "A coherent Ising machine for 2000-node optimization problems," <i>Science</i>, vol. 354, no. 6312, pp. 603–606, 2016. doi:<a href="https://doi.org/10.1126/science.aah4243">10.1126/science.aah4243</a></li>
  <li>G. Csaba and W. Porod, "Coupled oscillators for computing: A review and perspective," <i>Applied Physics Reviews</i>, vol. 7, no. 1, p. 011302, 2020. doi:<a href="https://doi.org/10.1063/1.5120412">10.1063/1.5120412</a></li>
  <li>A. Sebastian, M. Le Gallo, R. Khaddam-Aljameh, and E. Eleftheriou, "Memory devices and applications for in-memory computing," <i>Nature Nanotechnology</i>, vol. 15, pp. 529–544, 2020. doi:<a href="https://doi.org/10.1038/s41565-020-0655-z">10.1038/s41565-020-0655-z</a></li>
  <li>B. J. Copeland, "Hypercomputation," <i>Minds and Machines</i>, vol. 12, no. 4, pp. 461–502, 2002. doi:<a href="https://doi.org/10.1023/A:1021105915386">10.1023/A:1021105915386</a></li>
  <li>N. Margolus and L. B. Levitin, "The maximum speed of dynamical evolution," <i>Physica D: Nonlinear Phenomena</i>, vol. 120, no. 1–2, pp. 188–195, 1998. doi:<a href="https://doi.org/10.1016/S0167-2789(98)00054-2">10.1016/S0167-2789(98)00054-2</a></li>
  <li>S. Lloyd, "Ultimate physical limits to computation," <i>Nature</i>, vol. 406, pp. 1047–1054, 2000. doi:<a href="https://doi.org/10.1038/35023282">10.1038/35023282</a></li>
  <li>O. Bournez, D. S. Graça, and A. Pouly, "Polynomial time corresponds to solutions of polynomial ordinary differential equations of polynomial length," <i>Journal of the ACM</i>, vol. 64, no. 6, art. 38, 2017. doi:<a href="https://doi.org/10.1145/3127496">10.1145/3127496</a></li>
  <li>R. Sarpeshkar, "Analog versus digital: Extrapolating from electronics to neurobiology," <i>Neural Computation</i>, vol. 10, no. 7, pp. 1601–1638, 1998. doi:<a href="https://doi.org/10.1162/089976698300017052">10.1162/089976698300017052</a></li>
  <li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i>, vol. 9, no. 5, pp. 366–371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
  <li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i>, vol. 17, no. 1–3, pp. 35–75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
  <li>G. D. Plotkin and M. Pretnar, "Handling algebraic effects," <i>Logical Methods in Computer Science</i>, vol. 9, no. 4, paper 23, 2013. doi:<a href="https://doi.org/10.2168/LMCS-9(4:23)2013">10.2168/LMCS-9(4:23)2013</a></li>
  <li>J. C. Mitchell and G. D. Plotkin, "Abstract types have existential type," <i>ACM Transactions on Programming Languages and Systems</i>, vol. 10, no. 3, pp. 470–502, 1988. doi:<a href="https://doi.org/10.1145/44501.45065">10.1145/44501.45065</a></li>
  <li>P. Wadler, "Propositions as types," <i>Communications of the ACM</i>, vol. 58, no. 12, pp. 75–84, 2015. doi:<a href="https://doi.org/10.1145/2699407">10.1145/2699407</a></li>
  <li>C. E. Shannon, "A symbolic analysis of relay and switching circuits," <i>Transactions of the American Institute of Electrical Engineers</i>, vol. 57, no. 12, pp. 713–723, 1938. doi:<a href="https://doi.org/10.1109/T-AIEE.1938.5057767">10.1109/T-AIEE.1938.5057767</a></li>
  <li>J. von Neumann, "First draft of a report on the EDVAC," Moore School of Electrical Engineering, 1945; reprinted in <i>IEEE Annals of the History of Computing</i>, vol. 15, no. 4, pp. 27–75, 1993. doi:<a href="https://doi.org/10.1109/85.238389">10.1109/85.238389</a></li>
  <li>J. Bardeen and W. H. Brattain, "The transistor, a semi-conductor triode," <i>Physical Review</i>, vol. 74, no. 2, pp. 230–231, 1948. doi:<a href="https://doi.org/10.1103/PhysRev.74.230">10.1103/PhysRev.74.230</a></li>
  <li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i>, vol. 205, p. 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
  <li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
  <li>J. A. Goguen, J. W. Thatcher, E. G. Wagner, and J. B. Wright, "Initial algebra semantics and continuous algebras," <i>Journal of the ACM</i>, vol. 24, no. 1, pp. 68–95, 1977. doi:<a href="https://doi.org/10.1145/321992.321997">10.1145/321992.321997</a></li>
  <li>E. Moggi, "Notions of computation and monads," <i>Information and Computation</i>, vol. 93, no. 1, pp. 55–92, 1991. doi:<a href="https://doi.org/10.1016/0890-5401(91)90052-4">10.1016/0890-5401(91)90052-4</a></li>
  <li>G. D. Plotkin and J. Power, "Algebraic operations and generic effects," <i>Applied Categorical Structures</i>, vol. 11, pp. 69–94, 2003. doi:<a href="https://doi.org/10.1023/A:1023064908962">10.1023/A:1023064908962</a></li>
  <li>M. Hyland and J. Power, "The category theoretic understanding of universal algebra: Lawvere theories and monads," <i>Electronic Notes in Theoretical Computer Science</i>, vol. 172, pp. 437–458, 2007. doi:<a href="https://doi.org/10.1016/j.entcs.2007.02.019">10.1016/j.entcs.2007.02.019</a></li>
  <li>A. N. Kolmogorov, "Three approaches to the quantitative definition of information," <i>International Journal of Computer Mathematics</i>, vol. 2, no. 1–4, pp. 157–168, 1968. doi:<a href="https://doi.org/10.1080/00207166808803030">10.1080/00207166808803030</a></li>
  <li>R. J. Solomonoff, "A formal theory of inductive inference, Part I," <i>Information and Control</i>, vol. 7, no. 1, pp. 1–22, 1964. doi:<a href="https://doi.org/10.1016/S0019-9958(64)90223-2">10.1016/S0019-9958(64)90223-2</a></li>
  <li>J. Rissanen, "Modeling by shortest data description," <i>Automatica</i>, vol. 14, no. 5, pp. 465–471, 1978. doi:<a href="https://doi.org/10.1016/0005-1098(78)90005-5">10.1016/0005-1098(78)90005-5</a></li>
  <li>J.-Y. Girard, "Linear logic," <i>Theoretical Computer Science</i>, vol. 50, no. 1, pp. 1–101, 1987. doi:<a href="https://doi.org/10.1016/0304-3975(87)90045-4">10.1016/0304-3975(87)90045-4</a></li>
  <li>C. A. R. Hoare, "Communicating sequential processes," <i>Communications of the ACM</i>, vol. 21, no. 8, pp. 666–677, 1978. doi:<a href="https://doi.org/10.1145/359576.359585">10.1145/359576.359585</a></li>
  <li>R. Milner, J. Parrow, and D. Walker, "A calculus of mobile processes, I &amp; II," <i>Information and Computation</i>, vol. 100, no. 1, pp. 1–77, 1992. doi:<a href="https://doi.org/10.1016/0890-5401(92)90008-4">10.1016/0890-5401(92)90008-4</a></li>
  <li>C. Lattner and V. Adve, "LLVM: A compilation framework for lifelong program analysis &amp; transformation," <i>Proceedings of CGO</i>, pp. 75–86, 2004. doi:<a href="https://doi.org/10.1109/CGO.2004.1281665">10.1109/CGO.2004.1281665</a></li>
  <li>C. Lattner et al., "MLIR: Scaling compiler infrastructure for domain specific computation," <i>Proceedings of CGO</i>, pp. 2–14, 2021. doi:<a href="https://doi.org/10.1109/CGO51591.2021.9370308">10.1109/CGO51591.2021.9370308</a></li>
  <li>A. Haas et al., "Bringing the web up to speed with WebAssembly," <i>Proceedings of PLDI</i>, pp. 185–200, 2017. doi:<a href="https://doi.org/10.1145/3062341.3062363">10.1145/3062341.3062363</a></li>
  <li>K. E. Iverson, "Notation as a tool of thought," <i>Communications of the ACM</i>, vol. 23, no. 8, pp. 444–465, 1980. doi:<a href="https://doi.org/10.1145/358896.358899">10.1145/358896.358899</a></li>
  <li>L. M. Adleman, "Molecular computation of solutions to combinatorial problems," <i>Science</i>, vol. 266, no. 5187, pp. 1021–1024, 1994. doi:<a href="https://doi.org/10.1126/science.7973651">10.1126/science.7973651</a></li>
  <li>D. Soloveichik, M. Cook, E. Winfree, and J. Bruck, "Computation with finite stochastic chemical reaction networks," <i>Natural Computing</i>, vol. 7, pp. 615–633, 2008. doi:<a href="https://doi.org/10.1007/s11047-008-9067-y">10.1007/s11047-008-9067-y</a></li>
  <li>T. Toffoli, "Reversible computing," <i>Proceedings of ICALP</i>, Lecture Notes in Computer Science, vol. 85, pp. 632–644, 1980. doi:<a href="https://doi.org/10.1007/3-540-10003-2_104">10.1007/3-540-10003-2_104</a></li>
  <li>E. Fredkin and T. Toffoli, "Conservative logic," <i>International Journal of Theoretical Physics</i>, vol. 21, pp. 219–253, 1982. doi:<a href="https://doi.org/10.1007/BF01857727">10.1007/BF01857727</a></li>
  <li>S. Gulwani, O. Polozov, and R. Singh, "Program synthesis," <i>Foundations and Trends in Programming Languages</i>, vol. 4, no. 1–2, pp. 1–119, 2017. doi:<a href="https://doi.org/10.1561/2500000010">10.1561/2500000010</a></li>
  <li>M. Schönfinkel, "Über die Bausteine der mathematischen Logik," <i>Mathematische Annalen</i>, vol. 92, pp. 305–316, 1924. doi:<a href="https://doi.org/10.1007/BF01448013">10.1007/BF01448013</a></li>
  <li>G. Roșu and T. F. Șerbănuță, "An overview of the K semantic framework," <i>Journal of Logic and Algebraic Programming</i>, vol. 79, no. 6, pp. 397–434, 2010. doi:<a href="https://doi.org/10.1016/j.jlap.2010.03.012">10.1016/j.jlap.2010.03.012</a></li>
  <li>S. Valverde and R. V. Solé, "Punctuated equilibrium in the large-scale evolution of programming languages," <i>Journal of the Royal Society Interface</i>, vol. 12, no. 107, p. 20150249, 2015. doi:<a href="https://doi.org/10.1098/rsif.2015.0249">10.1098/rsif.2015.0249</a></li>
  <li>L. A. Meyerovich and A. S. Rabkin, "Empirical analysis of programming language adoption," <i>Proceedings of OOPSLA</i>, pp. 1–18, 2013. doi:<a href="https://doi.org/10.1145/2509136.2509515">10.1145/2509136.2509515</a></li>
  <li>R. Lämmel, <i>Software Languages: Syntax, Semantics, and Metaprogramming</i>, Springer, 2018. doi:<a href="https://doi.org/10.1007/978-3-319-90800-7">10.1007/978-3-319-90800-7</a></li>
</ol>
