const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const dataDir = path.join(rootDir, "data");

// 1. Validate question bank and handbook data
execFileSync(process.execPath, [path.join(__dirname, "validate.js")], {
  stdio: "inherit"
});

fs.mkdirSync(distDir, { recursive: true });

// 2. Build self-contained single-file HTML
const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
const css = fs.readFileSync(path.join(rootDir, "styles.css"), "utf8");
const appJs = fs.readFileSync(path.join(rootDir, "app.js"), "utf8");

const orderedDataFiles = [
  "exam-hk251.js",
  "exam-hk243.js",
  "exam-hk242.js",
  "exam-hk241.js",
  "exam-hk233.js",
  "questions-bo-tro.js",
  "handbook.js",
  "patterns.js"
];

const escapeClosingScript = (code) => code.replace(/<\/script>/gi, "<\\/script>");

const combinedJs = [
  ...orderedDataFiles.map((f) => fs.readFileSync(path.join(dataDir, f), "utf8")),
  appJs
]
  .map(escapeClosingScript)
  .join("\n\n");

let singleHtml = html.replace(
  /<link\s+rel="stylesheet"\s+href="styles\.css"\s*\/?>/i,
  () => `<style>\n${css}\n</style>`
);

singleHtml = singleHtml.replace(
  /(?:\s*<script\s+src="data\/[^"]+"><\/script>)+\s*<script\s+src="app\.js"><\/script>/i,
  () => `\n  <script>\n${combinedJs}\n  </script>`
);

if (singleHtml.includes('src="app.js"') || singleHtml.includes('href="styles.css"')) {
  throw new Error("Failed to inline assets into single-file HTML");
}

const singleOutPath = path.join(distDir, "xstk-mt2013-single.html");
fs.writeFileSync(singleOutPath, singleHtml, "utf8");

// 3. Build ZIP archive containing the static web app
const zipOutPath = path.join(distDir, "xstk-mt2013-quiz.zip");
if (fs.existsSync(zipOutPath)) {
  fs.unlinkSync(zipOutPath);
}

const psCmd = [
  "$ErrorActionPreference = 'Stop'",
  `Set-Location '${rootDir.replace(/'/g, "''")}'`,
  "Compress-Archive -Path @('index.html','styles.css','app.js','to-casio-5-a4.html','to-cong-thuc-5-a4.html','to-bai-mau-2-a4.html','README.md','data') -DestinationPath 'dist\\xstk-mt2013-quiz.zip' -CompressionLevel Optimal -Force"
].join("; ");

execFileSync("powershell.exe", ["-NoProfile", "-Command", psCmd], {
  stdio: "inherit"
});

const singleSizeKb = (fs.statSync(singleOutPath).size / 1024).toFixed(1);
const zipSizeKb = (fs.statSync(zipOutPath).size / 1024).toFixed(1);

console.log(`Built: ${singleOutPath} (${singleSizeKb} KB)`);
console.log(`Built: ${zipOutPath} (${zipSizeKb} KB)`);
console.log("PACKAGE_OK");
