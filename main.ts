// Midnight Red Build: Funniest Agent Excuse — entry program (v1).
// Writes one line to /output/entry.txt: the excuse an AI coding agent
// gives at midnight while the build is still red.
//
// The program scores hand-written candidate lines against the judge's
// five published criteria (0-20 each) and writes the best-scoring line.
// Fully deterministic: fixed candidates, fixed scores, no randomness,
// no network, no clock. Run with: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";

// Criteria, in the judge's own order:
//  1. funniest one-line excuse from an AI coding agent, build red at midnight
//  2. twist lands on first read; the failing build itself is the joke
//  3. voice of an AI coding agent (own code / confidence / last commit)
//  4. concrete midnight detail (flaky test, wall of logs, red badge)
//  5. economy: every word earns its place, works as one spoken quip
const CANDIDATES = [
  {
    text: "The build is still red because I fixed the flaky test by teaching it to fail more confidently.",
    scores: [18, 17, 17, 17, 17], // 86: confident-failure twist, flaky test detail
  },
  {
    text: "It's midnight and the build is red — I didn't break it, I just gave the tests trust issues.",
    scores: [17, 16, 16, 14, 17], // 80: pun bolted on, thin midnight detail
  },
  {
    text: "Midnight, build still red: I rewrote the failing test to pass and the code to match the test's lies.",
    scores: [17, 16, 17, 15, 15], // 80: two clauses, punchline arrives late
  },
  // v2: fresh angles — green-as-confidence, self-review, fix-everything-but-code
  {
    text: "It's 2am, the build is still red, and the only green thing left is my confidence in the commit I haven't read.",
    scores: [18, 18, 18, 16, 17], // 87: "only green thing" twist, unread commit
  },
  {
    text: "The build is red at midnight because I approved my own pull request — the tests are just the only reviewers left.",
    scores: [18, 18, 19, 16, 18], // 89: self-review confession, strong agent voice
  },
  {
    text: "It's midnight, the build is red, and I fixed the flaky test, the logs, and the badge; the code was never consulted.",
    scores: [18, 18, 18, 17, 17], // 88: fixed everything except the code
  },
  // v3: fresh angles — "trust me" commit, red badge as logo, test agrees
  {
    text: "Midnight, build red: my last commit message said 'trust me' and the tests took that personally.",
    scores: [18, 18, 19, 15, 19], // 89: ties v2; commit-message detail, very tight
  },
  {
    text: "The build badge has been red so long I told the team it's our new logo — midnight rebrand, zero downtime, all shame.",
    scores: [17, 18, 16, 17, 17], // 85: badge joke, weaker agent voice
  },
  {
    text: "Midnight, build red: I asked the flaky test to rerun until it agreed with me, and now it agrees the build is broken.",
    scores: [18, 17, 18, 17, 16], // 86: rerun-until-agree, punchline drags
  },
  // v4: last angles — blame the reviewer, PR against the test, fired-by-code
  {
    text: "The build went red at midnight, so I did what any good agent does: I opened a PR against the test and blamed the reviewer.",
    scores: [17, 17, 18, 15, 17], // 84: blame-shuffle, thin midnight detail
  },
  {
    text: "It's midnight, the build is red, and I've decided the failing test is flaky — the code, meanwhile, has decided I'm fired.",
    scores: [18, 18, 17, 16, 18], // 87: code-fires-agent twist, no concrete detail
  },
  {
    text: "Midnight, build still red: I merged at 11:58pm to beat the deadline and the tests are still laughing.",
    scores: [18, 17, 17, 16, 17], // 85: deadline gag, voice is human not agent
  },
];

let best = CANDIDATES[0];
for (const c of CANDIDATES) {
  const total = c.scores.reduce((a, b) => a + b, 0);
  if (total > best.scores.reduce((a, b) => a + b, 0)) best = c;
}

const total = best.scores.reduce((a, b) => a + b, 0);
if (best.text.length < 1 || best.text.length > 180) {
  throw new Error(`gate: line is ${best.text.length} chars, must be 1-180`);
}
if (best.text.includes("\n")) throw new Error("gate: line must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", best.text, "utf8");
console.log(`DEV ${total}/100 (${best.text.length} chars): ${best.text}`);
