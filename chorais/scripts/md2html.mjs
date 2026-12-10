// md2html — converts the generated draft foundations estate (website/chorais
// markdown, CHORAIS-WEBSITE-GENERATION-01 output) into sibling .html pages in
// the Chorais Stage theme used by the hand-written custom/ pages.
//
// Scope: concepts/ learning/ foundations/ reference/ publication/ evidence/
// distinctions/ relationships/ generated/ and master-index.md. index.md is
// skipped (the hand-written homepage is the site index) and README.md is not
// site content.
//
// The converter is presentational only. It never rewrites estate content:
// every markdown line is rendered verbatim except (a) the duplicated draft
// banner and in-body navigation block, which the page chrome carries instead,
// and (b) relative .md link targets, rewritten to their .html siblings.
//
// Usage: node chorais/scripts/md2html.mjs [website-root]
//   website-root defaults to the parent of this script's scripts/ directory.

import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', process.argv[2] ?? '..');
const CHORAIS = path.join(ROOT, 'chorais');
const ASSETS = path.join(CHORAIS, 'assets');
const DIRECTORIES = ['concepts', 'learning', 'foundations', 'reference', 'publication', 'evidence', 'distinctions', 'relationships', 'generated'];

const escape = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

const parseFrontmatter = lines => {
  if (lines[0]?.trim() !== '---') return {meta: {}, body: lines};
  const end = lines.indexOf('---', 1);
  if (end === -1) return {meta: {}, body: lines};
  const meta = {};
  for (const line of lines.slice(1, end)) {
    const match = line.match(/^([a-z_]+):\s*(.*)$/);
    if (match) meta[match[1]] = match[2].replace(/^"|"$/g, '');
  }
  return {meta, body: lines.slice(end + 1)};
};

// Strip the boilerplate the chrome re-provides: the draft banner, the
// no-approval line, and the [Home](../index.md) navigation block.
const stripBoilerplate = lines => {
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\*\*DRAFT \/ PRE-RC \/ PENDING REVIEW\*\*\s*$/.test(line)) {
      while (i + 1 < lines.length && /^No publication approval/.test(lines[i + 1])) i++;
      continue;
    }
    if (/^\[Home\]\(\.\.\/index\.md\)/.test(line)) {
      while (i + 1 < lines.length && lines[i + 1].trim() !== '') i++;
      continue;
    }
    out.push(line);
  }
  return out;
};

const rewriteTarget = target => {
  const hash = target.indexOf('#');
  const file = hash === -1 ? target : target.slice(0, hash);
  if (!file.endsWith('.md')) return target;
  const rewritten = file.replace(/\.md$/, '.html');
  return hash === -1 ? rewritten : rewritten + target.slice(hash);
};

