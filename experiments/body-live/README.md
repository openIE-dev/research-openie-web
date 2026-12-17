# Live body trial

The public page is in `public/ai-constellation/try/`. The Modal app accepts a stack ID, one of ten fixture indices, and four integer chart heights. The ledger only exists during a run. No microphone input, user files, messages, or real writes are accepted. The frontend streams NDJSON and keeps examples separate from fresh inference.

The deployed app uses the named Modal secret `body-lab-inference` with ROUTER, SI and ANTHROPIC. Keep the values out of the repository and client. Deploy from this directory using `modal deploy body_live.py`. The app uses the Modal dictionary `body-lab-dec26-quota` for admission slots per UTC day. Its hard stop is 2027-02-01 UTC. Keep the public limits in sync with the app. Public browser tests consume a start when invoked with the live flag.

Use `node scripts/verify-live-bodies.cjs https://research.joulesperbit.ai live` from the website root on the build host. Omit the last argument to test just the recorded cases. The live mode rehearses all examples, changes the chart, then checks a fresh Hybrid response for eleven stage reports and decodable audio and image output. Performance misses remain visible.

Live trials use faster-whisper Base.en for listening and speech readback where applicable, OpenRouter for GPT models, Gemini, Kokoro and hosted OpenAI transcription, SiliconFlow for Qwen and FLUX, and Anthropic for Claude. The selected lineups come from the December evidence archive. Frontier API and Hybrid include the supplemental Gemini voices. Recorded examples use case zero per lineup. They are distinct from live scores. The live interface groups voice text and audio readback under one stage.

## Remaining original speech bracket

Use the separate `original_voice.py` script with the published round-robin.zip and whisper.cpp Base.en when an authorized direct OpenAI speech credential is available. It requests 20 clips across the two voices, reusing each clip only for identical planner sentences, and saves raw outputs for all eight pairings. Keep the eight supplemental voice ratings separate. Verify the evidence before updating the published report. Never pass an API credential on the command line.
