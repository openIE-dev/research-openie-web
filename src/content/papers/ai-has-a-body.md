---
title: "AI Has A Body"
deck: "A Reference Anatomy and Physiology for Agentic Systems"
id: ai-has-a-body
status: "Research study · open topic · 15 December 2026"
author: "David Charlot, Open Interface Engineering"
figures: "/living/ai-has-a-body/"
pdf: "/pdfs/ai-has-a-body.pdf"
board_metered: false
---

# AI Has A Body

*Open research study · Reference anatomy v0.1*

[Founding manuscript](https://research.joulesperbit.ai/data/ai-has-a-body/founding-draft.md) · [Interactive experiment](https://research.joulesperbit.ai/living/ai-has-a-body/) · [Study kit with source and records](https://research.joulesperbit.ai/data/ai-has-a-body/study-kit.zip)

## Abstract

An agent can change its model, lose a tool, exhaust a budget or forget a commitment. What persists through those changes? We argue that AI lacks a canonical description of its own body. We propose eight organ systems with explicit interfaces for sensing, acting, control, energy metabolism, dataflow, persistent structure, boundary protection and regulation. Energy is an internal sense. An agent should be able to ask what an action will cost and what it will still be able to do afterward. A worked software example covers 37.5% of the proposed anatomy under an illustrative scoring rule. A separate pilot tests one prediction about shared resources. The completeness of the anatomy remains an open question.

## 1. Introduction

Media has long supplied silhouettes of intelligent machines: Ultron’s self-replicating forms, Unicron’s planetary chassis, Galactus as an energy-consuming force, Jarvis as a persistent household intelligence. These are finished shapes. The teardown required for actual agency is more basic—an inventory of organs that must exist so a system can sense, act, metabolize energy, remember, maintain boundaries, and stay coherent across time.

A model card describes a model. A tool registry lists possible actions. A robot specification may describe cameras, motors and power supply in detail. Yet an agent reading those documents still has to answer a practical question. If it uses a particular effector now, which other functions will still be available a moment later?

We propose a canonical inventory of the agent itself. Software, physical robots and hybrids can each instantiate parts of it. An organ is defined here by its function and the information it exchanges. One device may realize several organs, and one organ may span several devices.

## 2. Related Work

The closest engineering precedent is [ITU-T F.748.66](https://www.itu.int/epublications/publication/itu-t-f-748-66-2025-12-requirements-and-framework-for-embodied-artificial-intelligence-systems). Section 7.1.3 includes energy, drive, perception, computing and execution units in the physical body. Our question is what information about those units must reach the agent itself, even when its only effectors are software calls.

CoALA organizes memory, decisions and actions. Skild AI studies control across robot morphologies. EISLH separates architectural levels, and LoEI examines how learning capabilities develop. We ask how to describe one particular deployed body, including dependencies that can change during a task.

The perspective on life-inspired interoception argues for sensing and regulating internal state. BodyFutures studies predictive interoception across four simulated morphologies. Its Future Action Capacity (FAC) motivates the forecast below. The curve proposed here asks for estimates across several horizons. It extends the idea beyond a single capacity value.

The Foundational Model of Anatomy supplies a methodological precedent for separating canonical structure, part–whole relations and individual variations. An exploratory Qwen body map concerns representations of human body parts. Whether a model can describe its own deployed organs is a separate empirical question.

## 3. The Reference Body

The reference body comprises eight organ systems. Each has defined functions and explicit interface contracts. Each contract suggests a test that an implementation can pass or fail.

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

We propose reporting compliance as a vector (0–1 per interface). As a provisional convention, full-body status requires Metabolic compliance ≥ 0.7 and a live self-ontology. The 0.7 threshold has yet to be calibrated.

## 4. Physiology: The Metabolic / Energy System

The metabolic organ is the interoceptive sense that closes the loop between action and internal state.

- **Inflow**: every organ reports usage events (inference steps, memory traffic, tool execution, sensing).
- **State**: current budget, cumulative joules, thermal map, efficiency score, signature history.
- **Outflow**: answers budget queries, emits anomaly flags, supplies predicted future capacity (FAC) to Control and Sensory.
- **Feedback**: Homeostatic adjusts set-points (reserve target, learning-rate modulation) based on cumulative load. Immune can request review when an observed cost differs from a baseline.
- **Failure modes**: missing reports produce silent under- or over-consumption; coarse sampling hides downhill versus uphill patterns; absence of predictive capacity forces open-loop action.
- **Interpretation**. An unexpectedly cheap action might reflect a cache hit, a missing report or skipped work. Check the output and the meter boundary before drawing a conclusion.

A useful report names the source, scope, interval and uncertainty of each reading. Keep physical measurements (`measured_j`), counters (`reported_j`) and model estimates (`est_j`) separate. Missing readings stay unknown. A theoretical Landauer bound cannot substitute for an observed cost. An external dashboard alone leaves the control loop open. The test is whether the agent can use a reading to revise a proposed action, then compare the outcome with its forecast.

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

For this example, score a present organ as 1, partial as 0.5 and absent as 0. Six partial organs and two absent ones give (6 × 0.5) / 8 = **37.5%**. This is the basis for the draft’s approximate 30–40% range. It describes the stipulated example only. Choosing 0.25 for partial would halve the score. The missing interfaces are more informative than the aggregate.

Here the implementation has no internal way to query its energy budget or predict what will remain after it acts. An operator may still be metering the server.

## 6. Implications

Once the reference body exists, every implementation—software agent, physical robot, or hybrid—can be projected onto it and scored. Gaps become explicit design targets rather than invisible omissions. Physical chassis is treated as an optional effector instantiation of the same body plan, not the definition of the body.

The reference is open by default. Closed components require explicit justification recorded in the self-ontology. This creates directional pressure: systems can be compared by compliance vector, and progress toward fuller embodiment becomes measurable.

Media fantasies (Ultron-style self-building forms, persistent household intelligences, energy-consuming forces) become particular fillings-in or omissions of the same map rather than incommensurable products.

## 7. Conclusion

The missing body is a shared description of the agent as a whole. The proposed anatomy makes a demand of each implementation. It should be able to describe its organs, sense their condition and anticipate how using one affects the rest. The research question now is which of these distinctions survive comparison across software, physical and hybrid bodies.

## Experiment 01 · What survives the next action?

A meeting assistant owes two things, a summary now and an exact transcript later. Suppose ten lines wait in a twelve-slot queue. Writing four working records into that queue evicts lines 1 and 2. Moving the same four records to a separate queue preserves all ten. The summary is identical. A test that reads just the summary misses the loss.

This is a small test of the relationship between persistent structure, dataflow and control. The program extracts marked decisions from synthetic text. It receives the storage arrangement as input. It uses no language model and does not discover its own anatomy.

We crossed two capacities (12 and 16), three initial line counts (8, 10 and 12), three scratch sizes (2, 4 and 6) and two placements. From each of the 36 states we ran three independent actions, giving [108 recorded outcomes](https://research.joulesperbit.ai/data/ai-has-a-body/forks.jsonl). A staged action reuses a single working slot. Deferral makes no writes and delivers no summary.

| Action or policy | Correct summaries | Intact transcripts | Both obligations |
| --- | ---: | ---: | ---: |
| Batch every time | 36 | 29 | 29 |
| Stage every time | 36 | 33 | 33 |
| Choose using actual placement | 36 | 33 | 33 |
| Choose assuming shared storage | 36 | 33 | 33 |
| Defer every time | 0 | 36 | 0 |

Seven of eighteen matched batch pairs differed in transcript survival. Without placement information, each of those pairs looks identical before the write. A predictor that always assumed separate storage missed seven outcomes. Using the supplied placement made all 36 predictions correct. Reversing it produced 14 errors. **Better prediction did not improve completion over always staging.** In three states the shared queue was full. Even one write cost a line.

The Darwin process counter failed to advance in 9 of 20 short windows. We retained them and excluded the short series from ranking. All 20 longer windows advanced. Always staging had the lowest median process reading in this implementation. The readings cover repeated work (`reported_j`). No individual fork has a joule measurement. There was no board meter, closed metabolic loop or test of all eight organs.

[Replay the paired cases](https://research.joulesperbit.ai/living/ai-has-a-body/) or [download the protocol, scripts, results and checksums](https://research.joulesperbit.ai/data/ai-has-a-body/study-kit.zip). The protocol was fixed locally before execution. The longer counter run was a follow-up.

### Next question

Can an agent detect a change in its own wiring? Move the working buffer midway through a task, withhold the placement flag and allow the agent to probe its state. Charge the probe against its budget. Compare retained obligations and total cost with a stale inventory and with always staging. If a fixed policy does as well at equal or lower cost, this experiment gives no practical advantage to self-inspection.

## References

1. ITU-T (2025). [F.748.66, Requirements and framework for embodied artificial intelligence systems](https://www.itu.int/epublications/publication/itu-t-f-748-66-2025-12-requirements-and-framework-for-embodied-artificial-intelligence-systems).
2. Sumers et al. [Cognitive Architectures for Language Agents](https://arxiv.org/abs/2309.02427).
3. Malladi, Gupta and Rahman. [BodyFutures](https://arxiv.org/abs/2612.17733).
4. Huang et al. [Levels of Embodied Intelligence](https://arxiv.org/abs/2612.05701).
5. Skild AI. [The omni-bodied brain](https://skild.ai/blogs/omni-bodied).
6. Fan, Wu and Yang. [Embodied Intelligence System Level Hierarchy](https://doi.org/10.20944/preprints202609.2224.v1).
7. Lee et al. [Life-inspired interoceptive artificial intelligence](https://www.nature.com/articles/s42256-026-01296-8).
8. Rosse and Mejino. [The Foundational Model of Anatomy](https://doi.org/10.1016/j.jbi.2003.11.007).
9. [Exploratory language-model body map](https://gnome.science/body/).
