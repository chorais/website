import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {fileURLToPath} from 'node:url';
import {acquire, compile, build, validateGraph, validateRendered, validateLinks, render, extractGaps, publicationStatus, originalStatus, atPointer} from './generate.mjs';
import {escapeHTML, relativeLink} from './templates.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const schema = JSON.parse(await fs.readFile(path.join(here, 'page-metadata.schema.json'), 'utf8'));

test('only explicit ratification maps to Ratified; accepted Draft and hold wording do not', () => {
  assert.equal(publicationStatus(originalStatus('## Status\n\n**Ratified** — acceptance act')), 'Ratified');
  assert.equal(publicationStatus(originalStatus('**Status:** Accepted')), 'Draft');
  assert.equal(publicationStatus(originalStatus('Status: Draft\nSource: Ratified ADR')), 'Draft');
  assert.equal(publicationStatus(originalStatus('Status: Active Hold')), 'Draft');
});

test('uncertainty extractor retains structured nested gaps, source pointers and qualified mentions', () => {
  const source = {id: 's', path: 'lattice/design-concerns/example.json', format: '.json',
    content: JSON.stringify({missing_evidence: ['Diagram'], questions: [{state: 'Unresolved'}], warning: 'No unresolved decisions implied'})};
  const gaps = extractGaps(source);
  assert.deepEqual(gaps.map(g => g.ref.pointer), ['/missing_evidence/0', '/questions/0/state', '/warning']);
  assert.equal(gaps[2].kind, 'Uncertainty context reference; not automatically an open issue');
  assert.equal(atPointer(JSON.parse(source.content), gaps[0].ref.pointer), 'Diagram');
});

test('source text is escaped and relative URLs remain deployment-prefix independent', () => {
  assert.equal(escapeHTML('<script>x</script>'), '&lt;script&gt;x&lt;/script&gt;');
  assert.equal(relativeLink('concepts/signal.html', 'evidence/source.html#L10'), '../evidence/source.html#L10');
});

test('render-only fails explicitly when its graph is absent', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'lattice-missing-graph-'));
  try { await assert.rejects(build({renderOnly: true, graphDir: dir}), {code: 'ENOENT'}); }
  finally { await fs.rmdir(dir); }
});

