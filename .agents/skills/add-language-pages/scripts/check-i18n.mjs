import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://ledbanner.com';
const DIST = path.join(process.cwd(), 'dist');
const requested = process.argv.slice(2);
const LANGS = requested.length ? requested : ['en'];
const DEFAULT_LANG = 'en';

function langFromUrl(rel) {
  for (const l of LANGS) {
    if (l === DEFAULT_LANG) continue;
    if (rel === `${l}/index.html` || rel.startsWith(`${l}/`)) return l;
  }
  return DEFAULT_LANG;
}

function pageUrl(rel, lang) {
  // Always strip the source file's lang prefix, then add the target lang prefix
  const srcLang = langFromUrl(rel);
  let cleanRel = rel;
  if (srcLang !== DEFAULT_LANG) {
    cleanRel = rel.replace(new RegExp(`^${srcLang}/`), '');
  }
  const prefix = lang === DEFAULT_LANG ? '' : `${lang}/`;
  if (cleanRel === 'index.html') return `${SITE}/${prefix}`;
  if (cleanRel.endsWith('/index.html')) return `${SITE}/${prefix}${cleanRel.slice(0, -'index.html'.length)}`;
  return `${SITE}/${prefix}${cleanRel.replace(/\.html$/, '/')}`;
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
  const lang = langFromUrl(rel);
  const own = pageUrl(rel, lang);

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

  // html lang must match the URL language
  check(htmlLang === lang, `${rel}: html lang="${htmlLang}, expected ${lang}`);
  // canonical must be self-referential
  check(canonical === own, `${rel}: canonical="${canonical}, expected ${own}`);
  // every supported language must have an hreflang alternate pointing to its own URL
  for (const l of LANGS) {
    const expectedHref = pageUrl(rel, l);
    check(hreflangByCode[l] === expectedHref, `${rel}: missing hreflang=${l} -> ${expectedHref} (got ${hreflangByCode[l]})`);
  }
  // x-default must point to the default locale version
  const xDefaultHref = pageUrl(rel, DEFAULT_LANG);
  check(hreflangByCode['x-default'] === xDefaultHref, `${rel}: missing hreflang=x-default -> ${xDefaultHref} (got ${hreflangByCode['x-default']})`);
  // default locale URLs must not contain /en/
  if (lang === DEFAULT_LANG) {
    check(!own.includes('/en/'), `${rel}: default-locale URL must not contain /en/`);
  }
}

if (failed) {
  console.error(`\n${failed} check(s) failed across ${htmlFiles.length} page(s)`);
  process.exit(1);
}
console.log(
  `check-i18n: PASS (${htmlFiles.length} page(s), langs: ${LANGS.join(', ')})`,
);
