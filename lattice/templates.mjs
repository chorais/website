import path from 'node:path';

export const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[c]);

export function relativeLink(current, target) {
  const [file, fragment] = target.split('#');
  return (path.posix.relative(path.posix.dirname(current), file) || path.posix.basename(current))
    + (fragment ? `#${fragment}` : '');
}

// Deterministic generation-time markdown rendering for claim values. Source
// text is escaped first, so no raw HTML passes through; the transform is a
// restricted subset (pipe tables, bold, inline code, lists, headings). No
// external renderer and no client-side markdown: rendering is presentational
// only and never changes the cited claim content.
const inlineMD = text => {
  const codes = [];
  let s = escapeHTML(text).replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, n) => `<code>${codes[Number(n)]}</code>`);
};

const renderMarkdown = text => {
  const lines = String(text).split('\n');
  const cells = l => l.trim().slice(1, -1).split('|').map(c => c.trim());
  const row = (r, tag) => `<tr>${r.map(c => `<${tag}>${inlineMD(c)}</${tag}>`).join('')}</tr>`;
  const out = [];
  let i = 0;
  while (i < lines.length) {
    if (/^\s*\|.*\|\s*$/.test(lines[i])) {
      const block = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) block.push(cells(lines[i++]));
      const sep = block.length > 1 && block[1].every(c => /^:?-{2,}:?$/.test(c));
      const body = sep ? [block[0], ...block.slice(2)] : block;
      out.push(`<table class="md-table">${sep ? `<thead>${row(body[0], 'th')}</thead>` : ''}<tbody>${body.slice(sep ? 1 : 0).map(r => row(r, 'td')).join('')}</tbody></table>`);
    } else if (/^\s*[-*]\s+/.test(lines[i])) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*]\s+/, ''));
      out.push(`<ul class="md-list">${items.map(it => `<li>${inlineMD(it)}</li>`).join('')}</ul>`);
    } else if (/^#{1,6}\s+/.test(lines[i])) {
      const level = lines[i].match(/^#{1,6}\s+/)[0].trim().length;
      out.push(`<p class="md-heading md-h${level}">${inlineMD(lines[i++].replace(/^#{1,6}\s+/, ''))}</p>`);
    } else if (/^\s*\d+[.)]\s+/.test(lines[i])) {
      const items = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+[.)]\s+/, ''));
      out.push(`<ol class="md-list">${items.map(it => `<li>${inlineMD(it)}</li>`).join('')}</ol>`);
    } else if (/^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/.test(lines[i])) {
      out.push('<hr>');
      i++;
    } else if (/^\s*>/.test(lines[i])) {
      const quoted = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) quoted.push(lines[i++].replace(/^\s*>\s?/, ''));
      out.push(`<blockquote>${renderMarkdown(quoted.join('\n'))}</blockquote>`);
    } else if (lines[i].trim() !== '') {
      out.push(`<p>${inlineMD(lines[i++])}</p>`);
    } else i++;
  }
  return out.join('');
};

function renderValue(value) {
  if (Array.isArray(value)) return value.length
    ? `<ul class="source-values">${value.map(v => `<li>${renderValue(v)}</li>`).join('')}</ul>` : '<code>[]</code>';
  if (value !== null && typeof value === 'object') return `<dl class="source-values">${Object.entries(value).map(([key, v]) =>
    `<dt>${escapeHTML(key.replace(/_/g, ' '))}</dt><dd>${renderValue(v)}</dd>`).join('')}</dl>`;
  return value === null ? '<code>null</code> (not populated in source)' : renderMarkdown(value);
}

