import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const errors = [];
const checks = [];

function record(ok, label, detail = '') {
  checks.push({ ok, label, detail });
  if (!ok) errors.push(`${label}${detail ? `: ${detail}` : ''}`);
}

const htmlPages = [
  'index.html',
  'contact.html',
  'mentions-legales.html',
  'confidentialite.html',
  '404.html',
  'produits/sites-web.html',
  'produits/web-apps/hrm-plus.html',
  'produits/web-apps/nexere-erp.html'
];

const filesToScan = [
  ...htmlPages,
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

// 1. Verify all ./public/assets/..., ../public/assets/..., ../../public/assets/..., and https://beldimohamedlamine-ux.github.io/Softneer-dz/public/assets/... file references exist and are non-empty
const assetRegex = /(?:https:\/\/beldimohamedlamine-ux\.github\.io\/Softneer-dz|\.\.\/\.\.|\.\.|\.)\/public\/assets\/[A-Za-z0-9\-_.\/%]+\.(?:png|webp|avif|jpeg|jpg|svg|mp4|webm|vtt|ico)/g;
const referencedAssets = new Set();
for (const text of Object.values(contents)) {
  const matches = text.match(assetRegex) || [];
  for (const m of matches) {
    referencedAssets.add(m.replace(/^(?:https:\/\/beldimohamedlamine-ux\.github\.io\/Softneer-dz|(?:\.\.\/)+)/, './'));
  }
}

for (const assetRef of referencedAssets) {
  const decodedRel = decodeURIComponent(assetRef.replace(/^\.\//, ''));
  const fullPath = path.join(ROOT, decodedRel);
  const exists = fs.existsSync(fullPath) && fs.statSync(fullPath).size > 0;
  record(exists, `Asset check [${assetRef}]`, exists ? 'OK' : `Missing or empty at ${fullPath}`);
}

// 2. Index IDs per HTML page & verify all internal links (#anchor, ./..., ../...)
const idsByPage = Object.fromEntries(
  htmlPages.map((page) => [
    page,
    new Set([...contents[page].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))
  ])
);

for (const page of htmlPages) {
  const html = contents[page];
  const pageDir = path.posix.dirname(page);
  const hrefs = [...html.matchAll(/\shref="([^"]+)"/g)].map((m) => m[1]);

  for (const href of hrefs) {
    if (href.startsWith('#')) {
      const targetId = href.slice(1);
      record(idsByPage[page].has(targetId), `Local anchor [${page} -> ${href}]`, 'Target id missing');
    } else if (href.startsWith('./') || href.startsWith('../')) {
      if (href.includes('/public/') || href.includes('/src/')) continue;
      const [filePart, hashPart] = href.split('#');
      const [cleanFile] = filePart.split('?');
      const resolvedRel = path.posix.normalize(path.posix.join(pageDir === '.' ? '' : pageDir, cleanFile));
      const targetExists = fs.existsSync(path.join(ROOT, resolvedRel));
      record(targetExists, `Page link [${page} -> ${href}]`, `File ${resolvedRel} missing`);
      if (targetExists && hashPart && idsByPage[resolvedRel]) {
        record(
          idsByPage[resolvedRel].has(hashPart),
          `Cross-page anchor [${page} -> ${href}]`,
          `#${hashPart} missing in ${resolvedRel}`
        );
      }
    }
  }
}

// 3. Anti-AI / Anti-Placeholder / Prudent Compliance checks
const forbiddenPatterns = [
  /lorem ipsum/i,
  /révolutionnez votre futur/i,
  /propulsé par l'innovation/i,
  /example\.com/i,
  /555-01/i,
  /CERTIFIED RECORD/i,
  /\bSIRH\b/i,
  /[\u{1F300}-\u{1FAFF}]/u
];

for (const [rel, text] of Object.entries(contents)) {
  for (const pat of forbiddenPatterns) {
    const matched = pat.test(text);
    record(!matched, `Clean copy [${rel}] vs ${pat}`, matched ? 'Forbidden pattern found' : 'Clean');
  }
}

// 4. SEO, Uniqueness, JSON-LD, Accessibility & CLS checks on all HTML pages
const seenTitles = new Set();
const seenDescs = new Set();

for (const page of htmlPages) {
  const html = contents[page];
  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const descMatch = html.match(/<meta name="description" content="([^"]+)"/);

  record(Boolean(titleMatch), `[${page}] <title> present`);
  if (titleMatch) {
    record(!seenTitles.has(titleMatch[1]), `[${page}] unique <title>`, titleMatch[1]);
    seenTitles.add(titleMatch[1]);
  }

  record(Boolean(descMatch), `[${page}] <meta description> present`);
  if (descMatch) {
    record(!seenDescs.has(descMatch[1]), `[${page}] unique <meta description>`, descMatch[1]);
    seenDescs.add(descMatch[1]);
  }

  record(/<link rel="canonical"/.test(html), `[${page}] canonical link present`);
  record(
    /<meta property="og:site_name"/.test(html) &&
      /<meta property="og:type"/.test(html) &&
      /<meta property="og:url" content="https:\/\/beldimohamedlamine-ux\.github\.io\/Softneer-dz\//.test(html) &&
      /<meta property="og:title"/.test(html) &&
      /<meta property="og:description"/.test(html) &&
      /<meta property="og:image" content="https:\/\/beldimohamedlamine-ux\.github\.io\/Softneer-dz\/public\/assets\/[^"]+"/.test(html) &&
      /<meta property="og:image:width" content="1200"/.test(html) &&
      /<meta property="og:image:height" content="630"/.test(html) &&
      /<meta property="og:image:alt"/.test(html) &&
      /<meta name="twitter:card" content="summary_large_image"/.test(html),
    `[${page}] complete Open Graph & Twitter meta tags present`
  );

  if (page !== '404.html' && page !== 'mentions-legales.html' && page !== 'confidentialite.html') {
    record(/aria-current="page"/.test(html), `[${page}] active nav aria-current`);
  }

  // Validate JSON-LD if present
  const jsonLdMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  for (const m of jsonLdMatches) {
    let validJson = false;
    try {
      JSON.parse(m[1]);
      validJson = true;
    } catch {
      validJson = false;
    }
    record(validJson, `[${page}] valid JSON-LD`);
  }

  // Validate dialog sr-close & aria-label if dialog exists
  if (/<dialog\b/.test(html)) {
    record(/data-dialog-sr-close/.test(html) && /aria-label=/.test(html), `[${page}] accessible dialog close & label`);
  }

  const staticImgs = [...html.matchAll(/<img\b[^>]*>/gs)].map((m) => m[0]);
  for (const imgTag of staticImgs) {
    const hasAlt = /\balt="[^"]*"/.test(imgTag);
    const hasW = /\bwidth="\d+"/.test(imgTag);
    const hasH = /\bheight="\d+"/.test(imgTag);
    record(hasAlt && hasW && hasH, `[${page}] <img> attributes`, imgTag.replace(/\s+/g, ' ').slice(0, 80));
  }

  const staticVideos = [...html.matchAll(/<video\b[^>]*>/gs)].map((m) => m[0]);
  for (const vidTag of staticVideos) {
    const hasPreload = /\bpreload="metadata"/.test(vidTag);
    const hasPoster = /\bposter="[^"]+"/.test(vidTag);
    record(hasPreload && hasPoster, `[${page}] <video> CLS & preload`, vidTag.replace(/\s+/g, ' ').slice(0, 80));
  }
}

