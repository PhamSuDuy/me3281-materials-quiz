const fs = require("fs");
const path = require("path");
const vm = require("vm");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");

const questionFiles = fs
  .readdirSync(dataDir)
  .filter((f) => /^questions-c\d+\.js$/.test(f))
  .sort((a, b) => parseInt(a.match(/\d+/)[0], 10) - parseInt(b.match(/\d+/)[0], 10));

if (questionFiles.length !== 4) {
  throw new Error(`Expected 4 chapter question files, found ${questionFiles.length}`);
}

const sandbox = { window: {} };
for (const file of questionFiles) {
  const code = fs.readFileSync(path.join(dataDir, file), "utf8");
  vm.runInNewContext(code, sandbox, { filename: file });
}
const handbookCode = fs.readFileSync(path.join(dataDir, "handbook.js"), "utf8");
vm.runInNewContext(handbookCode, sandbox, { filename: "handbook.js" });

const questions = sandbox.window.QUESTIONS;
const handbook = sandbox.window.HANDBOOK_SECTIONS;

if (!Array.isArray(questions) || questions.length < 150) {
  throw new Error(`Invalid question bank size: ${questions ? questions.length : 0}`);
}

if (!Array.isArray(handbook) || handbook.length !== 4) {
  throw new Error(`Expected 4 handbook chapters, found ${handbook ? handbook.length : 0}`);
}

const seenIds = new Set();
const seenPrompts = new Set();
const chapterCounts = new Map();
const answerDist = [0, 0, 0, 0];

for (const q of questions) {
  if (!q || typeof q.id !== "string" || !q.id.trim()) {
    throw new Error("Question missing valid id");
  }
  if (seenIds.has(q.id)) {
    throw new Error(`Duplicate question id: ${q.id}`);
  }
  seenIds.add(q.id);

  if (typeof q.chapter !== "string" || !q.chapter.trim()) {
    throw new Error(`Question ${q.id} missing chapter`);
  }
  if (typeof q.topic !== "string" || !q.topic.trim()) {
    throw new Error(`Question ${q.id} missing topic`);
  }
  if (typeof q.q !== "string" || q.q.trim().length < 15) {
    throw new Error(`Question ${q.id} prompt too short`);
  }
  const normQ = q.q.trim().toLowerCase();
  if (seenPrompts.has(normQ)) {
    throw new Error(`Duplicate question prompt at ${q.id}`);
  }
  seenPrompts.add(normQ);

  if (!Array.isArray(q.options) || q.options.length !== 4) {
    throw new Error(`Question ${q.id} must have exactly 4 options`);
  }
  const optSet = new Set();
  for (const opt of q.options) {
    if (typeof opt !== "string" || !opt.trim()) {
      throw new Error(`Question ${q.id} has empty option`);
    }
    const key = opt.trim().toLowerCase();
    if (optSet.has(key)) {
      throw new Error(`Question ${q.id} has duplicate option text`);
    }
    optSet.add(key);
  }

  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
    throw new Error(`Question ${q.id} has invalid answer index: ${q.answer}`);
  }
  if (typeof q.explain !== "string" || q.explain.trim().length < 15) {
    throw new Error(`Question ${q.id} missing detailed explanation`);
  }

  chapterCounts.set(q.chapter, (chapterCounts.get(q.chapter) || 0) + 1);
  answerDist[q.answer] += 1;
}

if (chapterCounts.size !== 4) {
  throw new Error(`Expected 4 chapters in question bank, got ${chapterCounts.size}`);
}

for (let i = 0; i < 4; i++) {
  const ratio = answerDist[i] / questions.length;
  if (ratio < 0.18 || ratio > 0.32) {
    throw new Error(`Unbalanced answer distribution: ${answerDist.join("/")}`);
  }
}

console.log(`Validated ${questions.length} questions across ${chapterCounts.size} chapters:`);
for (const [ch, count] of chapterCounts.entries()) {
  console.log(`  - ${ch}: ${count} câu`);
}
console.log(`Answer distribution (A/B/C/D): ${answerDist.join(" / ")}`);
console.log(`Handbook sections: ${handbook.length}`);
console.log("OK");
