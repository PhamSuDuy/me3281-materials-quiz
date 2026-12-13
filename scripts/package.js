const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const dataDir = path.join(rootDir, "data");

// 1. Validate question bank first
execFileSync(process.execPath, [path.join(__dirname, "validate.js")], {
  stdio: "inherit"
});

fs.mkdirSync(distDir, { recursive: true });

// 2. Build self-contained single-file HTML
const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
const css = fs.readFileSync(path.join(rootDir, "styles.css"), "utf8");
const appJs = fs.readFileSync(path.join(rootDir, "app.js"), "utf8");

const questionFiles = fs
  .readdirSync(dataDir)
  .filter((f) => /^questions-\d+\.js$/.test(f))
  .sort((a, b) => parseInt(a.match(/\d+/)[0], 10) - parseInt(b.match(/\d+/)[0], 10));

const escapeClosingScript = (code) => code.replace(/<\/script>/gi, "<\\/script>");

const combinedJs = [
  ...questionFiles.map((f) => fs.readFileSync(path.join(dataDir, f), "utf8")),
  appJs
]
  .map(escapeClosingScript)
  .join("\n\n");

let singleHtml = html.replace(
  /<link\s+rel="stylesheet"\s+href="styles\.css"\s*\/?>/i,
  () => `<style>\n${css}\n</style>`
);

singleHtml = singleHtml.replace(
  /(?:\s*<script\s+src="data\/questions-\d+\.js"><\/script>)+\s*<script\s+src="app\.js"><\/script>/i,
  () => `\n  <script>\n${combinedJs}\n  </script>`
);

const singleOutPath = path.join(distDir, "materials-quiz-single.html");
fs.writeFileSync(singleOutPath, singleHtml, "utf8");

// 3. Build ZIP archive containing the clean static web app
const zipOutPath = path.join(distDir, "materials-quiz-me3281.zip");
if (fs.existsSync(zipOutPath)) {
  fs.unlinkSync(zipOutPath);
}

const psCmd = [
  "$ErrorActionPreference = 'Stop'",
  `Set-Location '${rootDir.replace(/'/g, "''")}'`,
  "Compress-Archive -Path @('index.html','styles.css','app.js','README.md','data') -DestinationPath 'dist\\materials-quiz-me3281.zip' -CompressionLevel Optimal -Force"
].join("; ");

execFileSync("powershell.exe", ["-NoProfile", "-Command", psCmd], {
  stdio: "inherit"
});

const singleSizeKb = (fs.statSync(singleOutPath).size / 1024).toFixed(1);
const zipSizeKb = (fs.statSync(zipOutPath).size / 1024).toFixed(1);

console.log(`Built: ${singleOutPath} (${singleSizeKb} KB)`);
console.log(`Built: ${zipOutPath} (${zipSizeKb} KB)`);
console.log("PACKAGE_OK");
