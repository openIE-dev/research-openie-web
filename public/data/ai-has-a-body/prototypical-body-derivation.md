# The Prototypical Body as a Generative Anatomical Grammar

**Phase 1 — Pure Theoretical Derivation**

*AI Has A Body — David Charlot*

Draft date: 2026-12-18 (EST). Status: Phase 1 theory only. This monograph derives the structure of a reference prototypical body for agentic intelligent living systems. It contains no fixed organ list, and it maps no external artificial system onto the body. That mapping is Phase 2 and is defined here only as a set of formal readiness rules (Section 6).

---

## Abstract

The claim that "AI has a body" is only as strong as the body it refers to. A body described as a short, fixed list of named systems cannot carry that claim. Any finite list of broad categories can be made to absorb any artifact, so the fit tells us nothing; and no short list comes close to the resolution of real anatomy, where a single vertebrate visual pathway alone contains dozens of distinct cell types, laminar circuits, and downstream streams, and a whole organism contains thousands to tens of thousands of named structures. This monograph therefore derives the prototypical body not as a list but as a **generative anatomical grammar**: a set of first principles (Section 1), a recursive bifurcation operator that turns physical Pareto trade-offs into specialized sub-structures separated by explicit interface seams (Section 2), scale-invariant and falsifiable criteria for when a region is a real anatomical unit at any scale (Section 3), a multi-resolution coordinate system with worked decomposition chains across lineages (Section 4), a comparative-anatomy treatment that separates universal closures, convergent analogues, and lineage-specific divergences (Section 5), and the contract-matching rules under which Phase 2 may later test external systems without force-fitting (Section 6).

The central result is that the number of anatomical units is an **output** of the derivation, not an input. It is fixed locally by physics (when the cost of a seam exceeds the gain from specialization), and it varies by lineage, niche, body size, and timescale demand. The shared object across lineages is the grammar and its coordinate system, not any particular inventory of parts.

---

## 0. Scope, Method, and What This Document Refuses

**Scope.** Phase 1 answers one question: *What structure must a prototypical body have, and how is that structure generated, if the body belongs to an agentic intelligent living system subject to real physical constraints?*

**Method.** The derivation proceeds in the order of logical dependence:

1. State the conditions any embodied living agent must satisfy (axioms P1–P6).
2. Show that these conditions generate conflicting objectives, i.e., Pareto frontiers, for any single undifferentiated structure.
3. Define an operator that resolves a Pareto conflict by splitting a structure into specialists joined by a seam, and show that the operator applies recursively across spatial and temporal scales.
4. State criteria that decide, independently of naming conventions, whether a product of that recursion is a genuine anatomical unit.
5. Organize the products into a coordinate system, and instantiate it with real anatomical decomposition chains from several lineages.
6. Use comparative anatomy to separate what is universal from what is convergent or lineage-specific.
7. State the rules under which later mapping can be falsifiable.

**Refusals.**

- No fixed top-level inventory of organ systems is adopted, proposed, or implied. Where familiar anatomical words appear (for example "retina" or "stomata"), they name specific biological structures inside worked examples; they are not categories into which anything may be sorted.
- No artificial system, model, dataset, benchmark, or research corpus is classified or counted.
- No empirical result from earlier drafts is used. Every quantitative statement below is either a general physical scaling relation or a widely established biological fact stated at order-of-magnitude precision, and each such biological figure should be treated as approximate pending citation checking.

---

## 1. Core First Principles of Agentic Intelligent Living Systems

An *agentic intelligent living system* is defined here minimally: a materially realized individual that persists as a distinct entity, is continuously coupled to an environment through sensing and action, and regulates its own continued viability across time by adjusting that coupling. The six principles below are proposed as necessary conditions on any such system. Each is stated, justified, and then connected to the structural consequence it imposes.

### P1. Physical Individuation and Boundary Persistence

**Statement.** A living agent must maintain a semi-permeable distinction between itself and its environment, against thermodynamic equilibration and against intrusion.

**Justification.** Without a boundary, there is no individual to which viability, action, or intelligence can be attributed; the system is simply a region of its surroundings. The boundary cannot be perfectly closed, because persistence requires exchange of matter, energy, and information. It cannot be fully open, because then internal composition drifts to equilibrium with the exterior. It must therefore be *selective*: admitting some fluxes, excluding others, and doing so in a regulated way. Biological boundaries realize this with membranes, epithelia, cuticles, cell walls, bark, mucus layers, and immune surveillance; the common property is regulated selectivity, not any particular material.

**Structural consequence.** The body necessarily has *boundary structures* whose design is governed by the protection–exchange trade-off (Section 2.3, T5). Because intrusion and damage are local events, boundary structures tend to be spatially extended and repeated rather than concentrated at a single point.

### P2. Closed-Loop World Coupling

**Statement.** Intelligence in a living agent is not a static mapping from inputs to outputs. It is continuous circular coupling: environmental perturbation affects internal state; internal state produces action; action alters the body, the environment, or the body's relation to the environment, and thereby changes future perturbations.

