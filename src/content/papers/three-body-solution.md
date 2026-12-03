---
title: "The Three-Body Solution"
deck: "Turning the interface diagnosis of computing failures into an engineering prescription: a directed cycle across people, software (languages as encoded theory), and hardware as a constraining and selecting agent, measured by the Language Constellation and the Periodic Stack, priced in joules and Landauer multiples, and closed across the intent-language, language-fabric, and market-selection gaps."
id: three-body-solution
status: "Research paper"
author: "David Charlot, Open Interface Engineering"
figures: "/figures/three-body-solution/directed-cycle-ratchet.svg"
pdf: "/pdfs/three-body-solution.pdf"
board_metered: false
---

# The Three-Body Solution

<ul id="terms" class="sr-only" aria-label="Defined acronyms and abbreviations">
  <li>AGI: Artificial General Intelligence</li>
  <li>AGX: Autonomous Machines Graphics and Compute Module</li>
  <li>AMI: American Microsystems, Inc.</li>
  <li>FORM: Symbolic Manipulation System FORM</li>
  <li>GF180: GlobalFoundries 180-nanometer open process node</li>
  <li>GP: Gallery of Number Theory Calculator GP</li>
  <li>IEEE: Institute of Electrical and Electronics Engineers</li>
  <li>KB: Kilobyte</li>
  <li>NVIDIA: NVIDIA accelerated computing hardware</li>
  <li>PARI: PARI number-theory computer algebra system</li>
  <li>SG13G2: IHP 130-nanometer SiGe BiCMOS open process node</li>
  <li>SKY130: SkyWater 130-nanometer open CMOS process node</li>
  <li>API: Application Programming Interface</li>
  <li>ASIC: Application-Specific Integrated Circuit</li>
  <li>AST: Abstract Syntax Tree</li>
  <li>BLAKE3: BLAKE3 cryptographic hash function</li>
  <li>BLC: Binary Lambda Calculus</li>
  <li>BOND: BondWord compositional interface falsifier family</li>
  <li>C2: Well-founded loop variant and clock atom</li>
  <li>C4: Explicit fast-fail guard atom</li>
  <li>C25: Texas Instruments TMS320C25 digital signal processor</li>
  <li>CAS: Compare-And-Swap coordination and Content-Addressed Storage</li>
  <li>CDC: Change-Data-Capture and Clock-Domain Crossing</li>
  <li>CI: Confidence Interval</li>
  <li>CID: Content Identifier</li>
  <li>CLBG: Computer Language Benchmarks Game</li>
  <li>CMOS: Complementary Metal-Oxide-Semiconductor</li>
  <li>CPU: Central Processing Unit</li>
  <li>DAG: Directed Acyclic Graph</li>
  <li>DBSP: Database Stream Processor incremental view maintenance</li>
  <li>DC: Direct Current</li>
  <li>DFS: Depth-First Search</li>
  <li>DOI: Digital Object Identifier</li>
  <li>DRAM: Dynamic Random-Access Memory</li>
  <li>DSP: Digital Signal Processing</li>
  <li>E0: Capability and boundary guard atom</li>
  <li>E1: Input domain guard atom</li>
  <li>E2: Effect envelope guard atom</li>
  <li>E3: Resource quota guard atom</li>
  <li>E4: Isolation boundary guard atom</li>
  <li>E5: Secret zeroization atom</li>
  <li>E7: Attestation guard atom</li>
  <li>EARS: Easy Approach to Requirements Syntax</li>
  <li>ECST: European Conference on Speech Technology</li>
  <li>EDN: Electrical Design News</li>
  <li>FFT: Fast Fourier Transform</li>
  <li>FNV: Fowler-Noll-Vo hash</li>
  <li>FPGA: Field-Programmable Gate Array</li>
  <li>G0: Raw node-type granularity or constant-time lookup rung</li>
  <li>G1: Canonicalized construct-name granularity</li>
  <li>G2: Concept-lexicon granularity</li>
  <li>G3: Stratum-level granularity</li>
  <li>G4: Bounded verification ring four</li>
  <li>GC: Garbage Collection</li>
  <li>GEMM: General Matrix Multiply</li>
  <li>GF: Structural field-role signature granularity</li>
  <li>HIL: Hardware-in-the-Loop</li>
  <li>HLDS: High-Level Data Structure</li>
  <li>HMI: Human-Machine Interface</li>
  <li>I1: Footprint homomorphism invariant</li>
  <li>I2: Stratum-local writes invariant</li>
  <li>I3: Complete mediation invariant</li>
  <li>I4: Witness typing invariant</li>
  <li>I5: Canonical form uniqueness invariant</li>
  <li>IC: Integrated Circuit</li>
  <li>ILP: Integer Linear Programming</li>
  <li>INA238: Texas Instruments INA238 precision power monitor</li>
  <li>INA260: Texas Instruments INA260 precision current and power monitor</li>
  <li>INA3221: Texas Instruments INA3221 three-channel shunt monitor</li>
  <li>IPC: Instructions Per Cycle</li>
  <li>IR: Intermediate Representation</li>
  <li>ISA: Instruction Set Architecture</li>
  <li>ISLE: Instruction Selection and Lowering Expressions</li>
  <li>JEPA: Joint-Embedding Predictive Architecture</li>
  <li>LLM: Large Language Model</li>
  <li>LSP: Language Server Protocol</li>
  <li>LUT: Lookup Table</li>
  <li>LUT6: Six-Input Lookup Table</li>
  <li>M6: Provenance-tagged energy receipt atom</li>
  <li>MCP: Model Context Protocol</li>
  <li>MCU: Microcontroller Unit</li>
  <li>MDL: Minimum Description Length</li>
  <li>MHz: Megahertz</li>
  <li>MLIR: Multi-Level Intermediate Representation</li>
  <li>N64: 64-Element Minimum Basis Nucleus</li>
  <li>N90: Construct count covering 90 percent of corpus usage</li>
  <li>N95: Construct count covering 95 percent of corpus usage</li>
  <li>N99: Construct count covering 99 percent of corpus usage</li>
  <li>NASA: National Aeronautics and Space Administration</li>
  <li>NBER: National Bureau of Economic Research</li>
  <li>NEC: Nippon Electric Company</li>
  <li>OEIS: On-Line Encyclopedia of Integer Sequences</li>
  <li>OLTP: Online Transaction Processing</li>
  <li>OOPSLA: Object-Oriented Programming, Systems, Languages, and Applications</li>
  <li>PACMPL: Proceedings of the ACM on Programming Languages</li>
  <li>PG18: PostgreSQL 18</li>
  <li>PL: Programming Language</li>
  <li>PMIC: Power Management Integrated Circuit</li>
  <li>QMA: Quantum Merlin-Arthur complexity class</li>
  <li>R5: Dataflow and schedule synthesis residual axis</li>
  <li>R7: Cryptographic framing and digest atom</li>
  <li>RAPL: Running Average Power Limit</li>
  <li>RCE: Reality Code Engine</li>
  <li>RFU: Residual Fabric Utilization</li>
  <li>RISC-V: Reduced Instruction Set Computer Five</li>
  <li>S4: Bounded cache carrier atom</li>
  <li>S5: Append-only monotone log atom</li>
  <li>S6: Internal ring-state carrier atom</li>
  <li>SDF: Synchronous Dataflow</li>
  <li>SF: Scale Factor</li>
  <li>SI: International System of Units</li>
  <li>SKI: S, K, I combinator calculus</li>
  <li>SOS: Structural Operational Semantics</li>
  <li>SPRU011: Texas Instruments TMS320 Family Development Support Reference Guide</li>
  <li>SQL: Structured Query Language</li>
  <li>SRAM: Static Random-Access Memory</li>
  <li>SURF: Succinct Range Filter</li>
  <li>SWE: Software Engineering</li>
  <li>TBP: Three-Body Problem predecessor falsifier family</li>
  <li>TBS: Three-Body Solution falsifier family</li>
  <li>TI: Texas Instruments</li>
  <li>TLA: Temporal Logic of Actions</li>
  <li>TMS320: Texas Instruments TMS320 digital signal processor family</li>
  <li>TMS32010: First-generation commercial Texas Instruments TMS320 processor</li>
  <li>TMS32020: Second-generation Texas Instruments TMS320 processor</li>
  <li>TMS320C25: CMOS Texas Instruments TMS320C25 processor</li>
  <li>TOPS: Tera-Operations Per Second</li>
  <li>TPC: Transaction Processing Performance Council</li>
  <li>TPS: Transactions Per Second</li>
  <li>TS: TypeScript</li>
  <li>UCB: Universal Coding Basis</li>
  <li>V2: Explicit sum-variant elimination atom</li>
  <li>V7: Explicit codec bijection atom</li>
  <li>VAULT16: Sixteen-bank sixty-four-kilobyte LUT6 SRAM vault</li>
  <li>VIN: Input supply voltage rail</li>
  <li>WASM: WebAssembly</li>
  <li>WAT: WebAssembly Text format</li>
  <li>WCET: Worst-Case Execution Time</li>
