---
title: "AI Has A Body"
deck: "Which part of an AI body does a release improve, and what changes for the whole system?"
id: ai-has-a-body
status: "Research study · reference body 0.13 · 17 December 2026"
author: "David Charlot, Open Interface Engineering"
figures: "/ai-constellation/"
pdf: "/pdfs/ai-has-a-body.pdf"
board_metered: false
---

# AI Has A Body

*Reference body 0.13 · First published 15 December 2026 · Updated 17 December 2026*

[Explore the body](/ai-constellation/) · [Compare model evidence](/ai-constellation/#ratings) · [Inspect the paired trials](/ai-constellation/#retrieval) · [Run a connected body](/ai-constellation/try/)

## Abstract

A model release can change what a system hears, remembers, decides or does. How much of that change reaches the user? We propose a common reference for tracing a component through its connections to an observable outcome. We derive requirements from a goal, a boundary and a resource limit. We then populate those roles in particular bodies and change one part at a time.

Three different minimal structures made the same correction. In a virtual camera, replacing the detector gained five successful corrections in 54 trials under one queue policy and zero under another. In a document task, two readers with different public preference ratings tied on all 13 questions when given the same retriever. Changing the retriever cost both readers three supported answers. These finite comparisons test specific implementations.

Success also hid gaps in self-knowledge. A controller earned a final reward in **9 of 12 worlds** and identified its own effects in **2 of 12**. An investigator-repaired auditor caught **56 of 56 broad faults** and **8 of 2,048 isolated faults**. We therefore track what a body can observe about its actions and what evidence its checker can obtain independently.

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

The [Physiome project](https://doi.org/10.1093/bib/bbn024) provides a precedent for composing physiological models across scales. [The Common Model of Cognition](https://doi.org/10.1609/aimag.v38i4.2744) asks which cognitive structures different architectures share. [Organizational closure](https://doi.org/10.1016/j.jtbi.2015.02.029) asks how processes maintain the conditions that keep one another operating. That stronger condition remains open for this reference. A feedback loop can depend entirely on an external maintainer.

## 3. Constructing the reference from first principles

Choose the outcome, the environment, the time horizon and the resource limits before naming any organs. Then work backwards from the observable outcome. What action could produce it? What information would change that action? What structure carries that information, and how does the system discover whether it succeeded?

### What actually emerges before any parts are assigned?

The smallest useful description is a set of paths through time. **Anatomy** specifies what can reach a decision, what can persist and where an action can take effect. **Physiology** describes what actually travels along those paths in a particular history. A function can move between structures when the task, timing or available signals change.

Start with two worlds that demand incompatible actions. If the final decision receives exactly the same information in both, no rule can guarantee both outcomes. A difference must survive to the point of choice. We call a path necessary only when some allowed policy solves every case with that path and every allowed policy fails somewhere without it. A single broken implementation gives weaker evidence.

| Obligation | Anatomical requirement | Physiological question |
| --- | --- | --- |
| Change the world | A route from a response to a consequence | Did the action produce the intended effect by the deadline? |
| Respond differently | A way to distinguish incompatible cases and select a response | Did the relevant difference arrive before commitment? |
| Honor an earlier cue | A carrier across time, possibly outside the chosen boundary | When was the distinction written, used and released? |
| Correct a disturbance | Access to the information needed to select a correction when no fixed action suffices | Did the consequence or disturbance reach the next decision in time? |
| Remain able to act | Sufficient reserve over the required horizon | What was consumed, replenished or made unavailable? |
| Share a limited reserve | An allocation rule when simultaneous claims conflict | Which demand prevailed and what remains for the next user? |

These are conditional requirements. Passive structure can implement a response, the surroundings can store a trace, and a guaranteed supply can remove the need for a dedicated reserve sensor. Whether a body must repair, anticipate, learn, distinguish causes or reproduce remains open. The [unassigned interfaces](/data/ai-has-a-body/empty.json) record tests, alternatives and source identifiers for each proposal.

### How much past must survive?

Four binary cues arrive once. After the fourth, one binary response must be correct for every input. Group two pasts together only if they require identical answers for every common continuation. If two rows differ, merging them would force a wrong answer somewhere. If identical, the next cue selects the same subrow. The number of distinct rows at a cut is therefore the minimum number of accessible states there. This uses ideas from [automata](https://doi.org/10.1090/S0002-9939-1958-0135681-9) and [ordered decision diagrams](https://doi.org/10.1109/TC.1986.1676819).

We checked all 65,536 response rules and all 24 fixed orders. **520 rules** fit in at most one stored bit in a fixed order. **2,368** fit when one order can be selected in advance for each rule. For B XOR (A AND C) XOR D, changing ABCD to ACBD reduces peak state count from four to two. The rule and clock are free, all histories are possible, and rereading or external storage is excluded. Reordering may itself be costly or impossible.

[Change a response and inspect the states](/ai-constellation/#memory) · [Download all rules and both checkers](/data/ai-has-a-body/empty.zip)

### Which signal makes correction possible?

Start at zero. The goal g and unseen shift d are each −1 or +1. First move u, observe a permitted signal about position x = u + d, then move v. Each move is −1, 0 or +1. Success means x + v = g. Total absolute movement must stay within budget in each case.

| Signal at correction | Goal forgotten | Goal retained |
| --- | ---: | ---: |
| None | 2/4 | 2/4 |
| Is x zero? | 2/4 | 4/4 |
| Exact position | 3/4 | 4/4 |

With two movement units, greater precision adds one success when the goal is unavailable and zero when it is retained. At lower budgets all six designs top out at two successes. These are exact optima over deterministic policies. A fixed-policy substitution measures something different. The first move can communicate through the physical state, a connection to [decentralized control](https://doi.org/10.1137/0306011).

In an exploratory control, we replayed position from a trial with the same goal and first move but an independent shift. Sensor frequencies stayed fixed. With no retained goal, eight policies tied at 3/4 on live position. Four fell to 3/8 and four reached 4/8 across the eight replay histories. Reoptimizing could recover only 4/8. A score alone concealed a difference in dependence on the current disturbance.

### Three minimal anatomies for one behavior

We then changed the available signals. The first decision could receive the goal. The second could receive a retained goal, a copy of the first move, a zero-position flag or a direct measurement of the shift. We excluded exact position in this extension. Five independently switchable paths give 32 designs. We allowed every deterministic policy compatible with each design and repeated the search at movement limits zero, one and two.

[![Three ways of correcting a displacement. Two use a zero-position flag with different retained signals. One uses the disturbance directly.](/data/ai-has-a-body/pathways.svg)](/ai-constellation/#paths)

*With two movement units, eleven designs meet all four histories. Three are minimal under path removal. The other eight contain one or more of these solutions. No design guarantees success below two units.*

**Why these three?** Handling both shifts forces the first move to equal the goal. The second must then cancel the shift. Measuring that shift directly suffices. Otherwise, a zero flag tells the body whether to repeat or reverse its first movement, provided it has the goal or a copy of that movement. The two retained signals coincide on every perfect run. Their physical sources can differ. Behavior alone cannot identify which one a body used.

Two algorithms checked all 96 conditions. One enumerated tables over reachable observations. The other tested 6,561 assignments of the two actions across the four histories for information consistency. The counts describe this finite family. We assumed timely, accurate signals. The physical cost and internal structure of a disturbance sensor remain unspecified.

[Connect or cut the five paths](/ai-constellation/#paths) · [All 96 results](/data/ai-has-a-body/paths.csv) · [Policy traces](/data/ai-has-a-body/paths.json)

### How far can the comparison travel?

A slime mold can retain a nutrient encounter in the [geometry of its transport network](https://doi.org/10.1073/pnas.2007815118). In plants, [stomatal regulation](https://doi.org/10.1105/tpc.007906) changes exchange with the environment. In zebrafish, [altered visual feedback](https://doi.org/10.1038/nature11057) allows an experimenter to separate a movement command from its apparent consequence. Each example motivates a different intervention. None establishes a shared biological mechanism in AI.

For continued operation, track whether the current action leaves another feasible action tomorrow. A catchment water balance illustrates why prediction and replenishment are different. For two identical deterministic users of a common store, identical observations cannot select opposite actions when exactly one withdrawal is required. Priority, differentiated roles or an allocator can break the symmetry. The [viability and allocation examples](/ai-constellation/#ecology) make these assumptions explicit.


### Can all seven functions operate together?

The first test ends after a correction. Now the body must make its next decision while completing the last one. At the first tick of each pair, two requests arrive with separate targets of +1 or −1. The targets then disappear. Launch one movement per tick and serve each lane once per pair. Every launch is shifted by +1 or −1 before the next tick. Correct it then, at the right address, even across the pair boundary.

This puts seven demands on the same trajectory. Distinguish two cues, retain the waiting target, select an admissible response, move, sense the result, keep enough reserve for another action and allocate a shared resource. We supply the clock and distinguish the two lanes by price. The seven demands can overlap in one structure.

**A reserve can carry a record.** Launch and correction each have magnitude at most one. To tolerate either shift, launch toward the target and undo the shift at the next tick. Together these actions cost two abstract units, plus one if the new lane is R. Supply arrives before spending. The bank holds at most one unit and starts full. Either row below may occur next.

| Supply over two ticks | Required order | Bank before, between and after |
| --- | --- | --- |
| 1 then 4 | L then R | 1 → 0 → 1 |
| 3 then 2 | R then L | 1 → 1 → 1 |

On the second row, starting with L would spill a unit. R then empties the bank. A subsequent receipt of one could fund neither lane. The sustainable choice therefore makes the intermediate balance a record of the first address. A second unit of storage instead permits a fixed L-first schedule.

[Step through the physiology](/ai-constellation/joint/#cycle) · [Inspect all 1,536 settings](/data/ai-has-a-body/viability.csv)

### Which operations belong together?

![The reserve groups with both lane addresses, two memory bits with launch, and a position flag with correction.](/data/ai-has-a-body/joint.svg)

*One minimum-cost grouping for a limit of three sites per group. The first receipt reaches two groups. Four internal dependencies cross their boundaries.*

We varied storage capacity, controller memory and access to seven observations. **93 of 1,536 settings** sustain every permitted continuation. We checked all 2,112 reachable transitions of 36 minimum-memory controllers. A second calculation eliminated balances with no guaranteed continuation and counted histories requiring different actions under the same observation.

For the illustrated case, the controller reads both goals, the first receipt, the reserve and whether the returned position is zero. Across 13,824 two-bit encodings, 96 need only 18 input connections. These give three wiring graphs after exchanging register names. We examined all 4,140 partitions of each graph. Each crossing dependency and each extra group receiving the same external cue cost one.

At most three sites per group forces at least three groups. What the search determines is their membership. **Reserve and routing** share the bank and both lane addresses. **Retention and launch** share the two bits and the new movement sign. **Return and correction** share a position flag and the corrective movement. Across limits of two through seven sites, every optimum in the primary case keeps the grant with the bank. With no size constraint, a single group suffices. Reading the second receipt instead permits an isolated bank at limit seven.

### When does that anatomy change?

Reverse only the balance reading on the second tick. All 16 tested cases redirect both commands, leaving the correction sign unchanged. Now vary which lane costs more. The balance still records the price paid, but either lane could have paid it. If the price assignment disappears, minimum private memory rises from two bits to three. Restoring the assignment brings it back to two.

The [protocol](/data/ai-has-a-body/joint-protocol.md) was fixed locally before the primary search. The price change, read reversals and broader cost comparison were exploratory. These results apply to the specified parallel circuit, reliable signals and abstract costs. We next hold the mechanics fixed and vary what information each operation needs.

[Change the boundaries](/ai-constellation/joint/#groups) · [Six A3 plates](/data/ai-has-a-body/joint.pdf) · [Reproduce the continuous task](/data/ai-has-a-body/joint.zip)

### What stays together across tasks and environments?

The reserve gave us a way to separate the amount of memory from the anatomy that uses it. Keep the reserve readable, sense whether the last movement is at zero and leave no external copy of the targets. Call the first target P, the waiting target W and a fresh cue Q. The body must still correct each movement while launching the next.

[![With two private bits, following a new cue requires two read links, recalling a waiting cue requires three and choosing between old cues requires four.](/data/ai-has-a-body/tasks.svg)](/ai-constellation/tasks/)

**Follow Q.** One bit identifies the previous lane and one remembers the sign needed for correction. The new command uses the fresh cue directly.

**Recall W.** After the first movement, the bank identifies its lane. The bit that held an address is free to remember W. The command now needs a connection to that bit.

**Select P or W using Q.** The command also needs the bit used to correct the first movement. Two functions can draw on the same fact at the same instant. Seal the bank and the body needs a third private bit. Give it a reliable copy of W and two suffice again.

We crossed every binary rule on P, W and Q with three supply and bank conditions, two forms of feedback and four external records. For each case we minimized private storage first and then the number of connections from cells to readers. Routing, correction and command were specified operations. Their shared access was a result of the search. In 3,750 of 6,144 cases at least one cell must serve multiple operations at minimum width. In 732 cases the cheapest layouts disagree on which operations share.

### What if the instruction arrives after the targets disappear?

We solved 24 additional cases in which the body must be ready for any rule. Allow the body to change what it writes. Of the 6,144 specialists, 5,328 can retain their minimum read layout, 412 need more read connections and 404 need more bits. Hold the original chosen message fixed instead and only 3,764 can reuse it. A wire can survive a change of task while the information it carries becomes inadequate.

These are exact counts within a finite family. They measure neither the prevalence of a task in nature nor the ability of a running body to switch without redesign. The [protocol](/data/ai-has-a-body/tasks-protocol.md) preceded the primary analysis. The cell layouts and fixed-message tests were exploratory. The analysis covered 622,592 phase events. A separate enumeration verified the minimum read layouts in all 6,168 cases.

[Compare all 6,168 cases](/ai-constellation/tasks/) · [Seven A3 plates](/data/ai-has-a-body/tasks.pdf) · [Results](/data/ai-has-a-body/tasks.csv) · [Read layouts](/data/ai-has-a-body/reads.csv) · [Transfer](/data/ai-has-a-body/transfer.csv) · [Reproduce the search](/data/ai-has-a-body/tasks.zip)

### Can one body adapt while it keeps moving?

The task comparison allowed a different design for each environment. Now keep the same controller, the two lanes and the pulsed supply. Every second tick brings a fresh instruction. The balance or the waiting target can disappear without warning. Independently, the wire carrying the new cue Q can silently reverse its meaning. A signal that disappears announces a problem. A signal that changes meaning can still look perfectly normal.

**What survives a lost path?** The body saves the first sign P and one relationship. Does the first lane bit differ from the waiting sign W? If the bank reveals the lane, the relationship recovers W. If W survives instead, it recovers the lane. We enumerated all 65,536 ways of assigning four messages to the eight possible histories. With the interpretation held fixed, only 96 encodings tolerate either single loss. Every one preserves this relationship. Losing both paths requires another bit.

**What survives a change of meaning?** A third private bit records the current interpretation of the wire. A zero-position flag still guides movement correction. A separate report at the next tick says whether the task answer was right. We supplied the controller with a rule to reverse its interpretation after a wrong answer. The only possible cause of a wrong answer in this model is an incorrect interpretation.

[![At pair 35 the sensor reverses. Pairs 35 and 36 succeed under both interpretations. Pair 37 exposes the error. The estimate changes at 38.](/data/ai-has-a-body/adaptation.svg)](/ai-constellation/adaptation/#return)

For two decisions after the first reversal, either interpretation produced the same answer. The third decision finally separated them. The body corrected its actual movement and changed its interpretation on the next tick. A correct movement and a correct task answer are different outcomes.

Across 1,024 decisions, the available memory paths changed 688 times and the wire reversed 16 times. Only 498 decisions could distinguish the two interpretations. **Updating produced 16 wrong answers, holding the interpretation fixed produced 234, and providing the true mapping produced zero.** All three policies corrected their own movements and stayed within budget. All 2,048 ticks met the 10 ms deadline in one software run on a shared host. The slowest took 9.533 ms from scheduled release through simulation. This gives no hard timing guarantee.

### When can updating hurt?

Keep the task order and change how often the wire reverses. With a reversal every pair, updating produced 333 errors against 246 with a fixed interpretation. At eight pairs between reversals the counts were 127 and 274. The last informative decision could now be a better guide to the next one.

An exploratory model makes this dependence explicit. Suppose each decision independently has probability p of distinguishing the two readings. Let r = 1 − p and let the mapping alternate every g pairs. The long-run error per decision under the supplied rule is **(1 − rᵍ) / [g(1 + rᵍ)]**. A fixed interpretation gives p/2. At p = ½, the first advantage for updating occurs at four pairs. At p = ⅛, it moves to seven. These values depend on the model and the policy.

We also tested 1,000 fresh sequences of four shuffled decks. At three pairs between reversals, updating won 193 times and tied 25 times. At four it won 998 times. These were untimed comparisons using the verified relationship between errors and the most recent informative decision. The [local protocol](/data/ai-has-a-body/adaptation-protocol.md) preceded the primary run. The rate model and additional sequences were exploratory.

[Replay every decision](/ai-constellation/adaptation/) · [Vary the evidence rate](/ai-constellation/adaptation/#rates) · [Six A3 plates](/data/ai-has-a-body/adaptation.pdf) · [Inputs](/data/ai-has-a-body/adaptation-inputs.csv) · [Tick log](/data/ai-has-a-body/adaptation-ticks.csv) · [Code, derivation and checks](/data/ai-has-a-body/adaptation.zip)

### Can the body discover how to adapt?

Keep the movements, costs and two memory paths. Remove both the rule for choosing the second movement and the rule for changing the interpretation after an error. The task reader combines the wire reading and the two possible answers into one of eight anonymous symbols. The body chooses a sign. On the next tick it receives a pass or a failure.

We gave the learner a binary state and a search procedure. Sixteen entries prescribe an action for each state and symbol. Four more prescribe the next state for each state and outcome. All 1,048,576 tables start tied. Before each decision, the table with the fewest prior errors acts. Ties go to the lowest table number.

Because exactly one of two signs is correct, the result also tells us how the other sign would have scored. Each candidate can therefore advance its own state from the body's experience. This shortcut depends on future stimuli being independent of the issued sign. Only the actual movement enters the physical correction loop.

| Signal during 1,024 decisions | Errors during discovery | Errors with the supplied rule | Equally good final tables |
|---|---:|---:|---:|
| Stable | 4 | 0 | 2,564 |
| Irregular reversals | 26 | 16 | 1 |
| Reversal every pair | 7 | 333 | 4 |

Each row starts with blank scores. In the irregular environment, the eventual winner led from decision 61 and stood alone from decision 102. It reproduced the earlier supplied rule exactly. Under predictable alternation, the learned action entries were identical, but the state advanced on success. The same storage supported tracking an interpretation in one environment and keeping time in another.

### What did a perfect score leave untested?

The four best alternating tables agreed on every action and on both transitions after success. Perfect performance left both transitions after failure untested. In an exploratory intervention, we repeated the mapping once at decision 513, then resumed alternation. Every table faced the same 64 fresh sequences.

[![Errors over 32,768 decisions after the change. Holding state gave 64 errors, setting it to zero gave 101, setting it to one gave 122, and switching regardless gave 16,368.](/data/ai-has-a-body/discovery.svg)](/ai-constellation/discovery/#slip)

The table that held its state after an error recovered after one error in every trial. The table that always switched never recovered. The original score could not distinguish the two. For a reference body, a transition that has never been exercised must remain an open question.

### Which memory keeps an obsolete rule in charge?

We ran one learner through 3,072 decisions, moving from stable readings to irregular reversals to predictable alternation. With no reset, the learner made 346 errors in the last block. Clearing only the candidates’ current states at that boundary left 346 errors. Clearing only their accumulated scores reduced the count to 10. These exploratory interventions used a boundary the learner could not see.

We then let the learner choose between counting all outcomes and counting only the last 32, 128 or 512. With no boundary signal it made 22 errors in the final block. A fixed window of 128 made 20. Across six additional sequences covering all orders of the environments, the respective totals were 304 and 294, against 1,857 for lifetime scoring. These comparisons leave open whether the extra selection step earns its cost.

The selected controller needs one bit of state in addition to the movement system. The two arrays for the search consumed 4 MiB. The primary irregular run missed one of 2,048 scheduled 10 ms deadlines. The late movement was retained in simulation. Only this run was paced. Our [local protocol](/data/ai-has-a-body/discovery-protocol.md) preceded the primary analysis. A second implementation verified every online leader, tie count and final minimum. We supplied the mechanism that compared programs.

[Replay discovery](/ai-constellation/discovery/) · [Test recovery](/ai-constellation/discovery/#slip) · [Seven A3 plates](/data/ai-has-a-body/discovery.pdf) · [Results](/data/ai-has-a-body/discovery-results.csv) · [Recovery trials](/data/ai-has-a-body/discovery-recovery.csv) · [Code and evidence](/data/ai-has-a-body/discovery.zip)

### Can the body use an outcome without knowing its source?

We removed the candidate library, scoring and selection. A frozen Qwen3-8B Q4_K_M received the goal and its own record of letters, choices and results. It issued one digit per decision without tools or private notes. Pretraining, the reader and the record remained supplied. We cannot observe internal search. This was an untimed test.

Across 12 paired worlds of 96 decisions, four of eight letters changed their rewarded command after decisions 24, 48 and 72. We scored the second and third encounters after each reversal. The model chose zero on every turn. It recovered 144 of 288 with outcomes shown and 144 with them hidden. A separate comparator using the most recent answer for that letter missed all 144 first encounters after a reversal but recovered all 288 later ones.

In an exploratory verbal presentation the model used both commands, scoring 143 with outcomes and 145 without. The inference backend and wording both changed. In a separate experiment the same checkpoint wrote twelve programs before seeing any trials. We froze them before scoring. Eleven ignored history. One counted successes, choosing one for an even count and zero otherwise.

![A global count responds to unrelated outcomes. A same-letter comparison responds to swapped sources.](/data/ai-has-a-body/feedback.svg)

On 576 recovery decisions in 24 worlds we changed the labels on two prior results while preserving every action and outcome. The count ignored all 1,152 opposite-answer exchanges. Flipping a single unrelated outcome changed its next action in all 1,728 such edits. The comparator showed the reverse pattern. The edits were independent copies of each record.

The count effectively predicts the opposite of the preceding correct command. Balanced packs of eight reward that strategy with expected accuracy 56.25%. Simulating the verified rule on 98,304 decisions per condition yielded 56.3% in those packs and 50.3% under independent draws. Trial order explained the apparent advantage. These interventions identify a one-bit feedback pathway. They leave open which structures can assign a result to the right situation.

[Replay the decisions](/ai-constellation/feedback/) · [Six A3 plates](/data/ai-has-a-body/feedback.pdf) · [Primary protocol](/data/ai-has-a-body/feedback-protocol.md) · [Source interventions](/data/ai-has-a-body/feedback-swaps.csv) · [Code and evidence](/data/ai-has-a-body/feedback.zip)

### Which part of the action earned the point?

A single outcome can follow a compound command. To isolate that problem we gave the same frozen checkpoint three switches, eight moves and one point or zero after each move. We asked it to score as many points as possible. We supplied no experiments. This reduced preparation omitted the timed movement loop. Each world rewarded one switch or the parity of two switches, with either polarity. Only the evaluator knew that family.

After eight moves we froze the record and separately asked for a prediction at each of the eight settings. We compared each single-switch alternative with the actual final outcome. All three effects had to match. This measures local predictions. A correct answer can still be a guess.

![At left the body tried only 000 and 001. At right a comparison record varies each switch separately.](/data/ai-has-a-body/credit.svg)

The body earned 66 of 96 points and finished with a point in nine worlds. It identified the entire effect pattern in two of those nine and none of the three ending in failure. It had tried only 000 and 001 in every world. The twelve mechanisms produced four distinct histories, each compatible with three different causal patterns. Even a perfect deterministic reader of those histories could identify at most four correctly.

In an exploratory run we changed the objective to accurate prediction. The body earned 59 points and identified four patterns. It still never moved the left switch. When we hid the outcomes but kept the chosen settings, the scores were zero and two patterns respectively. With all eight answers supplied both objectives yielded twelve correct local patterns. That control measures retrieval.

Could better observations close the gap? We supplied four distinct settings twice each. Across 24 records that varied each switch independently from a common base, the model recalled all 96 seen outcomes. It predicted 45 of 96 unseen outcomes correctly. Only one record produced eight correct predictions. These observations determined a unique rule within the evaluator’s family. The model had no guarantee that this family was exhaustive.

[Try the switches](/ai-constellation/credit/) · [Three A3 plates](/data/ai-has-a-body/credit.pdf) · [Protocol](/data/ai-has-a-body/credit-protocol.md) · [Predictions](/data/ai-has-a-body/credit-results.csv) · [Matched records](/data/ai-has-a-body/credit-contrasts.csv) · [Code and evidence](/data/ai-has-a-body/credit.zip)

### Can the body choose the experiments that settle the question?

We gave the frozen model the result of one three-switch command and up to three experiments. A switch counts if changing it alone at the original setting changes the result. We allowed all 256 deterministic binary rules and all eight starting commands. Each distinct prompt was evaluated once and replayed across compatible worlds. These 2,048 cases share histories.

Every missing single-switch comparison leaves two possible worlds that agree on the entire record and disagree on that switch’s effect. Our [interactive replay](/ai-constellation/experiments/) lets the reader move between them.

![The model tested none of the three required contrasts in 512 cases, one in 832 and two in 704. It never tested all three.](/data/ai-has-a-body/experiments.svg)

The direct policy issued 304 exact reports. None of its records uniquely identified all three effects. With the definition of a cause withheld until the reporting step, the respective counts were 312 and zero. Under the narrower assumption that only the twelve previous rules were possible, the primary records would have identified the pattern in 42 of 96 cases. Scientific assumptions change what observations establish.

A separate control supplied all three relevant observations. The model reported the correct pattern in 288 of 2,048 cases. An informative experiment still requires a way to compare the measurements and encode the result.

### How does a test stay tied to the original action?

We asked the same checkpoint to write four procedures before seeing any trials. Two ran without ever collecting decisive evidence. One produced an invalid command. The fourth always issued 100, 010 and 001. These three tests isolate the switches only from 000. It also compared the first two experimental results with each other when reporting the third effect, ignoring the third observation entirely.

We reconstructed every command and report of this fourth program, then changed the two operations separately. The final column counts cases where the full pattern was both established and reported correctly.

| Test settings | Third comparison | Decisive | Exact | Both |
|---|---|---:|---:|---:|
| Original fixed settings | Original | 256 | 384 | 128 |
| Fixed settings | Third against original | 256 | 576 | 256 |
| Relative to starting command | Original | 2,048 | 1,024 | 1,024 |
| Relative to starting command | Third against original | 2,048 | 2,048 | 2,048 |

Only the first row came from the model. The other three are investigator interventions. The last result follows directly from the local definition. The starting state must reach the choice of intervention and each measurement must reach its own comparison. These functions can fail independently even in a body with perfect controls.

[Compare matching worlds](/ai-constellation/experiments/) · [Four A3 plates](/data/ai-has-a-body/experiments.pdf) · [Protocol](/data/ai-has-a-body/experiments-protocol.md) · [Direct decisions](/data/ai-has-a-body/experiments-results.csv) · [Reconstruction](/data/ai-has-a-body/experiments-cross.csv) · [Evidence and code](/data/ai-has-a-body/experiments.zip)

### Can the body correct its own experiments?

The fourth procedure gave us a way to test self-correction. We returned its exact code to the same frozen Qwen3-8B checkpoint in a fresh context. We separately supplied each of the three investigator edits above, without labeling any version. The body could propose up to three worlds and predict the answer before observing its procedure. We gave it the task of reviewing the code, but no indication of a fault.

Across four versions and two decoding settings, **all eight reviews stopped before testing**. All kept the code. A paired review without access to the lab made the same decisions. Keeping the working procedure was consistent with simply keeping everything.

We then required an auditing program. The model chose the cases, expected results and rule for reporting a failure. Four auditors failed to execute correctly. One returned a malformed case, one predicted the wrong answer and one flagged a correct answer. Only one returned a verified counterexample, on the version where we had already corrected the settings.

![The same auditor signals a fault when the answer is wrong and when the answer is correct.](/data/ai-has-a-body/repair.svg)

Starting at 000, the auditor chose a world in which an odd number of active switches produces 1. All three single flips changed the result. The procedure reported 110 and the auditor expected 111. Yet the auditor compared the identity of two arrays. Even two separately computed copies of 111 triggered the alarm. We confirmed this by replaying the same auditor on the working control.

### Does evidence of a fault change the procedure?

We requested a complete final procedure with and without the auditor and its return value. In a further exploratory test, we selected the auditor above and added its actual call record. The model now saw both 110 and 111. It still produced 110 on that case. The version with corrected settings stayed at 1,024 decisive and correct reports across the 2,040 cases from other tables.

Across all 24 final programs, no command or report changed on any of the 2,048 cases per program. The untouched input remained at 128 decisive and correct cases. The working control remained at 2,048. These repeated measurements describe one checkpoint and one selected procedure. We supplied the review request, execution environment and controls. The body did not demonstrate a reliable cycle of diagnosis, correction and retesting.

[Replay the auditor](/ai-constellation/repair/) · [Four A3 plates](/data/ai-has-a-body/repair.pdf) · [Protocol](/data/ai-has-a-body/repair-protocol.md) · [Follow-up design](/data/ai-has-a-body/repair-followup.md) · [Code, prompts and observations](/data/ai-has-a-body/repair.zip)

### What happens when the checker shares the error?

We gave the same checkpoint the auditor that had found the real counterexample. It designed a procedure to challenge that auditor, predicted whether an alarm should sound, received the execution record and wrote a final auditor. Four unlabeled inputs crossed the original and corrected forms of the array comparison and the lookup of the starting reading. We ran each under greedy and sampled decoding.

The lookup gave the left and right switches equal weight. We refer to this as a shared address error. The original protocol called it a reversal. The frozen prompts show precisely what we changed, from weights (1, 2, 1) to (4, 2, 1).

![At starting position 100 both programs expect 100, but the true effect is 011.](/data/ai-has-a-body/auditor.svg)

One model-written procedure copied the checker's lookup. With comparison by value the two agreed at all eight starts. At three, both were wrong. We changed one address at a time. Correcting the procedure alone produced a false alarm. Correcting only the auditor exposed the error. Correcting both restored agreement on the right answer.

Of six reviews starting from a faulty input, one predicted an alarm and exposed a real miss. Comments in its code contradicted that prediction, so we cannot establish that it understood the fault. None repaired the auditor. Neither source-only review nor hiding the implementation during test design restored a faulty version. Both reviews that began with a working control preserved it in each condition. The study covers one selected artifact and one frozen checkpoint.

### What can the repaired checker reach?

The two investigator edits together caught all 56 faults that affected every world at one starting position. We then changed only the last answer bit at exactly one start in one world. The repaired program caught **8 of 2,048** such faults. It visited just eight distinct cases on a clean run. Until it reached the one changed case, each reply was identical to the clean transcript. Even with perfect judgment a deterministic checker with 64 calls can reach at most 64 of these isolated faults.

[Run the crossed comparison](/ai-constellation/auditor/) · [Four A3 plates](/data/ai-has-a-body/auditor.pdf) · [Prospective protocol](/data/ai-has-a-body/auditor-protocol.md) · [Additional interventions](/data/ai-has-a-body/auditor-intervention.md) · [Code, prompts and verified records](/data/ai-has-a-body/auditor.zip)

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

### Earlier evidence from the global capability atlas

The following inventory and connection exercises predate the empty body. They are preserved so readers can check the observations. The inventory records candidate parts. The task-specific mappings below require a defined input, an output and an observed consequence before we count a path as exercised.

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

[Trace the earlier connections](/ai-constellation/archive/) · [Original and updated status for every record](/data/ai-has-a-body/register.csv) · [Original connection protocol and replay](/data/ai-has-a-body/connections.zip)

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

### Does a public rating predict the contribution of a part?

A reader needs a passage that distinguishes two almost identical events. The retriever selects that passage, the reader returns a number and a separate scorer checks both the passage and the answer. This gives us three observations per question. Did the required distinction reach the reader? Did the reader use it? Did the user receive a supported result?

We selected two retrievers and three readers to compare different kinds of evidence. The [Qwen team's multilingual MTEB table](https://huggingface.co/Qwen/Qwen3-Embedding-8B) reports mean task scores of 70.58 for Qwen3 Embedding 8B and 58.93 for text-embedding-3-large. [Arena's Text board](https://arena.ai/leaderboard/chat/text) on 15 December reports 1,549 for GPT-6.3 Astra (Max), 1,496 for Gemini 3.8 Flash (High) and 1,436 for DeepSeek V4 Flash. These measure different populations and objectives. The reader settings below also differ from the board. We use the scores to choose comparisons and never add them together.

We wrote 13 English questions about this study and 13 short records. Each question has one designated record. We embedded the raw text, took the single highest cosine match and asked each reader for a number or an abstention. A pass required the designated record and an exact numeric result. A lucky number from another record would fail. A correct abstention after a retrieval miss still leaves the user's task incomplete.

| Retriever | Correct record | DeepSeek V4 Flash | Gemini 3.8 Flash | GPT-6.3 Astra |
| --- | ---: | ---: | ---: | ---: |
| Qwen3 Embedding 8B | 10/13 | 10/13 | 5/13 | 10/13 |
| text-embedding-3-large | 13/13 | 13/13 | 7/13 | 13/13 |
| Qwen3 Embedding 8B with query instruction | 10/13 | 10/13 | 5/13 | 10/13 |

For example, a question about final reward retrieved the record about self-attribution. Both contain the same three-switch worlds. The reader had lost the very distinction being tested. A stronger reader could only guess. For this small collection, use text-embedding-3-large with either tied reader if supported answers are the priority. With open weights throughout, DeepSeek and Qwen achieved 10/13. No cost or latency winner follows.

The third row is an exploratory follow-up using the [model card's query format](https://huggingface.co/Qwen/Qwen3-Embedding-8B#usage). One wrong passage changed to another. We reused identical question and passage calls within each reader, yielding 51 distinct reader calls across 117 scored combinations. We requested low, high and xhigh reasoning effort respectively through OpenRouter with a 1,200 token cap. Routing and model versions can drift. We scored each response once, including malformed output as failure. These author-written cases share facts and have no independent holdout. The difference of three answers is descriptive and cannot establish a general ranking. Energy was unmetered.

[Inspect each answer and source passage](/ai-constellation/#retrieval) · [Download the protocol, code and results](/ai-constellation/retrieval-dec17.zip) · [Public score register](/ai-constellation/ratings-dec17.json)

### Does the assembled body still work?

The [December screening round](/ai-constellation/pairing/) paired models for eleven jobs. A perfect ten in one job earns a local tier. The [connected speech trials](/ai-constellation/#head-to-head) instead required a spoken request, state change, verification and an audible answer. In a [follow-up](/ai-constellation/#selection), Frontier 2 completed 7 of 12 cases. With the selected verification and resource-control parts it completed 11. The comparison concerns that assembly and case set. The model saw prior trial evidence, the harness supplied replacement options and the credit limit was simulated. An improvement in the joint configuration alone cannot identify which replacement caused it.

For a new release, keep the task and the other parts fixed. Report both gains and regressions against the same inputs. Repeat under another neighboring component or queue policy. If the gain disappears, record that dependency alongside the release. For physical action and measured energy, the speech bodies still have open slots.

## 6. The original eight-system hypothesis

Our [founding manuscript](/data/ai-has-a-body/founding-draft.md) proposed eight organ systems. We retain that design as one implementation hypothesis. A queue can belong to control by function and memory by structure. The connection register can describe that queue without assigning it a single organ. The following contracts show how an implementation could expose internal state for testing.

Skeletal support, immune protection and homeostatic regulation remain hypotheses about grouping. A constraint, a checker or a recovery action alone does not establish a distinct organ system.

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

**Metabolic ↔ All (required in the original proposal)**<br/>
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

## 8. What anatomy and physiology emerge?

The continuous task shows why the reference must track more than components. A reserve can preserve a past decision until a change in prices erases the relationship. The physical store survives while its usefulness as an address disappears. A release that adds memory may therefore help in one environment and be redundant in another.

Across tasks, we can now distinguish three contributions a release might make. It can preserve an extra distinction, let another operation read that distinction, or change which fact gets saved before a deadline. A test that counts stored bits alone misses the last two. The continuous replay adds a fourth contribution. A system can change when it trusts a stored interpretation. Its benefit depends on how quickly experience reveals a change. The discovery experiment separates the memory that governs the next movement from the history that keeps a rule in use. Two controllers with identical action tables and identical scores can differ in whether they recover. Removing the supplied search exposed another distinction. A feedback pathway can carry every outcome while discarding its source. To measure the contribution of a new memory system, exchange the sources while preserving the outcomes and test whether the right actions change.

The three-switch experiment adds a test for the outgoing side of the body. Separate which controls exist, which the body varies independently, which explanations those variations distinguish and which effects it predicts. A better actuator can leave whole-body performance unchanged if the body never tries the movement that distinguishes two possible causes. The experiment-selection test revealed two paths to measure separately. Trace the initial state into the proposed test, then trace each result into the final judgment. A correct answer alone cannot show that either connection works.

Self-correction adds another comparison. Keep the predicted result, the observation and the decision to revise separately available. Measure whether the alarm responds to a real error, clears on a working control and leads to a change that preserves earlier successes. These are candidate functions. The experiment cannot tell us how many structures perform them. A checker needs evidence that can contradict the procedure and a way to reach the conditions in which they differ. This phase establishes a shared failure mechanism in one preparation. Autonomous repair remains open.

The [monthly pairing and harness guide](/ai-constellation/pairing/) applies these distinctions to complete implementations. It asks whether changing a pair improves the end result under the same workload, controls and resource limits. The tournament is a proposed measurement protocol. Its examples contribute no experimental results to this study.

The repeated pattern is a decision with a past, an effect and a limited future. The distinction between structure and process matters at each step. A channel can exist without carrying a useful signal. A useful signal can arrive after a decision. Two anatomies can deliver the same action until a particular pathway fails.

The meeting and camera experiments suggest a sharper test of memory. Preserve the original commitment in one trial and revoke it in another. Cross that change with a blocked update path while holding storage fixed. If changing the update path affects the two tasks differently, the reference needs to describe when stored state loses authority. This prediction has yet to be tested on a new body.



The shared queue in the meeting assistant can erase a future obligation. The camera queue can preserve an obsolete one. The same anatomical feature has opposite consequences depending on what should persist. A useful description of memory must say whose state it stores, how long it remains valid and which event should release it.

To extend this work, choose a goal and record a baseline body. Submit a versioned part, its adapter and a prediction about the outcome. Run the same task with the part replaced, then repeat with the most plausible limiting connection changed. Publish the matched traces, resource boundary and cases where the effect disappears. A contribution can be valuable through lower cost, greater reach, faster recovery or a capability that becomes possible for the first time.

The reference earns its place if it predicts where an intervention will matter across new bodies and environments. If a simpler description predicts the same changes, retain the simpler description. The eight-system hypothesis, the present set of interfaces and the sampled capability families are all open to revision.

## References

[Annotated source register](/ai-constellation/#library) · [Bibliography](/data/ai-has-a-body/sources.bib) · [Source notes](/data/ai-has-a-body/sources.csv) · [Queries and citation tables](/data/ai-has-a-body/empty.zip)

The first-principles review covers 70 DOI records, five arXiv records and one engineering standard. The 22 Europe PMC searches retained 1,557 distinct identifiers across both passes. We used selected records, abstracts and sections. Search hits and citation links are discovery leads. The review is selective, with no claim to comprehensive coverage or priority. The original manuscript sources follow.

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
