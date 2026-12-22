const fs = require("fs");
const path = require("path");
const vm = require("vm");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");

const questionFiles = [
  "questions-de-mau.js",
  "questions-nn-pl.js",
  "questions-hinh-su.js",
  "questions-dan-su.js",
  "questions-lao-dong.js"
];

const sandbox = { window: {} };
for (const file of questionFiles) {
  const full = path.join(dataDir, file);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing question file: ${file}`);
  }
  vm.runInNewContext(fs.readFileSync(full, "utf8"), sandbox, { filename: file });
}
vm.runInNewContext(fs.readFileSync(path.join(dataDir, "handbook.js"), "utf8"), sandbox, {
  filename: "handbook.js"
});

const questions = sandbox.window.QUESTIONS;
const handbook = sandbox.window.HANDBOOK_SECTIONS;

if (!Array.isArray(questions) || questions.length !== 160) {
  throw new Error(`Expected 160 questions, got ${questions ? questions.length : 0}`);
}

if (!Array.isArray(handbook) || handbook.length !== 4) {
  throw new Error(`Expected 4 handbook sections, got ${handbook ? handbook.length : 0}`);
}

const seenIds = new Set();
const seenPrompts = new Set();
const chapterCounts = new Map();
const answerDist = [0, 0, 0, 0];
let sampleExamCount = 0;

for (const q of questions) {
  if (!q || typeof q.id !== "string" || !q.id.trim()) {
    throw new Error("Question missing valid id");
  }
  if (seenIds.has(q.id)) throw new Error(`Duplicate id: ${q.id}`);
  seenIds.add(q.id);

  if (typeof q.chapter !== "string" || !q.chapter.trim()) throw new Error(`${q.id}: missing chapter`);
  if (typeof q.topic !== "string" || !q.topic.trim()) throw new Error(`${q.id}: missing topic`);
  if (typeof q.q !== "string" || q.q.trim().length < 15) throw new Error(`${q.id}: short prompt`);

  const normQ = q.q.trim().toLowerCase();
  if (seenPrompts.has(normQ)) throw new Error(`Duplicate prompt at ${q.id}`);
  seenPrompts.add(normQ);

  if (!Array.isArray(q.options) || q.options.length !== 4) {
    throw new Error(`${q.id}: must have 4 options`);
  }
  const optSet = new Set();
  for (const opt of q.options) {
    if (typeof opt !== "string" || !opt.trim()) throw new Error(`${q.id}: empty option`);
    const key = opt.trim().toLowerCase();
    if (optSet.has(key)) throw new Error(`${q.id}: duplicate option`);
    optSet.add(key);
  }

  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
    throw new Error(`${q.id}: invalid answer index ${q.answer}`);
  }
  if (typeof q.explain !== "string" || q.explain.trim().length < 20) {
    throw new Error(`${q.id}: explanation too short`);
  }

  if (q.isSampleExam) sampleExamCount += 1;
  chapterCounts.set(q.chapter, (chapterCounts.get(q.chapter) || 0) + 1);
  answerDist[q.answer] += 1;
}

if (sampleExamCount !== 40) {
  throw new Error(`Expected 40 sample exam questions, got ${sampleExamCount}`);
}

for (let i = 0; i < 4; i++) {
  const ratio = answerDist[i] / questions.length;
  if (ratio < 0.18 || ratio > 0.32) {
    throw new Error(`Unbalanced answer distribution: ${answerDist.join("/")}`);
  }
}

console.log(`Validated ${questions.length} questions (${sampleExamCount} sample exam + ${questions.length - sampleExamCount} expansion):`);
for (const [ch, count] of chapterCounts.entries()) {
  console.log(`  - ${ch}: ${count} câu`);
}
console.log(`Answer distribution (A/B/C/D): ${answerDist.join(" / ")}`);
console.log(`Handbook sections: ${handbook.length}`);
console.log("OK");
