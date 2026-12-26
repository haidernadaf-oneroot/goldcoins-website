#!/usr/bin/env node
/**
 * PRE-FLIGHT GATE
 *
 * This is the mechanism that stops the new website ever repeating what
 * happened to the old one: theme-demo pages, lorem ipsum, "0 Acres",
 * "From /night" and a Swiss phone number, all live and indexed for two years.
 *
 *   npm run build   → runs this. Fails the build on any BLOCKER.
 *   npm run gate    → runs this alone against an existing dist/.
 *
 * BLOCKERS stop a deploy. WARNINGS are things to fix before go-live but do
 * not stop you testing locally.
 */
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname, basename } from 'node:path';

const DIST = 'dist';
const isCI = process.argv.includes('--strict') || process.env.GOLDCOINS_STRICT === '1';

if (!existsSync(DIST)) { console.error('✗ dist/ not found. Run `npx astro build` first.'); process.exit(1); }

const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
/* Search-engine ownership tokens (Google Search Console, Bing, Yandex) are
   served as .html but are not pages: one line of text, no title, no h1. They
   are dropped verbatim into public/ by whoever verifies a property, so the page
   audit has to skip them or the next verification breaks the build. Matched on
   the bare file name, so the test behaves identically on Windows and Linux. */
const VERIFICATION_FILE = /^(google[0-9a-z]+|BingSiteAuth|yandex_[0-9a-z]+)\.html$/i;
const htmlFiles = walk(DIST)
  .filter((f) => extname(f) === '.html')
  .filter((f) => !VERIFICATION_FILE.test(basename(f)));

const blockers = [];
const warnings = [];
const add = (list, page, msg) => list.push({ page: page.replace(/^dist/, '') || '/', msg });

/* ---- 1. Banned strings — the old site's actual failures ---------------- */
const BANNED = [
  { re: /lorem ipsum/i,                    label: 'Lorem ipsum placeholder text' },
  { re: /Integer tincidunt|Cras dapibus|Vivamus elementum/i, label: 'Latin placeholder text' },
  { re: /cozystay|loftocean/i,             label: 'Theme-vendor reference (cozystay/loftocean)' },
  { re: /\+41[\s\-]?22/,                   label: 'Swiss phone number from the theme demo' },
  { re: /Fiji Surf|snorkeling|this island/i, label: 'Fijian island resort demo content' },
  { re: /From\s*\/night/,                  label: '"From /night" with no price' },
  { re: /\$\s?\d{2,}/,                     label: 'US dollar price' },
  { re: /__PENDING__/,                     label: 'Unrendered PENDING sentinel' },
  { re: /\[\[CONFIRM\]\]/,                 label: 'Unstripped [[CONFIRM]] marker' },
  { re: />\s*0\s+(Acres|Rooms|Venues|Restaurants)/i, label: 'Zero-value statistic counter' },
  { re: /A frequently asked question/i,    label: 'Placeholder FAQ text' },
  { re: /\bTODO\b|\bFIXME\b/,              label: 'TODO/FIXME left in output' },
  { re: /undefined|NaN/,                   label: 'undefined or NaN rendered' },
  { re: /Sample Home Page|coming soon|Great things are on the horizon/i, label: 'Placeholder page content' },
];

/* ---- 2. Per-page structural checks ------------------------------------ */
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const body = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<!--[\s\S]*?-->/g, '');

  for (const b of BANNED) if (b.re.test(body)) add(blockers, file, b.label);

  const h1s = [...body.matchAll(/<h1[\s>]/gi)].length;
  if (h1s === 0) add(blockers, file, 'No <h1> on the page');
  if (h1s > 1)  add(blockers, file, `${h1s} <h1> tags — there must be exactly one`);

  const title = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  if (!title) add(blockers, file, 'Missing <title>');
  else {
    const len = title.replace(/&amp;/g, '&').length;
    if (len < 40 || len > 65) add(warnings, file, `Title is ${len} chars (target 50-60): "${title}"`);
  }

  const desc = html.match(/<meta name="description" content="([\s\S]*?)"/i)?.[1];
  if (!desc) add(blockers, file, 'Missing meta description');
  else {
    const len = desc.replace(/&amp;/g, '&').length;
    if (len < 120 || len > 165) add(warnings, file, `Meta description is ${len} chars (target 140-155)`);
  }

  if (!/rel="canonical"/i.test(html)) add(blockers, file, 'Missing canonical link');

  // Heading level skips
  const levels = [...body.matchAll(/<h([1-6])[\s>]/gi)].map((m) => Number(m[1]));
  for (let i = 1; i < levels.length; i++) {
    if (levels[i] - levels[i - 1] > 1) { add(warnings, file, `Heading jumps h${levels[i-1]} → h${levels[i]}`); break; }
  }

  // Images must carry alt and dimensions
  for (const img of body.match(/<img\b[^>]*>/gi) ?? []) {
    if (!/\salt=/i.test(img)) add(blockers, file, 'An <img> has no alt attribute');
    if (!/\swidth=/i.test(img) && !/aspect-ratio/i.test(img)) add(warnings, file, 'An <img> has no width/height or aspect-ratio (CLS risk)');
  }

  // JSON-LD must parse
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); } catch { add(blockers, file, 'Invalid JSON-LD'); }
  }

  // WhatsApp link format — the old site's links were malformed
  if (/wa\.me\/\+/.test(html)) add(blockers, file, 'wa.me link contains "+" — it must be digits only');
}

