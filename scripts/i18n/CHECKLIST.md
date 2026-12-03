# Translation checklist (resumable)

Source: src/content/papers/<slug>.md (English). Target: src/content/translations/<lang>/<slug>.md.
Rules: keep math, citations [n], code, numbers and link targets; English anchor ids kept as anchor-alias divs before each heading; reference list kept in its original language; no en or em dashes.
States: abstract = title and abstract only (complete: false); full = whole text (complete: true), committed and deployed; stale = whole text was full, but the English source was revised afterwards, so the translation must be redone against the current English before it returns to full.

| paper | zh-Hans | zh-Hant | es | fr | de | ja | pt | hi | ar | ko | ru | id | vi | tr |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| rce | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| agency | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| ai-coding-market | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| interface-economics | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| latency | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| deterministic-null | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| lut-adapt | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| satiation | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| gates | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| satb-harness | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| time-as-an-index | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| rce-jepa | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| rce-compile | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| rce-vc | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| game-engines | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| three-body | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| ai-reads-human | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| spellcheck | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| communication-avalanche | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| rce-form-jepa | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| software-automation-pipelines | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| universal-coding-basis | full | full | full | full | full | full | full | full | full | full | full | full | full | full |
| residual-fabric-utilization | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| liquid-silicon | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| post-posix-single-level-store | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| numeric-regime-reconciliation | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| sel4-heterogeneous-hil-consensus | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| isa-agnostic-computing | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| rust-to-lean-six-kernel-extraction | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| mei | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| jouleos | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| formulaic-mastery-dreaming | full | full | full | full | full | full | full | full | full | abstract | abstract | abstract | abstract | abstract |
| three-body-solution | full | full | full | full | full | full | full | full | full | full | full | full | full | full |
| ideal-language-derivation | full | full | full | full | full | full | full | full | full | full | full | full | full | full |
| liquid-language | full | full | full | full | full | full | full | full | full | full | full | full | full | full |
| sensory-channel-collapse-bci-intent | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract |
| computational-raid-liquid-silicon | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract | abstract |

## Deploy rule

Deploy only from the tree that contains the translation line. The full translations are committed on the working branch of the Mac checkout `research-openie-web` and may not exist on any pushed branch. A deploy from a clean checkout of another branch (for example `fix/rce-public-accuracy`) silently replaces every translation missing from that branch with its abstract stub. This happened on 17 October 2026 (agency in ar, hi, ja, pt, zh-Hans; interface-economics zh-Hans; the rce corrections note).

- Never run `VIBE=<clean checkout> deploy.sh research`. Deploy with `deploy.sh research` from the Mac working tree, after merging any other branch into it.
- `scripts/i18n/guard.mjs` enforces this: `pnpm build` and `deploy.sh research` fail when a page marked `full` above lacks its source, has `complete: false`, is tiny, or is a stub in `dist/`. Keep this table true: change a row to `full` only when the translation is committed in the tree being deployed.
- Tests: `pnpm test:guard`.
