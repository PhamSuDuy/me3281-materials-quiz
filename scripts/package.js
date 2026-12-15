const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const dataDir = path.join(rootDir, "data");

execFileSync(process.execPath, [path.join(__dirname, "validate.js")], {
  stdio: "inherit"
});

fs.mkdirSync(distDir, { recursive: true });

const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
const css = fs.readFileSync(path.join(rootDir, "styles.css"), "utf8");
const appJs = fs.readFileSync(path.join(rootDir, "app.js"), "utf8");

const dataOrder = [
  "diagrams.js",
  "lesson-diagrams.js",
  "lessons.js",
  "problems-1.js",
  "problems-2.js",
  "problems-3.js",
  "cheatsheet.js"
];

const escapeClosingScript = (code) => code.replace(/<\/script>/gi, "<\\/script>");

const combinedJs = [
  ...dataOrder.map((f) => fs.readFileSync(path.join(dataDir, f), "utf8")),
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

const singleOutPath = path.join(distDir, "plc-review-single.html");
fs.writeFileSync(singleOutPath, singleHtml, "utf8");

const zipOutPath = path.join(distDir, "plc-review-s7-300.zip");
if (fs.existsSync(zipOutPath)) {
  fs.unlinkSync(zipOutPath);
}

const psCmd = [
  "$ErrorActionPreference = 'Stop'",
  `Set-Location '${rootDir.replace(/'/g, "''")}'`,
  "Compress-Archive -Path @('index.html','styles.css','app.js','README.md','data') -DestinationPath 'dist\\plc-review-s7-300.zip' -CompressionLevel Optimal -Force"
].join("; ");

execFileSync("powershell.exe", ["-NoProfile", "-Command", psCmd], {
  stdio: "inherit"
});

console.log(`Built: ${singleOutPath} (${(fs.statSync(singleOutPath).size / 1024).toFixed(1)} KB)`);
console.log(`Built: ${zipOutPath} (${(fs.statSync(zipOutPath).size / 1024).toFixed(1)} KB)`);
console.log("PACKAGE_OK");