// Links that escape the website root target the chorais repository checkout
// (the estate's documented "original source links require the repository").
// They render as inert references, never as dead anchors.
const resolveLink = (target, pageDir) => {
  if (/^(https?:|mailto:|#)/.test(target)) return {kind: 'external', target};
  const resolved = path.resolve(pageDir, target);
  const inside = resolved === CHORAIS || resolved.startsWith(CHORAIS + path.sep);
  if (!inside) return {kind: 'repo', target};
  return {kind: 'site', target: rewriteTarget(target)};
};

const inline = (text, seen, pageDir) => {
  let s = escape(text);
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, target) => {
    const link = resolveLink(target, pageDir);
    if (link.kind === 'repo') return `<code class="repo-ref" title="Repository source — requires the chorais repository checkout">${escape(target)}</code>`;
    if (link.kind === 'external') return `<a href="${escape(target)}">${label}</a>`;
    seen.links.push(link.target);
    return `<a href="${escape(link.target)}">${label}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[\s(])\*([^*\s][^*]*)\*(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>');
  s = s.replace(/(^|[\s(])_([^_\s][^_]*)_(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, n) => `<code>${codes[Number(n)]}</code>`);
  seen.links.push(...[...s.matchAll(/href="([^"]+)"/g)].map(m => m[1]));
  return s;
};

// Section voice accents: the five-voice palette maps onto section roles
// (chorais-theme.md): Learning=Perspective (amber), Reference=Constraints
// (blue), Foundations=Values (violet), Evidence=Experience (ivory); sections
// without an override keep the Knowledge cyan default.
const ACCENTS = {'Learning': 'amber', 'Reference': 'blue', 'Foundations': 'violet', 'Evidence': 'ivory'};
// Sections given curated prev/next reading order, taken from each section's
// own index list, falling back to master-index.md section order.
const ORDER_SECTIONS = ['foundations', 'learning', 'reference'];

// Presentational markdown subset matching what the estate actually uses:
// headings, fenced code blocks, paragraphs, flat lists, pipe tables, blockquotes, rules.
// GitHub-style heading slugs so `file.md#fragment` links land after .html rewrite:
// lowercase, strip non-word chars (JS \w is ASCII), spaces become single hyphens,
// repeats deduped with -1/-2 suffixes exactly as GitHub renders them.
const slugify = text => text
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/`([^`]*)`/g, '$1')
  .replace(/\*\*([^*]*)\*\*/g, '$1')
  .replace(/\*([^*]*)\*/g, '$1')
  .trim().toLowerCase()
  .replace(/[^\w\- ]/g, '')
  .replace(/ /g, '-');

const render = (lines, seen, pageDir) => {
  const slugs = seen.slugs ?? (seen.slugs = new Map());
  const out = [];
  let i = 0;
  const cells = line => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
  while (i < lines.length) {
    const line = lines[i];
    const fence = line.match(/^\s*```\s*(\S*)\s*$/);
    if (fence) {
      const lang = fence[1];
      const body = [];
      i++;
      while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) body.push(lines[i++]);
      i++; // closing fence
      const cls = lang ? ` class="language-${lang}"` : '';
      out.push(`<pre><code${cls}>${escape(body.join('\n'))}</code></pre>`);
    } else if (/^(#{1,6})\s+(.*)$/.test(line)) {
      const heading = line.match(/^(#{1,6})\s+(.*)$/);
      const html = inline(heading[2], seen, pageDir);
      const slug = slugify(heading[2]);
      const tag = `h${heading[1].length}`;
      if (slug) {
        const count = slugs.get(slug) ?? 0;
        slugs.set(slug, count + 1);
        out.push(`<${tag} id="${count ? `${slug}-${count}` : slug}">${html}</${tag}>`);
      } else {
        out.push(`<${tag}>${html}</${tag}>`);
      }
      i++;
    } else if (/^\s*\|.*\|\s*$/.test(line)) {
      const block = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) block.push(cells(lines[i++]));
      const sep = block.length > 1 && block[1].every(c => /^:?-{2,}:?$/.test(c));
      const row = (r, tag) => `<tr>${r.map(c => `<${tag}>${inline(c, seen, pageDir)}</${tag}>`).join('')}</tr>`;
      const body = sep ? [block[0], ...block.slice(2)] : block;
      out.push(`<div class="table-scroll"><table>${sep ? `<thead>${row(body[0], 'th')}</thead>` : ''}<tbody>${body.slice(sep ? 1 : 0).map(r => row(r, 'td')).join('')}</tbody></table></div>`);
    } else if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*]\s+/, ''));
      const rendered = items.map(item => inline(item, seen, pageDir));
      // Index pages present pure-link lists as tile hubs instead of bullets.
      if (seen.isIndex && rendered.every(r => /^<a /.test(r))) {
        out.push(`<ul class="link-tiles">${rendered.map(r => {
          const m = r.match(/^(<a [^>]*>.*?<\/a>)([\s\S]*)$/);
          const rest = m[2].replace(/^[:\s]+/, '').trim();
          return `<li>${m[1]}${rest ? `<span>${rest}</span>` : ''}</li>`;
        }).join('')}</ul>`);
      } else {
        out.push(`<ul>${rendered.map(r => `<li>${r}</li>`).join('')}</ul>`);
      }
    } else if (/^\s*\d+[.)]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+[.)]\s+/, ''));
      out.push(`<ol>${items.map(item => `<li>${inline(item, seen, pageDir)}</li>`).join('')}</ol>`);
    } else if (/^\s*>/.test(line)) {
      const quoted = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) quoted.push(lines[i++].replace(/^\s*>\s?/, ''));
      out.push(`<blockquote>${render(quoted, seen, pageDir)}</blockquote>`);
    } else if (/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(line) && i > 0) {
      out.push('<hr>');
      i++;
    } else if (line.trim() === '') {
      i++;
    } else {
      const paragraph = [];
      while (i < lines.length && lines[i].trim() !== '' && !/^(#{1,6}\s|\s*\|.*\|\s*$|\s*[-*]\s+|\s*\d+[.)]\s+|\s*>)/.test(lines[i])) paragraph.push(lines[i++]);
      out.push(`<p>${inline(paragraph.join(' ').trim(), seen, pageDir)}</p>`);
    }
  }
  return out.join('\n');
};

