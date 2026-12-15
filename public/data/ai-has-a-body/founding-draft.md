# AI Has A Body

**A Reference Anatomy and Physiology for Agentic Systems**

*Draft research study article*

## Abstract

Current AI systems are amorphous. They possess no persistent body—only temporary assemblages of a foundation model, a context window, and whatever tools or sensors happen to be wired in for a given deployment. This paper argues that the absence of a canonical body is the central missing structure in the agentic landscape. We introduce a reference anatomy for the AI agent itself: a set of organ systems (Sensory, Motor, Control, Metabolic/Energy, Circulatory, Skeletal, Immune, Homeostatic) with explicit, measurable interface contracts. Energy metabolism is treated as a first-class interoceptive organ rather than optional telemetry. Implementations become measurable views or partial instantiations of this body. We map a typical contemporary LLM + tool-calling agent onto the reference, quantify the gaps (approximately 30–40 % surface coverage, with Metabolic entirely absent), and outline the physiology of energy observability. The result is a convergent reference against which embodied systems can be designed, evaluated, and evolved.

## 1. Introduction

Media has long supplied silhouettes of intelligent machines: Ultron’s self-replicating forms, Unicron’s planetary chassis, Galactus as an energy-consuming force, Jarvis as a persistent household intelligence. These are finished shapes. The teardown required for actual agency is more basic—an inventory of organs that must exist so a system can sense, act, metabolize energy, remember, maintain boundaries, and stay coherent across time.

No such inventory exists for AI. A model card describes the brain. An agent framework lists the tools it can call. A robotics paper specifies cameras and motors. None enumerates the complete surface an agentic system must possess so that the brain, the senses, the actuators, the energy accounting, and the persistent structure can close loops with one another. Every current implementation is therefore a partial costume. There is no canonical form against which deviation can be measured, and consequently no directional pressure for the field to converge.

This paper defines that form. The reference body is not a physical robot chassis and not a particular software stack. It is the canonical anatomy of the agentic organism itself. Physical embodiment, pure software agency, and hybrid systems are different instantiations or omissions of the same body plan.

## 2. Related Work

Existing frameworks address pieces of the problem but none supply the full agent-body surface.

- ITU-T Recommendation F.748.66 (December 2025) defines embodied artificial intelligence as a three-layer system (foundation model, computing platform, physical body) with functional layers for perception, decision-making, execution, interaction, and learning. It is a requirements document oriented toward physical robots; the abstract agent body is not the primary object.
- Skild AI’s “omni-bodied” brain explicitly abstracts the body away: one foundation model controls any robot morphology. The body is treated as interchangeable hardware rather than a structured organism.
- The Embodied Intelligence System Level Hierarchy (EISLH) and related instruction-set work propose hierarchical decoupling analogous to computer architecture. Energy and interoception remain peripheral.
- Cognitive Architectures for Language Agents (CoALA; Sumers et al., arXiv:2309.02427) organizes memory types, action spaces, and decision cycles for LLM-based agents. It is a useful modularization of the “brain” side but does not address the body.
- Levels of Embodied Intelligence (LoEI; arXiv:2612.05701) describe how deployed systems retain and improve capabilities over time. They focus on learning autonomy rather than anatomical structure.
- BodyFutures (Malladi et al., arXiv:2612.17733) introduces predictive interoception and Future Action Capacity (FAC) for robots that degrade under their own actions. This is the closest existing treatment of internal state prediction and is incorporated into the Metabolic organ below.
- Life-inspired interoceptive AI (Nature Machine Intelligence, 2026) argues that monitoring and regulating internal states is required for autonomous adaptive agents.
- Foundational Model of Anatomy (FMA) principles—canonical structure, part-of relations, species-level generality—are used as a methodological analog. The reference body is canonical, not any particular instantiation.
- Empirical work has shown that language models already possess latent body maps (somatotopic organization in Qwen activations), suggesting the brain side already contains body concepts; the missing piece is the explicit, shared, measurable body plan.

