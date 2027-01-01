import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://ledbanner.com';
const DIST = path.join(process.cwd(), 'dist');
const requested = process.argv.slice(2);
// Phase 1: only English is live. Later phases pass the finished locales.
const LANGS = requested.length ? requested : ['en'];

function pageUrl(rel) {
  if (rel === 'index.html') return `${SITE}/`;
  if (rel.endsWith('/index.html')) return `${SITE}/${rel.slice(0, -'index.html'.length)}`;
  return `${SITE}/${rel.replace(/\.html$/, '/')}`;
}

function linkTags(html) {
  const tags = [];
  const re = /<link\b[^>]*>/gi;
  let m;
  while ((m = re.exec(html))) tags.push(m[0]);
  return tags;
}

function attr(tag, name) {
  const re = new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, 'i');
  const m = tag.match(re);
  return m ? m[1] : null;
}

let failed = 0;
function check(cond, msg) {
  if (!cond) {
    failed += 1;
    console.error(`FAIL: ${msg}`);
  }
}

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(DIST);

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  const own = pageUrl(rel);

  const langMatch = html.match(/<html\b[^>]*\blang\s*=\s*"([^"]*)"/i);
  const htmlLang = langMatch ? langMatch[1] : null;

  const canonicalTags = linkTags(html).filter((t) => /\brel\s*=\s*"canonical"/i.test(t));
  const canonical = canonicalTags.length ? attr(canonicalTags[0], 'href') : null;

  const alternateTags = linkTags(html).filter((t) => /\brel\s*=\s*"alternate"/i.test(t));
  const hreflangByCode = {};
  for (const t of alternateTags) {
    const hf = attr(t, 'hreflang');
    const href = attr(t, 'href');
    if (hf && href) hreflangByCode[hf] = href;
  }

  const expectedLang = 'en';
  check(htmlLang === expectedLang, `${rel}: html lang="${htmlLang}, expected ${expectedLang}`);
  check(canonical === own, `${rel}: canonical="${canonical}, expected ${own}`);
  check(
    hreflangByCode['en'] === own,
    `${rel}: missing hreflang=en -> ${own} (got ${hreflangByCode['en']})`,
  );
  check(
    hreflangByCode['x-default'] === own,
    `${rel}: missing hreflang=x-default -> ${own} (got ${hreflangByCode['x-default']})`,
  );
  check(!own.includes('/en/'), `${rel}: URL must not contain /en/`);
}

if (failed) {
  console.error(`\n${failed} check(s) failed across ${htmlFiles.length} page(s)`);
  process.exit(1);
}
console.log(
  `check-i18n: PASS (${htmlFiles.length} page(s), langs: ${LANGS.join(', ')})`,
);
