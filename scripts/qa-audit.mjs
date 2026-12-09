import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const errors = [];
const checks = [];

function record(ok, label, detail = '') {
  checks.push({ ok, label, detail });
  if (!ok) errors.push(`${label}${detail ? `: ${detail}` : ''}`);
}

const filesToScan = [
  'index.html',
  'src/main.js',
  'src/data/projects.js',
  'src/styles/tokens.css',
  'src/styles/base.css',
  'src/styles/layout.css',
  'src/styles/components.css'
];

const contents = Object.fromEntries(
  filesToScan.map((rel) => [rel, fs.readFileSync(path.join(ROOT, rel), 'utf8')])
);

// 1. Verify all ./public/assets/... file references exist and are non-empty
const assetRegex = /\.\/public\/assets\/[A-Za-z0-9\-_.\/%]+\.(?:png|webp|jpeg|jpg|svg|mp4|webm|ico)/g;
const referencedAssets = new Set();
for (const [rel, text] of Object.entries(contents)) {
  const matches = text.match(assetRegex) || [];
  for (const m of matches) referencedAssets.add(m);
}

for (const assetRef of referencedAssets) {
  const decodedRel = decodeURIComponent(assetRef.replace(/^\.\//, ''));
  const fullPath = path.join(ROOT, decodedRel);
  const exists = fs.existsSync(fullPath) && fs.statSync(fullPath).size > 0;
  record(exists, `Asset check [${assetRef}]`, exists ? 'OK' : `Missing or empty at ${fullPath}`);
}

// 2. Verify all internal #anchor links in index.html resolve to existing id="..."
const html = contents['index.html'];
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const anchors = [...html.matchAll(/\shref="#([^"]+)"/g)].map((m) => m[1]);
for (const anchor of anchors) {
  record(ids.has(anchor), `Anchor check [#${anchor}]`, ids.has(anchor) ? 'OK' : 'Target id missing');
}

// 3. Anti-AI / Anti-Placeholder checks
const forbiddenPatterns = [
  /lorem ipsum/i,
  /révolutionnez votre futur/i,
  /propulsé par l'innovation/i,
  /example\.com/i,
  /555-01/i,
  /[\u{1F300}-\u{1FAFF}]/u
];

for (const [rel, text] of Object.entries(contents)) {
  for (const pat of forbiddenPatterns) {
    const matched = pat.test(text);
    record(!matched, `Anti-AI / Clean copy [${rel}] vs ${pat}`, matched ? 'Forbidden pattern found' : 'Clean');
  }
}

// 4. Accessibility & CLS checks on HTML and templates
const staticImgs = [...html.matchAll(/<img\b[^>]*>/gs)].map((m) => m[0]);
for (const imgTag of staticImgs) {
  const hasAlt = /\balt="[^"]*"/.test(imgTag);
  const hasW = /\bwidth="\d+"/.test(imgTag);
  const hasH = /\bheight="\d+"/.test(imgTag);
  record(hasAlt && hasW && hasH, `Static <img> attributes`, imgTag.replace(/\s+/g, ' ').slice(0, 90));
}

const staticVideos = [...html.matchAll(/<video\b[^>]*>/gs)].map((m) => m[0]);
for (const vidTag of staticVideos) {
  const hasPreload = /\bpreload="metadata"/.test(vidTag);
  const hasPoster = /\bposter="[^"]+"/.test(vidTag);
  record(hasPreload && hasPoster, `Static <video> CLS & preload`, vidTag.replace(/\s+/g, ' ').slice(0, 90));
}

// 5. Reduced motion & focus-visible checks in CSS
const allCss =
  contents['src/styles/tokens.css'] +
  contents['src/styles/base.css'] +
  contents['src/styles/layout.css'] +
  contents['src/styles/components.css'];

record(/prefers-reduced-motion:\s*reduce/.test(allCss), 'CSS prefers-reduced-motion support');
record(/:focus-visible/.test(allCss), 'CSS :focus-visible rules');

console.log(`Softneer QA Audit — ${checks.length} checks executed (${referencedAssets.size} unique asset paths verified).`);
if (errors.length > 0) {
  console.error('\nFAILED CHECKS:');
  for (const err of errors) console.error(' -', err);
  process.exit(1);
} else {
  console.log('ALL CHECKS PASSED (0 missing assets, 0 dead anchors, 0 anti-AI violations, 100% CLS & a11y attributes present).');
}
