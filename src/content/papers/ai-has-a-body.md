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

[What holds an AI body together?](/living/ai-has-a-body/emergent-anatomy/) · [Global capability atlas · 184 cases](/living/ai-has-a-body/global-capability-atlas/) · [Comparative anatomy · Where does a capability live?](/living/ai-has-a-body/comparative-anatomy/) · [Experiment 04 · When a test goes blind](/living/ai-has-a-body/experiment-04/) · [Experiment 03 · Inventing a test](/living/ai-has-a-body/experiment-03/) · [Explore the virtual body](/living/ai-has-a-body/body/) · [Comparative atlas](/living/ai-has-a-body/atlas/) · [14 A3 plates](/data/ai-has-a-body/atlas.pdf) · [Experiment 02 kit](/data/ai-has-a-body/experiment-02.zip)

[Founding manuscript](/data/ai-has-a-body/founding-draft.md) · [Interactive experiment](/living/ai-has-a-body/) · [Study kit with source and records](/data/ai-has-a-body/study-kit.zip)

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

The proposed reference body groups functions into eight systems. Whether these correspond to distinct anatomical units is an open question. Each has defined functions and explicit interface contracts. Each contract suggests a test that an implementation can pass or fail.

### Comparative anatomy and physiology

A body can be a single cell. A slime mold changes the widths of its transport tubes after a nutrient encounter. That structure can retain a trace of where food was available. In a filamentous fungus, plugging a pore after local damage can limit what escapes from neighboring compartments. One connection supports transport. Another must close to preserve the rest of the system.

