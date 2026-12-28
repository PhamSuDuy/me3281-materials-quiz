const fs = require("fs");
const path = require("path");
const vm = require("vm");

const rootDir = path.resolve(__dirname, "..");
const dataDir = path.join(rootDir, "data");

const dataFiles = [
  "exam-hk251.js",
  "exam-hk243.js",
  "exam-hk242.js",
  "exam-hk241.js",
  "exam-hk233.js",
  "questions-bo-tro.js",
  "handbook.js",
  "patterns.js"
];

const sandbox = { window: {} };
vm.createContext(sandbox);

for (const file of dataFiles) {
  const fullPath = path.join(dataDir, file);
  const code = fs.readFileSync(fullPath, "utf8");
  vm.runInContext(code, sandbox, { filename: file });
}

const data = sandbox.window.XSTK_DATA;
const handbook = sandbox.window.XSTK_HANDBOOK;
const patternsRoot = sandbox.window.XSTK_PATTERNS;

if (!data || !Array.isArray(data.exams) || !Array.isArray(data.questions)) {
  throw new Error("Missing XSTK_DATA structure.");
}
if (!Array.isArray(handbook) || handbook.length !== 5) {
  throw new Error(`Expected 5 A4 handbook sheets, got ${handbook ? handbook.length : 0}`);
}
if (!patternsRoot || !Array.isArray(patternsRoot.chapters) || !Array.isArray(patternsRoot.patterns)) {
  throw new Error("Missing XSTK_PATTERNS structure.");
}

const VALID_TOPICS = new Set(["phan-phoi", "mot-mau", "hai-mau", "anova", "hoi-quy"]);
const seenIds = new Set();
const countByExam = {};
const countByTopic = {};

for (const q of data.questions) {
  if (!q.id || typeof q.id !== "string") {
    throw new Error("Question missing string id.");
  }
  if (seenIds.has(q.id)) {
    throw new Error(`Duplicate question id: ${q.id}`);
  }
  seenIds.add(q.id);

  if (!VALID_TOPICS.has(q.topic)) {
    throw new Error(`Invalid topic "${q.topic}" in ${q.id}`);
  }
  if (!Array.isArray(q.options) || q.options.length !== 5) {
    throw new Error(`Expected 5 options (A-E) in ${q.id}, got ${q.options ? q.options.length : 0}`);
  }
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 4) {
    throw new Error(`Invalid answer index "${q.answer}" in ${q.id}`);
  }
  if (!q.question || q.question.trim().length < 5) {
    throw new Error(`Empty/too short question prompt in ${q.id}`);
  }
  if (!q.explanation || q.explanation.trim().length < 15) {
    throw new Error(`Missing detailed explanation in ${q.id}`);
  }
  if (q.table) {
    if (!Array.isArray(q.table.headers) || !Array.isArray(q.table.rows)) {
      throw new Error(`Malformed table in ${q.id}`);
    }
    const cols = q.table.headers.length;
    for (const row of q.table.rows) {
      if (!Array.isArray(row) || row.length !== cols) {
        throw new Error(`Row column mismatch in table of ${q.id}`);
      }
    }
  }

  countByExam[q.examId] = (countByExam[q.examId] || 0) + 1;
  countByTopic[q.topic] = (countByTopic[q.topic] || 0) + 1;
}

const expectedExams = ["hk251", "hk243", "hk242", "hk241", "hk233"];
for (const exId of expectedExams) {
  if (countByExam[exId] !== 22) {
    throw new Error(`Exam ${exId} must have 22 questions, got ${countByExam[exId] || 0}`);
  }
}
if (countByExam["bo-tro"] !== 10) {
  throw new Error(`Expected 10 supplement questions, got ${countByExam["bo-tro"] || 0}`);
}
if (data.questions.length !== 120) {
  throw new Error(`Expected 120 total questions, got ${data.questions.length}`);
}

// Validate 100% coverage of all 120 questions across 5 chapters & 17 patterns
const validChapters = new Set(patternsRoot.chapters.map((c) => c.id));
if (patternsRoot.chapters.length !== 5) {
  throw new Error(`Expected 5 chapters, got ${patternsRoot.chapters.length}`);
}
const mappedIds = new Set();
for (const pat of patternsRoot.patterns) {
  if (!validChapters.has(pat.chapterId)) {
    throw new Error(`Invalid chapterId "${pat.chapterId}" in pattern ${pat.id}`);
  }
  if (!Array.isArray(pat.steps) || pat.steps.length < 2) {
    throw new Error(`Pattern ${pat.id} needs >= 2 solution steps`);
  }
  if (!Array.isArray(pat.casio580) || pat.casio580.length < 2) {
    throw new Error(`Pattern ${pat.id} needs >= 2 Casio fx-580VN X instructions`);
  }
  if (!Array.isArray(pat.questionIds) || pat.questionIds.length === 0) {
    throw new Error(`Pattern ${pat.id} has no questionIds`);
  }
  for (const qid of pat.questionIds) {
    if (!seenIds.has(qid)) {
      throw new Error(`Pattern ${pat.id} references unknown questionId "${qid}"`);
    }
    if (mappedIds.has(qid)) {
      throw new Error(`Question "${qid}" is mapped to more than one pattern`);
    }
    mappedIds.add(qid);
  }
}
for (const qid of seenIds) {
  if (!mappedIds.has(qid)) {
    throw new Error(`Question "${qid}" is NOT mapped to any pattern in patterns.js`);
  }
}

// Validate 100% coverage of all 120 questions across linked mini-exam cases
if (!Array.isArray(patternsRoot.cases) || patternsRoot.cases.length === 0) {
  throw new Error("Missing XSTK_PATTERNS.cases mini-exam clusters");
}
const caseMappedIds = new Set();
for (const cs of patternsRoot.cases) {
  if (!validChapters.has(cs.chapterId)) {
    throw new Error(`Invalid chapterId "${cs.chapterId}" in case ${cs.id}`);
  }
  if (!Array.isArray(cs.questionIds) || cs.questionIds.length === 0) {
    throw new Error(`Case ${cs.id} has no questionIds`);
  }
  for (const qid of cs.questionIds) {
    if (!seenIds.has(qid)) {
      throw new Error(`Case ${cs.id} references unknown questionId "${qid}"`);
    }
    if (caseMappedIds.has(qid)) {
      throw new Error(`Question "${qid}" is duplicated across cases`);
    }
    caseMappedIds.add(qid);
  }
}
for (const qid of seenIds) {
  if (!caseMappedIds.has(qid)) {
    throw new Error(`Question "${qid}" is NOT mapped to any case in patterns.js`);
  }
}

console.log("Validation passed:");
console.log("  Total questions:", data.questions.length);
console.log("  By exam:", countByExam);
console.log("  By topic:", countByTopic);
console.log("  Handbook sheets:", handbook.length);
console.log("  Chapters / Patterns:", `${patternsRoot.chapters.length} / ${patternsRoot.patterns.length} (100% mapped: ${mappedIds.size}/120)`);
console.log("  Real-exam mini-cases:", `${patternsRoot.cases.length} clusters (100% mapped: ${caseMappedIds.size}/120)`);
console.log("VALIDATE_OK");