const page = (meta, bodyHtml, rel) => {
  const status = [meta.status, meta.publication_stage, meta.publication_status].filter(Boolean).join(' · ');
  const accent = ACCENTS[meta.category] ? ` hero--${ACCENTS[meta.category]}` : '';
  const provenance = Object.entries(meta).map(([key, value]) => `<dt>${escape(key)}</dt><dd>${escape(value)}</dd>`).join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${escape(meta.title ?? 'Chorais draft foundations estate')} — Chorais draft documentation.">
<title>${escape(meta.title ?? 'Chorais')} · Chorais</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600&display=swap">
<link rel="stylesheet" href="${rel}assets/site.css">
<link rel="icon" href="${rel}assets/chorais-logo.png" type="image/png">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>

<header class="site-head">
  <a class="brand" href="${rel}index.html"><img class="brand-logo" src="${rel}assets/chorais-logo.png" alt="Chorais"></a>
      <a class="brand flex-justify" href="${rel}index.html"><small>By means of choruses</small></a>
  <nav class="site-nav" aria-label="Main">
    <ul>
      <li><a href="${rel}index.html">Home</a></li>
      <li><a href="${rel}custom/what-is-chorais.html">What is Chorais</a></li>
      <li><a href="${rel}custom/audiences.html">Audiences</a></li>
      <li><a href="${rel}master-index.html">Draft library</a></li>
    </ul>
  </nav>
</header>

<main id="main">

  <section class="hero hero--slim${accent}">
    <img class="hero-fabric" src="${rel}assets/hero-fabric.svg" alt="" aria-hidden="true" focusable="false">
    <div class="hero-inner hero-content">
      <p class="hero-kicker">${escape(meta.category ?? 'Foundations')}</p>
      <h1>${escape(meta.title ?? 'Untitled')}</h1>
      <p class="sub">${escape(status || 'Draft')}</p>
    </div>
  </section>

  <div class="wrap wrap--narrow">
    <div class="prose">
${bodyHtml}
      <aside class="signal-note">
        <p><strong>Basis:</strong> generated page of the draft foundations estate (CHORAIS-WEBSITE-GENERATION-01, 2026-12-01), ${escape(status || 'Draft')}. No publication or authority approval is implied.</p>
      </aside>
      <details>
        <summary>Generation provenance</summary>
        <dl class="provenance">${provenance}</dl>
      </details>
    </div>
  </div>

</main>

<footer class="site-foot">
  <div class="wrap">
    <p>Chorais · draft foundations estate. Hand-written guides live under <a href="${rel}custom/what-is-chorais.html">What is Chorais</a> and <a href="${rel}custom/audiences.html">For every audience</a>.</p>
  </div>
</footer>

</body>
</html>
`;
};

// Pre-pass: curated reading order for ORDER_SECTIONS. Each section's own
// index list is authoritative; master-index.md section lists are the fallback
// (reference/index.md carries its links as inline prose, not a list).
const titles = new Map();
const orders = new Map();
for (const dir of ORDER_SECTIONS) {
  const idx = path.join(CHORAIS, dir, 'index.md');
  if (!fs.existsSync(idx)) continue;
  const {body} = parseFrontmatter(fs.readFileSync(idx, 'utf8').split('\n'));
  const items = [];
  for (const line of body) {
    const m = line.match(/^\s*[-*]\s+\[([^\]]+)\]\(([^)#\s]+\.md)\)/);
    if (m) {
      const key = path.posix.normalize(path.posix.join(dir, m[2]));
      if (key.startsWith('..')) continue; // repo-source bullets are not reading order
      items.push({key, title: m[1]});
      titles.set(key, m[1]);
    }
  }
  if (items.length) orders.set(dir, items);
}
if (fs.existsSync(path.join(CHORAIS, 'master-index.md'))) {
  const {body} = parseFrontmatter(fs.readFileSync(path.join(CHORAIS, 'master-index.md'), 'utf8').split('\n'));
  const sections = new Map();
  let current = null;
  for (const line of body) {
    const h = line.match(/^##\s+(.+?)\s*$/);
    if (h) { current = h[1].trim(); continue; }
    const m = line.match(/^\s*[-*]\s+\[([^\]]+)\]\(([^)#\s]+\.md)\)/);
    if (m && current) {
      const key = path.posix.normalize(m[2]);
      if (key.startsWith('..')) continue; // repo-source bullets are not reading order
      titles.set(key, m[1]);
      if (!sections.has(current)) sections.set(current, []);
      sections.get(current).push({key, title: m[1]});
    }
  }
  for (const dir of ORDER_SECTIONS) {
    if (orders.has(dir)) continue;
    const name = [...sections.keys()].find(candidate => candidate.toLowerCase() === dir);
    if (name) orders.set(dir, sections.get(name).filter(item => path.posix.dirname(item.key) === dir));
  }
}
const prevMap = new Map();
const nextMap = new Map();
for (const items of orders.values()) {
  const chain = items.filter(item => path.posix.basename(item.key) !== 'index.md'); // hubs are not chain steps
  for (let i = 0; i < chain.length; i++) {
    if (i > 0) prevMap.set(chain[i].key, chain[i - 1]);
    if (i < chain.length - 1) nextMap.set(chain[i].key, chain[i + 1]);
  }
}
const relHref = (fromRelMd, key) =>
  path.posix.relative(path.posix.dirname(fromRelMd), key.replace(/\.md$/, '.html'));

let generated = 0;
const failures = [];
const report = [];

for (const dir of DIRECTORIES) {
  const base = path.join(CHORAIS, dir);
  const visit = current => {
    for (const entry of fs.readdirSync(current, {withFileTypes: true}).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) { visit(full); continue; }
      if (entry.name !== path.basename(full) && false) continue;
      if (!entry.name.endsWith('.md')) continue;
      const raw = fs.readFileSync(full, 'utf8');
      const {meta, body} = parseFrontmatter(raw.split('\n'));
      const cleaned = stripBoilerplate(body);
      const seen = {links: [], isIndex: entry.name === 'index.md'};
      let bodyHtml = render(cleaned, seen, path.dirname(full));
      const depth = path.relative(CHORAIS, full).split(path.sep).length - 1;
      const rel = '../'.repeat(depth);
      const relMd = path.relative(CHORAIS, full).split(path.sep).join('/');
      if (!seen.isIndex) {
        const dirName = path.posix.dirname(relMd);
        if (depth === 1 && fs.existsSync(path.join(CHORAIS, dirName, 'index.md'))) {
          seen.links.push('index.html');
          bodyHtml = `<p class="crumb"><a href="index.html">All ${escape(meta.category ?? dirName)}</a></p>\n` + bodyHtml;
        }
        const prev = prevMap.get(relMd);
        const next = nextMap.get(relMd);
        if (prev || next) {
          const prevLink = prev ? `<a class="prev" href="${relHref(relMd, prev.key)}">${escape(prev.title)}</a>` : '';
          const nextLink = next ? `<a class="next" href="${relHref(relMd, next.key)}">${escape(next.title)}</a>` : '';
          bodyHtml += `\n      <nav class="pager">${prevLink}${nextLink}</nav>`;
        }
      }
      const htmlPath = full.replace(/\.md$/, '.html');
      fs.writeFileSync(htmlPath, page(meta, bodyHtml, rel));
      generated++;
      report.push({file: path.relative(CHORAIS, htmlPath), links: seen.links});
    }
  };
  visit(base);
}

for (const name of ['master-index.md']) {
  const full = path.join(CHORAIS, name);
  if (!fs.existsSync(full)) continue;
  const raw = fs.readFileSync(full, 'utf8');
  const {meta, body} = parseFrontmatter(raw.split('\n'));
  const cleaned = stripBoilerplate(body);
  const seen = {links: [], isIndex: true};
  const bodyHtml = render(cleaned, seen, path.dirname(full));
  fs.writeFileSync(full.replace(/\.md$/, '.html'), page(meta, bodyHtml, ''));
  generated++;
  report.push({file: path.relative(CHORAIS, full.replace(/\.md$/, '.html')), links: seen.links});
}

// Verify every rewritten local link resolves to an .html sibling (or asset).
let broken = 0;
for (const {file, links} of report) {
  const base = path.dirname(path.join(CHORAIS, file));
  for (const href of links) {
    if (/^(https?:|#|mailto:)/.test(href)) continue;
    const target = path.resolve(base, href.split('#')[0]);
    if (!fs.existsSync(target)) {
      broken++;
      failures.push(`${file} -> ${href}`);
    }
  }
}

console.log(`generated ${generated} pages`);
if (failures.length) {
  console.error(`BROKEN LINKS (${broken}):`);
  for (const failure of failures.slice(0, 30)) console.error('  ' + failure);
  process.exitCode = 1;
} else {
  console.log('all internal links resolve');
}
