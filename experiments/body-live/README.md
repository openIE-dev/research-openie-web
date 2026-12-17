# Live body trial

The public page is in `public/ai-constellation/try/`. The Modal app accepts a stack ID, one of ten fixture indices, and four integer chart heights. The ledger only exists during a run. No microphone input, user files, messages, or real writes are accepted. The frontend streams NDJSON and keeps examples separate from fresh inference.

The deployed app uses the named Modal secret `body-lab-inference` with ROUTER, SI and ANTHROPIC. Keep the values out of the repository and client. Deploy from this directory using `modal deploy body_live.py`. The app uses the Modal dictionary `body-lab-dec26-quota` for admission slots per UTC day. Its hard stop is 2027-02-01 UTC. Keep the public limits in sync with the app. Public browser tests consume a start when invoked with the live flag.

Use `node scripts/verify-live-bodies.cjs https://research.joulesperbit.ai live` from the website root on the build host. Omit the last argument to test just the recorded cases. The live mode rehearses all examples, changes the chart, then checks a fresh Hybrid response for eleven stage reports and decodable audio and image output. Performance misses remain visible.

Live trials use faster-whisper Base.en for listening and speech readback where applicable, OpenRouter for GPT models, Gemini, Kokoro and hosted OpenAI transcription, SiliconFlow for Qwen and FLUX, and Anthropic for Claude. The selected lineups come from the December evidence archive. Frontier API 2 uses Cedar and Hybrid 1 uses Marin. Both are settings on GPT Realtime 2.1 over the OpenRouter realtime WebSocket. Send the model name before # and use the suffix as the output voice. Recorded examples use case zero per lineup. They are distinct from live scores. The live interface groups voice text and audio readback under one stage.

## December revision 2

The December roster replaced two unavailable speech models with two voice configurations of a single OpenAI realtime model. The recorded scores use Whisper Base.en readback of the generated audio. Run recount.py in the published ZIP to check all 132 entries, 198 matches and 60 connected cases. The old original_voice.py file is retained for historical reference only.