// 5. Verify owner's contact details remain intact & SEO files exist
record(
  contents['contact.html'].includes('beldimohamedlamine@gmail.com') &&
    contents['contact.html'].includes('+213 777 48 19 28'),
  'Owner contact info preserved on contact.html'
);
record(fs.existsSync(path.join(ROOT, 'robots.txt')), 'robots.txt exists');
record(fs.existsSync(path.join(ROOT, 'sitemap.xml')), 'sitemap.xml exists');
record(fs.existsSync(path.join(ROOT, '_headers')), '_headers exists');

// 6. Reduced motion & focus-visible checks in CSS
const allCss =
  contents['src/styles/tokens.css'] +
  contents['src/styles/base.css'] +
  contents['src/styles/layout.css'] +
  contents['src/styles/components.css'];

record(/prefers-reduced-motion:\s*reduce/.test(allCss), 'CSS prefers-reduced-motion support');
record(/:focus-visible/.test(allCss), 'CSS :focus-visible rules');

console.log(`Softneer QA Audit — ${checks.length} checks executed across ${htmlPages.length} pages (${referencedAssets.size} unique asset paths verified).`);
if (errors.length > 0) {
  console.error('\nFAILED CHECKS:');
  for (const err of errors) console.error(' -', err);
  process.exit(1);
} else {
  console.log('ALL CHECKS PASSED (0 missing assets, 0 broken links, valid SEO/JSON-LD, 0 anti-AI violations, 100% CLS & a11y attributes present).');
}