export function renderPage(page, graph) {
  const {metadata: m} = page;
  const labels = graph.policy.status_labels;
  const bySource = new Map(graph.sources.map(s => [s.id, s]));
  const link = (target, label) => `<a href="${escapeHTML(relativeLink(page.path, target))}">${escapeHTML(label)}</a>`;
  const cite = ref => {
    const source = bySource.get(ref.source_id);
    const anchor = ref.line ? `#L${ref.line}` : '';
    return link(`evidence/${source.id}.html${anchor}`, `${source.path}${ref.pointer ? ` ${ref.pointer}` : ref.line ? `:${ref.line}` : ''}`);
  };
  const badge = status => `<span class="badge ${escapeHTML(status)}">${escapeHTML(labels[status])}</span>`;
  const notice = `<aside class="notice">Generated evidence projection, not an authority act. Publication status and interview lifecycle are separate. Missing information has not been supplied by generation.</aside>`;
  const nav = graph.navigation.map(a => `<li>${link(a[2], a[1])}</li>`).join('');
  const cards = page.cards?.length ? `<div class="cards">${page.cards.map(card =>
    `<article>${link(card.path, card.title)}${badge(card.status)}${card.implementation ? `<span class="badge implementation ${escapeHTML(card.implementation)}">Implementation: ${escapeHTML(card.implementation)}</span>` : ''}${card.lifecycle ? `<p>Lifecycle: ${escapeHTML(card.lifecycle)}</p>` : ''}</article>`
  ).join('')}</div>` : '';
  const sections = page.sections.map(section => {
    const claims = section.claims.map(claim => `<div class="claim" data-state="${escapeHTML(claim.state)}">
      ${badge(claim.state)}<p class="scope">${escapeHTML(claim.label)}</p>
      <blockquote class="${typeof claim.value === 'object' ? 'structured-value' : ''}">${renderValue(claim.value)}</blockquote>
      <p class="citation">Source: ${claim.sources.map(cite).join(' · ')}</p></div>`).join('');
    return `<section${section.cls ? ` class="${escapeHTML(section.cls)}"` : ''}><h2>${escapeHTML(section.title)}</h2>${claims || '<p class="empty">Missing Evidence — no source-backed content recorded for this section.</p>'}</section>`;
  }).join('');
  const relationships = page.relationships?.length ? `<section><h2>Recorded relationship evidence</h2><p>Draft documentation mappings, not semantic ratification.</p>${page.relationships.map(r =>
    `<article>${link(`concepts/${r.from}.html`, r.from)} <strong>${escapeHTML(r.type)}</strong> ${link(`concepts/${r.to}.html`, r.to)}
    <p>${escapeHTML(r.basis)}</p><p>Recorded scope: ${escapeHTML(r.scope ?? 'See supporting passage; no broader relationship is established by publication.')}</p>
    <p>Discovery confidence: ${escapeHTML(r.confidence)}; not a ratification.</p><p>${r.sources.map(cite).join(' · ')}</p></article>`).join('')}</section>` : '';
  const references = m.source_passages.map(cite).join('<br>');
  const gaps = page.gaps?.length ? `<section id="gaps"><h2>Evidence Gaps and Unknowns</h2><p>Source-record uncertainty units; context mentions and historical snapshots are not automatically current open investigations.</p>
    ${page.gaps.map(g => `<article class="gap"><p><strong>${escapeHTML(g.kind)}</strong> · ${escapeHTML(g.scope)}</p><blockquote>${escapeHTML(g.text)}</blockquote><p>${cite(g.ref)}</p></article>`).join('')}</section>` : '';
  const sourceLines = page.source?.content.split('\n').map((line, i) =>
      `<span id="L${i + 1}"><a href="#L${i + 1}" aria-label="Line ${i + 1}">${i + 1}</a> ${escapeHTML(line)}</span>`).join('\n') ?? '';
  const markdownSource = page.source?.format === '.md';
  const raw = !page.source ? '' : `<section><h2>Exact source view</h2><p>Original source status: ${escapeHTML(page.source.original_status)}. This is a source snapshot; historical statements do not override the controlling interview records.</p>
    <p>SHA-256: <code>${escapeHTML(page.source.sha256)}</code></p>${markdownSource
      ? `<p class="small">Rendered preview of the markdown source; switch to Raw source for line-anchored verification against claim citations.</p><div class="source-views" data-view="preview"><div class="view-toggle" role="group" aria-label="Source display mode"><button type="button" class="view-btn" data-view-target="preview" aria-pressed="true">Preview</button><button type="button" class="view-btn" data-view-target="raw" aria-pressed="false">Raw source</button></div><div class="md-preview">${renderMarkdown(page.source.content)}</div><pre class="source-lines">${sourceLines}</pre></div>`
      : `<pre class="source-lines">${sourceLines}</pre>`}</section>`;
  const authority = `<section><h2>Authority and provenance</h2><dl class="authority">${[
    ['Ownership', m.owner], ['Stewardship', m.steward], ['Review ownership', m.review_owner], ['Approval authority', m.approval_authority],
  ].map(([label, value]) => `<dt>${label}</dt><dd>${escapeHTML(value ?? 'Unknown — no assignment established for this page')}</dd>`).join('')}</dl>
    <p>Authority status: ${escapeHTML(m.authority_status)}. Evidence strength: ${escapeHTML(m.evidence_strength)}.</p><p>${references}</p></section>`;
  const meta = JSON.stringify(m).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Evidence-aware Lattice documentation. ${escapeHTML(m.title)} — ${escapeHTML(labels[m.status])}.">
<title>${escapeHTML(m.title)} · Lattice</title>
<link rel="stylesheet" href="${relativeLink(page.path, 'assets/site.css')}">
<link rel="icon" href="${relativeLink(page.path, 'assets/favicon.svg')}" type="image/svg+xml">
<script type="application/json" id="page-metadata">${meta}</script>
<script defer src="${relativeLink(page.path, 'assets/site.js')}"></script></head>
<body><a class="skip" href="#main">Skip to content</a><aside class="sidebar"><a class="brand" href="${relativeLink(page.path, '../index.html')}"><img class="brand-logo" src="${relativeLink(page.path, 'assets/lattice-header.png')}" alt="Lattice"><span>Evidence-aware documentation</span></a>
<nav aria-label="Main navigation"><ul>${nav}</ul></nav>
<p>${link('publication/index.html', 'Publication model & regeneration')}</p>
<p class="small">V1 · Documentation reflects source state. It does not determine it.</p></aside>
<main id="main"><div class="search"><label for="site-search">Explore the documentation</label><input id="site-search" type="search" placeholder="Search titles, source paths and states" data-index="${relativeLink(page.path, 'search-index.json')}" data-root="${relativeLink(page.path, 'index.html')}">
<label for="status-filter">Publication status</label><select id="status-filter"><option value="">All states</option>${Object.entries(labels).map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select><div id="search-results" aria-live="polite"></div></div>
<header><p class="eyebrow">${escapeHTML(m.page_type)} · ${escapeHTML(m.lifecycle_state)}</p><h1>${escapeHTML(m.title)}</h1>${badge(m.status)}${m.implementation ? `<span class="badge implementation ${escapeHTML(m.implementation.state)}">Implementation: ${escapeHTML(m.implementation.state)}</span>` : ''}
<p>Interview / artefact lifecycle: <strong>${escapeHTML(m.lifecycle_state)}</strong></p></header>
${notice}${cards}${sections}${relationships}${gaps}${raw}${authority}
<details><summary>Page metadata</summary><pre>${escapeHTML(JSON.stringify(m, null, 2))}</pre></details>
<footer>Source snapshot timestamp: ${escapeHTML(m.generation_timestamp)} · ${link('publication/index.html', 'Regeneration and validation')}<br>Not a semantic approval or production-readiness certification.</footer></main></body></html>\n`;
}