/* ---- 3. Site-wide data completeness ----------------------------------- */
const src = (f) => existsSync(f) ? readFileSync(f, 'utf8') : '';
const pendingIn = (f, label) => {
  const t = src(f);
  const n = (t.match(/__PENDING__/g) ?? []).length + (t.match(/PENDING as /g) ?? []).length;
  if (n) add(warnings, 'data', `${label}: ${n} value(s) still PENDING`);
  return n;
};
pendingIn('src/config/site.ts', 'src/config/site.ts');
pendingIn('src/data/rooms.ts', 'src/data/rooms.ts (room prices/sizes)');
pendingIn('src/data/packages.ts', 'src/data/packages.ts (package prices)');
pendingIn('src/data/activities.ts', 'src/data/activities.ts (activity prices)');

const confirmCount = (src('src/data/faqs.ts').match(/\[\[CONFIRM\]\]/g) ?? []).length
                   + (src('src/data/rooms.ts').match(/\[\[CONFIRM\]\]/g) ?? []).length;
if (confirmCount) add(warnings, 'data', `${confirmCount} answer(s) still carry a [[CONFIRM]] marker`);

const testimonials = (src('src/data/testimonials.ts').match(/authorName/g) ?? []).length;
if (testimonials < 6) add(warnings, 'data', `Only ${testimonials} testimonial(s). Target at least 6, each with a real name, occasion and date.`);

const photoNeeded = htmlFiles.reduce((n, f) => n + (readFileSync(f, 'utf8').match(/photo-needed__tag/g) ?? []).length, 0);
if (photoNeeded) add(warnings, 'media', `${photoNeeded} image slot(s) have no photograph yet`);

/* ---- 3b. SEO integrity ------------------------------------------------ */
const routeOf = (f) => (f.replace(/^dist/, '').replace(/index\.html$/, '') || '/');
const titles = new Map(), descs = new Map(), inbound = new Map(), outbound = new Map();

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const route = routeOf(file);
  const t = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim();
  const d = html.match(/<meta name="description" content="([\s\S]*?)"/i)?.[1];
  if (t) (titles.get(t) ?? titles.set(t, []).get(t)).push(route);
  if (d) (descs.get(d) ?? descs.set(d, []).get(d)).push(route);

  // internal link graph (main content only — ignore header/footer chrome)
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? '';
  const links = new Set([...main.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]));
  outbound.set(route, links.size);
  for (const l of links) {
    if (l === route) continue;
    inbound.set(l, (inbound.get(l) ?? 0) + 1);
  }

  if (!/property="og:image"/i.test(html)) add(warnings, file, 'No og:image');
}

for (const [t, routes] of titles) if (routes.length > 1)
  add(blockers, routes[0], `Duplicate <title> on ${routes.length} pages: "${t.slice(0, 60)}…" (${routes.join(', ')})`);
for (const [d, routes] of descs) if (routes.length > 1)
  add(blockers, routes[0], `Duplicate meta description on ${routes.length} pages (${routes.join(', ')})`);

// Orphan pages and thin internal linking
const skipOrphan = new Set(['/', '/404.html', '/design-system/', '/enquiry-thanks/']); // enquiry-thanks is noindex; reached only via the form redirect
for (const file of htmlFiles) {
  const route = routeOf(file);
  if (skipOrphan.has(route)) continue;
  if (!inbound.get(route)) add(warnings, route, 'Orphan page — no internal link points to it from any page’s main content');
  if ((outbound.get(route) ?? 0) < 3) add(warnings, route, `Only ${outbound.get(route) ?? 0} internal link(s) out of this page (target 3+)`);
}

