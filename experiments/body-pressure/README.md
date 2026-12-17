# Pressure final · December 2026

The published ratings and recorded replies live in public/ai-constellation/pressure. The evidence download includes the trial engine, scoring, roster, sources, recordings and decisions. The pressure round is arena32. The pressure lab uses the three seed-one lineups and its final twelve synthetic spoken requests. Steps use the same prompts, two models per function and one additional voice listener. Recorded scores and live checks are separate.

Deploy with modal deploy pressure_live.py from this directory. The hosted app openie-body-pressure uses body-lab-inference and shares the existing body-lab-dec26-quota. Only known stacks, a fixture index and seven integer readings in [5,29] are accepted. Each trial issues up to 23 logical calls plus bounded provider retries. HTTP timeouts are shorter than in the offline benchmark. The SQLite ledger exists for a single trial. Credits are simulated. No user prompts, external actions or energy measurements.

GET /status lists the available stacks. POST /run emits newline-delimited JSON, stage results, panels, generated audio, flag and the recomputed reference values. The browser discards an incomplete result. The daily cap of 30 starts is shared with the earlier lab and closes 1 February 2027 UTC.

On the build host use node scripts/verify-pressure.cjs https://research.joulesperbit.ai to check replays, ratings, selections, audio and image decoding and exports on desktop and mobile. Append live to spend one live start per winner and test the streaming replies. The main constellation also retains the earlier bracket and older demos as an archive. Follow-up experiments do not change the tournament results.

## Interpreter transplant

Revision 2 preserves the tournament on cue indices 0–11. The transplant lab at /ai-constellation/pressure/transplants/try/ uses indices 12–27 for its own sixteen recordings, restricted to Open1 and OpenGemma. The fixture's internal n is unchanged so row order, screens and scoring match the study. Only the second member of Audio changes, from Qwen3.8 27B to Gemma 4 31B IT. The named secret, public quota, expiration and temporary ledger are shared. The study evidence archive is linked from /ai-constellation/pressure/transplants/.

Run scripts/verify-transplant-trial.cjs with Node and the site origin on the build host. Add live for one OpenGemma run with modified readings. This checks the three screenshots, voice, flag, and eleven stage reports, with no requirement for a perfect score.