</ul>

*{{revision}}. Sequel to [The Pursuit of AGI Resolves the Three-Body Problem in Computing](/papers/three-body/). Companion realizations: [Universal Coding Basis (`UCB v2.0.0 @ 26f9f2a`)](/papers/universal-coding-basis/) · [Study #35 (`candidate L*_φ`)](/papers/ideal-language-derivation/) · [Guided Lab #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar) · [Replication Kit #25](/replication/#ucb-v2-0-threebody-arrive-lstar) · [Commons Scholar `v93` (`/threebody`)](https://scholar.askdavidc.ai/threebody).*

## Abstract

The predecessor paper, [*The Pursuit of AGI Resolves the Three-Body Problem in Computing*](/papers/three-body/) [1], located computing failures at unexamined handoffs between roles. This paper turns that diagnosis into an engineering prescription. Computing is a directed cycle rather than a static stack: theory proposes, language encodes, and hardware constrains-and-selects, returning what survived—and what silicon refused to build—as revised theory. Hardware is an active agent with its own physical constraints and commercial incentives, not a passive floor. The three bodies of the prescription are **people** (intent and domain models), **software** (languages as encoded theory), and **hardware** (compute fabric that constrains and selects). Three failure modes sit on the three interfaces between them: the **intent-language gap**, the **language-fabric gap**, and the **market-selection gap**, in which vendors fund the thin slice of the primitive tensor that already has a customer base (today, dense matrix multiplication for deep learning) while leaving thermodynamically superior primitives unbuilt. Two open instruments measure the cycle without acting as exclusionary walls: [The Language Constellation](/constellation/) (`411` normalized grammars across `12,117` catalogued languages, deriving core construct sets via a frequency-threshold function $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ over an $N = 64$ orthogonal generator nucleus under test) and [The Periodic Stack](https://compute.openie.dev/stack) (`265` irreducible computational primitives across `34` algebraic families, of which `33` cells have shipping dedicated silicon and `232` remain open hardware gaps). Expressiveness, Landauer-normalized efficacy, and redundancy operate as diagnostic instruments rather than admission gates. Completeness of primitives in computable hardware forms a structural moat: whoever closes the `232` gaps wins downstream computation in joules to completion. Six pre-registered falsifiers (`TBS-F1` to `TBS-F6`) and four open theoretical questions bound every claim.

**In plain words**

1. Our first three-body paper showed *where* big computer failures start: at the unwritten guesses between teams and layers. This sequel states *what to build* to fix the loop.
2. Computer chips are not neutral background plumbing. Chip makers build what already sells in volume—right now, matrix math for neural networks—and leave `232` out of `265` basic computing building blocks without dedicated hardware. What gets built in silicon then limits what software and researchers try next.
3. By measuring languages with the Constellation, mapping missing chip operations with the Periodic Stack, checking every handoff automatically, and pricing work in joules and Landauer units, each turn of the loop gets tighter—and whoever builds hardware for the missing building blocks wins on energy and speed.

## 1. From diagnosis to prescription

The predecessor study [1] established a structural diagnosis: when internally coherent participants—theorists, makers, and users—exchange specifications, binaries, and operational feedback across unexamined boundaries, small mismatches in units, numeric envelopes, or instruction contracts propagate upward through every consuming layer (Mars Climate Orbiter [2]; Ariane 5 Flight 501 [3]; Hyrum's observation [4]; leaky abstractions [5]; requirements-domain gaps [6]). Drawing on organizational mirroring [7], information-hiding design rules [8], and Lagrange's co-rotating three-body equilibria [9, 10], that paper showed that checking every boundary predicate confines corrections to the level where they are made ([`/papers/three-body/`](/papers/three-body/), Propositions 1 to 5).

Diagnosis alone does not tell an engineering group what to build when the underlying compute substrate is itself moving. Treating computing as three stacked layers leaves out the return edge that closes the loop. In practice, computing operates as a **directed cycle**:

$$\text{Theory proposes} \;\longrightarrow\; \text{Language encodes} \;\longrightarrow\; \text{Hardware constrains-and-selects} \;\longrightarrow\; \text{Revised theory.}$$

Hardware is not a fixed floor waiting passively underneath software. Through both physical limits and commercial capital allocation, silicon selects which abstractions run cheaply and which starve—a mechanism Hooker named the *hardware lottery* [11]. Those selections feed straight back into what theorists propose next. Keeping the Lagrange station-keeping image from [1], dynamic stability belongs to the relations among all three bodies held inside a shared, continuously checked frame. The prescription developed across [Section 2](#2-the-three-bodies-redefined), [Section 3](#3-the-directed-cycle-and-the-ratchet), [Section 4](#4-three-failure-modes-one-per-interface), [Section 5](#5-the-constellation-as-the-map), [Section 6](#6-expressiveness-efficacy-and-redundancy-as-measuring-tools), [Section 7](#7-hardware-as-an-agent-constrains-and-selects), [Section 8](#8-closing-all-three-gaps-completeness-as-a-moat), [Section 9](#9-conclusion), and [Section 10](#10-open-questions-and-falsifiers) closes all three edges of that cycle, including the market-selection edge between silicon and mathematics.

![Diagram of computing as a directed cycle across People, Software (languages as encoded theory), and Hardware (fabric that constrains and selects), showing the intent-language gap, the language-fabric gap, the market-selection gap, and the central station-keeping ratchet driven by the Language Constellation, the Periodic Stack, and provenance-labeled joule receipts.](/figures/three-body-solution/directed-cycle-ratchet.svg)

*Figure 1. The Three-Body Solution as a directed cycle and station-keeping ratchet. People propose intent and formal models; Software encodes theory as structured language projections; Hardware constrains physically and selects commercially, returning surviving runs and missing-cell refusals to revise theory. Dashed red boxes name the three interface failure modes; the center frame names the measuring instruments.*

## 2. The three bodies, redefined

To move from organizational failure analysis to buildable instruments, we redefine the three bodies around the concrete artifacts that carry computation: **people**, **software** (languages as encoded theory), and **hardware** (compute fabric that constrains and selects). The mapping back to the predecessor's role-based bodies (*theorists*, *makers*, *users* [1]) is informative precisely where it is **not one-to-one**:

| Redefined body in this prescription | Core artifact & agency | Relation to predecessor's *Theorists / Makers / Users* [1] | Where the mapping is not one-to-one |
|---|---|---|---|
| **1. People** | Human and agent principals holding domain intent, mathematical models, safety envelopes, and task goals | Spans *Theorists* (originating models) and *Users* (originating tasks and observing field outcomes) | One person or autonomous agent routinely alternates between specifying a model and consuming its output within minutes; intent lives here before formal encoding |
| **2. Software (Languages as Encoded Theory)** | Formal grammars, type/effect calculi, canonical intermediate forms, and lowering compilers | Encodes *Theorist* mathematics into executable notation built and maintained by software *Makers* | A programming language is neither pure human prose nor bare silicon; it is Frozen Theory acting as a communication channel [12] from high-entropy intent to deterministic state transitions |
| **3. Hardware (Constraining & Selecting Fabric)** | Transistors, clocks, memory hierarchies, specialized datapaths, and vendor product roadmaps | Built by silicon *Makers*, operated under physical envelopes by *Users*, and shaping *Theorist* agendas [11] | The predecessor treated hardware briefly as "a set of interfaces to be made explicit." Here hardware is a full third body whose thermodynamic floor and vendor selection actively filter the other two |

Each directed edge in [Figure 1](#1-from-diagnosis-to-prescription) is an operational interface:

1. **Intent $\to$ Language (`People` $\to$ `Software`):** Domain requirements, physical units, and invariants are projected into a codifiable grammar and semantic nucleus.
2. **Language $\to$ Fabric (`Software` $\to$ `Hardware`):** Structured terms are lowered across an instruction-set, memory-ordering, or configurable-logic contract onto physical switches.
3. **Fabric $\to$ Theory (`Hardware` $\to$ `People`):** What silicon executes cheaply—and what it refuses to implement or prices out of reach—returns to human and machine theorists as empirical cost signals, reshaping which algorithms appear viable [11].

## 3. The directed cycle and the ratchet

Let $s_k = (\mathcal{A}_k, \mathcal{G}_k, \mathcal{C}_k)$ denote the state of a computing ecosystem at cycle pass $k$, where $\mathcal{A}_k$ is the set of interface assumptions across the three edges, $\mathcal{G}_k \subseteq \{1, \dots, 265\}$ is the subset of irreducible computational primitives realized in verified hardware or constant-time lookup fabric, and $\mathcal{C}_k$ is the content-addressed catalog of verified software molecules with provenance-labeled energy receipts.

On pass $k \to k+1$, theory proposes candidate abstractions, language encodes them into structured terms, and hardware applies a compound survival filter

$$\Phi_{\text{hw}} = \Phi_{\text{phys}} \cap \Phi_{\text{mkt}},$$

where $\Phi_{\text{phys}}$ enforces physical conservation, timing closure, and Landauer's erasure bound ($E_L = k_B T \ln 2$ per irreversible bit erased at temperature $T$ [13, 14]), while $\Phi_{\text{mkt}}$ reflects which datapaths vendors choose to tape out and ship. Left uninstrumented, $\Phi_{\text{mkt}}$ silently discards mathematically valid, low-energy designs simply because incumbent hardware lacks native support for their primitives.

When all three interfaces are instrumented, each pass operates instead as a **monotone station-keeping ratchet** $\mathcal{R}(s_k) = s_{k+1}$, analogous to the non-regression quorum ratchets analyzed in [`/papers/communication-avalanche/`](/papers/communication-avalanche/) [15].

**Definition 1 (one turn of the ratchet).** A cycle transition $s_k \to s_{k+1}$ constitutes one tightening turn of the ratchet on a fixed task benchmark $\mathcal{T}$ if all three measurable conditions hold simultaneously:

1. **Fewer unchecked assumptions:** The fraction of unexamined interface predicates $u(s_k) = |\mathcal{A}_k^{\text{unexamined}}| / |\mathcal{A}_k|$ falls ($u(s_{k+1}) \le u(s_k)$), while previously verified canonical molecules and mutant-kill certificates never regress ($\mathcal{C}_k^{\text{verified}} \subseteq \mathcal{C}_{k+1}^{\text{verified}}$).
2. **Greater primitive completeness:** Occupied and verified primitive cells across the substrate inventory do not shrink ($|\mathcal{G}_{k+1}| \ge |\mathcal{G}_k|$), with newly closed gap cells explicitly registered.
3. **Lower joules to completion:** On tasks $t \in \mathcal{T}$ at matched correctness and identical telemetry class (`measured_j` compared only with `measured_j` on the same rail; `reported_j` only with `reported_j`), energy to completion $J_{k+1}(t) \le J_k(t)$, with strict inequality on at least one task or interface.

**Approaching Turing completeness from total step forms.** A subtle theoretical tension arises when we state that the ratchet tightens *toward Turing completeness*: in the Reality Code Engine ([`/papers/rce/`](/papers/rce/) [16]), a canonical `Form` $P = (S, E, \delta, D, \lambda)$ requires total, terminating single-step transitions $\delta : S \times E \to S$ and deliberately adds zero unguarded divergence so that equivalence and boundary predicates stay decidable. In this paper, "ratcheting toward Turing completeness" means **monotonically expanding the fuel-indexed family of total, replay-verified step transitions and hardware primitives** (`C2` explicit clock/fuel variants over arbitrary bounded horizons $B \in \mathbb{N}$), closing expressive and substrate gaps so any computable trace of bounded physical budget $J_{\max} < \infty$ is realizable without re-introducing unverified non-termination inside a single step. How fuel-indexed totality and unbounded Turing universality relate in the infinite-budget limit remains an explicit open question in [Section 10](#10-open-questions-and-falsifiers).

## 4. Three failure modes, one per interface

Coupled open parameters (changing environments, evolving workloads, shifting hardware targets) and closed parameters (frozen binary contracts, baked-in unit conventions, rigid silicon masks) make the three-body loop brittle. Pursuing artificial general intelligence (AGI)—defined operational-wide across diverse environments and capability levels [17, 18]—demands generality across all three bodies simultaneously, guaranteeing collision with every unexamined mismatch ([`/papers/three-body/`](/papers/three-body/), Proposition 4 [1]). Writing each exposed mismatch as a machine-evaluated predicate isolates three distinct failure modes, one per edge of [Figure 1](#1-from-diagnosis-to-prescription):

### 4.1 Intent-language gap (People $\leftrightarrow$ Software)

The **intent-language gap** comprises unwritten assumptions between what a human or agent principal meant in the physical or mathematical domain and what the chosen programming language explicitly represents and checks. It unifies the predecessor's theorist-to-maker and user-to-theorist failures: omitted physical units (`lbf·s` versus `N·s` in Mars Climate Orbiter [2]), unstated environmental invariants [6], and **library-hidden semantics**. Empirical analysis across `240` programming-language grammars and `37`-language usage corpora ([Section 5](#5-the-constellation-as-the-map)) reveals that concurrency and verification occupy `< 0.5%` of structural syntax nodes (`0.06%–0.10%` and `0.14%–0.50%` respectively) because mainstream languages bury them inside untyped library calls (`spawn`, `lock`, `assert`). Surface parsing sees an ordinary function call while the concurrency or safety obligation crosses unspoken.

### 4.2 Language-fabric gap (Software $\leftrightarrow$ Hardware)

The **language-fabric gap** comprises unwritten assumptions between a language's abstract execution contract and what the target compiler and silicon fabric actually perform. It encompasses silent integer overflow across trajectory envelopes (Ariane 5 [3]), instruction-set contract revisions and translation-layer sunsets (RISC-V extension profiles [19]; binary translation lifecycles [1]), non-associative floating-point reductions across thread schedules, and **non-homomorphic projection drift**. When canonical multi-stratum software molecules are projected into legacy surface code and lifted back by heuristic keyword matchers rather than structure-preserving port-and-effect tables, spurious capability bits appear and declared invariants drop (`0 / 24` exact footprint round-trips under naive concatenation probes before homomorphic tree-sitter lifting). Closing this edge requires both compositional port-and-effect typing and authoritative ISA lowering verification of the kind demonstrated for `10,807` verified Cranelift AArch64 paths in *Arrival* [20].

### 4.3 Market-selection gap (Hardware $\leftrightarrow$ Mathematics)

The **market-selection gap** sits on the return edge from hardware to mathematical theory—a third failure mode that the predecessor paper did not name. Silicon vendors do not sample the tensor of mathematical primitives uniformly; they allocate mask budgets, packaging, and compiler teams to the narrow slice that already commands mass commercial demand. Today that slice is dense low-precision matrix multiplication (`GEMM`) for autoregressive neural workloads.

The remaining `232` primitive cells of the `265`-op Periodic Stack—reversible permutations, exact Kulisch superaccumulators, content-addressed `LUT6` routing banks, lattice/poset joins, bounded capability tags, and deterministic dataflow barriers—remain unbuilt in commodity silicon, even where their thermodynamic floor approaches zero bit erasure. Researchers then benchmark new theories on `GEMM`-optimized GPUs, observe poor wall-clock speed on unaccelerated structural algorithms, and mistakenly conclude that stochastic dense-matrix models are mathematically superior to exact symbolic or lookup formulations [11]. Market popularity masquerades as fundamental computational optimality.

## 5. The Constellation as the map

Mapping the path from `human intent → codifiable language → computable fabric` requires an empirical cartography rather than anecdotal language advocacy. [The Language Constellation](/constellation/) provides that map using five explicit components: a `12,117`-language catalog, normalized Tree-sitter and compiler-oracle (`HLDS`) grammar measurements, analytical lenses, a 3-axis semantic manifold, and deterministic replay receipts—isolated behind hexagonal ports and checked adapters [21].

### 5.1 Core vocabulary as a derivation function, not a dogma

A central methodological finding of our cross-grammar compression study (`411` unique deduplicated grammars initially covering `263` of `270` named OpenIE entries with `n = 240` general programming languages, after which `ucb-arrive v1.9.0 @ ee516a5` closed all `7` missing Constellation names—`Austral`, `Ezhil`, `Nadeshiko`, `Alusus`, `PARI/GP`, `FORM`, and `Cadabra`—to `270 / 270` in an append-only `prev_cid` arrival ledger and `ucb-threebody v2.0.0 @ 26f9f2a` expanded `#![no_std]` measured grammars to **`350` across `24` `#![no_std]` `#![forbid(unsafe_code)]` crates with `0` `SemanticGenerator` residuals** in [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json) and [`/data/ucb-v2-0-manifest.json`](/data/ucb-v2-0-manifest.json)) is that **full-coverage surface vocabulary diverges while frequency-threshold cores saturate**:

$$N_{\text{core}}(\theta, \gamma, \mathcal{S}) = \bigl|\{\, c \;:\; \text{df}_{\mathcal{S}}(c) \ge \theta \,\}\bigr|, \qquad N_{\text{cover}}(t, \gamma, n) \approx K_\gamma \cdot n^\beta \quad (\beta \approx 0.79\text{--}0.87).$$

Here $\mathcal{S}$ is the grammar sample, $\gamma \in \{\text{G0}, \text{G1}, \text{GF}, \text{G2}, \text{G3}\}$ is normalization granularity, and $\text{df}_{\mathcal{S}}(c)$ is the document frequency (share of grammars declaring construct $c$):

| Granularity $\gamma$ | Full union $V$ (`n = 240` PLs) | Sublinear exponent $\beta$ | $\text{df} \ge 50\%$ | $\text{df} \ge 25\%$ (`20`-draw stability) | $\text{df} \ge 10\%$ | `95%` mean coverage | Two-part MDL knee |
|---|---|---|---|---|---|---|---|
| `G0` raw node types | `14,815` | `0.81` | `3` | `23` | `102` | `10,534` | `1,599` |
| `G1` canonical names | `11,506` | `0.79` | `18` | `45 ± 1` | `123` | `7,692` | `939` |
| `GF` field-role signatures | `5,262` | `0.80` | `19` | `44 ± 1` | `70` | `3,433` | `432` |
| `G2` concepts + open residual | `3,731` | `0.80` | `24` | `36 ± 0` | `48` | `2,048` | `282` |
| `G3` semantic strata | `9` | `0.00` | `7` | `9` | `9` | `9` | `9` |

Between `65%` and `78%` of raw or canonicalized surface constructs appear in only a single grammar. Demanding `100%` unbucketed surface coverage creates a moving target that grows as $n^\beta$ with every arriving grammar, whereas $N_{\text{core}}(\theta, \gamma, \mathcal{S})$ flattens by $n \approx 25$. Under this derivation function, **`131` is not an axiom**: it is the empirical evaluation of $N_{\text{core}}$ at $\theta \approx 8.8\%$ on `G1` declared names (`21` of `240` grammars) and simultaneously matches `99%` pooled concept usage coverage ($N_{99} = 120\text{--}137$ at `G2`) across `37` languages parsed over *Rosetta Code* (`RosettaCodeData @ 1d475861` [22]) and `60` pinned open-source repositories, where a median single language spends `90%` of its AST nodes on just `25–26` constructs (`28–29` concepts pooled) and declared top-`131` shares only `63–66` names with usage top-`131`. [Study #35 (`/papers/ideal-language-derivation/`)](/papers/ideal-language-derivation/) makes this stratification explicit by separating `census v1`'s `131` surface names (kept strictly as an intermediate surface mapping table) from the `64` `N64` `BondWord(u32)` compiler generators and the floor-indexed derived core **`candidate L*_φ`** (`count open`).

### 5.2 The 64-atom nucleus, port-and-effect bonding, and honest residuals

Beneath surface syntax sits the **Universal Coding Basis (`UCB v2.0.0 @ 26f9f2a` / `N64`)** ([`/papers/universal-coding-basis/`](/papers/universal-coding-basis/) [23]): `64` orthogonal semantic generators organized across `8` computer-science strata (`Value`, `Control`, `State`, `Relational`, `Concurrency`, `Capability`, `Interface`, `Verification`), spanned by `24` canonical software molecules (`0` dead atoms) across **`24` `#![no_std]` `#![forbid(unsafe_code)]` crates** (`ucb-dreaming v1.7.0 @ d1e96a2`, `v1.8.0 @ 37af56b`, `ucb-arrive v1.9.0 @ ee516a5`, and `ucb-threebody v2.0.0 @ 26f9f2a`) and **`350` measured grammars**. Both the `131`-construct surface core (`census v1`) and the `64`-atom semantic nucleus are presented here strictly as **working hypotheses under test** (`TBS-F4`), never as unassailable constants.

Two structural safeguards keep this map honest:

1. **Answering semantic ontology relativity (Turner & Eden).** Turner and Eden [24, 25] demonstrate that a programming language's ontology shifts depending on whether one adopts set-theoretic denotational semantics or constructive type-theoretic semantics. The `N64` nucleus resolves this ambiguity by typing each atom $a \in \{0, \dots, 63\}$ via a concrete `32`-bit operational **interface word** $\iota(a) = \langle \sigma, \text{in}, \text{out}, \text{rd}, \text{wr}, \text{ext}\rangle$ (`BondWord(u32)`, packing all `64` words in `256 B` over `11` sorts `Unit..Any`) over small-step state transitions [26] and four compositional bonds—sequence `;`, Bernstein-disjoint parallel $\otimes$ [27], single-owner fused carrier $\&$, and verification witness $\langle g \rangle$—decided in $O(|\text{term}|)$ mask operations without combinatorial enumeration, backed by `4` zero-axiom Lean `4.36.0` modules (`Bond`, `BondCert`, `Arrive`, `Necessity`), `144 / 144` (`100.0% >= 95%`, Clopper–Pearson `0.0206`) `BOND-F3` bond mutants killed, and `144 / 144` `Landed(m, L)` round-trip acceptance receipts across `6` languages (`BOND-F5`, [`/data/bonding-arrive-v1-9-conformance.json`](/data/bonding-arrive-v1-9-conformance.json)).
2. **Measurement without admission walls.** The Constellation **measures; it never rejects or censors arriving languages**. In the append-only arrival pipeline (`ucb-arrive v1.9.0 @ ee516a5`), any grammar node type not mapped by the invertible construct-to-term table enters an **explicit, published residual set** rather than being silently folded into a catch-all bucket that manufactures tautological `100%` coverage. Completeness means nothing essential was silently discarded.

## 6. Expressiveness, efficacy, and redundancy as measuring tools

Rather than treating language comparisons as tribal debates or exclusionary gates, the Three-Body Solution defines three quantitative coordinates over language $L$, task $t$, and compute fabric $f$:

### 6.1 Expressiveness $E(L, f)$: capped by shipped silicon

At the language level, stratum-balanced expressiveness $E(L) \in [0, 1]$ measures the mean coverage of declared ($D_L$) and actively used ($U_L$, node share $\ge 10^{-4}$) concepts across the seven non-lexical semantic strata (`control`, `state`, `data`, `concurrency`, `capability`, `interface`, `verification`):

$$E(L) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap K_s|}{|K_s|}.$$

Crucially, **realized system expressiveness** is a joint function of language and fabric:

$$E(L, f) = \frac{1}{7} \sum_{s=1}^{7} \frac{|(D_L \cup U_L) \cap \text{Native}(f) \cap K_s|}{|K_s|},$$

where $\text{Native}(f)$ is the subset of primitives supported directly by fabric $f$ without software emulation traps. Vendor market selection ([Section 4.3](#43-market-selection-gap-hardware--mathematics)) shrinks $\text{Native}(f)$: even if a language cleanly expresses exact interval accumulators, capability-tagged pointers, or fine-grained deterministic barriers, realized expressiveness $E(L, f)$ is capped by what silicon vendors have actually shipped, not only by what physics permits.

### 6.2 Efficacy $F(L, f)$: Landauer multiples per unit of meaning

Extending Proposition 5 of [1] (*correctness is the precondition; joules order passing candidates*) to languages requires a denominator that does not go stale every time CMOS lithography shrinks. Following Landauer [13] and experimental verification by Bérut et al. [14] (alongside recent nonequilibrium feedback baths [28] and silicon DRAM erasure limits [29]), we express energy in dimensionless **Landauer multiples** at bath temperature $T$:

$$\Lambda(L, t, f) = \frac{E_{\text{meas}}(L, t, f)}{k_B T \ln 2}, \qquad E_L(300\text{ K}) = 2.870979 \times 10^{-21}\text{ J/bit},$$

normalized per non-fungible **unit of meaning** $M(t)$ (the canonical construct count or required output information $I(t)$ of task specification $t$). Decomposing $\Lambda(L, t, f) = N_{\text{ops}}(L, t) \cdot \sigma_f$ separates language/toolchain work $N_{\text{ops}}$ from the substrate factor $\sigma_f = J_{\text{op}}(f) / E_L$. Relative efficacy against a C baseline on common substrate $f$ is $F(L, f) = 1 / \rho(L, f)$, where $\rho(L, f) = \Lambda(L, f) / \Lambda(\text{C}, f)$.

Applying the explicit editorial lens $E(L) \ge 0.50 \land \rho(L, f) \le 4.0$ ($F \ge 0.25$) across the `40`-language Computer Language Benchmarks Game (`CLBG`) cohort of Pereira et al. [30] (`Haswell i5-4460` `RAPL` CPU + DRAM) exposes both strong separation and aggregation sensitivity that must be stated transparently:

- **Suite-total table (`Pereira 2021` Table 4 arithmetic energy sum, `selected21`):** Selects **`21` languages**—`14` directly measured (`C` $\rho = 1.00$ at $2.02 \times 10^{22}$ $E_L$/task, `Rust` $1.03$, `C++` $1.34$, `Ada` $1.70$, `Java` $1.98$, `Pascal` $2.14$, `Common Lisp` $2.27$, `OCaml` $2.40$, `Fortran` $2.52$, `Swift` $2.79$, `Haskell` $3.10$, `C#` $3.14$, `Go` $3.23$, `Dart` $3.83$) plus `7` provisional inclusions flagged `needs_measurement` (`D`, `Nim`, `Scala`, `Kotlin`, `Zig`, `Clojure`, `Julia`)—while demoting `F#` ($4.13$), `JavaScript` ($4.45$), `Racket` ($7.91$), `TypeScript` ($21.50$), `PHP` ($29.30$), `Erlang` ($42.23$), `Ruby` ($69.91$), `Python` ($75.88$), and `Perl` ($79.58$).
- **Raw-log geometric-mean sensitivity (`selected23` in `ucb-threebody`, [`/data/landauer-v3-40.jsonl`](/data/landauer-v3-40.jsonl)) [31]:** Re-computing Fleming–Wallace geometric means over raw `greensoftwarelab/Energy-Languages @ 1356528` per-task `RAPL` logs (`6–10` tasks, dropping counter wraps so no single heavy benchmark dominates) selects **`23` languages** (`selected23`): `F#` ($4.13 \to 2.67$), `JavaScript` ($4.45 \to 3.26$), and `TypeScript` ($21.50 \to 3.74$ across `6` tasks) cross below $\rho = 4.0$, whereas `Dart` moves to $4.48$, with `Haskell`, `JavaScript`, `TypeScript`, and `Dart` sitting on the leave-one-task-out boundary.
- **Runtime and toolchain caveat:** As van Kempen et al. [32] show in controlled re-analyses, language energy differences largely track runtime, memory traffic, and implementation choices rather than syntax labels in isolation; imputed siblings must never be mixed with direct `RAPL` or DC-shunt measurements.

### 6.3 Redundancy $R(L)$: Shannon and Kolmogorov proxies

The third coordinate measures surface variety that adds syntactic sugar [33, 34] rather than semantic distinction:

1. **Measured Shannon structural redundancy [12]:** Across the Constellation's measured grammars with $C(L)$ occupied constructs and construct-usage entropy $H(L) = -\sum_c p_c \log_2 p_c$, surface redundancy is $R_{\text{Shannon}}(L) = 1 - H(L) / \log_2 C(L)$.
2. **Proposed Kolmogorov-style algorithmic redundancy:** Because Shannon entropy over AST node labels cannot tell whether ten distinct loop keywords compile to one state machine, we propose an algorithmic companion $R_K(L; P) = 1 - K(\text{Form}(P)) / |P_L|$, operationalized upfront by a **computable proxy**:

$$\widehat{R}_K(L; P) = 1 - \frac{\bigl|\text{zstd}\bigl(\text{canon\_dag}(\text{lift}_L(P))\bigr)\bigr|}{\bigl|\text{zstd}(\text{norm\_ast}_L(P))\bigr|},$$

comparing compressed canonical `BondWord` DAG bytes against compressed normalized surface AST bytes on matched Rosetta task corpora (`TBS-F3`). All three coordinates—$E$, $F$, and $R$—are instruments for seeing trade-offs clearly, never walls that forbid using a high-redundancy or dynamically typed notation at the human boundary when its projection lands cleanly onto the verified nucleus.

## 7. Hardware as an agent: constrains and selects

Hardware is neither neutral sand nor an implementation detail. Every commercial chip family embodies a thesis about which operations deserve dedicated wires and which operations must pay a `100×–10,000×` instruction-fetch, register-file, and DRAM-traffic tax on general-purpose cores. When deep-learning `GEMM` dominates venture and hyperscaler capital, silicon roadmaps deepen dense low-precision multiply-accumulate arrays while starving the rest of the computational basis.

### 7.1 Verified historical precedent: dedicated FFT silicon

Computing history already records what happens when a fundamental mathematical transform moves out of general-purpose software loops into dedicated architecture. Resting strictly on verified primary timings:

| Platform & execution regime | 32-pt complex `FFT` | 64-pt complex `FFT` | 128-pt complex `FFT` | 256-pt complex `FFT` | Speedup on 256-pt vs. `8088` / `68010` | Primary source |
|---|---|---|---|---|---|---|
| **Intel `8088` @ `4.77 MHz`** (compiled C, general microprocessor) | — | — | `190 ms` | **`440 ms`** | `1.0×` / `0.25×` | Angus & Whitaker `1987`, p. `1145` [35] |
| **Motorola `68010` @ `10 MHz`** (compiled C, general microprocessor) | — | — | `50 ms` | **`110 ms`** | `4.0×` / `1.0×` | Angus & Whitaker `1987`, p. `1145` [35] |
| **TI `TMS32010` @ `20 MHz`** (single-chip `DSP`, hand-coded assembly) | **`272 µs`** (*EDN* `1982` [36]) | **`555 µs`** | `7 ms` | **`16 ms`** | **`27.5×`** / **`6.9×`** | TI `SPRU011` `1986`, Table `2-3` [37]; [35] |
| **TI `TMS320C25`** (`CMOS` single-chip `DSP`, radix-2 looped / radix-4) | — | **`217 µs`** | — | **`3.44 ms`** (`1.5 ms` radix-4) | **`127.9×`** / **`32.0×`** (`293×` radix-4) | TI `SPRU011` `1986`, Table `2-3`, p. `2-13` [37] |

Moving modest-size complex Fourier transforms onto early `TMS320` digital signal processors collapsed execution latency from hundreds of milliseconds on general-purpose microprocessors into single-digit milliseconds for `256`-point frames (`440 ms` and `110 ms` down to `16 ms` and `3.44 ms`—a **`27.5×` to `127.9×` reduction**) and into **hundreds of microseconds** for `32`- and `64`-point frames (`272 µs` [36]; `555 µs` and `217 µs` [37]), unlocking real-time speech coding, sonar, modems, and medical imaging downstream.

**Methodological caveat:** The `8088` and `68010` timings in Angus and Whitaker [35] measure compiled `1987` C programs, whereas the `TMS320` timings in `SPRU011` [37] and Cushman [36] are manufacturer benchmarks for hand-written assembly routines. Each ratio therefore compares a **platform plus its idiomatic toolchain**, not bare transistor physics in isolation. Even with that caveat stated plainly, the structural lesson holds: native datapaths for an irreducible primitive change which downstream applications are physically feasible.

![Two-panel diagram comparing verified historical 256-point complex FFT timings across 8088, 68010, TMS32010, and TMS320C25 against the Periodic Stack inventory of 265 irreducible primitives across 34 families (33 cells with shipping silicon versus 232 unbuilt hardware gaps).](/figures/three-body-solution/market-selection-stack-gaps.svg)

*Figure 2. Left: verified primary `FFT` timings ([35, 36, 37]) showing the `27.5×–127.9×` platform-plus-code latency collapse when an algorithm gains dedicated datapath silicon. Right: the canonical Periodic Stack inventory (`265` primitives across `34` algebraic families: `33` occupied silicon cells vs. `232` unbuilt gaps), exposing the market-selection gap.*

### 7.2 The Periodic Stack and provenance-labeled energy observability

To see what today's `GEMM`-centric market leaves behind, [The Periodic Stack](https://compute.openie.dev/stack) (canonical reference `2026-04-08`) classifies computational operations along six algebraic and thermodynamic coordinates:

- **`265` irreducible primitives** organized into **`34` algebraic families**;
- **`33` cells (`12.5%`) with shipping dedicated silicon**, heavily clustered around dense linear algebra, standard integer/IEEE floating-point arithmetic, cryptographic hashes, and packet framing;
- **`232` explicit hardware gaps (`87.5%`)**, supporting Mendeleev-style empty-cell predictions wherever an unbuilt cell sits directly adjacent to occupied neighbors in coordinate space.

At the foundation of every substrate comparison sits **strict energy provenance**. Every figure in the ecosystem carries one of four non-interchangeable tags—`measured_j` (external physical DC rail shunt such as `TI INA3221`, `TI INA238`, or `TI INA260`, never summed across distinct shunt ICs), `reported_j` (on-chip `RAPL` or `IOReport` counters), `est_j` (analytical gate/capacitance or Monte Carlo models), or `unmetered` (formal proof and syntax counts). For example, recent `2026` superconducting vortex memory work [38] measures continuous-drive dissipation below $k_B T \ln 2$ while deriving bit-erasure work from numerical simulation (`~5×` the Landauer floor at `150 kHz`); in our ledger it enters strictly as *modeled* (`est_j`), never `measured_j`. Wherever a recurring construct admits a verified canonical table or circuit form, deterministic lookup (`9.17 nJ` net dynamic `TI INA3221` `measured_j` in [`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39]; `28.98 nJ` `VIN` `TI INA238` `measured_j` in [`/papers/formulaic-mastery-dreaming/`](/papers/formulaic-mastery-dreaming/) [40]) beats stochastic token generation by more than seven orders of magnitude, reserving generative inference strictly for novel unseen residuals.

## 8. Closing all three gaps; completeness as a moat

Two engineering principles govern the prescription: **formula over enumeration** (discover and verify the canonical invariant once, then execute or look it up in $O(1)$ rather than re-sampling tokens on every call [40, 41]) and **minimalism** (maintain the smallest orthogonal basis whose typed compositions span the target domain without silent semantic loss [23]).

Closing all three edges of [Figure 1](#1-from-diagnosis-to-prescription) pairs each failure mode with a concrete machine check:

1. **Closing Intent $\leftrightarrow$ Language:** Context-isolated `EARS` specifications (`Spec` $\perp$ `Impl`) paired with `7`-base `SI` dimensional and scale-envelope cospans (`ucb-cospan`, catching unit mismatches at link time) and a `512 / 512` semantic AST mutant-kill crucible, while `ucb-arrive` logs every unmapped construct in an explicit residual ledger.
2. **Closing Language $\leftrightarrow$ Fabric:** Compositional `BondWord(u32)` port-and-effect checking (`I1` footprint homomorphism, `I2` stratum-local writes, `I3` guard-dominated complete mediation, `I4` witness typing, `I5` `BLAKE3` canonical-form uniqueness) paired with a five-part projection receipt `Landed(m, L)` requiring stratum-exact round-trip lifting $\pi_\sigma(\text{lift}_L(\text{project}_L(m))) = \pi_\sigma(\text{fp}(m))$, `CID` equality, bond-mutant kill in $L$, `10`-rename alpha invariance, and an `M6` energy provenance tag.
3. **Closing Hardware $\leftrightarrow$ Mathematics (completeness as a competitive moat):** The Periodic Stack makes the market-selection gap visible: **commercial popularity is not basis completeness**. We state the central strategic claim and testable prediction of this paper: *whoever implements the missing primitive cells in verifiable, low-energy computable hardware—across FPGA overlays (`VAULT16` `LUT6` banks [41]), open-foundry ASIC macros (`Liquid Silicon` across `14` targets down to post-layout `SkyWater 130 nm` [42]), and deterministic scheduling fabrics—wins general computation on joules to completion and downstream latency*. Fabrics should be ranked by Periodic Stack gap cells closed and verified joules to completion, not by peak `TOPS` on whichever single kernel already sells.

### 8.1 One worked turn of the ratchet on existing receipts

To demonstrate Definition 1 without inventing prospective numbers, we trace one completed turn of the ratchet using existing audited artifacts across [`/papers/rce-form-jepa/`](/papers/rce-form-jepa/) [39], [`/papers/residual-fabric-utilization/`](/papers/residual-fabric-utilization/) [43], and [`/papers/lut-adapt/`](/papers/lut-adapt/) [41]:

- **Pass entry ($s_k$):** An incoming specification arrives as an unseen residual task (cold `RepoFormJepa` synthesis on NVIDIA Jetson AGX Thor `TI INA3221` physical DC rail shunts: **`0.357 J` net dynamic `measured_j`**, `3.619 J` gross; or for a `167.77M`-element `8`-thread dataflow schedule on `R5`, `LLM` baseline schedules consume `5.705×` higher `TI INA238` `measured_j` while four higher-scoring candidate schedules harbor shared-memory race or bank-conflict hazards [43]).
- **Three-interface check:** (i) *Intent–language:* candidate programs are stripped to identifier-free De Bruijn `Form`s (`0.0` alpha-rename drift across Rust, Python, and C) and checked against `EARS` input/output probes; (ii) *Language–fabric:* `ucb-fabric` R1–R5 static analyzers reject all `4 / 4` hazardous high-scoring schedules before execution [43]; (iii) *Hardware–mathematics:* the surviving verified artifact is content-addressed by `BLAKE3` and lowered into constant-time `G0` / `VAULT16` `LUT6` `SRAM` slots rather than left in autoregressive token space [39, 41].
- **Pass exit ($s_{k+1}$):** Unchecked interface hazards on the admitted path drop to `0` (`4 / 4` race/conflict candidates refused); the Periodic Stack lookup/routing cell is exercised directly (`VAULT16` `64.00 KB` `Beneš-LUT6` `SRAM` vault replaying `1,464 / 1,464` crystallized perturbations [41]); and recurring execution energy on the identical Jetson AGX Thor `TI INA3221` rail drops from **`0.357 J` to `9.17 nJ` net dynamic `measured_j`** (`0.164 µJ` gross—a **`38.9M×` dynamic `measured_j` reduction** on the same meter, while keeping `TI INA3221`, `TI INA238` `12.226 J` schedule `measured_j`, host `RAPL` `reported_j`, and analytical `est_j` strictly unmixed). Every subsequent caller inherits the verified receipt in $O(1)$. All six falsifiers (`TBS-F1..TBS-F6`), the Felleisen [34] macro-expressibility kernel stratification, and the `selected21`/`selected23` Landauer `v3` tables execute deterministically in `ucb-threebody` (`UCB v2.0.0 @ 26f9f2a`, [`/data/threebody-v2-0-conformance.json`](/data/threebody-v2-0-conformance.json), [Guided Lab #23](/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar), [Replication Kit #25](/replication/#ucb-v2-0-threebody-arrive-lstar)) and surface live across `Commons Scholar v93` (`v0.67.0 @ 3ac6b9b`, `78` Model Context Protocol (`MCP`) tools, [`https://scholar.askdavidc.ai/threebody`](https://scholar.askdavidc.ai/threebody)), `JouleDB v0.40.0` (`@ 0ecbd2c`, `132` `MCP` tools, `67`-format `CAS`, Succinct Range Filter (`SURF` / `SuRF`), `FastLanes-1024`, `3`-table `CDC` `DBSP`, `298.9 ms` `TPC`-H `SF = 1.0` & `1.34×` `SF = 10.0`, `8 / 8` `PG18` `OLTP` at `20.9k TPS`), `MathGround v82.0.0` (`@ 741afa4`, `HMI` `10.6`, `512` `MCP` tools, `1,032` pillars, `356` waves, `81` gates, `570` six-kernel Lean `4.36.0` proofs), and `Wateringhole v0.91.0` (`@ 320bea83`, `221` tools, `204` `MCP` tools, `102` apps).

## 9. Conclusion

The three bodies of computing—people, software as encoded theory, and hardware as a constraining and selecting agent—hold a stable configuration only when every interface between them is explicit, machine-checked, and priced in provenance-labeled joules. That requirement extends squarely to the **market-selection gap** between silicon and mathematics, where vendor focus on one popular kernel leaves `232` of `265` computational primitives unbuilt and quietly biases what theory tries next. Closing those gaps—rather than merely deepening the incumbent `GEMM` slice—is the physical forcing function of efficient general intelligence. [The Language Constellation](/constellation/) and [The Periodic Stack](https://compute.openie.dev/stack) supply the open instruments that show, turn by turn, how much of the cycle is closed and how much remains open to build.

## 10. Open questions and falsifiers

All six falsifiers are fixed prior to the experimental runs designed to test them:

| ID | Pre-registered observation | What it defeats |
|---|---|---|
| **TBS-F1** | Across successive passes on a fixed multi-body workload, neither provenance-matched joules to completion $J_k$ nor the unexamined interface-assumption fraction $u(s_k)$ decreases | The ratchet-tightening model in [Section 3](#3-the-directed-cycle-and-the-ratchet) |
| **TBS-F2** | Joint language-fabric expressiveness $E(L, f)$ orders languages on downstream defect and energy outcomes no better than a trivial baseline (raw construct count $C(L)$ alone) | Expressiveness in [Section 6.1](#61-expressiveness-elf-capped-by-shipped-silicon) as a diagnostic instrument |
| **TBS-F3** | Neither Shannon redundancy $R_{\text{Shannon}}(L)$ nor the compressed canonical-DAG proxy $\widehat{R}_K(L; P)$ separates languages beyond raw surface-to-construct ratio $N/C$ | The redundancy coordinate and Kolmogorov proxy in [Section 6.3](#63-redundancy-rl-shannon-and-kolmogorov-proxies) |
| **TBS-F4** | A semantic primitive required by a measured production program cannot be represented over the `131`-construct surface core or typed over the `64`-atom `BondWord` nucleus without silent semantic loss (`BOND-F1` / `BOND-F5`) | The current `131`-construct / `64`-atom basis hypothesis as stated in [Section 5](#5-the-constellation-as-the-map) (requires basis revision, not abandonment of the measurement framework) |
| **TBS-F5** | An empirical failure audit of a multi-body computing loop uncovers systemic failures that cannot be assigned to any of the three interfaces (`intent-language`, `language-fabric`, `market-selection`) when each body is internally consistent | The three-body interface account in [Section 2](#2-the-three-bodies-redefined) and [Section 4](#4-three-failure-modes-one-per-interface) |
| **TBS-F6** | Compute fabrics that implement a larger fraction of the Periodic Stack's `232` gap cells exhibit no measurable advantage in joules to completion (`measured_j`) or downstream application latency over fabrics that solely deepen dense matrix multiplication at matched silicon area/power budget | The completeness-as-a-moat claim and prescription in [Section 7](#7-hardware-as-an-agent-constrains-and-selects) and [Section 8](#8-closing-all-three-gaps-completeness-as-a-moat) |

Four open foundational questions accompany these falsifiers for ongoing investigation:

1. **Total step forms versus floor-indexed completeness (addressed in [Study #35](/papers/ideal-language-derivation/)).** A canonical `RCE` `Form` enforces termination on every transition and adds no unbounded internal-tape power, whereas classical prose often conflates expressiveness with `1936` Turing completeness ($\varphi_1$). Indexing completeness explicitly by its computational floor $\varphi$ resolves that tension: total `RCE` verification rings (`G0..G4`) and `Linux eBPF` inhabit bounded-time decidable sub-floors, open event loops inhabit the finite-state + interaction floor ($\varphi_3$, unbounded in time while finite in internal state), and market selection acts externally as a non-malicious adoption boundary condition corrected against `candidate L*_φ`.
2. **Granularity of the Software body.** Is `Software = languages as encoded theory` a single clean body, or do empirical failure modes force splitting it into a four-body system separating *declarative language specifications* from *optimizing lowering compilers*?
3. **Directly computable $E(L, f)$ and $F(L, f)$ without imputation.** Given library-hidden concurrency/verification (`< 0.5%` of syntax nodes) and toolchain variance across benchmarks [32], what minimal call-resolved static analysis plus rootless hardware-counter protocol (`perf` instructions paired with physical DC shunts) makes $E(L, f)$ and Landauer-normalized $F(L, f)$ directly computable across all `240` programming languages with zero imputed rows?
4. **Vendor incentive mechanism for gap closure.** What open disclosure, benchmark procurement rule, or multi-project silicon shuttle economics (`SKY130`, `SG13G2`, `GF180`, or reconfigurable `LUT6` overlays) makes closing `Periodic Stack` gap cells commercially cheaper for a hardware vendor than taping out one more generation of dense `GEMM` tiles?

## References

<ol data-refs>
<li>Open Interface Engineering, "The Pursuit of AGI Resolves the Three-Body Problem in Computing," 2026. <a href="/papers/three-body/">/papers/three-body/</a></li>
<li>Mars Climate Orbiter Mishap Investigation Board, <i>Phase I Report</i>, National Aeronautics and Space Administration, November 1999. <a href="https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf">https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf</a></li>
<li>J.-L. Lions et al., <i>Ariane 5: Flight 501 Failure, Report by the Inquiry Board</i>, Paris, 19 July 1996. <a href="https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf">https://esamultimedia.esa.int/docs/esa-x-1819eng.pdf</a></li>
<li>H. Wright, "Hyrum's Law," in T. Winters, T. Manshreck, and H. Wright (eds.), <i>Software Engineering at Google</i>, O'Reilly, 2020, ch. 1 and ch. 8. <a href="https://www.hyrumslaw.com/">https://www.hyrumslaw.com/</a></li>
<li>J. Spolsky, "The Law of Leaky Abstractions," <i>Joel on Software</i>, 11 November 2002. <a href="https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/">https://www.joelonsoftware.com/2002/11/11/the-law-of-leaky-abstractions/</a></li>
<li>P. Zave and M. Jackson, "Four dark corners of requirements engineering," <i>ACM Transactions on Software Engineering and Methodology</i> 6(1), pp. 1–30, 1997. doi:<a href="https://doi.org/10.1145/237432.237434">10.1145/237432.237434</a></li>
<li>M. E. Conway, "How do committees invent?," <i>Datamation</i> 14(4), pp. 28–31, April 1968.</li>
<li>D. L. Parnas, "On the criteria to be used in decomposing systems into modules," <i>Communications of the ACM</i> 15(12), pp. 1053–1058, 1972. doi:<a href="https://doi.org/10.1145/361598.361623">10.1145/361598.361623</a></li>
<li>H. Poincaré, "Sur le problème des trois corps et les équations de la dynamique," <i>Acta Mathematica</i> 13, pp. 1–270, 1890.</li>
<li>J. Barrow-Green, <i>Poincaré and the Three Body Problem</i>, History of Mathematics, vol. 11, American Mathematical Society, 1997.</li>
<li>S. Hooker, "The hardware lottery," <i>Communications of the ACM</i> 64(12), pp. 58–65, 2021. doi:<a href="https://doi.org/10.1145/3467017">10.1145/3467017</a></li>
<li>C. E. Shannon, "A mathematical theory of communication," <i>Bell System Technical Journal</i> 27(3), pp. 379–423 and 27(4), pp. 623–656, 1948. doi:<a href="https://doi.org/10.1002/j.1538-7305.1948.tb01338.x">10.1002/j.1538-7305.1948.tb01338.x</a></li>
<li>R. Landauer, "Irreversibility and heat generation in the computing process," <i>IBM Journal of Research and Development</i> 5(3), pp. 183–191, 1961. doi:<a href="https://doi.org/10.1147/rd.53.0183">10.1147/rd.53.0183</a></li>
<li>A. Bérut, A. Arakelyan, A. Petrosyan, S. Ciliberto, R. Dillenschneider, and E. Lutz, "Experimental verification of Landauer's principle linking information and thermodynamics," <i>Nature</i> 483, pp. 187–189, 2012. doi:<a href="https://doi.org/10.1038/nature10872">10.1038/nature10872</a></li>
<li>Open Interface Engineering, "The Communication Tool Avalanche: Biophysical Thresholds, Attested Multi-Agent Orchestration, and Physical Shunt Telemetry," 2026 (45 Lean 4.36.0 theorems in <code>openie-research-experiments/communication-avalanche/{QuorumRatchet,OrchestrationFlow,EnzymaticSynthesis}.lean</code>). <a href="/papers/communication-avalanche/">/papers/communication-avalanche/</a></li>
<li>Open Interface Engineering, "Reality Code Engine (RCE): Deterministic Total Step Forms and Verified Replay," 2026. <a href="/papers/rce/">/papers/rce/</a></li>
<li>S. Legg and M. Hutter, "Universal intelligence: A definition of machine intelligence," <i>Minds and Machines</i> 17(4), pp. 391–444, 2007. doi:<a href="https://doi.org/10.1007/s11023-007-9079-x">10.1007/s11023-007-9079-x</a></li>
<li>M. R. Morris et al., "Position: Levels of AGI for operationalizing progress on the path to AGI," <i>Proceedings of the 41st International Conference on Machine Learning</i>, PMLR 235, 2024. <a href="https://arxiv.org/abs/2311.02462">https://arxiv.org/abs/2311.02462</a></li>
<li>RISC-V International, <i>The RISC-V Instruction Set Manual, Volume I: Unprivileged Architecture</i>, ratified specification, 2024. <a href="https://riscv.org/technical/specifications/">https://riscv.org/technical/specifications/</a></li>
<li>M. McLoughlin, A. Sheng, C. Fallin, B. Parno, F. Brown, and A. VanHattum, "Scaling instruction-selection verification against authoritative ISA semantics," <i>Proceedings of the ACM on Programming Languages</i> 9(OOPSLA2), Article 418, pp. 4064–4090, 2025. doi:<a href="https://doi.org/10.1145/3764383">10.1145/3764383</a></li>
<li>A. Cockburn, "Hexagonal architecture," Alistair Cockburn practitioner article, 2005. <a href="https://alistair.cockburn.us/hexagonal-architecture/">https://alistair.cockburn.us/hexagonal-architecture/</a></li>
<li>S. Nanz and C. A. Furia, "A comparative study of programming languages in Rosetta Code," <i>Proceedings of the 37th International Conference on Software Engineering (ICSE)</i>, pp. 778–788, 2015. <a href="https://arxiv.org/abs/1409.0252">https://arxiv.org/abs/1409.0252</a></li>
<li>Open Interface Engineering, "The Universal Coding Basis: An Orthogonal 64-Element Computational Nucleus and Deterministic Design Gate for Software Automation (<code>UCB v2.0.0 @ 26f9f2a</code>, <code>24</code> <code>#![no_std]</code> crates, <code>350</code> measured grammars, <code>ucb-arrive</code> <code>BondWord(u32)</code>, and <code>ucb-threebody</code> <code>selected23</code>)," 2026. <a href="/papers/universal-coding-basis/">/papers/universal-coding-basis/</a> · <a href="/papers/ideal-language-derivation/">/papers/ideal-language-derivation/</a> · <a href="/tutorials/?lab=lab-23-ucb-v2-0-threebody-arrive-lstar">Guided Lab #23</a> · <a href="/replication/#ucb-v2-0-threebody-arrive-lstar">Replication Kit #25</a> · <a href="https://scholar.askdavidc.ai/threebody">https://scholar.askdavidc.ai/threebody</a></li>
<li>R. Turner and A. H. Eden, "Towards a programming language ontology," in G. Dodig-Crnkovic and S. Stuart (eds.), <i>Computation, Information, Cognition: The Nexus and the Liminal</i>, Cambridge Scholars Publishing, pp. 147–159, 2007. <a href="https://eden-study.org/pubs/2007ontology/">https://eden-study.org/pubs/2007ontology/</a></li>
<li>A. H. Eden and R. Turner, "Problems in the ontology of computer programs," <i>Applied Ontology</i> 2(1), pp. 13–36, 2007. doi:<a href="https://doi.org/10.3233/APO-2007-026">10.3233/APO-2007-026</a></li>
<li>G. D. Plotkin, "A structural approach to operational semantics," <i>The Journal of Logic and Algebraic Programming</i> 60–61, pp. 17–139, 2004 (original Aarhus technical report DAIMI FN-19, 1981). doi:<a href="https://doi.org/10.1016/j.jlap.2004.05.001">10.1016/j.jlap.2004.05.001</a></li>
<li>A. J. Bernstein, "Analysis of programs for parallel processing," <i>IEEE Transactions on Electronic Computers</i> EC-15(5), pp. 757–763, 1966. doi:<a href="https://doi.org/10.1109/PGEC.1966.264565">10.1109/PGEC.1966.264565</a></li>
<li>S. Dago and L. Bellon, "Shifting erasure cost below the Landauer bound with a demon-biased thermal bath," <i>Physical Review Letters</i> 137(14), 147101, 2026. doi:<a href="https://doi.org/10.1103/rw6w-bskc">10.1103/rw6w-bskc</a></li>
<li>T. Shimizu, K. Chida, G. Yamahata, and K. Nishiguchi, "Thermodynamic constraints in dynamic random-access memory cells: Experimental verification of energy efficiency limits in information erasure," <i>Physical Review Letters</i> 136(11), 117103, 2026. doi:<a href="https://doi.org/10.1103/1sgm-dhys">10.1103/1sgm-dhys</a></li>
<li>R. Pereira, M. Couto, F. Ribeiro, R. Rua, J. Cunha, J. P. Fernandes, and J. Saraiva, "Ranking programming languages by energy efficiency," <i>Science of Computer Programming</i> 205, 102609, 2021. doi:<a href="https://doi.org/10.1016/j.scico.2021.102609">10.1016/j.scico.2021.102609</a></li>
<li>P. J. Fleming and J. J. Wallace, "How not to lie with statistics: The correct way to summarize benchmark results," <i>Communications of the ACM</i> 29(3), pp. 218–221, 1986. doi:<a href="https://doi.org/10.1145/5666.5673">10.1145/5666.5673</a></li>
<li>N. van Kempen, H. Kwon, D. T. Nguyen, and E. D. Berger, "It's not easy being green: On the energy efficiency of programming languages," <i>Proceedings of the IEEE/ACM International Conference on Automated Software Engineering (ASE)</i>, 2025. doi:<a href="https://doi.org/10.1109/ASE63991.2025.00131">10.1109/ASE63991.2025.00131</a></li>
<li>C. Böhm and G. Jacopini, "Flow diagrams, Turing machines and languages with only two formation rules," <i>Communications of the ACM</i> 9(5), pp. 366–371, 1966. doi:<a href="https://doi.org/10.1145/355592.365646">10.1145/355592.365646</a></li>
<li>M. Felleisen, "On the expressive power of programming languages," <i>Science of Computer Programming</i> 17(1–3), pp. 35–75, 1991. doi:<a href="https://doi.org/10.1016/0167-6423(91)90036-W">10.1016/0167-6423(91)90036-W</a></li>
<li>J. A. S. Angus and M. T. Whitaker, "Parameter extraction using the Winograd Fourier transform," <i>Proceedings of the European Conference on Speech Technology (ECST)</i>, Edinburgh, pp. 1144–1147, 1987. doi:<a href="https://doi.org/10.21437/ECST.1987-59">10.21437/ECST.1987-59</a></li>
<li>R. H. Cushman, "EDN product showcase: ICs and semiconductors," <i>EDN</i>, 16 July 1982 (online publisher reprint; print page unverified). <a href="https://www.edn.com/edn-product-showcase-ics-and-semiconductors/">https://www.edn.com/edn-product-showcase-ics-and-semiconductors/</a></li>
<li>Texas Instruments, <i>TMS320 Family Development Support Reference Guide (SPRU011)</i>, Table 2-3, p. 2-13, 1986. <a href="https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf">https://bitsavers.org/components/ti/TMS320xx/tools/TI_TMS320_Development_Support_Reference_Guide_1986.pdf</a></li>
<li>N. Fridman, I. Keren, A. Noah, Y. Zur, M. E. Huber, N. Katz, R. Willa, H. Steinberg, and Y. Anahory, "Approaching Landauer's limit in a single superconducting vortex memory bit," <i>Nature Communications</i> 17, 11101, 2026. doi:<a href="https://doi.org/10.1038/s41467-026-77988-x">10.1038/s41467-026-77988-x</a></li>
<li>Open Interface Engineering, "FormJEPA: Non-Collapse Canonical Program World Models, Federated Training, and Closed-Loop Actuator Verification," 2026. <a href="/papers/rce-form-jepa/">/papers/rce-form-jepa/</a></li>
<li>Open Interface Engineering, "Formulaic Mastery and Code + Simulation Dreaming: Why a World Model Is Still Not a Formula," 2026. <a href="/papers/formulaic-mastery-dreaming/">/papers/formulaic-mastery-dreaming/</a></li>
<li>Open Interface Engineering, "Downward Compilation of Admitted Intelligence into Lookup Tables and Reconfigurable Logic (lut-adapt)," 2026. <a href="/papers/lut-adapt/">/papers/lut-adapt/</a></li>
<li>Open Interface Engineering, "Liquid Silicon: Bit-Exact Portable Hardware Lowering Across Open Foundries and Reconfigurable Fabrics," 2026. <a href="/papers/liquid-silicon/">/papers/liquid-silicon/</a></li>
<li>Open Interface Engineering, "After the Language-to-Machine Mapping Closes: Residual Fabric Utilization, Gear-Leakage Accounting, and Workload Break-Even Falsifiers," 2026. <a href="/papers/residual-fabric-utilization/">/papers/residual-fabric-utilization/</a></li>
</ol>