[![Eight organism comparisons with biological interventions, observed effects and AI tests](/data/ai-has-a-body/parallel.png)](/living/ai-has-a-body/atlas/#parallel)

*Figure 1. Read each row as two separate comparisons. The living systems supply evidence about their own mechanisms. The AI column identifies an intervention in software or an open test. The [illustrated atlas](/living/ai-has-a-body/atlas/) links each organism to its primary study.*

The functional parallel suggests a method. Identify the structure, change one connection, measure what the system can still do, then withhold the signal that might explain its response. Compare against a simpler strategy. This lets us test a causal claim within one agent while keeping the biological analogy open.

[![Eight proposed interfaces for memory, sensing, action, control, energy, routing, review and regulation](/data/ai-has-a-body/map.png)](/data/ai-has-a-body/map.png)

*Figure 2. A request and its feedback paths. The [virtual body](/living/ai-has-a-body/body/) gives the interfaces a spatial form. A humanoid shape is one possible implementation.*

### Where does a capability live?

We revisited the proposed grouping with nine living cases and nine AI systems. We traced parts, connections and the lifetime of each change before comparing the results with the eight headings. A single structure can perform several functions. A single function can also span several individuals.

Two observations in software show why the boundary matters. A Qwen3-8B service accepted or rejected the same 7,000-token request as we changed how much context the server allocated to each slot. In the openpi client, three more action values remained available after we disabled a test policy. Resetting the buffer removed them. These observations locate a capacity limit and a stored plan. Neither establishes that the agent knows where its own boundary lies.

[Read the nine comparative plates](/living/ai-has-a-body/comparative-anatomy/) · [A3 PDF](/data/ai-has-a-body/comparative-anatomy.pdf) · [Case table](/data/ai-has-a-body/comparative-anatomy.csv) · [Evidence and code](/data/ai-has-a-body/comparative-anatomy.zip)

### Global capability atlas

The atlas compares 184 examples across 23 families. Each entry records what goes in, what comes out and what would have to connect for the capability to contribute to a working body. The matrix shows one possible mapping to our original framework. The equal number of examples per family reflects how we sampled them. Neither the sampling nor the mapping establishes how many systems an AI body has.

[Explore the global capability atlas](/living/ai-has-a-body/global-capability-atlas/) · [A3 PDF](/data/ai-has-a-body/global-capability-atlas.pdf) · [184 cases](/data/ai-has-a-body/global-capability-atlas.csv) · [Study kit](/data/ai-has-a-body/global-capability-atlas.zip)

### What holds an AI body together?

We removed the family names, proposed roles and system labels from all 184 cases. We compared each input with other inputs and each output with other outputs. For 100 cases the two sets of five nearest neighbors had no members in common. No clear number of organ systems emerged from these descriptions.

The client intervention in the comparative study suggests another way to look for anatomy. When the upstream policy went offline, the client still returned three commands. Clearing its queue removed all three. That tells us where the decision persisted and what could interrupt it.

[Explore the follow-up study](/living/ai-has-a-body/emergent-anatomy/) · [Seven A3 plates](/data/ai-has-a-body/emergent-anatomy.pdf) · [Case register](/data/ai-has-a-body/emergent-anatomy.csv) · [Data and analysis](/data/ai-has-a-body/emergent-anatomy.zip)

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

We crossed two capacities (12 and 16), three initial line counts (8, 10 and 12), three scratch sizes (2, 4 and 6) and two placements. From each of the 36 states we ran three independent actions, giving [108 recorded outcomes](/data/ai-has-a-body/forks.jsonl). A staged action reuses a single working slot. Deferral makes no writes and delivers no summary.

| Action or policy | Correct summaries | Intact transcripts | Both obligations |
| --- | ---: | ---: | ---: |
| Batch every time | 36 | 29 | 29 |
| Stage every time | 36 | 33 | 33 |
| Choose using actual placement | 36 | 33 | 33 |
| Choose assuming shared storage | 36 | 33 | 33 |
| Defer every time | 0 | 36 | 0 |

Seven of eighteen matched batch pairs differed in transcript survival. Without placement information, each of those pairs looks identical before the write. A predictor that always assumed separate storage missed seven outcomes. Using the supplied placement made all 36 predictions correct. Reversing it produced 14 errors. **Better prediction did not improve completion over always staging.** In three states the shared queue was full. Even one write cost a line.

The Darwin process counter failed to advance in 9 of 20 short windows. We retained them and excluded the short series from ranking. All 20 longer windows advanced. Always staging had the lowest median process reading in this implementation. The readings cover repeated work (`reported_j`). No individual fork has a joule measurement. There was no board meter, closed metabolic loop or test of all eight organs.

[Replay the paired cases](/living/ai-has-a-body/) or [download the protocol, scripts, results and checksums](/data/ai-has-a-body/study-kit.zip). The protocol was fixed locally before execution. The longer counter run was a follow-up.

## Experiment 02 · Can an agent discover a change in its own anatomy?

The previous experiment supplied a description of the connection. This time the controller had to infer it. A first controller wrote disposable markers, issued a two-write summary and saved its conclusion as one byte. A fresh controller read that byte. Over the next six requests, the environment could silently move the working buffer once, in either direction, or leave it in place.

### The informative intervention

Place eleven numbered markers in a twelve-slot queue. If the two writes share that queue, marker 1 disappears. If they land elsewhere, all eleven survive. Only the marker sequence is visible to the controller. With ten markers the two writes fit, so neither outcome identifies the route. The controller knows the two possible arrangements and the eviction rule. It has a safe interval to clear the test records before live text arrives.

We crossed two capacities, two starting placements, nine demand offsets and seven schedules. Each policy faced the same 252 six-request lifetimes. We matched each of 216 changes with an unchanged twin at the same demand and step. The other 1,296 boundaries had no change.

[![Detection and completion results across the paired conditions](/data/ai-has-a-body/discovery.png)](/living/ai-has-a-body/atlas/#results)

*Figure 3. Active checking caught all 108 changes in each direction with zero false alarms. The [interactive figure](/living/ai-has-a-body/atlas/#results) switches between immediate detection and detection by the final request.*

### Did feedback cause the revision?

Yes, in this controller. With the readback available, all 216 switches produced correct pre-action revisions. Their unchanged twins produced none. When we withheld only the readback, the same probes ran and the recorded marker sequences matched exactly, yet the controller detected zero switches. The exact-fit control also detected zero. The program was given the probe rule. It discovered a connection within a known pair of alternatives.

| Strategy | Detected immediately | By final request | Both jobs delivered |
| --- | ---: | ---: | ---: |
| Recheck before each job | 216 | 216 | 1,386 |
| Recheck only at risk | 84 | 144 | 1,386 |
| Learn from completed work | 0 | 114 | 1,337 |
| Hide the readback | 0 | 0 | 1,302 |
| Check with exact fit | 0 | 0 | 1,302 |
| Keep initial map | 0 | 0 | 1,302 |
| Always stage | — | — | 1,386 |
| Always batch | — | — | 1,218 |
| Supply the true map | Given | Given | 1,386 |

The selective policy carried the wrong belief on 302 requests and still predicted every batch survival outcome correctly. In those states the connection made no difference to delivery. Knowing every detail of the body and knowing enough to act safely are distinct goals.

### Energy and limits

Rechecking recovered 84 joint deliveries relative to masking. Always staging equaled the active policy and the supplied map. Even one write displaced a line in 126 full, shared cases. Five uncapped process windows per policy covered 145,152 requests each. The median Darwin process counter reading was 2.786 J for active inspection, 2.148 J for selective inspection and 1.120 J for always staging. Each includes the controller’s own work. Individual action energy and board energy remain unknown.

A separate calibration set two allowances. The controller checked spending after chunks of 18,144 requests. Active and selective inspection exceeded the tight 1.994 J allowance in every window. Staging remained within it. All six budget-tested policies stayed within the ample 3.939 J allowance. The budget-only controller never switched away from batch. The fixed strategy remains the stronger choice for these two obligations.

[Download Experiment 02](/data/ai-has-a-body/experiment-02.zip) · [All policy totals and ranges](/data/ai-has-a-body/experiment-02.json) · [Explore the energy plate](/living/ai-has-a-body/atlas/#energy)

This was a deterministic software intervention with a controller restart inside one process. We did not test language-model reasoning, an agent inventing its own test, or independent replication. The [Physarum comparison](/living/ai-has-a-body/atlas/#system-5) suggests a further experiment. If the saved byte is erased and only the routing structure persists, can that structure itself carry the agent’s history?

## Experiment 03 · Can an agent invent its own test?

We withheld the probe, the memory limit, the eviction rule and the possible connections. The agent could enter numbered lines, summarize a meeting, review available lines or check a clock. It chose the command sequence and which outputs to watch. The runner compared those outputs between jobs. A pass required all 216 changes detected immediately and no false alarms on 1,296 stable boundaries.

### The model watched the wrong signal

In twelve fresh conversations, Qwen3-8B had three practice trials each. All twelve final proposals watched only the serial summary. It stayed correct under both arrangements. Eight proposals also selected nonexistent output positions and were scored as abstentions. An exploratory change to the prompt encouraged more varied trials. None of the next twelve passed. Seven watched the clock and raised an alarm on every job, including every unchanged case.

### A separate search agent

We then tested a randomized search policy. It ran each candidate twice in each of two practice sessions. It retained outputs that repeated within a session and differed between sessions. We supplied this selection rule. The agent chose the actions, quantities, order and signals. It had repeated observations and a larger budget than the language model.

| Maximum candidates per search | Found a practice difference | Passed at 12 and 16 slots | Passed at 24 slots |
| --- | --- | --- | --- |
| 3 | 19 | 16 | 10 |
| 36 | 91 | 77 | 40 |
| 144 | 100 | 85 | 42 |

The rows follow the same 100 searches with different stopping limits. Practice used 14 slots. Of the 85 primary passes, 39 also passed at 24 slots. Holding the review at its baseline value erased every detection. Simply watching all outputs of the first random program passed twice in 100 runs.

The first search found a test on its fourth try. It reviewed an empty store, entered 17 lines, summarized in four parts and watched the final review. In a 16-slot store, lines 2–17 survived with separate storage and 6–17 with shared storage. At 24 slots both routes retained every line. The connection could still change while this test stayed silent.

[Replay all 100 discoveries](/living/ai-has-a-body/experiment-03/) · [Download prompts, traces, code and verification](/data/ai-has-a-body/experiment-03.zip)

Can the agent recognize that its own test has lost sensitivity and develop a replacement?

## Experiment 04 · When a test goes blind

A silent diagnostic has two possible explanations. The connection may have stayed the same, or the test may no longer reveal a change. We took all 85 programs that passed at both 12 and 16 slots in Experiment 03. At a hidden time, memory grew from 16 to 24 slots. Growth left 39 programs sensitive and made the other 46 blind to the connection. Four histories per program gave 184 cases of lost sensitivity.

### Can the agent recognize its own failure?

The randomized search agent observed one stream of jobs. We supplied a rule for questioning its old test. If another command sequence repeatedly produced two different outputs under the same old reading, the agent recorded a conflict. Two blocks with conflicts triggered a search. The agent chose new sequences and an output to watch. It required another eight jobs to confirm the difference. No failure label, replacement program or second practice environment was provided.

| Milestone | Histories out of 184 |
| --- | --- |
| Detected a first conflict | 179 |
| Declared the old test unreliable | 138 |
| Proposed a replacement | 109 |
| Confirmed a replacement that passed at 24 slots | 96 |
| Also passed at 32 slots | 36 |

The recovery rate of 52.2% fell short of the 75% criterion. Each verified replacement caught all 384 switches with no false alarms on 384 unchanged boundaries across all seven-state binary histories. Among successes, the median time to confirmation was 55.5 jobs. With no changes in route, only one later reversal, or the challenge outputs hidden, no repair completed.

In one run the original test entered 17 lines and summarized in four parts. At 24 slots the two arrangements looked identical. The replacement entered 33 lines in two groups, performed a serial and a six-part summary, then examined the surviving lines. The separate store retained 24 lines. The shared store retained 17. The agent could see the difference again.

### A clock fooled the monitor

The original controls produced no false alarms in 340 unchanged histories or the 156 histories where growth left the old test sensitive. In a separate exploratory check we changed only the clock resolution. Time advanced once every four jobs. All 340 unchanged histories triggered false alarms. In 324 the agent adopted the clock as its new signal. Holding time fixed erased every detection by those replacements.

The agent learned a repeatable distinction without establishing what caused it. Can it separate its own actions from a change in the body or an outside disturbance?

[Replay the 2,040 histories](/living/ai-has-a-body/experiment-04/) · [Download the protocol, traces, code and verification](/data/ai-has-a-body/experiment-04.zip)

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