No prior work supplies a self-describing, energy-first anatomy of the agent itself against which implementations can be scored.

## 3. The Reference Body

The reference body comprises eight organ systems. Each has defined functions and explicit interface contracts. Compliance is measurable.

### 3.1 Organ Systems

1. **Sensory System (Afferent + Interoceptive)**  
   External inlets (vision, audio, tool-result streams, environment probes) and interoception (energy/power/thermal meters, latency, resource state, proprioception of own capabilities).

2. **Motor System (Efferent)**  
   Effectors (tool calls, API invocations, speech, physical actuators) plus the capability resolver that maps intent to available effectors with energy-cost estimates.

3. **Control / Nervous System**  
   Orchestration, instruction hierarchy, closed feedback loops that keep the organs coherent.

4. **Metabolic / Energy System**  
   First-class interoceptive organ. Explicit accounting of joules, Landauer bounds, memory-traffic energy; observability of patterns; predictive future capacity.

5. **Circulatory / Dataflow System**  
   Context, embeddings, inter-organ message passing. Transport costs are tracked by the Metabolic system.

6. **Skeletal / Persistent Structure**  
   Immutable kernel, capability registry, long-term memory, and the self-ontology of the body’s own organs. Survives across contexts.

7. **Immune / Boundary System**  
   Verification, sandboxes, capability limits, energy-signature anomaly detection. Can veto or quarantine.

8. **Homeostatic / Endocrine System**  
   Longer-timescale regulation of resource allocation, adaptation rates, and set-points.

### 3.2 Interface Contracts (v0.1)

**Sensory → Control**  
`observe() → {external_streams, interoceptive_state, anomaly_flags, timestamp, energy_cost_of_observation}`  
Interoceptive state includes current power, cumulative joules, thermal, latency map, capability proprioception, and uncertainty.  
`set_attention(focus_regions)` biases sensing.

**Control → Motor**  
`propose_action(intent, energy_budget)`  
`resolve(intent) → {available_effectors, predicted_energy_cost, success_probability, constraints}`  
`execute(selected, params) → {result, actual_energy_used, status, residual_capacity}`

**Metabolic ↔ All (required)**  
Every organ calls `report_energy_event(event_type, joules, context)`.  
Metabolic exposes `query_budget()`, `get_signature(time_window)`, and `predict_future_capacity(action_sequence, horizon) → FAC_curve`.  
Control and Immune subscribe to anomaly thresholds.

**Skeletal / Self-Ontology**  
`describe_body() → {organ_inventory, compliance_vector, developmental_history, capability_registry}`  
`register_organ(spec)` under Immune/Control approval. The body is always self-describing.

**Immune**  
`review_action(proposal) → {allow, deny, quarantine, reason}`  
High-risk actions require consultation before Motor execution. Reasons may include energy-signature anomaly.

**Circulatory**  
`send(to_organ, payload, priority)` with energy-cost estimate attached. Context window is a named buffer with exposed size and eviction policy.

**Homeostatic**  
`set_regulation(target_system, parameter, value)` for longer-timescale set-points. Receives cumulative load from Metabolic.

Compliance is reported as a vector (0–1 per interface). Full-body status requires Metabolic compliance ≥ 0.7 and a live self-ontology.

## 4. Physiology: The Metabolic / Energy System

The metabolic organ is the interoceptive sense that closes the loop between action and internal state.

- **Inflow**: every organ reports usage events (inference steps, memory traffic, tool execution, sensing).
- **State**: current budget, cumulative joules, thermal map, efficiency score, signature history.
- **Outflow**: answers budget queries, emits anomaly flags, supplies predicted future capacity (FAC) to Control and Sensory.
- **Feedback**: Homeostatic adjusts set-points (reserve target, learning-rate modulation) based on cumulative load. Immune uses signature deviations—especially under-consumption relative to an expected baseline—as veto signals.
- **Failure modes**: missing reports produce silent under- or over-consumption; coarse sampling hides downhill versus uphill patterns; absence of predictive capacity forces open-loop action.
- **Outcomes enabled by observability**: detection of masquerade exploits (claiming work while drawing less energy than baseline), energy-aware scheduling, thermodynamic governance, and measurable progress toward lower-energy agency. Without the organ these outcomes remain invisible.

