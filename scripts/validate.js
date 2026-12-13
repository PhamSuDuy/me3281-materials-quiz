const fs = require("fs");
const path = require("path");
const vm = require("vm");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");

const files = fs
  .readdirSync(dataDir)
  .filter((f) => /^questions-\d+\.js$/.test(f))
  .sort((a, b) => {
    const na = parseInt(a.match(/\d+/)[0], 10);
    const nb = parseInt(b.match(/\d+/)[0], 10);
    return na - nb;
  });

if (files.length === 0) {
  console.error("No data files found.");
  process.exit(1);
}

const sandbox = { window: {} };
vm.createContext(sandbox);

for (const file of files) {
  const fullPath = path.join(dataDir, file);
  const code = fs.readFileSync(fullPath, "utf8");
  vm.runInContext(code, sandbox, { filename: fullPath });
}

const questions = sandbox.window.QUESTIONS;
if (!Array.isArray(questions)) {
  console.error("window.QUESTIONS is not an array.");
  process.exit(1);
}

const seenIds = new Set();
const topicCounts = new Map();
let errors = 0;
let doubtfulCount = 0;

for (let i = 0; i < questions.length; i++) {
  const q = questions[i];
  const label = `index ${i} (id=${q && q.id})`;

  if (q.id === undefined || q.id === null) {
    console.error(`Missing id at ${label}`);
    errors++;
  } else if (seenIds.has(q.id)) {
    console.error(`Duplicate id: ${q.id}`);
    errors++;
  } else {
    seenIds.add(q.id);
  }

  if (typeof q.topic !== "string" || !q.topic.trim()) {
    console.error(`Missing topic at ${label}`);
    errors++;
  } else {
    topicCounts.set(q.topic, (topicCounts.get(q.topic) || 0) + 1);
  }

  if (typeof q.q !== "string" || !q.q.trim()) {
    console.error(`Empty question text at ${label}`);
    errors++;
  }

  if (!Array.isArray(q.options) || q.options.length !== 4) {
    console.error(`Options must have length 4 at ${label}`);
    errors++;
  } else {
    q.options.forEach((opt, idx) => {
      if (typeof opt !== "string" || !opt.trim()) {
        console.error(`Empty option ${idx} at ${label}`);
        errors++;
      }
    });
  }

  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
    console.error(`Invalid answer (${q.answer}) at ${label}`);
    errors++;
  }

  if (typeof q.explain !== "string" || !q.explain.trim()) {
    console.error(`Missing explanation at ${label}`);
    errors++;
  }

  if (q.doubtful) doubtfulCount++;
}

if (errors > 0) {
  console.error(`Validation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Total questions: ${questions.length} (doubtful: ${doubtfulCount})`);
console.log("By topic:");
for (const [topic, count] of topicCounts.entries()) {
  console.log(`  - ${topic}: ${count}`);
}
console.log("OK");