// Keyword map: one primary keyword per page, every page mapped
const kwSrc = src('src/data/keywordMap.ts');
const primaries = [...kwSrc.matchAll(/primary:\s*'([^']+)'/g)].map((m) => m[1]);
const mappedRoutes = [...kwSrc.matchAll(/route:\s*'([^']+)'/g)].map((m) => m[1]);
const dupKw = primaries.filter((k, i) => primaries.indexOf(k) !== i);
for (const k of new Set(dupKw))
  add(blockers, 'seo', `Two pages target the same primary keyword: "${k}" — that is keyword cannibalisation`);
for (const file of htmlFiles) {
  const route = routeOf(file);
  if (route === '/404.html' || route.startsWith('/design-system') || route === '/enquiry-thanks/') continue;
  if (!mappedRoutes.includes(route)) add(warnings, route, 'Route missing from src/data/keywordMap.ts');
}

// Image file names must be descriptive, not camera dumps
const badName = /(^|\/)(img[_-]?\d|dsc[_-]?\d|dscn|p\d{7}|photo[_-]?\d|image[_-]?\d|whatsapp|screenshot|untitled|copy|final\d*|new\d*)/i;
for (const f of walk(DIST).filter((f) => ['.jpg','.jpeg','.png','.webp','.avif'].includes(extname(f)))) {
  const bn = f.split('/').pop();
  if (badName.test(bn)) add(blockers, f.replace(/^dist/, ''), `Non-descriptive image file name: ${bn} — rename it for SEO (run npm run media)`);
  if (/[A-Z]|\s|_/.test(bn.replace(/\.[a-z]+$/, ''))) add(warnings, f.replace(/^dist/, ''), `Image file name should be lowercase-hyphenated: ${bn}`);
}

/* ---- 4. Required files ------------------------------------------------- */
for (const f of ['dist/robots.txt', 'dist/sitemap-index.xml', 'dist/404.html', 'dist/_redirects', 'dist/llms.txt']) {
  if (!existsSync(f)) add(blockers, 'build', `Missing ${f}`);
}
if (existsSync('dist/robots.txt') && !/Sitemap:/i.test(readFileSync('dist/robots.txt', 'utf8'))) {
  add(blockers, 'build', 'robots.txt has no Sitemap: directive');
}

/* ---- 5. Weight budgets ------------------------------------------------- */
const jsBytes = walk(DIST).filter((f) => extname(f) === '.js').reduce((n, f) => n + statSync(f).size, 0);
if (jsBytes > 200_000) add(warnings, 'perf', `Total JS is ${(jsBytes/1024).toFixed(0)} KB across the site`);
for (const f of walk(DIST).filter((f) => ['.jpg','.jpeg','.png','.webp','.avif'].includes(extname(f)))) {
  const kb = statSync(f).size / 1024;
  if (kb > 300) add(warnings, 'perf', `${f.replace(/^dist/,'')} is ${kb.toFixed(0)} KB (budget 300 KB)`);
}

/* ---- Report ------------------------------------------------------------ */
const group = (list) => list.reduce((m, x) => ((m[x.msg] ??= []).push(x.page), m), {});
const print = (title, list, icon) => {
  if (!list.length) return;
  console.log(`\n${icon} ${title} (${list.length})`);
  for (const [msg, pages] of Object.entries(group(list))) {
    const u = [...new Set(pages)];
    console.log(`   • ${msg}`);
    console.log(`     ${u.slice(0, 6).join(', ')}${u.length > 6 ? ` … +${u.length - 6} more` : ''}`);
  }
};

console.log(`\n──────────────────────────────────────────────────────────`);
console.log(` Gold Coins pre-flight gate — ${htmlFiles.length} pages checked`);
console.log(`──────────────────────────────────────────────────────────`);
print('BLOCKERS — must be fixed before the domain is switched', blockers, '✗');
print('TO DO BEFORE GO-LIVE — real content still needed', warnings, '⚠');

if (!blockers.length && !warnings.length) console.log('\n✓ Everything passes. This build is safe to put on the domain.');
else if (!blockers.length) console.log('\n✓ No blockers. Safe to test and review locally.\n  The warnings above are the real content still owed before go-live.');

if (blockers.length) { console.log('\n✗ Build FAILED the gate.\n'); process.exit(1); }
if (isCI && warnings.length) { console.log('\n✗ Strict mode: warnings are fatal before go-live.\n'); process.exit(1); }
console.log('');