**Justification.** A living agent does not receive a fixed dataset. It samples the world through its own movement and growth, and its outputs feed back as inputs: turning the head changes the retinal image; extending a root changes the soil it samples; releasing a chemical changes the signals others emit. This circularity is the basis of the cybernetic and enactive traditions (for example Ashby's analysis of regulation and adaptation, and the sensorimotor contingency view of perception). It implies that sensing, internal transformation, and action cannot be specified independently: each is defined relative to the loop it closes.

**Structural consequence.** The body must contain structures that transduce perturbations, structures that transform internal state, structures that produce physical effects, and pathways that carry signals among them, together with *reafference* pathways that let the body distinguish self-caused from externally caused perturbation. Which of these become separate structures, and at what scale, is decided by constraints, not by stipulation.

### P3. Finite-Resource Materiality and Geometric Scaling

**Statement.** Every physical body has mass, volume, surface area, finite signal propagation speed, finite channel capacity, and finite material failure limits. These quantities scale with size in ways that create unavoidable internal conflicts.

**Justification.** The relevant scaling relations are elementary and unforgiving:

- *Surface-to-volume.* For a body of characteristic length $L$, surface area scales as $L^{2}$ and volume as $L^{3}$, so surface per unit volume scales as $L^{-1}$. Exchange with the environment occurs across surfaces; demand and storage scale with volume. Larger bodies therefore face a relative shortage of exchange surface unless they change shape.
- *Diffusion.* The time for a substance to diffuse a distance $L$ scales as $t \approx L^{2}/(2nD)$ in $n$ dimensions. Diffusion is adequate over micrometres and inadequate over centimetres on physiological timescales.
- *Propagation delay.* A signal travelling at finite speed $v$ over distance $L$ incurs delay at least $L/v$. For unmyelinated axons $v$ may be well under 1 m/s; for myelinated fibres it may reach on the order of 100 m/s; hydraulic and chemical signals in plants are typically far slower. Delay grows linearly with distance and limits the bandwidth of any feedback loop that spans that distance.
- *Channel capacity.* Any pathway has finite bandwidth and noise, bounding the information it can carry per unit time (Shannon's limit $C = B\log_{2}(1+\mathrm{SNR})$).
- *Mechanical limits.* Stress, buckling, and fracture limits constrain how slender, tall, or fast-moving a structure can be; the square–cube relation means mass grows faster than cross-sectional strength.

**Structural consequence.** Size itself forces structure. Beyond characteristic lengths set by diffusion, propagation, and mechanical limits, an undifferentiated body cannot meet its own requirements, and internal transport networks, folded exchange surfaces, hierarchical branching, and locally delegated fast loops appear (Section 2).

### P4. Multi-Timescale Viability and Anticipatory Regulation

**Statement.** A living system must remain viable across many orders of magnitude of time, from sub-millisecond mechanical and electrical transients to lifelong structural remodelling. Because feedback always has delay, viability across these scales requires anticipatory (predictive, feedforward) regulation and not only reactive correction.

**Justification.** Conant and Ashby's "good regulator" theorem states that every good regulator of a system must be (or contain) a model of that system. A regulator that only reacts is limited by its loop delay: if a disturbance evolves faster than the loop can respond, purely reactive correction arrives too late or destabilizes the loop. Anticipation can be realized neurally (prediction), mechanically (passive compliance and damping that absorb transients before any signal is processed), developmentally (structures built in advance of the loads they will bear), or behaviourally (positioning before an event).

The timescales involved span roughly:

| Band | Approximate range | Representative processes |
|---|---|---|
| Transient | $< 1$ ms | mechanical impact, membrane electrical events, phototransduction onset |
| Reflex | $\sim 1$–$100$ ms | local withdrawal, vestibulo-ocular stabilization, escape responses |
| Tactical | $\sim 0.1$–$10$ s | orienting, reaching, pursuit, postural adjustment |
| Physiological / adaptive | minutes–days | hormonal and hydraulic adjustment, synaptic and metabolic adaptation, wound response |
| Developmental | weeks–lifetime | growth, remodelling, structural reinforcement, life-history transitions |

These bands are descriptive conveniences on a continuum, not categories of parts. The same structure may operate in more than one band, and a single band contains many structures.

**Structural consequence.** Regulation is layered by timescale. Fast layers are local, low-latency, and limited in scope; slower layers are broader in scope and can coordinate, recalibrate, and remodel. Interfaces between layers must reconcile different rates, which favours seams at timescale boundaries.

### P5. Irreversibility, Wear, and Fault Containment

**Statement.** Physical components degrade, drift, and fail locally and, in part, irreversibly. Survival requires that faults be contained, that calibration be maintained, that redundancy or compensation exist, and that damaged structure be repaired or replaced.

**Justification.** Materials fatigue, sensors drift, channels clog, membranes leak, and tissue is injured. Because failure begins locally, the architecture of the body determines whether a local fault stays local. A highly integrated, undifferentiated structure propagates a fault everywhere; a structure partitioned by low-bandwidth, regulable seams can isolate, bypass, or compensate. Calibration is needed because components drift even when they do not fail outright. Repair is needed because replacement from outside is not generally available.

**Structural consequence.** Anatomical units tend to be *fault domains*: regions whose internal failure is detectable and containable at their boundary. Redundancy appears in forms such as repeated modules (many nephron-like filtration units, many leaves, many neuromasts), parallel pathways, and regenerative zones.

### P6. Evolutionary and Adaptive Differentiation

**Statement.** Open-ended niches drive recursive specialization wherever a generalist structure reaches a physical Pareto frontier.

**Justification.** A *generalist* structure serving two conflicting objectives must compromise. When the environment or niche rewards performance on both objectives strongly enough, a lineage that splits the structure into two specialists, each near-optimal for one objective, gains an advantage, provided the cost of building and coordinating the specialists is lower than the cost of the compromise. Differentiation also occurs within a lifetime (developmental differentiation, activity-dependent plasticity), not only across generations. The niche is open-ended: new environments, new competitors, and new body sizes continually expose new frontiers.

**Structural consequence.** Structure is generated by a repeatable move: *hit a frontier, split, introduce a seam*. Because the move can apply to the products of earlier splits, it is recursive, and it is the source of anatomical depth.

### 1.1 Dependence Among the Principles

The principles are not independent. P1 supplies the individual; P2 supplies its coupling to the world; P3 supplies the material limits; P4 supplies the temporal range over which coupling must keep the individual viable; P5 supplies the reality that components fail; P6 supplies the mechanism by which lineages and individuals respond to all of the above by differentiating. Sections 2 and 3 turn these dependencies into a generative operator and a test for its products.

---

## 2. The Recursive Bifurcation Operator

### 2.1 Structures, Objectives, and Pareto Frontiers

Let a *structure* $S$ be a materially realized region of a body that contributes to one or more objectives of the organism. Let its performance be a vector

$$
\mathbf{f}(S) = \big(f_1(S), f_2(S), \dots, f_k(S)\big),
$$

where each $f_i$ is an objective such as spatial resolution, coverage, latency, throughput, exchange rate, containment, stiffness, compliance, stability, or plasticity. A structure is *Pareto-saturated* with respect to objectives $f_i$ and $f_j$ when, within its material and design constraints, improving $f_i$ requires degrading $f_j$. The set of such non-dominated compromises is the Pareto frontier.

A generalist on a frontier pays a *compromise cost*: it is worse on each objective than a specialist could be. Specialization becomes favourable when this cost exceeds the cost of differentiation.

### 2.2 Definition of the Operator

Define the **bifurcation operator** $\mathcal{B}$ acting on a structure $S$ and a conflicting objective pair $(f_i, f_j)$:

$$
\mathcal{B}(S; f_i, f_j) \;=\;
\begin{cases}
\big(S_a,\, S_b,\, \sigma_{ab}\big) & \text{if } G(S; f_i, f_j) > K(\sigma_{ab}) + M(S_a, S_b),\\[4pt]
S & \text{otherwise.}
\end{cases}
$$

Here:

- $S_a$ is specialized toward $f_i$ and $S_b$ toward $f_j$;
- $\sigma_{ab}$ is the **interface seam**: the physical or signalling boundary across which the specialists exchange the quantities needed to act as one system;
- $G$ is the *specialization gain*: the niche-weighted improvement obtained by replacing the compromise with two specialists;
- $K(\sigma_{ab})$ is the *seam cost*: the material needed to build the interface, the delay and bandwidth loss across it, the coordination burden, and the new failure modes the seam introduces;
- $M$ is the *maintenance cost* of supporting two structures instead of one.

The condition $G > K + M$ is the local rule that decides whether differentiation occurs. It is a statement about physics and niche, not about naming.

A bifurcation may also produce more than two children (for example a continuum of specialists tiling a parameter range, such as a frequency axis), and the children need not be spatially separate: laminar, zonal, and mosaic specializations are bifurcations within one region.

### 2.3 Canonical Trade-offs That Force Bifurcation

The following trade-offs recur because they follow directly from P1–P5. Each is stated with its physical origin and the structural split it tends to produce.

**T1. Propagation speed versus spatial extent** *(from P3, P4).*
A feedback loop spanning distance $L$ has delay at least $2L/v$ plus processing time. Loop bandwidth falls as delay grows. A single loop serving both fast local stabilization and body-wide coordination is therefore constrained by the longest path it must span.
*Split:* fast local loops with short paths, operating at high rate on local variables, versus slower coordination pathways that span the body and carry summarized information at lower rate. Reflex arcs and local ganglionic loops alongside slower long-range pathways are typical outcomes.

**T2. Surface-area exchange versus volumetric demand and structural load** *(from P3).*
Exchange scales with surface; demand scales with volume; diffusion time scales with $L^{2}$. Beyond a characteristic diffusion length, interior regions cannot be supplied or drained by diffusion alone, and a compact surface cannot supply a large volume.
*Split:* folded or branched exchange surfaces that increase area within limited volume, and internal transport networks (branching conduits) that shorten diffusion distances to every interior point. Hierarchical branching, in which conduit dimensions follow scaling relations across levels, is a common solution in vascular plants and animals.

**T3. Resolution versus coverage and latency** *(from P2, P3).*
For a fixed sampling and processing capacity, concentrating resolution on a narrow region of space, spectrum, or time reduces coverage; distributing it widely reduces resolution; increasing both increases the data volume to be processed and thus latency.
*Split:* high-resolution narrow-focus regions versus wide-coverage lower-resolution regions (foveal versus peripheral organization); narrowband tuned channels versus broadband channels; phasic channels that report change quickly versus tonic channels that report sustained state. Parallel channels tuned to different ranges of a stimulus dimension are a tiling bifurcation.

**T4. Mechanical rigidity versus articulation and compliance** *(from P3, P2).*
Transmitting force efficiently and resisting deformation favours stiffness; changing shape, absorbing impact, and moving through constrained spaces favours compliance and articulation. A single material state cannot maximize both.
*Split:* stiff load-bearing elements and compliant joints, hinges, or deformable regions, together with actuators arranged to move them. Different lineages realize the stiff element differently (mineralized skeleton, hydrostatic pressure contained by tissue or wall, lignified cell walls under turgor), but the trade-off is shared.

**T5. Impermeable protection versus selective exchange** *(from P1, P5).*
Individuation favours barriers that block flux; metabolism, sensing, and signalling require flux. A barrier of fixed permeability cannot be both maximally protective and adequately open under changing conditions.
*Split:* barriers with low baseline permeability plus regulated apertures, transporters, and gates whose opening is controlled by local or global state; and boundary surveillance that discriminates admissible from inadmissible material. Stomatal pores, ion channels, gut epithelia with selective uptake, and immune recognition are instances of gated selectivity at different scales.

**T6. Fast plasticity versus stable long-horizon retention** *(from P4, P5, P6).*
A substrate that changes readily in response to new information also overwrites old information readily; a substrate that retains structure stably resists updating. This stability–plasticity dilemma applies to synaptic, cellular, structural, and developmental memory alike.
*Split:* fast-changing retention structures coupled to slower, more stable ones, with consolidation processes that transfer or stabilize information across the seam; and structural memory stored in slowly remodelled tissue (for example bone architecture shaped by loading, or wood laid down season by season).

**T7. Local autonomy versus global consistency** *(from P2, P4, P5).*
Allowing parts to act on local information reduces delay and contains faults, but risks inconsistent or conflicting actions; imposing global consistency improves coordination but adds delay and creates points whose failure is widely consequential.
*Split:* semi-autonomous local controllers with their own sensing and actuation, coupled to coordinating structures through limited interfaces that set goals, priorities, or constraints rather than issuing every low-level command.

These seven are canonical, not exhaustive. Other trade-offs (for example sensitivity versus saturation, speed versus accuracy, growth versus defence allocation in plants) generate further bifurcations. The grammar requires only that each bifurcation be traceable to a stated physical conflict and a seam; it does not require a closed list of trade-offs.

### 2.4 The Seam as a First-Class Object

A bifurcation produces not only children but a seam. The seam has its own contract: which quantities cross it, in which direction, at what rate, with what delay, and with what capacity to block propagation of faults. Many of the most consequential anatomical structures are seams or seam regulators: synapses, gap junctions, plasmodesmata, nodes of the vascular branching hierarchy, sphincters and valves, ganglia that relay between local and long-range pathways, and the optic chiasm. A theory that lists only "parts" and ignores seams cannot explain composability or fault containment. In the grammar, every edge between units is therefore specified.

### 2.5 Recursion Across Spatial Scale $L$ and Temporal Scale $\tau$

Let $T_0$ be the organism considered as a single closed individual (the root). Define the hierarchy recursively:

$$
T_{n+1} \;=\; \bigcup_{S \in \mathrm{leaves}(T_n)} \mathcal{B}\big(S; f_i, f_j\big),
$$

where at each step the conflict $(f_i, f_j)$ considered for $S$ is the one with the largest positive net gain $G - K - M$ among conflicts active at the spatial scale $L(S)$ and timescale band $\tau(S)$ of $S$. A leaf stops expanding when no active conflict yields positive net gain.

Two couplings tie the recursion to physics:

- **Spatial refinement.** As $L$ decreases, different constraints dominate. At the organism scale, surface-to-volume and propagation delay dominate; at the tissue scale, local transport and mechanical microstructure dominate; at the cellular scale, molecular selectivity and transduction dominate. Each scale therefore presents its own frontiers, and bifurcations continue downward until the elementary transducer or effector is reached.
- **Temporal refinement.** As $\tau$ decreases, delay and bandwidth constraints dominate; as $\tau$ increases, stability, memory, and remodelling dominate. A structure that must serve both a fast and a slow band faces T6- or T1-type conflicts and tends to split into band-specific substructures.

Because $L$ and $\tau$ are continuous, and because each child occupies a narrower region of $(L, \tau)$ space than its parent, the recursion generates a hierarchy whose levels are resolutions, not ranks in a fixed table.

### 2.6 Why the Hierarchy Is Open-Ended and Multi-Resolution

**No fixed top-level count.** The root is the organism as a closure. The first bifurcations of the root are determined by which conflicts have the largest net gain for that organism in its niche. Nothing in the operator requires that the root split into a particular number of children, or that different lineages split the root in the same way or at the same depth.

**Capacity for very large inventories.** If the average number of children per bifurcating node is $b$ and the effective depth is $d$, the number of leaves is on the order of $b^{d}$, and the total number of nodes is larger. Even modest values, such as $b \approx 3$ and $d \approx 8$–$10$, yield thousands to tens of thousands of nodes. Biological inventories are of this order: catalogues of macroscopic human structures contain many thousands of named entities, and the count rises further when tissue-level, circuit-level, and cell-type-level specializations are included. The grammar does not predict a specific count; it explains why large counts arise from repeated local decisions and why counts differ across lineages.

**Tiling produces many units without deep nesting.** When a conflict is resolved by tiling a continuous dimension (wavelength, sound frequency, body position, receptive-field location), one bifurcation can produce a large family of sibling specialists. Retinal ganglion cell types, cochlear frequency places, and repeated segmental modules are examples. Large inventories therefore arise both from depth and from breadth.

**Termination is local and conditional.** Recursion ends in a region when further splitting costs more at the seam than it gains, when the elementary physical transducer or effector scale is reached, or when the niche does not reward further resolution. The same region may resume differentiating if the niche changes, body size changes, or development opens new frontiers. The hierarchy is therefore open-ended in principle, though finite in any actual organism at any time.

**The result is a graph, not only a tree.** Some structures participate in more than one parent function (a shared seam, a conduit serving several regions, a structure with both mechanical and signalling roles). Developmental lineages can also produce reticulation. The grammar therefore permits a directed acyclic graph with occasional cross-links, while retaining the parent–child relation of bifurcation as its primary organizing relation.

---

## 3. Scale-Invariant Criteria for What Constitutes an Organ or Subsystem

A name does not make a region an anatomical unit. The following five criteria define when a region $R$, at any scale, qualifies. They are intended to be falsifiable: each states what observation would show that $R$ fails.

### C1. Boundary Contract Closure

**Definition.** $R$ has a *closed boundary contract* if the quantities crossing its boundary can be specified — inputs and outputs, physical or informational — together with the timescale band over which it operates, the bandwidth ceiling of its interfaces, and the precision or noise floor it maintains, and if its behaviour relative to those quantities is stable within tolerance under the admissible range of conditions.

**Rationale.** A unit that composes with others must be describable by what it exchanges, not by an internal narrative. Closure makes composition and comparison possible across lineages.

**Falsifier.** If no stable relation between what enters and what leaves $R$ can be stated, or if the putative boundary cannot be located so that the crossing quantities are well defined, $R$ is a label rather than a unit.

### C2. Irreducible Ablation Non-Substitutability

**Definition.** Removing, silencing, or degrading $R$ produces a specific structural failure mode, and no feasible scaling, retraining, or reconfiguration of the remaining body restores the lost contract asymptotically under the same constraints.

**Rationale.** If the rest of the body can fully compensate, $R$ is not carrying an irreducible specialized role. The criterion distinguishes specialized units from redundant or dispensable tissue.

**Redundancy.** Many bodies contain repeated copies of a unit. Removing one copy may be compensated by others. In that case the criterion applies to the *minimal set* of copies whose joint removal cannot be compensated; individual copies are instances of one unit type, unless they have diverged in contract.

**Falsifier.** Demonstrated asymptotic compensation by the remainder, with constraints unchanged, shows that $R$ is substitutable and not an irreducible unit at that scale.

### C3. Interface Modularity and Cut Seam

**Definition.** In the dynamical interaction graph of the body, $R$ has high internal coupling density relative to the bandwidth of its interfaces with the rest of the body. Its boundary approximates a low-capacity cut. This is Simon's near-decomposability: short-run dynamics are largely internal to the unit, and long-run dynamics couple units through weaker interactions.

**Rationale.** Specialization is only meaningful if the specialist is partly insulated; otherwise it is merely a region of a single integrated process.

**Falsifier.** If candidate partitions through and around $R$ have indistinguishable cut ratios, the boundary is conventional, and $R$ is not demarcated by the dynamics.

### C4. Fault-Containment Scope

**Definition.** A local failure within $R$ degrades $R$'s contract gracefully or triggers localized compensation, and does not cause immediate collapse of organism-level closure. The seam of $R$ limits propagation.

**Rationale.** From P5, anatomical partitioning is partly a partitioning of failure. A region whose failure is instantly global is not isolated as a unit, even if it is named as one.

**Falsifier.** If a localized fault confined to $R$ immediately abolishes whole-body viability, $R$ lacks a containing seam. (Some structures are critical in series, such as a single essential conduit; in those cases containment may be realized by valves, bypasses, or redundancy rather than by encapsulation, and the criterion is assessed accordingly.)

### C5. Scale Composability

**Definition.** $R$ composes upward: the contracts of $R$ and its siblings, together with their seams, aggregate into the contract of the parent within tolerance. $R$ decomposes downward: when a sub-region of $R$ encounters a finer Pareto frontier and bifurcates, the resulting children compose into $R$'s contract.

**Rationale.** A multi-resolution anatomy is coherent only if contracts are consistent across levels. Composability is what lets one move between resolutions without changing the coordinate system.

**Falsifier.** If the aggregate behaviour of the children and seams does not reproduce the parent's contract, the proposed nesting does not represent the anatomy.

### 3.1 Application and Limits

A region qualifies as an anatomical unit at a stated scale when it satisfies all five criteria at that scale. The criteria are scale-invariant because each is phrased in terms of contracts, coupling, compensation, and failure, none of which presuppose a size. They are graded rather than binary in practice: modularity and containment admit degrees, and the decision threshold must be stated before testing. Where criteria conflict — for example a highly modular region that is fully substitutable because of redundancy — Section 3 C2's minimal-set rule resolves the case.

The criteria also explain why arbitrary partitions fail. A region drawn for convenience will typically lack a low-capacity cut (C3), lack a characteristic failure mode under ablation (C2), or fail to compose cleanly (C5). A forced grouping can always be given a name, but it cannot be made to pass these tests by naming.

---

## 4. The Emergent Multi-Resolution Hierarchical Anatomy

### 4.1 A Coordinate System, Not a List

The products of the recursive operator are indexed by three axes. A node's position is a coordinate, and its identity is its contract.

**Axis 1: Scale depth $d$.** A descriptive discretization of spatial and organizational scale:

| Depth | Resolution level | What is individuated |
|---|---|---|
| $d_0$ | Organism closure | the individual as a bounded, persisting whole |
| $d_1$ | Distributed architecture | body-wide arrangements: axes, repeated modules, branching networks, distributed fields |
| $d_2$ | Macro-structure | spatially distinguishable large structures and regional complexes |
| $d_3$ | Sub-structure / functional zone | regions, layers, segments, and zones within a macro-structure |
| $d_4$ | Tissue / micro-circuit | repeated cellular arrangements and local circuits |
| $d_5$ | Elementary transducer / effector / primitive | single-cell or subcellular elements that convert or exert |

These levels are resolutions of one axis. A lineage may insert intermediate levels or skip levels; the number of levels is not fixed.

**Axis 2: Timescale band $\tau$.** The continuum from sub-millisecond transients through reflex, tactical, physiological, and developmental bands (Section 1, P4). A node may span a range of $\tau$; its contract states that range.

**Axis 3: Spatial topology.** How the unit occupies space:

- *localized / encapsulated*: compact and bounded (for example an eye, a ganglion);
- *branching / vascular*: tree- or network-like conduits (for example venation, vascular trees, mycelial or plasmodial networks);
- *distributed / field-like*: repeated elements spread over a surface or volume (for example lateral-line arrays, skin receptor fields, chromatophore fields);
- *boundary / epithelial*: sheet-like interfaces regulating exchange (for example epidermis, gut lining, leaf epidermis);
- *segmental / modular*: serially repeated units (for example vertebrae, body segments, phytomers — the repeated leaf–node–internode–bud units of a shoot).

Topology is a property of units, not a set of functional categories.

**Node identity.** A node is identified by $(d, \tau, \text{topology}, \text{contract}, \text{lineage realization})$. Two structures in different lineages occupy corresponding positions when their contracts correspond, even if their materials and topologies differ.

### 4.2 Decomposition Chain A: Vertebrate Visual Transduction and Gaze Control

This chain shows how one sensory–motor loop expands into many specialized structures. Figures are approximate and species-dependent.

| Depth | Structures | Generating constraint | Contract sketch |
|---|---|---|---|
| $d_0$ | Visually guided organism | P2, P4: act on distant events before contact | maintain viability using light-borne spatial information |
| $d_1$ | Image-forming eyes, extraocular plant, retinofugal pathways, subcortical orienting centres, cortical visual streams | T3 (resolution vs coverage), T1 (fast orienting vs slower analysis) | deliver spatially organized visual signals and produce gaze and body responses |
| $d_2$ | Eye: cornea and lens optics, iris, retina; optic nerve; superior colliculus; lateral geniculate nucleus; visual cortex | T3, T5 (transparent protection of optical path) | form a stable image on a sampling surface; relay; orient |
| $d_3$ | Retinal layers (outer nuclear, outer plexiform, inner nuclear, inner plexiform, ganglion cell layer); fovea versus periphery; collicular layers; cortical areas (for example V1, and dorsal and ventral streams) | T3: acuity at the fovea vs sensitivity and motion coverage in the periphery; separate analysis streams for different uses | sample image; separate contrast, motion, colour, and spatial detail; map space for orienting |
| $d_4$ | Photoreceptor mosaic; horizontal-cell lateral inhibition; rod and cone bipolar pathways; amacrine circuits including direction-selective circuits; parallel ganglion cell classes (for example midget, parasol, small bistratified, and intrinsically photosensitive types) | T3 tiling across stimulus dimensions; T6-like adaptation across light levels | compute local contrast, temporal change, direction, and chromatic opponency in parallel channels |
| $d_5$ | Individual rod or cone; phototransduction cascade; ribbon synapse; single extraocular muscle fibre | elementary transduction and force generation | convert photon absorption to graded membrane potential; release transmitter; generate force |

Depth continues below $d_5$ into molecular machinery, and breadth is large at $d_4$: the mammalian retina contains on the order of 60 or more neuronal cell types, and primate cortex contains dozens of visual and visually responsive areas. The saccadic orienting loop through the superior colliculus operates on the order of tens to a few hundreds of milliseconds, while light and dark adaptation spans seconds to tens of minutes, illustrating how one chain occupies several timescale bands. The count of distinct structures in this single chain is already in the dozens to hundreds, and it is one chain among many.

### 4.3 Decomposition Chain B: Fish Lateral-Line Mechanoreception

| Depth | Structures | Generating constraint | Contract sketch |
|---|---|---|---|
| $d_0$ | Aquatic vertebrate in moving water | P2: detect water motion, prey, predators, neighbours | maintain orientation and social spacing using hydrodynamic cues |
| $d_1$ | Distributed lateral-line array along head and trunk; afferent nerves; hindbrain integration | T3: local sensitivity versus whole-body coverage; field topology | sample the hydrodynamic field over the body surface |
| $d_2$ | Cranial and trunk lateral-line nerves and central nuclei | T1: local processing vs integration | relay and integrate spatially distributed signals |
| $d_3$ | Superficial neuromasts versus canal neuromasts | T3: superficial neuromasts respond primarily to water velocity; canal neuromasts respond primarily to pressure gradients and acceleration, and filter low-frequency self-motion | separate velocity and acceleration components; reject self-generated noise |
| $d_4$ | Neuromast: gelatinous cupula over a hair-cell epithelium with hair cells of opposing orientation | directional selectivity | convert cupula deflection into opponent afferent modulation |
| $d_5$ | Single hair cell with stereocilia and kinocilium; mechanotransduction channels; afferent synapse | elementary transduction | convert nanometre-scale deflection into receptor potential |

The lateral line is a field-topology system with no single encapsulated organ, yet it decomposes cleanly through five depths. It is homologous to mechanosensory components of the vertebrate inner ear, illustrating deep homology across different sensory specializations.

### 4.4 Decomposition Chain C: Plant Vascular, Stomatal, and Meristematic Architecture

Plants are sessile autotrophs. They move mainly by growth, and they coordinate without neurons. A flat animal-derived checklist has no natural place for their organization; the grammar does, because the same trade-offs apply.

| Depth | Structures | Generating constraint | Contract sketch |
|---|---|---|---|
| $d_0$ | Whole plant | P1–P5 under sessile life: capture light and CO$_2$, acquire water and minerals, remain mechanically stable, grow toward resources | persist and reproduce by growth and exchange |
| $d_1$ | Shoot–root axis; modular branching architecture of repeated phytomers | T2: surface for light capture and uptake vs structural support; modularity supports indeterminate growth and tolerance of partial loss (P5) | distribute exchange surfaces and connect them |
| $d_2$ | Leaf, stem, root; vascular bundles; apical and lateral meristems | T2, T4 (rigidity vs growth compliance) | exchange, transport, support, generate new organs |
| $d_3$ | Leaf epidermis with stomatal complexes; mesophyll air spaces; vein orders; xylem and phloem; shoot apical meristem zones (central zone, peripheral zone, rib zone); root zones (meristematic, elongation, differentiation; root hairs) | T5: CO$_2$ uptake vs water loss; T2: hierarchical supply | regulate gas exchange; supply and drain tissues; maintain stem-cell populations |
| $d_4$ | Guard-cell pairs with subsidiary cells; xylem conduits with pits and perforation plates; phloem sieve elements with companion cells; plasmodesmatal fields | T5 gated exchange; T2 transport efficiency vs embolism safety | open and close pores; conduct water under tension; load and unload sugars; permit or restrict cell-to-cell transport |
| $d_5$ | Guard-cell ion channels and proton pumps; aquaporins; receptor-like kinases in stomatal signalling; cellulose microfibril orientation in guard-cell walls | elementary transport and sensing | move ions and water to change turgor; sense CO$_2$, light, humidity, and stress signals |

Plant signalling spans timescales from seconds (stomatal aperture changes) to minutes and hours (hydraulic and electrical wound signals) to days and seasons (growth and dormancy). Mechanical support uses cell-wall stiffness and turgor. The chain shows thousands of stomata per square centimetre in many leaves, repeated vein orders, and repeated phytomers: breadth through repetition, governed by the same operator.

### 4.5 Decomposition Chain D: Cephalopod Distributed Brachial Control

| Depth | Structures | Generating constraint | Contract sketch |
|---|---|---|---|
| $d_0$ | Coleoid cephalopod | P2: manipulate, locomote, camouflage, and escape in water with a soft body | act flexibly with many degrees of freedom |
| $d_1$ | Central brain, optic lobes, arms and tentacles with axial nerve cords, chromatophore skin | T7: local autonomy vs global consistency; T4: muscular hydrostat without rigid levers | coordinate many appendages and a distributed display surface |
| $d_2$ | Arm as semi-autonomous appendage; axial nerve cord with ganglionic swellings; suckers | T1: local reflexes vs central commands; T7 | produce reaching, grasping, and local exploration |
| $d_3$ | Brachial ganglia; sucker ganglia; intramuscular nerve cords; chromatophore motor units | T1, T3 (local tactile and chemical sensing) | control local bending, elongation, torsion, and sucker attachment |
| $d_4$ | Local sensorimotor circuits in suckers and arm; transverse, longitudinal, and oblique muscle arrangements of the hydrostat | T4: constant-volume muscular hydrostat | convert muscle activation into shape change at constant volume |
| $d_5$ | Sucker's chemo- and mechanoreceptor cells; muscle fibres; chromatophore radial muscles and motor neurons | elementary transduction and actuation | detect contact and chemicals; generate local force; expand pigment sacs |

In octopuses, a large majority of neurons lie outside the central brain, mostly in the arms. Local arm circuits can execute coordinated movements with limited central involvement. This is a deep divergence in how T7 is resolved: vertebrates lean toward centralized coordination for high-speed locomotion, whereas cephalopods allocate substantial control to the appendages. Both are solutions within the same grammar.

### 4.6 Decomposition Chain E: Acentric Network Organization in *Physarum polycephalum*

| Depth | Structures | Generating constraint | Contract sketch |
|---|---|---|---|
| $d_0$ | Plasmodium | P1, P2: a single multinucleate cell that can extend over large areas, forage, and fuse or split | persist and find resources without fixed organs |
| $d_1$ | Tubular network | T2: transport across distances beyond diffusion; T7: distributed decision-making | distribute cytoplasm and signals; connect food sources |
| $d_2$ | Tubes of differing diameter; growing fronts | network optimization under flow and cost | carry shuttle-streaming flow; explore |
| $d_3$ | Ectoplasmic tube wall and endoplasmic fluid core; contractile apparatus | peristaltic transport | generate rhythmic flow |
| $d_4$ | Actomyosin cortex and oscillatory calcium signalling regions | local oscillation and coupling | produce contraction waves |
| $d_5$ | Molecular motors and channels | elementary actuation | generate force and regulate calcium |

*Physarum* shows that individuation and network topology can be plastic: the boundary itself changes as the organism fuses or divides. The grammar accommodates this by treating boundary topology and individuation level as variables, not constants.

### 4.7 Why Humans Have Tens of Thousands of Named Structures

The chains above show three multiplicative sources of anatomical number:

1. **Depth:** repeated bifurcation across scales.
2. **Breadth:** tiling of continuous dimensions and serial repetition of modules.
3. **Cross-products with timescale and topology:** the same region may contain fast and slow, tonic and phasic, local and global specializations.

A human body combines all three extensively: many sensory modalities with internal channel specializations, a musculoskeletal system of hundreds of bones and muscles with associated tendons, ligaments, and proprioceptors, a peripheral nervous system with segmental organization, and microvascular, glandular, and epithelial specializations throughout. Naming traditions add further distinctions. The result is an inventory of thousands to tens of thousands of structures. The grammar explains this inventory as the outcome of recursion; it does not reproduce it by enumeration, and it does not need to fix the number of first-level branches to do so.

---

## 5. Comparative Anatomy as Homology, Convergence, and Phylogenetic Divergence

### 5.1 Method

Comparative anatomy distinguishes:

- **Phylogenetic homology:** similarity due to common ancestry, regardless of current function.
- **Deep homology:** shared regulatory or developmental mechanisms underlying structures that evolved independently as organs.
- **Homoplasy / convergence (analogy):** similarity due to independent evolution under similar constraints.
- **Divergence:** differences arising within lineages from a shared starting point.

Plants and animals share a common ancestor that was unicellular. Therefore most organ-level similarities between plants and animals are convergent or based on general physical necessity, not phylogenetic homology. Any comparison that treats plant and animal "organs" as homologous in the strict sense is mistaken. The prototypical body does not claim such homology. It claims that **the generating constraints and the bifurcation operator are shared**, while realizations differ. To avoid confusion, the cross-kingdom correspondences below are described as *universal physical closures* and *convergent analogues*, and the term homology is reserved for cases within lineages or for documented deep homology.

### 5.2 Lineages Compared

- **Human:** terrestrial vertebrate, bipedal, highly encephalized, with camera eyes, lungs, and an endoskeleton of bone and cartilage.
- **Fish:** aquatic vertebrates (with substantial internal diversity), buoyant or near-neutrally buoyant, with gills, fins, and a lateral line.
- **Plant:** sessile autotroph, modular and indeterminate in growth, coordinating through chemical, hydraulic, electrical, and mechanical signals.
- **Non-vertebrate living systems:** cephalopods (soft-bodied molluscs with distributed brachial control and a camera eye evolved independently of vertebrates); eusocial colonies, where selection and individuation operate partly at colony level; and *Physarum*, an acellular slime mould with network organization.

### 5.3 Deep Closures: Universal Physical Problems

The following are problems, not organs. Every lineage must resolve each one in some way, but the resolution may be a structure, a material property, a behaviour, or a distributed process.

| Closure | Origin | Human | Fish | Plant | Cephalopod | Colony / *Physarum* |
|---|---|---|---|---|---|---|
| Maintain selective individuality | P1 | skin, mucosa, immune recognition | skin, scales, mucus, immune recognition | cuticle, cell walls, bark, chemical defence | skin with active coloration, mucus | colony boundary or nest; plasmodial membrane, slime sheath |
| Exchange gases and solutes | P1, P3 (T2, T5) | alveolar lung | gill lamellae, countercurrent flow | stomata and mesophyll air spaces; root uptake | gills in mantle cavity | diffusion across surface; network delivery |
| Distribute resources internally beyond diffusion | P3 (T2) | closed blood vasculature | closed blood vasculature | xylem and phloem | closed vasculature with branchial and systemic hearts | colony food sharing (trophallaxis); plasmodial tubular flow |
| Maintain mechanical integrity and enable shape change | P3 (T4) | bone–tendon levers, cartilage, muscle | same vertebrate plan, adapted to buoyancy and swimming | cell walls, turgor, lignified wood | muscular hydrostats | nest architecture; contractile tubes |
| Obtain and interpret information | P2 | specialized sense organs and distributed receptors | plus lateral line and electroreception in some groups | photoreceptors, mechanosensitive channels, chemical sensing distributed in tissues | eyes, sucker chemotactile receptors, statocysts | colony pheromone and contact signals; plasmodial chemotaxis and phototaxis |
| Produce effects on self or environment | P2 | muscle, secretion, speech | swimming musculature, fins | growth, differential turgor, tropisms, nastic movements | jet propulsion, arms, chromatophores | collective building and foraging; locomotion by extension |
| Coordinate across space and time | P2, P4 (T1, T7) | central and peripheral nervous system, endocrine signals | similar vertebrate organization | distributed signalling; no nervous system | central brain plus large peripheral nerve masses | stigmergy and local interaction; coupled oscillations |
| Contain damage and renew | P5 | wound healing, immune response, stem-cell renewal | similar, with strong regenerative capacity in many fishes | modular loss tolerance, wound sealing, meristem-based regrowth | regeneration of arms | replacement of colony members; regeneration of network |
| Generate new structure over lifetime | P4, P6 | determinate growth with remodelling | often more prolonged growth | indeterminate growth from meristems | growth with regeneration | colony growth; plasmodial expansion |

The table is organized by *closure problems derived from P1–P6*, not by a list of organ systems. Its rows are physical necessities; its cells are lineage realizations. A row does not assert that the realizations are homologous, and an empty or unusual realization would be informative rather than a defect.

### 5.4 Convergent Analogues

**Gas exchange across media.** Fish gill lamellae, mammalian alveoli, cephalopod gills, and plant stomata with internal air spaces all increase exchange surface and regulate exchange, but they differ in geometry, driving gradients, and whether the exchange surface is ventilated by flow of water, air, or diffusion through pores. The shared feature is the resolution of T2 and T5; the structures are analogues.

**Eyes.** Vertebrate and cephalopod camera eyes are a classic convergence: similar optical arrangement, different retinal orientation (vertebrate photoreceptors face away from incoming light; cephalopod photoreceptors face toward it), and different developmental origins. The shared constraints are optical image formation and the resolution–coverage trade-off.

**Mechanical support.** Bone–tendon lever systems, hydrostatic skeletons (cephalopod arms, many invertebrate bodies, herbaceous plant turgor), and lignified wood are different solutions to T4. Plants achieve directed movement without antagonistic jointed muscles, through differential growth and turgor changes.

**Transport networks.** Blood vessels, xylem and phloem, and *Physarum* tubes are branching or reticulate networks that overcome diffusion limits. Their scaling properties differ, but all are outcomes of T2.

### 5.5 Phylogenetic Divergences and Lineage-Specific Elaborations

- **Vertebrates:** cephalization, a segmented axial skeleton, and high-speed locomotion favour fast centralized coordination combined with spinal local circuits. Fish elaborate hydrodynamic sensing (lateral line) and branchial exchange, and many retain substantial regenerative capacity.
- **Humans:** elaborations include bipedal balance, precision manipulation, and extensive cortical association areas. These are lineage specializations within the vertebrate divergence.
- **Cephalopods:** decentralized brachial control, muscular hydrostats, and a skin display system of chromatophores, iridophores, and leucophores under neural control. The elaboration lies in appendage autonomy and surface display.
- **Plants:** modular, indeterminate growth; repeated organs; tolerance of losing parts; and signalling without neurons. Elaboration lies in growth-based movement, developmental plasticity, and chemical defence and communication.
- **Colonies:** individuation shifts upward; the colony can be the unit that persists, reproduces, and regulates, while individual members are specialized (castes) or replaced. This adds a level above $d_0$ of the individual.
- ***Physarum*:** no fixed organ layout; adaptive networks; reversible fusion and fission of individuals.

Divergences are differences in *where* and *how deeply* the operator is applied, and in *which topology* realizes a split. They are data about the grammar, not exceptions to it.

### 5.6 Why a Flat Checklist Breaks

A flat checklist presupposes that every body instantiates the same top-level slots. It breaks in predictable ways:

1. **Category errors.** If the checklist's slots are drawn from one lineage, other lineages must be forced into them. A plant's growth-based movement does not correspond cleanly to an animal motor slot; its distributed signalling does not correspond cleanly to a centralized neural slot.
2. **False absence.** A lineage that resolves a closure through topology or material rather than a discrete organ appears to lack something, when it has resolved the closure differently.
3. **False presence.** Force-fitting guarantees that each slot receives some occupant, so the checklist cannot reveal genuine gaps.
4. **Level confusion.** A checklist mixes whole-organism closures, physical media, interfaces, and regulatory processes at one level, hiding the hierarchy that generates them.
5. **Individuation shifts.** Colonies and *Physarum* change what counts as the individual; a fixed list at one individuation level cannot represent this.

The multi-resolution grammar avoids these failures because it compares lineages at the level of closures and contracts, records topology and timescale explicitly, and allows each lineage to branch differently and to different depths.

---

## 6. Formal Readiness Criteria for Phase 2 (Without Doing Phase 2)

Phase 2 will later ask whether external systems realize nodes of the derived body. This section defines the rules that make such tests falsifiable. It names no external system.

### 6.1 Preconditions

Phase 2 may begin only when:

1. The relevant portion of the anatomical graph has been derived, with each node carrying a closed boundary contract (C1) and a stated generating constraint.
2. Each node under test has been assessed against C1–C5, with thresholds stated in advance.
3. The resolution (depth $d$), timescale band, and topology under test are declared before any external system is examined.

### 6.2 Contract-Matching Rules

**R1. Match by contract, not by name or topic.** An external system is a candidate for node $N$ only if it exchanges quantities of the kinds specified in $N$'s contract. Similarity of labels, descriptions, or intended use — is not evidence.

**R2. Timescale compatibility.** The system's operating timescale must fall within, or demonstrably cover, $N$'s timescale band. A system operating orders of magnitude outside the band does not satisfy the node, even if its outputs appear similar.

**R3. Bandwidth and precision compatibility.** The system must meet the interface bandwidth regime and the precision or noise floor of $N$'s contract, under stated conditions.

**R4. Loop participation.** If $N$'s contract includes participation in a closed loop (for example coupling to action or to reafference), the system must be shown to participate in that loop, not merely to produce outputs of the right type in isolation.

**R5. Seam compatibility.** The system must expose interfaces compatible with the seams of $N$: the quantities, directions, rates, and fault-propagation limits specified on $N$'s edges.

**R6. Non-substitutability.** If removing or degrading the system can be fully compensated by scaling an undifferentiated remainder under the same constraints, the system does not instantiate $N$ as a specialized unit (C2).

**R7. Resolution specificity.** A match is declared at a specific depth. Satisfying a coarse ancestor's contract does not imply satisfying its descendants. Satisfying a descendant does not imply satisfying the ancestor unless the sibling contracts and seams required for composition are also satisfied (C5).

**R8. No forced placement.** An external system that satisfies no node's contract remains unplaced. It is not assigned to the nearest or most similar node.

**R9. Multiple placement allowed.** A system may satisfy more than one node if it meets each contract; this is recorded as multiple placement, not resolved by choosing one.

**R10. Lineage neutrality.** A match does not require morphological resemblance to any biological realization. It requires meeting the contract generated by the constraint.

### 6.3 Negative Space as an Empirical Object

Under these rules, a node is *unoccupied relative to a declared set of external systems* when no system in that set satisfies R1–R7 for that node. Because placement cannot be forced (R8), and because matching is resolution-specific (R7), an unoccupied node is a statement about contracts that nothing in the set meets. It is not an artifact of how broad categories were drawn.

Negative space must be reported with:

- the node coordinate $(d, \tau, \text{topology})$ and its contract;
- the declared set of external systems examined;
- the rule(s) on which candidates failed;
- the thresholds used.

A coarse node may be occupied while many of its descendants are unoccupied. This is the expected form of negative space in a multi-resolution anatomy: partial occupation at depth, invisible to any flat categorization.

### 6.4 Falsification of the Framework Itself

The framework is falsifiable in Phase 2 in at least three ways:

1. If nodes derived by the grammar systematically fail C1–C5 when examined in biological bodies, the criteria or the operator are inadequate.
2. If contract matching cannot be applied reproducibly by independent assessors, the contracts are underspecified.
3. If external systems that meet all descendant contracts of a region nonetheless fail to compose as the grammar predicts, the composability principle must be revised.

### 6.5 What Phase 2 Must Not Do

- Introduce a fixed list of top-level categories to simplify mapping.
- Treat occupation of a coarse node as occupation of its descendants.
- Count unplaced systems as placed.
- Use similarity of description as a substitute for contract satisfaction.

---

## 7. Summary of the Derivation

1. Any agentic intelligent living system must satisfy six conditions: individuation through a selective boundary (P1), closed-loop coupling to its world (P2), finite materiality with geometric scaling (P3), viability across many timescales with anticipatory regulation (P4), tolerance of wear and local failure (P5), and adaptive differentiation (P6).
2. These conditions generate recurrent physical trade-offs — propagation versus extent, exchange surface versus volume, resolution versus coverage and latency, rigidity versus compliance, protection versus exchange, plasticity versus stability, and local autonomy versus global consistency.
3. When the gain from specialization exceeds seam and maintenance costs, a structure bifurcates into specialists joined by a seam. Applied recursively across spatial scale and timescale, this operator generates an open-ended, multi-resolution hierarchy whose number of units is an outcome, commonly reaching thousands to tens of thousands through depth, tiling, and repetition.
4. A region is an anatomical unit at any scale only if it has a closed boundary contract, is irreducibly non-substitutable, is demarcated by a low-capacity cut, contains faults locally, and composes across scales.
5. The resulting anatomy is a coordinate system over scale depth, timescale band, and spatial topology, illustrated by decomposition chains in vertebrate vision, fish lateral lines, plant vascular–stomatal–meristem architecture, cephalopod brachial control, and *Physarum* networks.
6. Comparative anatomy separates universal closures, convergent analogues, and lineage divergences, and shows why flat checklists distort plants, cephalopods, colonies, and acellular networks.
7. Phase 2 mapping, when undertaken, must match external systems to nodes by contract, timescale, bandwidth, loop participation, seams, and non-substitutability, at declared resolution, with no forced placement, so that negative space becomes empirical.

---

## Appendix A. Notation

| Symbol | Meaning |
|---|---|
| $S$ | a materially realized structure |
| $f_i(S)$ | performance of $S$ on objective $i$ |
| $\mathcal{B}$ | bifurcation operator |
| $S_a, S_b$ | specialists produced by a bifurcation |
| $\sigma_{ab}$ | interface seam between specialists |
| $G$ | specialization gain |
| $K(\sigma)$ | seam cost |
| $M$ | maintenance cost of additional structures |
| $L$ | characteristic spatial scale |
| $\tau$ | timescale |
| $v$ | signal propagation speed |
| $D$ | diffusion coefficient |
| $d$ | scale depth |
| $R$ | candidate anatomical region |
| $N$ | node of the anatomical graph |

## Appendix B. Conceptual Sources

The derivation draws on established ideas, cited here as conceptual grounding rather than as evidence for any empirical claim: Ashby on regulation and requisite variety; Conant and Ashby on regulators and models; Wiener on cybernetics and feedback; Simon on near-decomposability and hierarchy; Maturana and Varela on autopoiesis; Rosen on anticipatory systems; Aubin on viability theory; Bernard and Cannon on the stability of the internal milieu; Thompson and West, Brown, and Enquist on scaling; Krogh on capillary supply and diffusion; Grossberg on the stability–plasticity dilemma; and the comparative-anatomy distinction between homology and homoplasy associated with Owen and later systematists. Specific numerical values in worked examples are approximate and should be checked against primary literature before publication.