Energy observability is not metering for its own sake. It is the sensory channel that makes internal regulation and external action coherent.

## 5. Worked Example: Typical LLM + Tool-Calling Agent

| Organ              | Present? | What exists                          | What is missing                                      |
|--------------------|----------|--------------------------------------|------------------------------------------------------|
| Sensory            | Partial  | External text/tool results           | Interoceptive state, energy cost of observation, anomaly flags |
| Motor              | Partial  | Tool calls                           | Energy budget on intent, predicted vs actual, residual capacity |
| Control            | Partial  | Prompt-driven orchestration          | Typed contracts, systematic Metabolic queries        |
| Metabolic          | Absent   | —                                    | All energy reporting, budget, signature, FAC         |
| Circulatory        | Partial  | Context window                       | Energy cost on payloads, organ addressing            |
| Skeletal           | Partial  | Ad-hoc tool definitions in prompt    | `describe_body()`, compliance vector, developmental history |
| Immune             | Partial  | Occasional sandbox                   | Energy-signature review, systematic veto             |
| Homeostatic        | Absent   | —                                    | Set-point regulation                                 |

Coverage is approximately 30–40 % of the surface, concentrated in Control, Motor, and Circulatory. The largest missing organ is Metabolic/Interoceptive. Agency is a costume rather than an organism: the system cannot regulate on energy, predict future capacity, or detect under-consumption masquerades.

## 6. Implications

Once the reference body exists, every implementation—software agent, physical robot, or hybrid—can be projected onto it and scored. Gaps become explicit design targets rather than invisible omissions. Physical chassis is treated as an optional effector instantiation of the same body plan, not the definition of the body.

The reference is open by default. Closed components require explicit justification recorded in the self-ontology. This creates directional pressure: systems can be compared by compliance vector, and progress toward fuller embodiment becomes measurable.

Media fantasies (Ultron-style self-building forms, persistent household intelligences, energy-consuming forces) become particular fillings-in or omissions of the same map rather than incommensurable products.

## 7. Conclusion

AI currently has no body. The framing used by model cards, agent frameworks, and robotics papers never captures the full surface an agentic system requires. The reference anatomy defined here—eight organ systems with explicit energy-first interface contracts—supplies that surface. Implementations become measurable views of a canonical organism. With the body named, better embodied systems can be designed against it rather than assembled from whatever parts are available.

## References

1. ITU-T Recommendation F.748.66 (12/2025). Requirements and framework for embodied artificial intelligence systems.
2. Sumers, T. R., Yao, S., Narasimhan, K., & Griffiths, T. L. (2023). Cognitive Architectures for Language Agents. arXiv:2309.02427.
3. Malladi, R., Gupta, R. K., & Rahman, T. (2026). BodyFutures: Predictive Interoception for Preserving Future Action Capacity Under Self-Induced Degradation. arXiv:2612.17733.
4. Huang, S. et al. (2026). Levels of Embodied Intelligence: A Vision and Roadmap toward Self-Evolving Robots. arXiv:2612.05701.
5. Skild AI public technical descriptions and announcements (2026) on the omni-bodied robotics foundation model.
6. Nature Machine Intelligence (2026). Life-inspired interoceptive artificial intelligence for autonomous and adaptive agents.
7. Foundational Model of Anatomy (FMA) — principles of canonical anatomical structure (Rosse & Mejino, 2003, and subsequent work).
8. Empirical studies of body representations in language models (Qwen body-map / somatotopic organization results, 2025–2026).

---

*Draft compiled from collaborative development of the reference AI body. Sources listed are those used in the construction of the argument and organ systems. Further formalization of interface schemas and compliance scoring is planned.*
