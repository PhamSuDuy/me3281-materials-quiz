const fs = require("fs");
const path = require("path");
const vm = require("vm");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");

const sandbox = { window: {} };
vm.createContext(sandbox);

const loadOrder = [
  "diagrams.js",
  "problems-1.js",
  "problems-2.js",
  "problems-3.js",
  "cheatsheet.js"
];

for (const file of loadOrder) {
  const fullPath = path.join(dataDir, file);
  const code = fs.readFileSync(fullPath, "utf8");
  vm.runInContext(code, sandbox, { filename: fullPath });
}

const problems = sandbox.window.PLC_PROBLEMS;
const diagrams = sandbox.window.PLC_DIAGRAMS;
const cheatsheet = sandbox.window.PLC_CHEATSHEET;

if (!Array.isArray(problems) || problems.length === 0) {
  console.error("PLC_PROBLEMS is empty or missing.");
  process.exit(1);
}
if (!diagrams || typeof diagrams !== "object") {
  console.error("PLC_DIAGRAMS missing.");
  process.exit(1);
}
if (!Array.isArray(cheatsheet) || cheatsheet.length === 0) {
  console.error("PLC_CHEATSHEET missing.");
  process.exit(1);
}

const specialDiagrams = new Set(["all_simatic_timers", "iec_tp_compare"]);
const seenIds = new Set();
const byChapter = new Map();
const byGroup = new Map();
let errors = 0;

for (let i = 0; i < problems.length; i++) {
  const p = problems[i];
  const label = `index ${i} (id=${p && p.id})`;

  if (!p.id || seenIds.has(p.id)) {
    console.error(`Invalid or duplicate id at ${label}`);
    errors++;
  } else {
    seenIds.add(p.id);
  }

  for (const field of ["chapter", "chapterTitle", "source", "title", "summary", "promptHtml", "solutionHtml"]) {
    if (typeof p[field] !== "string" || !p[field].trim()) {
      console.error(`Missing ${field} at ${label}`);
      errors++;
    }
  }

  if (!Number.isInteger(p.examGroup) || p.examGroup < 1 || p.examGroup > 5) {
    console.error(`Invalid examGroup (${p.examGroup}) at ${label}`);
    errors++;
  } else {
    byGroup.set(p.examGroup, (byGroup.get(p.examGroup) || 0) + 1);
  }

  if (!Array.isArray(p.hints) || p.hints.length === 0) {
    console.error(`Missing hints at ${label}`);
    errors++;
  }

  for (const dKey of [p.promptDiagram, p.solutionDiagram]) {
    if (dKey && !specialDiagrams.has(dKey) && !diagrams[dKey]) {
      console.error(`Unknown diagram key "${dKey}" at ${label}`);
      errors++;
    }
  }

  byChapter.set(p.chapter, (byChapter.get(p.chapter) || 0) + 1);
}

for (let g = 1; g <= 5; g++) {
  if (!byGroup.get(g)) {
    console.error(`Exam group ${g} has 0 problems.`);
    errors++;
  }
}

if (errors > 0) {
  console.error(`Validation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Total PLC problems: ${problems.length}`);
console.log(`Cheat sheet cards: ${cheatsheet.length}`);
console.log("By chapter:");
for (const [ch, count] of byChapter.entries()) {
  console.log(`  - ${ch}: ${count}`);
}
console.log("By exam group (1..5):", Array.from(byGroup.entries()).sort((a, b) => a[0] - b[0]));
console.log("OK");
