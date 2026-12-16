# AI Has A Body · Changing tasks and environments

16 December 2026. Local specification before analysis. No product data or assumed list of organs. This finite experiment broadens the continuous two-lane test. It asks which pathways become dispensable, which pasts must stay separate, and whether a body that can accept a new task late needs different anatomy.

## Matched workload

As in the continuous task, issue a new sign and lane each tick while applying the correct signed correction to the preceding launch at its own address. A pair has phases A and B. Each lane gets one launch per pair. A shift of either sign occurs after each launch. The correction must undo it. Force the launch to equal its goal and allow one correction of magnitude one. Keep the free alternating clock, perfect inputs, fixed costs of two for L and three for R, and no private state outside a shared register. All choices of input, shift and supply are independent where permitted. Start in steady operation with any legal previous B movement and a correctly initialized register encoding it. We require correctness for every continuation.

At A, L and R each receive a fresh binary sign. P is the target of the lane served first, W the other cue. Launch P. At B a new independent binary cue Q arrives. Launch on the remaining lane according to a task function f(P,W,Q). One denotes positive and zero negative. Test all 256 truth tables, with bit index 4P + 2W + Q. Each table is a distinct instruction, not an independent real-world observation. Contrast fixed tasks against the same body told the instruction only at B, which must support every table on demand. Use six named examples chosen before the run. They are follow Q, repeat P, recall W, report mismatch P xor W, accept W only if Q, and select P when Q is zero or W when Q is one.

## Environment grid

- Timed supply. No store, receipts 2 then 3. Only L then R is possible. At B the preceding lane is known without memory.
- Pulsed supply. One-unit store and the same alternatives (1,4) or (3,2) as the prior experiment. Sustainability forces L or R first respectively. Compare a readable bank at B with a sealed bank. The A receipt is visible. The B receipt is hidden. Across B to A the previous address may have to be remembered in either case.
- Feedback either gives the actual shift directly or reports only whether disturbed position is zero. Include the previous sign in memory only if needed.
- A free one-bit external record at B may be absent, equal P, equal W, or equal P xor W. It disappears after B. These are idealized environments. Count the record separately from private storage. Never charge this as free physical computation in a real system.

Cross all 3 × 2 × 4 environments with every task. At A the lane cues and first receipt are available. Phase B may read Q and the declared returns. The old address, old sign, bank, and hidden cues are available to the evaluator only unless explicitly sensed or retained. No information may be hidden in timing or unused actuator values.

## Endpoints

1. Minimum private binary capacity sufficient for both phases. Calculate the minimum number of distinguishable histories at each phase. Record the larger requirement when the register is reused. Synthesize a deterministic encoder and action decoder and replay all reachable inputs with no reset. Independently verify the lower bounds with conflicting histories. Validate the prior recall example with a readable bank, zero flag and no external record.
2. Characterize anatomy by required information paths. At minimum width, test removing each available external memory path (bank read, record) separately and jointly, reoptimizing after each removal. Also test losing feedback and losing Q. Preserve tied alternatives. Report which phase limits capacity. Compare richer feedback with simple position feedback under otherwise identical conditions.
3. Compare specialist designs with late instruction. Show an interpretable trajectory where a different task or environment changes the required message, including cases where two anatomies have the same bit count. Do not infer a fixed number of anatomical groups from information needs or pool tasks as a random sample. This family shares its effectors, clock and allocation constraint. It does not establish transfer to arbitrary tasks or embodied systems.
