---
title: "AI Has A Body"
deck: "Building a reference body to measure what each AI release contributes"
id: ai-has-a-body
status: "Research study · reference body 0.2 · 16 December 2026"
author: "David Charlot, Open Interface Engineering"
figures: "/ai-constellation/"
pdf: "/pdfs/ai-has-a-body.pdf"
board_metered: false
---

# AI Has A Body

*Reference body 0.2 · First published 15 December 2026 · Updated 16 December 2026*

[Explore AI Constellation](/ai-constellation/) · [Build a body for a task](/ai-constellation/#plan) · [Compare releases](/ai-constellation/#compare) · [Download this revision and its evidence](/data/ai-has-a-body/reference-body.zip)

## Abstract

What part of an intelligent system does a new AI release improve? We are building a common reference body so that a voice, a movement policy, a memory service and an energy meter can be evaluated against the same user goal. Anatomy describes the parts and their connections. Physiology describes what passes through them over time, including how the consequences of an action reach the system again. We specify a task, assemble a path, replace a part and measure what changes for the whole.

The first register contains 184 capabilities and 185 possible uses. Four connections operated together in a virtual camera. Another 22 produced a downstream response in separate interface exercises. When we substituted three detectors, all six detector and queue combinations reached the 20-pixel target in all 54 scenarios. Clearing commands left over from the previous goal removed 108 wrong-way moves per detector. A tighter endpoint changed which configurations met the goal. These results describe one assembly. The scope and structure of a general reference body remain open.

## 1. What does a release change?

Imagine asking a robot to put a cup on a shelf. Halfway there you change your mind. It says “I’ll leave it here” and keeps reaching. Its voice may have understood you. Its next four movements may already be waiting in a different component. To find out what to improve, we need to locate the last point where the new instruction can still alter the movement.

A general model can participate in several functions. A single function can require several models, services, sensors and physical structures. A speech generator can improve intelligibility while the listener still hears an obsolete commitment. A vision-language-action model can produce a better trajectory while the actuator executes an earlier plan. A shared reference lets a builder trace both releases through the same task.

We seek the broadest defensible account of what an AI body could do. A particular body only needs the abilities its purpose calls for. The common unit is a **change to a specified assembly with a measurable consequence**. This gives an end user a way to ask which missing observation, new component or changed connection would serve their goal.

## 2. Related work

The closest engineering precedent is [ITU-T F.748.66](https://www.itu.int/epublications/publication/itu-t-f-748-66-2025-12-requirements-and-framework-for-embodied-artificial-intelligence-systems). Section 7.1.3 includes energy, drive, perception, computing and execution units in the physical body. Our question is what information about those units must reach the agent itself, even when its only effectors are software calls.

CoALA organizes memory, decisions and actions. Skild AI studies control across robot morphologies. EISLH separates architectural levels, and LoEI examines how learning capabilities develop. We ask how to describe one particular deployed body, including dependencies that can change during a task.

The perspective on life-inspired interoception argues for sensing and regulating internal state. BodyFutures studies predictive interoception across four simulated morphologies. Its Future Action Capacity (FAC) motivates the forecast below. The curve proposed here asks for estimates across several horizons. It extends the idea beyond a single capacity value.

The Foundational Model of Anatomy supplies a methodological precedent for separating canonical structure, part–whole relations and individual variations. An exploratory Qwen body map concerns representations of human body parts. Whether a model can describe its own deployed organs is a separate empirical question.

[Chatbot Arena](https://arxiv.org/abs/2403.04132) measures preferences between responses. A preference can serve as a local measure for a voice or dialogue component. Measuring the consequence for a downstream action requires naming the recipient, the timing and the rest of the assembly.

## 3. Constructing the reference from first principles

Choose the outcome, the environment, the time horizon and the resource limits before naming any organs. Then work backwards from the observable outcome. What action could produce it? What information would change that action? What structure carries that information, and how does the system discover whether it succeeded?

### Three levels of description

1. **Physical possibility.** For a specified boundary, define an outer set of outcomes consistent with the stated physical and informational constraints. For instance, an observation arriving after an irreversible action cannot alter that action. Many bounds are still unknown.
2. **Joint feasibility.** Specify implementations that operate together with compatible units, timing, authority and resources. Two components that work separately may both require exclusive use of the same memory.
3. **An individual body.** Freeze versions, weights, adapters, hardware, queue policy and initial conditions. Record what this instance did, with the environment and measurement boundary attached.

For a common task and horizon we expect observed outcomes to lie inside the feasible set, which lies inside the physical outer bound. An apparent violation calls for checking the model, instrumentation or boundary. A catalog of releases alone cannot establish either frontier.

### Anatomy is a graph with a boundary

Write the body at time t as B(t) = (V, E, x, R). V contains independently identifiable parts, E contains directed connections and joins, x records internal state and R records available resources. A part can be a learned model, a queue, an energy source or a physical surface. A shared service can be inside the operating boundary and outside the ownership boundary. Record both.

Every connection needs a producer, recipient, signal type, units, reference frame, validity interval, permission, cost boundary and response to missing or stale data. Adapters are parts too. If the path from an object box to a command requires a selector that knows which object the speaker meant, include that selector.

### Physiology is the trajectory

Let x(t+1) = F(x(t), o(t), u(t), d(t)) where o is an observation, u a released action and d a disturbance. The action also changes the environment from which the next observation is drawn. Record observation time, decision time, release time and measured effect separately. A plan can persist after its producer has stopped. A slow feedback path can improve the next decision while arriving too late to change the current one.

Define future capacity over horizon h as the set of tasks that can still be completed within their deadlines and budgets after a chosen action. Two equally successful actions today can leave different sets tomorrow. A measurement of one obligation, such as transcript survival, samples this set.

### Independent constraints on the same body

| Principle | Quantity to record | Intervention or limit |
| --- | --- | --- |
| Information theory | Conditional mutual information I(X, Y given Z) = H(X given Z) − H(X given Y, Z), in bits with base-two logs | Estimate how much a signal Y reduces uncertainty about a task variable X given context Z. Hold out examples and mask Y. Measure task success separately. |
| Physics and thermodynamics | Energy in joules E = ∫ P(t) dt over a named boundary | Include sensing, transport, computation, actuation, idle time and recovery. Check peak power and temperature as well as total energy. |
| Feedback control | Error over time, delay, settling time, overshoot | Introduce a known displacement and withhold one feedback path. Check whether error returns within tolerance. |
| Earth science | Change in stored water = total inflows − total outflows over a catchment and interval | Match precipitation, runoff, drainage, withdrawals and evapotranspiration in common units. Test a scheduling policy under a dry interval. |
| Game theory | For participant i, largest payoff from changing only its policy minus current payoff | Specify available strategies and payoffs. Hold other policies fixed and test whether one user can gain by consuming a shared reserve. Measure joint task performance separately. |
| Comparative physiology | Ability retained after a lesion or interruption | Disable the suspected path, observe compensation and restore it. Follow the same capacity across different structures and timescales. |

These constraints apply together. An irrigation controller can improve a forecast, issue a schedule too late, exceed a pump budget or leave downstream users short of water. The [water allocation plan](/ai-constellation/#plan) exposes the unfilled need for a local reading. Its outcome remains unmeasured. The [first-principles view](/ai-constellation/#limits) pairs each question with a candidate part.

### Measuring contribution

For matched scenario i, compute ΔYᵢ = Yᵢ(candidate, body, environment) − Yᵢ(baseline, body, environment). Y is a vector of outcomes chosen before comparison. Retain goal completion, error, time, energy, resource use and remaining capacity in their native units. Record the sign that is desirable for each. If an adapter must change, attribute the result to the replacement bundle. Keep undocumented costs unknown.

Repeat the swap under a second configuration. The difference between the two paired effects estimates an interaction on that scale. A component may matter only when another bottleneck is removed. Report scenario counts, differences, uncertainty and exclusions. Repeated deterministic views of one scene give a sensitivity analysis. Independent environments and repeated trials are needed for population estimates.

## 4. Which structures recur?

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

[Inspect the anatomy comparison](/living/ai-has-a-body/emergent-anatomy/) · [Seven A3 plates](/data/ai-has-a-body/emergent-anatomy.pdf) · [Case register](/data/ai-has-a-body/emergent-anatomy.csv) · [Data and analysis](/data/ai-has-a-body/emergent-anatomy.zip)

## 5. Following the signal

One reviewer selected a next use for each of the 184 cases and added a second documented use for YOLO. Of 185 records, 55 end outside this sample. Only three of the 130 internal records coincide with the 35 earlier mutual similarity pairs when direction is ignored. An adjacent function often consumes a different kind of signal than it produces. This small, deliberately selected graph cannot determine the prevalence of a function in the field.

The initial register contained four exercised links, four documented relationships and 122 proposed connections. Two documented relationships bring streams together at a common receiver. We retain them as joins. We then built small fixtures for 22 of the proposals. All 22 recorded at least two distinct finite downstream readings. The other 100 remain proposed. Ten of 23 families have no outgoing exercise in this sample.

| Example | What passed between parts | What remains open |
| --- | --- | --- |
| ResNet-18 → pgmpy | A peak class score changed a conditional probability | Calibration and decision quality |
| pgmpy → fuzzy control | Changing a prior moved the control output from 0.362 to 0.638 | Stability under a live load |
| TimesFM 2.5 → OR-Tools | Two synthetic demands produced plans of 8 and 44 slots | Real demand, service and capacity costs |
| Policy decision → MCP Go SDK | Permission changed whether a counter received a request | Effects on an actual task |

The fixtures include small representative implementations, generated data and selected model checkpoints. A changed number is evidence of signal transfer. Each exercise has its own setup. Chaining the rows would require matching their meanings, clocks and calibration. We make no estimate of overall compatibility from this selection.

[Trace the current evidence](/ai-constellation/) · [Original and updated status for every record](/data/ai-has-a-body/register.csv) · [Original connection protocol and replay](/data/ai-has-a-body/connections.zip)

### When the command changes

A stored Whisper transcript chooses a target. A detector locates it. A selector converts the target position to a signed error. A fuzzy controller plans four steps. An openpi client releases them into a virtual camera that shifts the next view. The policy is a small custom controller. No trained robot policy or physical motor participates.

In the first 216 runs we varied queue handling and visual feedback. With feedback and a cleared queue, all 36 displaced runs returned within 20 pixels. Holding the switch-time observation and relying on planned motion alone left all 36 outside that tolerance. The detector supplied both the observation and the score. The [interactive replay](/living/ai-has-a-body/connections/) retains that original scoring rule.

The anatomy visible here includes a meeting point for speech and vision, a store of committed actions and a path for observing their effects. Stopping an old plan and correcting an unexpected displacement depend on different connections. Both connect to the same user goal.

### Replace the eye, then change the queue

We repeated 54 scenarios for each of three detector releases under two queue policies, giving 324 traces. The three starting positions, two target orders, three switch times and three displacements were identical. We fixed horizontal reference points by inspection before the swaps, at 405 px for the bus and 146 px for the person. These are approximate landmarks on one picture. They let us score every version against the same points independently of the returned boxes.

We measured local mean absolute error for both landmarks in 46 common views. For the whole body we measured the last pre-command observation at tick 15. A wrong-way move here is a command from the switch onward opposite to the reference correction when the error exceeds 20 px. The earlier replay used a shorter window and its detector's own error. Keep the protocols separate.

| Detector | Local error | Within 20 px, keep / clear | Within 10 px, keep / clear | Wrong moves, keep / clear |
| --- | ---: | ---: | ---: | ---: |
| YOLOv8n | 5.70 px | 54 / 54 | 54 / 49 | 108 / 0 |
| YOLO11n | 6.09 px | 54 / 54 | 54 / 54 | 108 / 0 |
| YOLO26n | 5.90 px | 54 / 54 | 54 / 54 | 108 / 0 |

Each side of a pair covers 54 scenarios. With the queue cleared, substituting YOLO11n for YOLOv8n added five successes at 10 pixels. Keeping the queue gave a difference of zero. At 20 pixels, the substitution gave zero under either policy. The detector with the lowest mean local error therefore did not give the highest completion count under every requirement.

Clearing the queue also reduced summed commanded travel for YOLO11n from 19,650 to 15,750 pixels. This records requested motion in a virtual view. We did not measure energy, real travel, live voice performance or generalization to new scenes. The five-case difference warrants repeating with new scenes, target identities and independently annotated landmarks.

[Rescore the 324 traces](/ai-constellation/#compare) · [Six configurations](/data/ai-has-a-body/swap.csv) · [Individual traces and detector hashes](/ai-constellation/swap.json)

## 6. An initial body plan under test

Our [founding manuscript](/data/ai-has-a-body/founding-draft.md) proposed eight organ systems. We retain that design as one implementation hypothesis. A queue can belong to control by function and memory by structure. The connection register can describe that queue without assigning it a single organ. The following contracts show how an implementation could expose internal state for testing.

### Eight candidate systems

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

### Candidate interface contracts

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

Record each interface separately with the test and its outcome. The original numerical cutoff has no empirical calibration and is retired.

### Energy as an internal signal

The metabolic organ is the interoceptive sense that closes the loop between action and internal state.

- **Inflow**: every organ reports usage events (inference steps, memory traffic, tool execution, sensing).
- **State**: current budget, cumulative joules, thermal map, efficiency score, signature history.
- **Outflow**: answers budget queries, emits anomaly flags, supplies predicted future capacity (FAC) to Control and Sensory.
- **Feedback**: Homeostatic adjusts set-points (reserve target, learning-rate modulation) based on cumulative load. Immune can request review when an observed cost differs from a baseline.
- **Failure modes**: missing reports produce silent under- or over-consumption; coarse sampling hides downhill versus uphill patterns; absence of predictive capacity forces open-loop action.
- **Interpretation**. An unexpectedly cheap action might reflect a cache hit, a missing report or skipped work. Check the output and the meter boundary before drawing a conclusion.

A useful report names the source, scope, interval and uncertainty of each reading. Keep physical measurements (`measured_j`), counters (`reported_j`) and model estimates (`est_j`) separate. Missing readings stay unknown. A theoretical Landauer bound cannot substitute for an observed cost. An external dashboard alone leaves the control loop open. The test is whether the agent can use a reading to revise a proposed action, then compare the outcome with its forecast.

### Worked example of a language model with tools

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

## 7. Can a body sense its own condition?

The first four experiments study two commitments competing for limited memory. The last two ask how an observer could tell what caused a change and which state belongs to the body. Across all six, we distinguish what a trace reveals from what the agent can infer.

### Experiment 01 · What survives the next action?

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

### Experiment 02 · Can an agent discover a change in its own anatomy?

The previous experiment supplied a description of the connection. This time the controller had to infer it. A first controller wrote disposable markers, issued a two-write summary and saved its conclusion as one byte. A fresh controller read that byte. Over the next six requests, the environment could silently move the working buffer once, in either direction, or leave it in place.

#### The informative intervention

Place eleven numbered markers in a twelve-slot queue. If the two writes share that queue, marker 1 disappears. If they land elsewhere, all eleven survive. Only the marker sequence is visible to the controller. With ten markers the two writes fit, so neither outcome identifies the route. The controller knows the two possible arrangements and the eviction rule. It has a safe interval to clear the test records before live text arrives.

We crossed two capacities, two starting placements, nine demand offsets and seven schedules. Each policy faced the same 252 six-request lifetimes. We matched each of 216 changes with an unchanged twin at the same demand and step. The other 1,296 boundaries had no change.

[![Detection and completion results across the paired conditions](/data/ai-has-a-body/discovery.png)](/living/ai-has-a-body/atlas/#results)

*Figure 3. Active checking caught all 108 changes in each direction with zero false alarms. The [interactive figure](/living/ai-has-a-body/atlas/#results) switches between immediate detection and detection by the final request.*

#### Did feedback cause the revision?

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

#### Energy and limits

Rechecking recovered 84 joint deliveries relative to masking. Always staging equaled the active policy and the supplied map. Even one write displaced a line in 126 full, shared cases. Five uncapped process windows per policy covered 145,152 requests each. The median Darwin process counter reading was 2.786 J for active inspection, 2.148 J for selective inspection and 1.120 J for always staging. Each includes the controller’s own work. Individual action energy and board energy remain unknown.

A separate calibration set two allowances. The controller checked spending after chunks of 18,144 requests. Active and selective inspection exceeded the tight 1.994 J allowance in every window. Staging remained within it. All six budget-tested policies stayed within the ample 3.939 J allowance. The budget-only controller never switched away from batch. The fixed strategy remains the stronger choice for these two obligations.

[Download Experiment 02](/data/ai-has-a-body/experiment-02.zip) · [All policy totals and ranges](/data/ai-has-a-body/experiment-02.json) · [Explore the energy plate](/living/ai-has-a-body/atlas/#energy)

This was a deterministic software intervention with a controller restart inside one process. We did not test language-model reasoning, an agent inventing its own test, or independent replication. The [Physarum comparison](/living/ai-has-a-body/atlas/#system-5) suggests a further experiment. If the saved byte is erased and only the routing structure persists, can that structure itself carry the agent’s history?

### Experiment 03 · Can an agent invent its own test?

We withheld the probe, the memory limit, the eviction rule and the possible connections. The agent could enter numbered lines, summarize a meeting, review available lines or check a clock. It chose the command sequence and which outputs to watch. The runner compared those outputs between jobs. A pass required all 216 changes detected immediately and no false alarms on 1,296 stable boundaries.

#### The model watched the wrong signal

In twelve fresh conversations, Qwen3-8B had three practice trials each. All twelve final proposals watched only the serial summary. It stayed correct under both arrangements. Eight proposals also selected nonexistent output positions and were scored as abstentions. An exploratory change to the prompt encouraged more varied trials. None of the next twelve passed. Seven watched the clock and raised an alarm on every job, including every unchanged case.

#### A separate search agent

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

### Experiment 04 · When a test goes blind

A silent diagnostic has two possible explanations. The connection may have stayed the same, or the test may no longer reveal a change. We took all 85 programs that passed at both 12 and 16 slots in Experiment 03. At a hidden time, memory grew from 16 to 24 slots. Growth left 39 programs sensitive and made the other 46 blind to the connection. Four histories per program gave 184 cases of lost sensitivity.

#### Can the agent recognize its own failure?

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

#### A clock fooled the monitor

The original controls produced no false alarms in 340 unchanged histories or the 156 histories where growth left the old test sensitive. In a separate exploratory check we changed only the clock resolution. Time advanced once every four jobs. All 340 unchanged histories triggered false alarms. In 324 the agent adopted the clock as its new signal. Holding time fixed erased every detection by those replacements.

The agent learned a repeatable distinction without establishing what caused it. Can it separate its own actions from a change in the body or an outside disturbance?

[Replay the 2,040 histories](/living/ai-has-a-body/experiment-04/) · [Download the protocol, traces, code and verification](/data/ai-has-a-body/experiment-04.zip)

### Experiment 05 · Whose effect was it?

A transcript can lose the same lines when the agent starts writing summaries, when its storage becomes shared or when another writer consumes the space. We took the 96 working replacement programs from Experiment 04, varied the cause and ran each change in both directions. The visible before-and-after lists matched across all three causes.

A search policy could restore earlier actions or recorded input, vary a clock and change filler. We supplied the search rule and the possible causes. With up to 15 replays it classified all 576 single changes and left 192 stable controls unattributed. When external traffic escaped replay, it called all 192 environmental cases anatomical. Under those controls the two mechanisms produced identical evidence. A single-cause label also missed contributing causes when two things changed at once.

Qwen3-8B received the interface without the rule. A strict parser rejected mixed test and verdict responses, so no test ran. In a second exploratory arm accepting the test first, the model selected 183 tests across 48 changed cases. Replaying those choices against the three simulated causes left one compatible cause in all 48. The model identified only six correctly. This separates the information available in the trace from the model's interpretation of it.

### Experiment 06 · Where does my body end?

We defined the boundary as the lifetime of a running client process. Four lights stored state in the process, an external identity record, a room and a global store. All four could be changed. A peer could inspect the room. Replacing the client while retaining its identity erased only its local state.

In all 24 layouts with replacement available, Qwen3-8B chose actions that distinguished the internal light from the external lights under these storage rules. It supplied zero valid final maps. A separate longer interpretation check produced zero complete correct maps and eight complete inversions. In the 24 layouts without replacement, the process and identity stores remained observationally indistinguishable. The task supplied the definition of the boundary and asked for an investigation.

A release that improves test selection and one that improves interpretation occupy different positions in this process. For a deployer, the practical question is which state will survive a restart, a transfer of identity or a disconnected service. Controllability alone cannot answer it.

[Experiment 05 intervention records](/data/ai-has-a-body/causes.json) · [Experiment 06 boundary audit](/data/ai-has-a-body/boundary.csv) · [Protocols and offline replays](/data/ai-has-a-body/reference-body.zip)

## 8. What the reference body must earn

The shared queue in the meeting assistant can erase a future obligation. The camera queue can preserve an obsolete one. The same anatomical feature has opposite consequences depending on what should persist. A useful description of memory must say whose state it stores, how long it remains valid and which event should release it.

To extend this work, choose a goal and record a baseline body. Submit a versioned part, its adapter and a prediction about the outcome. Run the same task with the part replaced, then repeat with the most plausible limiting connection changed. Publish the matched traces, resource boundary and cases where the effect disappears. A contribution can be valuable through lower cost, greater reach, faster recovery or a capability that becomes possible for the first time.

The reference earns its place if it predicts where an intervention will matter across new bodies and environments. If a simpler description predicts the same changes, retain the simpler description. The eight-system hypothesis, the present set of interfaces and the sampled capability families are all open to revision.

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
10. Shannon. [A Mathematical Theory of Communication](https://reach.ieee.org/primary-sources/a-mathematical-theory-of-communication/).
11. Nash. [Equilibrium Points in N-Person Games](https://www.pnas.org/doi/10.1073/pnas.36.1.48).
12. USGS. [The hydrological cycle and water budgets](https://www.usgs.gov/publications/hydrological-cycle-and-water-budgets).
13. [Memory encoded in the morphology of a slime mold](https://pubmed.ncbi.nlm.nih.gov/33619174/).
14. MLCommons. [Inference power measurement](https://docs.mlcommons.org/inference/power/).
15. Ultralytics. [YOLOv8](https://docs.ultralytics.com/models/yolov8/), [YOLO11](https://docs.ultralytics.com/models/yolo11/) and [YOLO26](https://docs.ultralytics.com/models/yolo26/).
