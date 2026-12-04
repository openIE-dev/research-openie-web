#!/usr/bin/env node
/**
 * lint-counters.mjs — Verify canonical counter registry & surface parity across
 * _wt-research-ucb-fixes live pages and blog-openie-web live shell/post files.
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const COUNTERS_PATH = path.join(ROOT, 'src/data/canonical-counters.json');
const counters = JSON.parse(fs.readFileSync(COUNTERS_PATH, 'utf8'));

const CHECKS = [
  {
    file: path.join(ROOT, 'src/pages/hardware-constellation/index.astro'),
    forbid: [
      /wastes 80% of the die/i,
      /25 Replication Kits/i,
      /Scholar v93/i,
      /24 Crates.*350 Grammars/i,
    ],
  },
  {
    file: path.join(ROOT, 'src/pages/liquid-silicon/index.astro'),
    forbid: [
      /12\+ Substrates/i,
      /9 Targets/i,
      /43 pJ\/64b.*2\.34/i,
      /25 Replication Kits/i,
      /Scholar v93/i,
    ],
  },
  {
    file: path.join(ROOT, 'src/layouts/Layout.astro'),
    forbid: [
      /External replication kits \(26\)/i,
      /Liquid Silicon Bridge \(9 Targets\)/i,
      /Interactive tutorials \(23 labs\)/i,
    ],
  },
  {
    file: path.join(ROOT, 'src/pages/index.astro'),
    forbid: [
      /36 Replication Kits \(Kit #1\.\.#26\)/i,
      /23 Guided Labs/i,
      /28 Voiced \/ 50 Captioned/i,
      /Across 8 Languages/i,
    ],
  },
  {
    file: path.join(ROOT, 'src/pages/data.astro'),
    forbid: [
      /25 Replication Kits/i,
      /23 Guided Labs/i,
      /Scholar v93/i,
      /29 Research Radio/i,
    ],
  },
  {
    file: path.join(ROOT, 'src/pages/replication/index.astro'),
    forbid: [
      /Kits #1–#26</i,
      /36\/36 Routes Covered/i,
      /v2\.2\.0 @ 06e8d17\)/i,
    ],
    require: [
      /id:\s*'sensory-channel-collapse-bci-intent'/,
      /id:\s*'computational-raid-liquid-silicon'/,
    ],
  },
  {
    file: path.join(ROOT, 'public/constellation/index.html'),
    forbid: [
      /15 Measured Lenses/i,
      /Research Radio \(29\)/i,
      /UCB v2\.1 &middot; 25 Crates/i,
      /UCB v2\.2\.0 @ 06e8d17 · 26 Crates/i,
      /47 zero-sorry theorems/i,
    ],
    require: [
      /ucb-treesitter/,
      /ucb-liquid/,
      /ucb-cli/,
      /59.*zero-sorry/i,
    ],
  },
];

// Also audit sibling blog-openie-web live shell & Wave-17 summary files if present
const BLOG_ROOT = path.resolve(ROOT, '../blog-openie-web');
if (fs.existsSync(BLOG_ROOT)) {
  CHECKS.push(
    {
      file: path.join(BLOG_ROOT, 'src/layouts/Layout.astro'),
      forbid: [/Research Radio · 31/i, /25 Guided Labs/i, /External Replication Portal \(27 Kits\)/i],
    },
    {
      file: path.join(BLOG_ROOT, 'src/pages/verification.astro'),
      forbid: [/18-kit/i, /Independent Replication \(27 Kits\)/i, /Research Radio \(31/i],
    },
    {
      file: path.join(BLOG_ROOT, 'src/pages/syndication.astro'),
      forbid: [/18 Apache-2\.0 Kits/i],
    },
    {
      file: path.join(BLOG_ROOT, 'src/content/posts/eco-knowledge.md'),
      forbid: [/132 6-kernel theorems \+ 5,393 RCE constants/i],
    },
    {
      file: path.join(BLOG_ROOT, 'src/content/posts/liquid-language-sensory-bci-computational-raid-ucb-v2-3-h66-jouledb-v0-42-and-mathground-v85.md'),
      forbid: [/353 full-text/i, /25 Guided Labs/i, /27 Replication Kits/i, /31 Radio/i],
    },
  );
}

// Structural invariants inside canonical-counters.json itself
const problems = [];
if (counters.ucb.crates_total !== counters.ucb.crate_names.length) {
  problems.push(`canonical-counters.json: crates_total (${counters.ucb.crates_total}) != crate_names.length (${counters.ucb.crate_names.length})`);
}
if (counters.ucb.lean_ucb_dir_theorems + counters.ucb.lean_basis_optimality_theorems !== counters.ucb.lean_theorems_total) {
  problems.push(`canonical-counters.json: Lean theorems sum mismatch`);
}

for (const check of CHECKS) {
  if (!fs.existsSync(check.file)) {
    problems.push(`missing file: ${check.file}`);
    continue;
  }
  const text = fs.readFileSync(check.file, 'utf8');
  const rel = path.relative(path.dirname(ROOT), check.file);
  for (const re of check.forbid || []) {
    const m = text.match(re);
    if (m) problems.push(`${rel}: forbidden stale counter match -> "${m[0]}"`);
  }
  for (const re of check.require || []) {
    if (!re.test(text)) problems.push(`${rel}: missing required canonical pattern -> ${re}`);
  }
}

if (problems.length) {
  console.error(`counter lint: FAILED with ${problems.length} problem(s):`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`counter lint: ${CHECKS.length} files clean against canonical-counters.json (UCB v${counters.ucb.version} @ ${counters.ucb.commit}, ${counters.ucb.crates_total} crates, ${counters.ucb.measured_grammars}/${counters.ucb.census_grammars} grammars, ${counters.ucb.lean_theorems_total} Lean 4 theorems, ${counters.catalog.replication_kits} kits)`);
