import archive from '../data/radio-feed.json';
import issue from '../data/edition.json';
export const latest = issue.radio;
export const archiveSize = archive.episodes.length;
const episodes = [...latest, ...archive.episodes];
const total = episodes.reduce((s, e) => s + e.duration_sec, 0);
export const feed = {
  ...archive, episodes,
  total_duration_sec: total,
  total_duration_human: Math.floor(total/3600)+'h '+Math.floor(total/60%60)+'m',
  generated_at_utc: latest[0].published_utc,
  ai_disclosure: 'Synthetic narration. Episodes 32 and 33 use Kokoro. The earlier studio archive uses the voices disclosed on the radio page.',
  audio_spec: 'AAC stereo and low-bandwidth Opus'
};
export const newAssets = Object.fromEntries(latest.map(e => [e.id,{
  opus_exists:true, opus_url:e.opus_url, opus_bytes:e.opus_byte_length,
  source_sheet_url:e.cards[0].href, braille_transcript_url:'/transcripts/'+e.id+'/'
}]));
export const summaries = latest.map(e=>({
  ...e, source_sheet_url:e.cards[0].href,
  one_idea_sentences:e.cards.map(c=>c.detail),
  ranked_sound_cues:[], mulberry_symbols:[], tawasol_symbols:[]
}));