test('V1 projection preserves source state, gaps, claim provenance and deterministic rendering', async () => {
  const acquired = await acquire();
  const graph = compile(acquired);
  validateGraph(graph, schema);
  const files = render(graph);
  const results = validateRendered(graph, files);
  assert.deepEqual(results.map(r => r.id), Array.from({length: 17}, (_, i) => `AT-${String(i + 1).padStart(2, '0')}`));
  assert.equal(graph.nodes.filter(n => n.type === 'Concept').length, 58);
  assert.equal(graph.relationships.length, 14);
  assert.ok(graph.graph_health.orphan_nodes.length > 0);
  const signal = graph.pages.find(p => p.path === 'concepts/signal.html');
  assert.equal(signal.metadata.status, 'Draft');
  assert.equal(signal.metadata.lifecycle_state, 'Active');
  assert.deepEqual(signal.sections.slice(0, 4).map(s => s.title),
    ['Evidenced observations', 'Candidate interpretations', 'Comparative investigations', 'Outstanding questions']);
  const ten = graph.pages.find(p => p.path === 'concepts/tension.html');
  assert.equal(ten.metadata.status, 'WorkingPosition');
  assert.equal(ten.metadata.lifecycle_state, 'Closed');
  const tenR2 = graph.interviews.find(i => i.id === 'TENR2');
  assert.equal(tenR2.status, 'WorkingPosition');
  assert.equal(tenR2.lifecycle, 'Closed');
  assert.ok(ten.sections.some(s => s.title === 'Reopened interview — Draft umbrella working position (TEN R2)'),
    'tension page carries the TEN R2 Draft umbrella section');
  assert.ok(graph.pages.some(p => p.path === 'interviews/tenr2.html'), 'TEN R2 interview page rendered');
  assert.equal(graph.interviews.find(i => i.id === 'AUTH').lifecycle, 'Held');
  const sigGaps = graph.gaps.filter(g => g.ref.line && graph.sources.find(s => s.id === g.source_id)?.path.endsWith('sig-01/gap-register.md'));
  for (let i = 1; i <= 16; i++) assert.ok(sigGaps.some(g => g.text.startsWith(`| G-${String(i).padStart(2, '0')} |`)));
  const tenSource = graph.sources.find(s => s.path.endsWith('interview-sessions/INTERVIEW-CLOSURE-TEN-01.md'));
  const tenGaps = graph.gaps.filter(g => g.source_id === tenSource.id);
  const tenLines = tenSource.content.split('\n');
  for (let i = 1; i <= 13; i++) {
    const id = `TEN-${String(i).padStart(2, '0')}`;
    const heading = tenLines.findIndex(line => line.startsWith(`### ${id}`));
    const status = tenLines.findIndex((line, index) => index > heading && line.startsWith('Status:'));
    const expected = i === 3 ? 'Status: Deferred' : [1, 2, 4, 6].includes(i) ? 'Status: Closed with Unknown' : 'Status: Closed with Missing Evidence';
    assert.ok(ten.metadata.question_ids.includes(id));
    assert.ok(tenGaps.some(g => g.ref.line === status + 1 && g.text === expected));
  }
  const authHold = graph.sources.find(s => s.path.endsWith('auth-01/interview-sessions/AUTH-HOLD-01.md'));
  const authGaps = graph.gaps.filter(g => g.source_id === authHold.id);
  for (const text of ['- Reviewer appointments.', '- Semantic approval authority.', '- Corpus-wide semantic ownership mapping.']) {
    assert.ok(authGaps.some(g => g.text === text));
  }
  const cemSource = graph.sources.find(s => s.path.endsWith('ECOS-F-15/LRV/LRV-CEM-all.md'));
  const cvSource = graph.sources.find(s => s.path.endsWith('ECOS-F-15/LRV/LRV-S12-CV-all.md'));
  assert.ok(cemSource && cvSource);
  // Markdown evidence pages render a preview by default plus the verbatim raw view;
  // non-markdown sources keep the raw source-lines view only.
  const cemEvidenceHTML = files.get(`evidence/${cemSource.id}.html`);
  assert.ok(cemEvidenceHTML.includes('class="source-views" data-view="preview"'));
  assert.ok(cemEvidenceHTML.includes('class="md-preview"'));
  assert.ok(cemEvidenceHTML.includes('<pre class="source-lines">'));
  const nonMd = graph.sources.find(s => !s.path.endsWith('.md'));
  assert.ok(nonMd);
  const nonMdHTML = files.get(`evidence/${nonMd.id}.html`);
  assert.ok(!nonMdHTML.includes('source-views'));
  assert.ok(nonMdHTML.includes('<pre class="source-lines">'));
  // Full-document markdown previews must render structure, not literal syntax:
  // headings by level, --- rules, blockquotes and ordered lists.
  const topoSource = graph.sources.find(s => s.path.endsWith('ECOS-F-12-0-d2-topology-model-analysis.md'));
  assert.ok(topoSource, 'topology model analysis source is acquired');
  const topoHTML = files.get(`evidence/${topoSource.id}.html`);
  assert.ok(topoHTML.includes('<hr>'));
  assert.ok(topoHTML.includes('md-h2'));
  assert.ok(topoHTML.includes('<blockquote>'));
  assert.ok(topoHTML.includes('<ol class="md-list"'));
  assert.ok(!topoHTML.includes('<p>---</p>'));
  assert.equal(graph.capability_coverage.status, 'Draft');
  assert.equal(graph.capability_coverage.classified, 37);
  assert.deepEqual(graph.capability_coverage.totals, {FULLY: 27, PARTIALLY: 10, INSUFFICIENTLY: 0, FUTURE: 0});
  assert.deepEqual(graph.capability_coverage.strength_distribution, {'E5': 26, 'E4': 3, 'E3': 8, 'E1/E2': 0});
  assert.equal(graph.capability_coverage.tables.ledger_section_a.rows.length, 18);
  assert.equal(graph.capability_coverage.tables.ledger_section_b.rows.length, 19);
  assert.equal(graph.capability_coverage.tables.lineage_section_a.rows.length, 18);
  assert.equal(graph.capability_coverage.tables.lineage_section_b.rows.length, 19);
  assert.equal(graph.capability_coverage.tables.canonical_corpus_coverage.rows.length, 12);
  const coveragePage = graph.pages.find(p => p.path === 'reference/capability-coverage.html');
  assert.equal(coveragePage.metadata.page_type, 'review');
  assert.equal(coveragePage.metadata.status, 'Draft');
  const allClaims = coveragePage.sections.flatMap(s => s.claims);
  // Matrix rows are carried as one grouped claim per table (rendered as a markdown
  // table), not one claim per row; row-level coverage is asserted above via rows.length.
  assert.equal(allClaims.filter(c => c.label.startsWith('CV-D1 — ') && c.label.includes(' rows (source lines ')).length, 2);
  assert.equal(allClaims.filter(c => c.label.startsWith('CEM-D1 — ') && c.label.includes(' rows (source lines ')).length, 2);
  for (const claim of allClaims) {
    for (const ref of claim.sources) {
      const source = ref.source_id === cemSource.id ? cemSource : cvSource;
      const original = source.content.split('\n').slice(ref.line - 1, ref.end_line).join('\n');
      assert.equal(JSON.stringify(original), JSON.stringify(claim.value), `Coverage claim not verbatim: ${claim.label}`);
    }
  }
  // Candidate lexicon material: every drafted entry covers a Required Initial
  // Lexicon concept, carries its gap-evidence closure register, and renders a
  // lexicon page plus a committed diagram asset — all still Draft.
  assert.equal(graph.lexicon.length, 24);
  const concepts = graph.nodes.filter(n => n.type === 'Concept');
  for (const entry of graph.lexicon) {
    assert.ok(concepts.some(n => n.record_id === entry.term), `lexicon entry without a recorded concept: ${entry.term}`);
    assert.deepEqual(Object.keys(entry.spans),
      ['Definition', 'Why It Matters', 'What It Is Not', 'Human Example', 'Organisational Example', 'Related Concepts', 'Diagram', 'Evidence', 'See Also']);
    assert.ok(files.has(`lexicon/${entry.term}.html`), `missing lexicon page: ${entry.term}`);
  }
  const engramConcept = graph.pages.find(p => p.path === 'concepts/engram.html');
  assert.ok(engramConcept.sections.some(s => s.title === 'Lexicon Entry (candidate draft)'));
  assert.ok(engramConcept.sections.some(s => s.title === 'Evidence Gap Closures (candidate)'));
  assert.equal(graph.pages.find(p => p.path === 'lexicon/engram.html').metadata.page_type, 'lexicon');
  const originalSources = graph.sources;
  graph.sources = originalSources.filter(s => !s.path.endsWith('design-concerns/lattice-theme.md'));
  assert.throws(() => validateGraph(graph, schema), /Missing theme/);
  graph.sources = originalSources;
  const saved = signal.sections[0].claims[0];
  const originalHTML = files.get(signal.path);
  files.set(signal.path, originalHTML.replace('</main>', '<a href="missing-source.html">Missing</a></main>'));
  assert.throws(() => validateLinks(graph, files), /Broken local link/);
  files.set(signal.path, originalHTML);
  signal.metadata.status = 'Ratified';
  assert.throws(() => validateGraph(graph, schema), /matching page\/state|Page publication-state escalation/);
  signal.metadata.status = 'Draft';
  signal.sections[0].claims[0] = {...saved, sources: []};
  assert.throws(() => validateGraph(graph, schema), /Unattributed claim/);
  signal.sections[0].claims[0] = {...saved, value: 'A generated definition'};
  assert.throws(() => validateGraph(graph, schema), /Claim differs from source/);
  signal.sections[0].claims[0] = {...saved, state: 'Ratified'};
  assert.throws(() => validateGraph(graph, schema), /Claim authority escalation/);
  signal.sections[0].claims[0] = saved;
  signal.metadata.draft_notice = false;
  assert.throws(() => validateGraph(graph, schema), /Draft warning missing/);
  signal.metadata.draft_notice = true;
  signal.metadata.owner = 'Generated owner';
  assert.throws(() => validateGraph(graph, schema), /Unproven authority assignment/);
  signal.metadata.owner = null;
  delete signal.metadata.lifecycle_state;
  assert.throws(() => validateGraph(graph, schema), /missing lifecycle_state/);
});
