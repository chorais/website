import fs from 'node:fs/promises';
import {readdirSync, existsSync} from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {renderPage} from './templates.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ASSETS_DIR = path.join(HERE, 'assets');
const VERSION = 'docs-v1.1';
export const hash = value => crypto.createHash('sha256').update(value).digest('hex');
const json = value => `${JSON.stringify(value, null, 2)}\n`;
const pointerEscape = value => value.replace(/~/g, '~0').replace(/\//g, '~1');
const uncertainty = /\b(?:unknown|unresolved|missing|deferred|disputed|unanswered|blocked|held|unestablished|unavailable|pending|partially[ -]answered|not[ -]established)\b/i;
const gapKeys = /(?:^|_)(?:gaps?|unknowns?|unresolved|missing|outstanding|deferred|open_questions|unavailable_evidence|unestablished_surfaces|future_work)(?:_|$)/;
const allowedEdges = new Set(['supports', 'challenges', 'depends_on', 'demonstrates', 'implements', 'related_to']);

async function exists(name) {
  try { await fs.access(name); return true; }
  catch (error) { if (error.code === 'ENOENT') return false; throw error; }
}

// Static brand assets live outside the generated output (website/lattice/assets/)
// and are copied verbatim into generated/assets/ at build time so a deployed
// generated/ tree is self-contained. They are not corpus sources and never render.
let cachedAssetNames = null;
// Sync, cached listing used as the validator default so plain two-argument
// validateRendered/validateLinks calls resolve asset references correctly.
export function assetNames() {
  if (cachedAssetNames) return cachedAssetNames;
  const set = new Set(['assets/site.css', 'assets/site.js']);
  const collect = rel => {
    let entries;
    try { entries = readdirSync(path.join(ASSETS_DIR, rel), {withFileTypes: true}); }
    catch (error) { if (error.code !== 'ENOENT') throw error; return; }
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
      if (entry.isSymbolicLink()) continue;
      const name = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) collect(name);
      else set.add(`assets/${name}`);
    }
  };
  collect('');
  return cachedAssetNames = set;
}

async function readAssets(dir) {
  if (!await exists(dir)) return [];
  const result = [];
  for (const entry of (await fs.readdir(dir, {withFileTypes: true})).sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
    if (entry.isSymbolicLink()) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...(await readAssets(full)).map(([name, data]) => [`${entry.name}/${name}`, data]));
    else result.push([entry.name, await fs.readFile(full)]);
  }
  return result;
}

async function walk(dir, extensions) {
  if (!await exists(dir)) throw new Error(`Required corpus directory missing: ${dir}`);
  const result = [];
  for (const entry of (await fs.readdir(dir, {withFileTypes: true})).sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
    if (entry.isSymbolicLink()) continue;
    const name = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await walk(name, extensions));
    else if (extensions.has(path.extname(name))) result.push(name);
  }
  return result;
}

export function atPointer(value, pointer) {
  if (!pointer) return value;
  for (const segment of pointer.slice(1).split('/')) {
    const key = segment.replace(/~1/g, '/').replace(/~0/g, '~');
    if (value === null || typeof value !== 'object' || !Object.hasOwn(value, key)) throw new Error(`Invalid JSON Pointer: ${pointer}`);
    value = value[key];
  }
  return value;
}

export function originalStatus(content) {
  const head = content.slice(0, 12000);
  const inline = head.match(/^\s*(?:[-*]\s+)?(?:\*\*)?Status(?:\*\*)?\s*:\s*(?:\*\*)?([^\n]+)/im);
  const section = head.match(/^#{1,3}\s+Status\s*\n+\s*([^\n]+)/im);
  return (inline?.[1] ?? section?.[1] ?? 'Not stated in recognised status field').replace(/\*\*/g, '').trim();
}

export function publicationStatus(status) {
  return /^ratified\b/i.test(status) ? 'Ratified' : 'Draft';
}

export function extractGaps(source) {
  const result = [];
  const add = (location, text, kind) => result.push({
    id: `${source.id}:${location}`, source_id: source.id, text, kind,
    scope: /preparation|planning|history|generated\//.test(source.path)
      ? 'Source snapshot / historical or derived context; not a new active investigation'
      : 'Source-qualified finding; lifecycle follows controlling interview records',
    ref: location.startsWith('/') ? {source_id: source.id, pointer: location}
      : {source_id: source.id, line: Number(location.slice(1))},
  });
  if (source.format === '.json') {
    const visit = (value, pointer = '', gapField = false) => {
      if (value !== null && typeof value === 'object') {
        for (const [key, child] of Object.entries(value)) {
          visit(child, `${pointer}/${pointerEscape(key)}`, gapField || gapKeys.test(key));
        }
      } else if (typeof value === 'string' && (gapField || uncertainty.test(value))) {
        add(pointer, value, gapField ? 'Recorded gap/unknown field' : 'Uncertainty context reference; not automatically an open issue');
      }
    };
    visit(JSON.parse(source.content));
  } else if (source.format === '.md') {
    const headings = [];
    source.content.split('\n').forEach((line, i) => {
      const heading = line.match(/^(#{1,6})\s+(.+)/);
      if (heading) {
        headings.length = heading[1].length;
        headings[heading[1].length - 1] = /\b(?:gaps?|outstanding|unresolved|missing|unknown|deferred|open questions)\b/i.test(heading[2]);
      }
      if (line.trim() && (uncertainty.test(line) || headings.some(Boolean))) {
        add(`L${i + 1}`, line, /gap-register\.md$/.test(source.path) && /^\| G-\d+ \|/.test(line)
          ? 'Recorded gap-register row' : 'Uncertainty context reference; retain original qualification');
      }
    });
  }
  return result;
}

function classify(source) {
  if (source.path.startsWith('website/')) return 'Administrative';
  if (source.status === 'Ratified' && source.path.includes('/docs/adr/')) return 'Ratified';
  if (/design-concerns\/lexicon\//.test(source.path)) return 'Lexicon';
  if (/review|assessment|reconcil/i.test(source.path)) return 'Review';
  if (/authority|governance|hold|closure/i.test(source.path)) return 'Governance';
  if (/interview|response-|session/.test(source.path)) return 'Interview';
  if (/examples?/.test(source.path)) return 'Example';
  if (/generated|evidence|shared-understanding|implementation-architecture|platform-decisions/.test(source.path)) return 'Evidence';
  return source.status === 'Draft' ? 'Draft' : 'Administrative';
}

function lifecycleText(content) {
  if (/question capture complete|capture:\s*\*\*complete/i.test(content)) return 'Complete';
  const status = originalStatus(content);
  if (/^closed\b/i.test(status)) return 'Closed';
  if (/hold|held/i.test(status)) return 'Held';
  return 'Active';
}

export async function acquire({workspace = path.resolve(HERE, '../..')} = {}) {
  const roots = {lattice: path.join(workspace, 'lattice'), chorais: path.join(workspace, 'chorais'), website: path.dirname(HERE)};
  const sources = new Map();
  const referencesMissing = new Set();
  const qualify = name => {
    for (const [repo, root] of Object.entries(roots)) {
      const rel = path.relative(root, name);
      if (rel && !rel.startsWith('..') && !path.isAbsolute(rel)) return `${repo}/${rel.split(path.sep).join('/')}`;
    }
    throw new Error(`Source lies outside the commissioned repository roots: ${name}`);
  };
  const add = async name => {
    name = path.resolve(name);
    const qualified = qualify(name);
    if (sources.has(qualified)) return sources.get(qualified);
    if (!await exists(name)) { referencesMissing.add(qualified); return null; }
    const bytes = await fs.readFile(name);
    const content = bytes.toString('utf8');
    const original = originalStatus(content);
    const source = {id: `src-${hash(qualified).slice(0, 20)}`, path: qualified, sha256: hash(bytes),
      content, format: path.extname(name), original_status: original, status: publicationStatus(original)};
    source.classification = classify(source);
    sources.set(qualified, source);
    return source;
  };
  for (const file of ['publication-policy.json', 'page-metadata.schema.json', 'generate.mjs', 'render-diagrams.mjs', 'templates.mjs', 'site.css', 'site.js', 'generate.test.mjs', 'README.md']) {
    await add(path.join(HERE, file));
  }
  const lattice = roots.lattice;
  const ecos = path.join(roots.chorais, '.fugue/history/ECOS-ecosystem-expansion/ECOS-F');
  const paths = [
    ...await walk(path.join(lattice, 'design-concerns'), new Set(['.md', '.json'])),
    ...await walk(path.join(lattice, 'docs'), new Set(['.md'])),
    ...await walk(ecos, new Set(['.md'])),
    ...await walk(path.join(roots.chorais, 'docs/adr'), new Set(['.md'])),
    path.join(lattice, 'README.md'),
    path.join(lattice, 'topology-evidence-report.md'), path.join(lattice, 'topology-relationship-evidence-report.md'),
    path.join(roots.chorais, '.fugue/work/tranche-candidates/ECOS-F-15/LRV/LRV-CEM-all.md'),
    path.join(roots.chorais, '.fugue/work/tranche-candidates/ECOS-F-15/LRV/LRV-S12-CV-all.md'),
  ].filter(name => !name.startsWith(path.join(lattice, 'design-concerns/generated/docs-v1') + path.sep));
  for (const name of [...new Set(paths)].sort()) await add(name);
  const discovery = 'lattice/design-concerns/generated/';
  const read = relative => {
    const source = sources.get(`${discovery}${relative}`);
    if (!source) throw new Error(`Required discovery input missing: ${relative}`);
    return {source, data: JSON.parse(source.content)};
  };
  const inventories = {};
  for (const name of ['design-concerns-summary', 'discovered-concepts', 'discovered-patterns', 'discovered-journeys', 'discovered-stories', 'discovered-audiences', 'discovered-reference-surfaces']) {
    inventories[name] = read(`${name}.json`);
  }
  const refreshed = {};
  for (const name of ['discovered-concepts', 'discovered-patterns', 'discovered-journeys', 'discovered-stories', 'discovered-audiences', 'discovered-reference-surfaces', 'evidence-register', 'discovered-implementation-surfaces']) {
    refreshed[name] = read(`docs-discover-07/${name}.json`);
  }
  const referenceSeeds = [...Object.values(inventories), ...Object.values(refreshed)];
  const referenceGaps = [];
  const inRoots = name => Object.values(roots).some(root => name.startsWith(root + path.sep));
  const follow = async (value, source, pointer = '') => {
    if (Array.isArray(value)) { for (const [i, child] of value.entries()) await follow(child, source, `${pointer}/${i}`); }
    else if (value && typeof value === 'object') { for (const [key, child] of Object.entries(value)) await follow(child, source, `${pointer}/${pointerEscape(key)}`); }
    else if (typeof value === 'string' && /(?:^|\/)[^\n#]+\.(?:md|json|ya?ml|go|py)(?:#L\d+)?$/.test(value) && !value.includes('://')) {
      const name = value.split('#')[0];
      const candidates = (path.isAbsolute(name) ? [name] : [
        path.resolve(lattice, name), path.resolve(workspace, path.dirname(source.path), name),
      ]).filter(inRoots);
      let found = false;
      for (const candidate of candidates) if (await exists(candidate)) { await add(candidate); found = true; break; }
      if (!found && name.includes('/')) {
        referencesMissing.add(name);
        referenceGaps.push({id: `${source.id}:reference:${pointer}`, source_id: source.id, text: value,
          kind: 'Missing referenced source', scope: 'Referenced path unavailable in permitted corpus roots; no content inferred',
          ref: {source_id: source.id, pointer}});
      }
    }
  };
  for (const seed of referenceSeeds) await follow(seed.data, seed.source);
  const comparison = sources.get('lattice/design-concerns/candidates/sig-01/sig-compare-01/signal-comparison-evidence.json');
  if (comparison) for (const e of JSON.parse(comparison.content).evidence) {
    const marker = `/${e.repository}/`;
    const offset = e.source.indexOf(marker);
    if (!roots[e.repository] || offset < 0) throw new Error(`Unrecognised selected comparison repository: ${e.source}`);
    const selected = await add(path.join(roots[e.repository], e.source.slice(offset + marker.length)));
    if (!selected || selected.sha256 !== e.sha256) throw new Error(`Selected comparative evidence changed or missing: ${e.id}; review its source before publication`);
    for (const passage of e.passages) {
      if (selected.content.split('\n').slice(passage.start_line - 1, passage.end_line).join('\n') !== passage.excerpt) throw new Error(`Selected comparative passage changed: ${e.id}`);
    }
  }
  return {roots, sources, inventories, refreshed, referenceGaps, referencesMissing: [...referencesMissing].sort()};
}

export function compile(acquired, {timestamp} = {}) {
  const {sources, inventories, refreshed} = acquired;
  const get = name => {
    const source = sources.get(name);
    if (!source) throw new Error(`Required controlling source missing: ${name}`);
    return source;
  };
  const policySource = get('website/lattice/publication-policy.json');
  const policy = JSON.parse(policySource.content);
  timestamp ??= process.env.SOURCE_DATE_EPOCH
    ? new Date(Number(process.env.SOURCE_DATE_EPOCH) * 1000).toISOString() : policy.commission_timestamp;
  if (!Number.isFinite(Date.parse(timestamp))) throw new Error('Invalid reproducible generation timestamp');
  const policyRef = pointer => ({source_id: policySource.id, pointer});
  const claimField = (source, pointer, label, state = 'Draft') => ({
    label, state, value: atPointer(JSON.parse(source.content), pointer), sources: [{source_id: source.id, pointer}],
  });
  const linesClaim = (source, start, end, label, state = 'Draft') => ({
    label, state, value: source.content.split('\n').slice(start - 1, end).join('\n'),
    sources: [{source_id: source.id, line: start, end_line: end}],
  });
  const matchingSection = (source, match, label, state = 'Draft') => {
    const lines = source.content.split('\n');
    const start = lines.findIndex(line => /^#{1,6}\s/.test(line) && match.test(line));
    if (start < 0) throw new Error(`Required source section missing (${match}): ${source.path}`);
    const level = lines[start].match(/^#+/)[0].length;
    let end = start + 1;
    while (end < lines.length && !(new RegExp(`^#{1,${level}}\\s`).test(lines[end]))) end++;
    return linesClaim(source, start + 1, end, label, state);
  };
  const splitMatrixRow = line => {
    const trimmed = line.trim();
    if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) throw new Error(`Matrix row lacks leading/trailing cell delimiters: ${trimmed.slice(0, 60)}`);
    return trimmed.slice(1, -1).split('|').map(cell => cell.trim());
  };
  const matrixRows = (source, headerRegex, label, fromLine = 1) => {
    const lines = source.content.split('\n');
    const start = lines.findIndex((line, i) => i + 1 >= fromLine && headerRegex.test(line));
    if (start < 0) throw new Error(`Required matrix table missing (${label}): ${source.path}`);
    let cursor = start + 1;
    while (cursor < lines.length && /^\|\s*-/.test(lines[cursor])) cursor++;
    const headers = splitMatrixRow(lines[start]);
    const rows = [];
    while (cursor < lines.length && lines[cursor].trimStart().startsWith('|')) {
      const cells = splitMatrixRow(lines[cursor]);
      if (cells.length !== headers.length) throw new Error(`Matrix row cell-count mismatch (${label}, row ${cells[0]}): ${cells.length} cells against ${headers.length} headers`);
      rows.push({id: cells[0], line: cursor + 1, cells, text: lines[cursor]});
      cursor++;
    }
    if (!rows.length) throw new Error(`Matrix table has no rows (${label}): ${source.path}`);
    return {source_path: source.path, headers, rows, header_line: start + 1, end_line: cursor, text: lines.slice(start, cursor).join('\n')};
  };
  // One grouped claim per matrix table: the value is the exact cited line span (header,
  // separator and all rows) so the byte-equality validator holds, and renderMarkdown
  // turns it into a proper table on claim-bearing pages.
  const matrixRowClaims = (source, table, label) => [{
    label: `${label} — ${table.rows.length} rows (source lines ${table.header_line}–${table.end_line}; carried verbatim)`, state: 'Draft', value: table.text,
    sources: [{source_id: source.id, line: table.header_line, end_line: table.end_line}],
  }];
  const gaps = [...sources.values()].sort((a, b) => a.path.localeCompare(b.path, 'en')).flatMap(extractGaps).concat(acquired.referenceGaps);
  const nodes = [];
  const makeNode = (record, source, pointer, type) => ({
    id: `${type.toLowerCase()}:${record.id}`, record_id: record.id, type, title: record.title ?? record.name,
    status: 'Draft', audience: record.audience ?? [], source: [{source_id: source.id, pointer}],
    related: [], record, record_source: source.id, record_pointer: pointer,
  });
  for (const [name, key, type] of [
    ['discovered-concepts', 'concepts', 'Concept'], ['discovered-patterns', 'patterns', 'Pattern'],
    ['discovered-journeys', 'journeys', 'Journey'], ['discovered-stories', 'stories', 'Story'],
    ['discovered-reference-surfaces', 'surfaces', 'Reference'],
  ]) {
    const baseline = inventories[name];
    const refresh = refreshed[name];
    const useRefresh = type === 'Pattern' || type === 'Journey';
    const data = useRefresh ? refresh : baseline;
    data.data[key].forEach((record, i) => {
      const node = makeNode(record, data.source, `/${key}/${i}`, type);
      if (type === 'Journey') node.journey = Object.fromEntries(['goal', 'problem', 'adoption', 'outcome'].map(key => [key, record[key] ?? null]));
      if (!useRefresh) {
        const index = refresh.data[key].findIndex(x => x.id === record.id);
        if (index >= 0) node.refresh_source = {source_id: refresh.source.id, pointer: `/${key}/${index}`};
      }
      nodes.push(node);
    });
  }
  const conceptIDs = new Set(nodes.filter(n => n.type === 'Concept').map(n => n.record_id));
  // Implementation of record: the dispositioned implementation register is the
  // recorded source; the pass-07 discovery projection supplies the verified
  // evidence paths and must agree with the register in state, register line
  // and count, concept for concept, before anything renders.
  const implRegister = get('lattice/docs/contracts/implementation-register.md');
  const implTables = {
    Implemented: matrixRows(implRegister, /^\| Concept \| Evidence \|$/, 'implementation register — Implemented'),
    Partial: matrixRows(implRegister, /^\| Concept \| Present \| Missing \/ scoped \|$/, 'implementation register — Partial'),
    NotStarted: matrixRows(implRegister, /^\| Concept \| Scan finding \| Note \|$/, 'implementation register — NotStarted'),
  };
  const implProjection = refreshed['discovered-implementation-surfaces'].data.surfaces;
  const implByConcept = new Map();
  for (const [state, table] of Object.entries(implTables)) {
    if (table.rows.length !== implProjection.filter(s => s.state === state).length) throw new Error(`Implementation register ${state} row count disagrees with the discovery projection`);
    for (const row of table.rows) {
      const projection = implProjection.find(s => s.concept === row.cells[0] && s.state === state);
      if (!projection) throw new Error(`Implementation register ${state} row not projected: ${row.cells[0]}`);
      if (projection.register_line !== row.line) throw new Error(`Implementation projection line drift for ${row.cells[0]}: projection ${projection.register_line}, register ${row.line}`);
      implByConcept.set(row.cells[0], {state, evidence: projection.evidence, register: {source_id: implRegister.id, line: row.line}});
    }
  }
  if (implByConcept.size !== conceptIDs.size || [...conceptIDs].some(id => !implByConcept.has(id))) {
    throw new Error('Implementation register does not cover the concept inventory exactly');
  }
  // Candidate lexicon entries and gap-evidence closure registers: drafted
  // material validated mechanically against the recorded concept inventory and
  // the Required Initial Lexicon of record. Authority disposition remains
  // external (AUTH-HOLD-01); nothing here promotes a candidate to canonical.
  const lexiconSpecSource = sources.get('lattice/design-concerns/semantic-docs-generation.md');
  if (!lexiconSpecSource) throw new Error('Required controlling source missing: lattice/design-concerns/semantic-docs-generation.md');
  const requiredLexiconBlock = lexiconSpecSource.content
    .match(/shall always generate documentation for:\n\n([\s\S]*?)\n\nbefore generating additional concepts/);
  if (!requiredLexiconBlock) throw new Error('Required Initial Lexicon list not found in the recorded specification');
  const requiredLexicon = requiredLexiconBlock[1].split('\n').map(line => line.trim()).filter(Boolean).map(name => {
    const id = name.toLowerCase().replace(/\s+/g, '-');
    if (!conceptIDs.has(id)) throw new Error(`Required Initial Lexicon term not in the concept inventory: ${name}`);
    return id;
  });
  const LEXICON_SECTIONS = ['Definition', 'Why It Matters', 'What It Is Not', 'Human Example', 'Organisational Example', 'Related Concepts', 'Diagram', 'Evidence', 'See Also'];
  const CLOSURE_STATES = ['ClosedCandidate', 'EvidenceFound', 'StillOpen'];
  const sectionSpans = source => {
    const lines = source.content.split('\n');
    const spans = {};
    let current = null;
    lines.forEach((line, i) => {
      if (/^##\s/.test(line)) {
        if (current) spans[current.name] = {start: current.start + 1, end: i};
        current = {name: line.replace(/^##\s+/, '').trim(), start: i};
      }
    });
    if (current) spans[current.name] = {start: current.start + 1, end: lines.length};
    return spans;
  };
  const lexiconByConcept = new Map();
  for (const source of [...sources.values()].sort((a, b) => a.path.localeCompare(b.path, 'en'))) {
    const match = source.path.match(/^lattice\/design-concerns\/lexicon\/([a-z0-9-]+)\.md$/);
    if (!match) continue;
    const term = match[1];
    if (lexiconByConcept.has(term)) throw new Error(`Duplicate drafted lexicon entry: ${term}`);
    const front = source.content.match(/^---\ntitle: (.+)\ncategory: lexicon\nconcept: ([a-z0-9-]+)\nstatus: Draft\n---\n/);
    if (!front) throw new Error(`Lexicon entry front matter does not record title/category: lexicon/concept/status: Draft: ${source.path}`);
    if (front[2] !== term) throw new Error(`Lexicon entry does not name its concept of record: ${source.path}`);
    const spans = sectionSpans(source);
    if (JSON.stringify(Object.keys(spans)) !== JSON.stringify(LEXICON_SECTIONS))
      throw new Error(`Lexicon entry sections differ from the drafted-entry contract: ${source.path}`);
    const related = source.content.split('\n').slice(spans['Related Concepts'].start, spans['Related Concepts'].end)
      .map(line => line.match(/^- ([a-z0-9-]+)$/)?.[1]).filter(Boolean);
    if (related.length < 3 || related.some(id => !conceptIDs.has(id)))
      throw new Error(`Lexicon entry related-concept associations must list at least three recorded concepts: ${source.path}`);
    const diagramText = source.content.split('\n').slice(spans.Diagram.start - 1, spans.Diagram.end).join('\n');
    const mermaid = diagramText.match(/```mermaid\n([\s\S]*?)```/)?.[1];
    if (!mermaid) throw new Error(`Lexicon entry Diagram section lacks a mermaid block: ${source.path}`);
    // Dashed candidate arrows ("-.->") never contain a solid "-->" or "==>",
    // so a direct test is exact: solid edges may not appear in candidate diagrams.
    if (/-->|==>/.test(mermaid)) throw new Error(`Candidate lexicon diagram carries a solid edge, which would promote a semantic relationship: ${source.path}`);
    // Diagram nodes may carry click-through links into concept pages of record.
    // Every href must be asset-relative (the rendered SVG lives in
    // assets/diagrams/) and must name a recorded concept or the entry's own
    // term. validateLinks does not scan SVG internals, so this check keeps the
    // links truthful.
    for (const click of mermaid.matchAll(/^\s*click (\w+) href "([^"]+)"/gm)) {
      const target = click[2].match(/^\.\.\/\.\.\/concepts\/([a-z0-9-]+)\.html$/);
      if (!target || !(conceptIDs.has(target[1]) || target[1] === term))
        throw new Error(`Lexicon diagram click statement is not an asset-relative link to a recorded concept page: ${source.path} -> ${click[2]}`);
      if (!mermaid.includes(`${click[1]}[`))
        throw new Error(`Lexicon diagram click statement names an unrecorded node: ${source.path} -> ${click[1]}`);
    }
    if (!existsSync(path.join(ASSETS_DIR, 'diagrams', `${term}.svg`)))
      throw new Error(`Rendered candidate diagram asset missing for ${term}; run render-diagrams.mjs first`);
    lexiconByConcept.set(term, {source, title: front[1], spans, related});
  }
  const gapEvidence = new Map();
  for (const source of [...sources.values()].sort((a, b) => a.path.localeCompare(b.path, 'en'))) {
    const match = source.path.match(/^lattice\/design-concerns\/gap-evidence\/([a-z0-9-]+)\.md$/);
    if (!match) continue;
    const term = match[1];
    if (gapEvidence.has(term)) throw new Error(`Duplicate gap-evidence record: ${term}`);
    const conceptLine = source.content.match(/^\*\*Concept:\*\* ([a-z0-9-]+)$/m);
    if (!conceptLine || conceptLine[1] !== term) throw new Error(`Gap-evidence record does not name its concept of record: ${source.path}`);
    const table = matrixRows(source, /^\| Recorded missing material \| Closure state \| Closure evidence \| Sources \|$/, 'gap-evidence closure register');
    for (const row of table.rows) {
      if (!CLOSURE_STATES.includes(row.cells[1])) throw new Error(`Unrecognised closure state in the gap-evidence register for ${term}: ${row.cells[1]}`);
    }
    gapEvidence.set(term, {source, table});
  }
  if (JSON.stringify([...lexiconByConcept.keys()].sort((a, b) => a.localeCompare(b, 'en')))
    !== JSON.stringify([...requiredLexicon].sort((a, b) => a.localeCompare(b, 'en'))))
    throw new Error(`Drafted lexicon entries do not cover the Required Initial Lexicon of record exactly: drafted [${[...lexiconByConcept.keys()].join(', ')}] against recorded [${requiredLexicon.join(', ')}]`);
  if (gapEvidence.size !== lexiconByConcept.size || [...lexiconByConcept.keys()].some(term => !gapEvidence.has(term)))
    throw new Error('Every drafted lexicon entry requires a gap-evidence closure register and no extras');
  const implRegLines = implRegister.content.split('\n');
  const implStatusStart = implRegLines.findIndex(l => l.startsWith('**Status:**'));
  if (implStatusStart < 0) throw new Error('Implementation register lacks a status of record');
  let implStatusEnd = implStatusStart + 1;
  while (implStatusEnd < implRegLines.length && implRegLines[implStatusEnd].trim() !== '') implStatusEnd++;
  const implTotalsLine = implRegLines.findIndex(l => l.startsWith('**Totals:**'));
  if (implTotalsLine < 0) throw new Error('Implementation register lacks its recorded totals');
  const reverseRelated = new Map();
  for (const n of nodes) {
    if ((n.type !== 'Journey' && n.type !== 'Pattern') || !Array.isArray(n.record.related)) continue;
    for (const rid of n.record.related) {
      if (!conceptIDs.has(rid)) continue;
      if (!reverseRelated.has(rid)) reverseRelated.set(rid, {journeys: [], patterns: []});
      reverseRelated.get(rid)[n.type === 'Journey' ? 'journeys' : 'patterns'].push({
        id: n.record_id, source_id: n.record_source, pointer: `${n.record_pointer}/related`});
    }
  }
  const relationships = inventories['discovered-concepts'].data.relationship_evidence.map((r, i) => {
    if (!allowedEdges.has(r.type) || !conceptIDs.has(r.from) || !conceptIDs.has(r.to)) throw new Error('Invalid existing relationship evidence');
    return {from: r.from, to: r.to, type: r.type, basis: r.basis, confidence: r.confidence, status: 'Draft',
      scope: r.scope, sources: [{source_id: inventories['discovered-concepts'].source.id, pointer: `/relationship_evidence/${i}`}]};
  });
  const candidates = 'lattice/design-concerns/candidates/';
  const top = get(`${candidates}interview-sessions/topology-session.md`);
  const ten = get(`${candidates}interview-sessions/INTERVIEW-CLOSURE-TEN-01.md`);
  const tenR2 = get(`${candidates}interview-sessions/INTERVIEW-CLOSURE-TEN-R2.md`);
  const auth = get(`${candidates}auth-01/candidate-interviews/auth-01.json`);
  const sig = get(`${candidates}sig-01/candidate-interviews/sig-01.json`);
  const a = JSON.parse(auth.content), s = JSON.parse(sig.content);
  const interviews = [
    {id: 'TOP', title: 'Topology', status: 'Draft', lifecycle: lifecycleText(top.content), source_id: top.id,
      record: top.path, closure_record: null, hold_record: null},
    {id: 'TEN', title: 'Tension', status: /Level 2 retained as accepted working position/.test(ten.content) ? 'WorkingPosition' : 'Draft',
      lifecycle: lifecycleText(ten.content), source_id: ten.id, record: ten.path, closure_record: ten.path, hold_record: null},
    {id: 'TENR2', title: 'Tension (Reopened)', status: /Draft working position retained/.test(tenR2.content) ? 'WorkingPosition' : 'Draft',
      lifecycle: lifecycleText(tenR2.content), source_id: tenR2.id, record: tenR2.path, closure_record: tenR2.path, hold_record: null},
    {id: 'AUTH', title: 'Authority & Governance', status: /hold/i.test(a.hold_status) ? 'Held' : 'Draft',
      lifecycle: /hold/i.test(a.hold_status) ? 'Held' : a.status === 'Closed' ? 'Closed' : 'Active', source_id: auth.id,
      record: auth.path, closure_record: null, hold_record: `${candidates}auth-01/interview-sessions/AUTH-HOLD-01.md`, underlying_state: a.status},
    {id: 'SIG', title: 'Signal', status: s.maturity === 'Draft' ? 'Draft' : 'Unknown',
      lifecycle: s.status === 'Open' ? 'Active' : s.status === 'Closed' ? 'Closed' : 'Held', source_id: sig.id,
      record: sig.path, closure_record: null, hold_record: null},
  ];
  const pages = [];
  const metadata = (id, title, type, status, refs, lifecycle = 'Active') => ({
    id, title, page_type: type, status, lifecycle_state: lifecycle,
    authority_status: 'Unknown', owner: null, steward: null, review_owner: null, approval_authority: null,
    source_documents: [...new Set(refs.map(r => r.source_id))], source_passages: refs, evidence_strength: 'Unknown',
    related_concepts: [], parent_concepts: [], child_concepts: [], aliases: [],
    interview_set: null, question_ids: [], closure_record: null, hold_record: null,
    unknowns: [], missing_evidence: [], open_questions: [], future_work: [],
    publication_state: status === 'Ratified' ? 'Publish' : 'PublishWithWarning',
    draft_notice: status === 'Draft', authority_notice: true, evidence_notice: true,
    generated_from: refs, generator_version: VERSION, generation_timestamp: timestamp, schema_version: '1.0',
    generated: true, generator: 'docs-generate', source_revision: hash([...sources.values()].map(x => `${x.path}:${x.sha256}`).sort().join('\n')),
    graph_revision: '', category: type, audience: [], generated_at: timestamp,
  });
  const page = (id, title, type, status, file, sections = [], refs = [policyRef('/purpose')], lifecycle) => {
    const p = {path: file, metadata: metadata(id, title, type, status, refs, lifecycle), sections};
    pages.push(p); return p;
  };
  const section = (title, claims = [], cls = '') => ({title, claims, cls});
  const nodeClaims = node => [claimField(get([...sources.values()].find(x => x.id === node.record_source).path),
    node.record_pointer, 'Recorded source inventory; not a canonical definition')];
  const foundation = inventories['design-concerns-summary'].source;
  const nomenclature = get('chorais/.fugue/history/ECOS-ecosystem-expansion/ECOS-F/shared-understanding/service-nomenclature-and-stewardship-model.md');
  const home = page('home', 'Lattice — understanding with evidence', 'index', 'Draft', 'index.html', [
    section('What Lattice is', [matchingSection(nomenclature, /^# 3\. Lattice$/, 'Recorded Knowledge Stewardship boundary; historical ownership statements do not appoint present semantic reviewers')]),
    section('Architectural foundations', [claimField(foundation, '/foundation_evidence', 'Recorded source-backed architectural accounts and their boundaries')]),
    section('Current documentation programme', [claimField(policySource, '/purpose', 'Generation commission')]),
    section('Evidence-aware publication', [claimField(policySource, '/status_model', 'Publication states')]),
  ]);
  home.cards = interviews.map(i => ({title: `${i.id} — ${i.title}`, path: `interviews/${i.id.toLowerCase()}.html`, status: i.status, lifecycle: i.lifecycle}));

  for (const node of nodes) {
    const folder = ({Concept: 'concepts', Pattern: 'patterns', Journey: 'journeys', Story: 'stories', Reference: 'reference'})[node.type];
    const source = [...sources.values()].find(x => x.id === node.record_source);
    const refs = [...node.source, ...(node.refresh_source ? [node.refresh_source] : [])];
    let sections = [];
    if (node.type === 'Concept') {
      const idx = node.record_pointer;
      const rev = reverseRelated.get(node.record_id);
      const lex = lexiconByConcept.get(node.record_id);
      const ge = gapEvidence.get(node.record_id);
      if (!!lex !== !!ge) throw new Error(`Concept ${node.record_id} has a drafted lexicon entry without its gap-evidence register (or vice versa)`);
      if (lex) {
        const rows = ge.table.rows.map(r => r.cells[0]);
        const materials = node.record.missing_material ?? [];
        for (const row of ge.table.rows) {
          const material = row.cells[0];
          if (!materials.includes(material) && !(material === 'canonical definition' && node.record.definition_state === 'Missing'))
            throw new Error(`Closure row does not address recorded missing material for ${node.record_id}: ${material}`);
        }
        for (const material of materials) if (!rows.includes(material))
          throw new Error(`Recorded missing material lacks a closure row for ${node.record_id}: ${material}`);
      }
      const revSection = (kind, title, label) => {
        const entries = rev?.[kind] ?? [];
        return section(title, entries.map(e => ({
          label: `${label} — ${e.id}`, state: 'Draft',
          value: atPointer(JSON.parse([...sources.values()].find(x => x.id === e.source_id).content), e.pointer),
          sources: [{source_id: e.source_id, pointer: e.pointer}],
        })));
      };
      sections = [
        section('Meaning', [claimField(source, `${idx}/definition`, 'Discovery-recorded description; scoped and not a canonical lexicon promotion', node.record.definition === null ? 'Unknown' : 'Draft')]),
        section('Why It Matters', node.record.boundary ? [claimField(source, `${idx}/boundary`, 'Recorded scope and boundary')] : []),
        section('Diagram', lex
          ? [linesClaim(lex.source, lex.spans.Diagram.start, lex.spans.Diagram.end,
            'Candidate lexicon diagram derived from the drafted lexicon entry; carries no canonical standing')]
          : node.record.missing_material ? [claimField(source, `${idx}/missing_material`, 'Canonical diagram and example standing remain as recorded', 'MissingEvidence')] : [],
          lex ? 'lexicon-diagram' : ''),
        section('Related Concepts', node.record.related?.length ? [claimField(source, `${idx}/related`, 'Candidate navigation associations, not confirmed semantic edges')] : []),
        revSection('patterns', 'Related Patterns', 'Derived from recorded pattern associations; candidate navigation, not confirmed semantic edges'),
        revSection('journeys', 'Related Journeys', 'Derived from recorded journey associations; candidate navigation, not confirmed semantic edges'),
        section('Open Questions', [
          claimField(source, `${idx}/definition_status`, 'Recorded definition status; not a new semantic determination'),
          claimField(source, `${idx}/lexicon_entry_state`, 'Recorded lexicon standing'),
        ]),
        section('Evidence Gaps', node.record.missing_material ? [claimField(source, `${idx}/missing_material`, 'Recorded missing material', 'MissingEvidence')] : []),
        section('Examples', node.record.example_evidence?.length ? [claimField(source, `${idx}/example_evidence`, 'Recorded corpus-example associations of record (LRV canonical-support rule); candidate navigation, not canonical example promotion')] : []),
      ];
      if (node.record_id === 'topology') {
        sections.unshift(section('Captured candidate wording', [matchingSection(top, /^## TOP-01$/, 'TOP-01 testimony; authority and canonical meaning remain unresolved')]));
      }
      if (node.record_id === 'tension') {
        node.status = interviews.find(i => i.id === 'TEN').status;
        const response = get(`${candidates}interview-sessions/tension-response-002.md`);
        sections.unshift(section('Accepted Level 2 working position', [matchingSection(response, /Submitted working-position/, 'Accepted working level only; semantic material remains Draft', 'WorkingPosition')]));
        sections.push(section('Closure and retained unresolved outcomes', [linesClaim(ten, 1, ten.content.split('\n').length, 'Closed with unresolved outcomes; not final semantics')]));
        sections.push(section('Reopened interview — Draft umbrella working position (TEN R2)', [matchingSection(tenR2, /## Summary Outcome/, 'Draft umbrella working position of record per the reopened interview and INTERVIEW-AUTHORITY-TEN-R2-01; not canonical semantics; no causal tension→resolution flow is recorded (solidity note N-2)', 'WorkingPosition')]));
      }
      if (node.record_id === 'signal') {
        const er = get(`${candidates}sig-01/evidence-register.md`);
        const response = get(`${candidates}sig-01/interview-sessions/sig-response-001.md`);
        const comparison = get(`${candidates}sig-01/sig-compare-01/signal-comparative-evidence-report.md`);
        sections = [
          section('Evidenced observations', [matchingSection(er, /Recorded connections versus/, 'Source-scoped recorded connections; not generic Signal relationships')]),
          section('Candidate interpretations', ['C', 'D', 'E', 'F'].map(letter => matchingSection(response, new RegExp(`Part ${letter} `), 'Interview hypothesis; not corpus-validated as a generic meaning'))),
          section('Comparative investigations', [matchingSection(comparison, /Result and evidential boundary/, 'Draft comparative evidence; I-4 Indeterminate')]),
          section('Outstanding questions', [matchingSection(response, /Outstanding Questions/, 'Respondent outstanding questions')]),
          section('Evidence Gaps', [claimField(sig, '/comparative_review/gap_impact', 'Comparison impact; generic questions unresolved')]),
          section('Diagram', [claimField(policySource, '/publication_rules/7', 'No canonical standing created by generation', 'MissingEvidence')]),
        ];
      }
      if (lex) {
        const lexSection = section('Lexicon Entry (candidate draft)', [linesClaim(lex.source, lex.spans.Definition.start, lex.spans.Definition.end,
          'Drafted candidate lexicon definition; not a canonical lexicon promotion; authority disposition pending')], 'lexicon-entry');
        const closuresSection = section('Evidence Gap Closures (candidate)', [linesClaim(ge.source, ge.table.header_line, ge.table.end_line,
          'Candidate closure register for the recorded missing material; authority disposition pending')], 'gap-closures');
        const gapAt = sections.findIndex(s => s.title === 'Evidence Gaps');
        if (gapAt >= 0) sections.splice(gapAt + 1, 0, closuresSection, lexSection); else sections.push(closuresSection, lexSection);
      }
      const impl = implByConcept.get(node.record_id);
      node.implementation = impl;
      if (lex) {
        node.lexicon = {source_id: lex.source.id, title: lex.title};
        node.gap_closures = {source_id: ge.source.id};
      }
      const implSection = section('Implementation of record', [linesClaim(implRegister, impl.register.line, impl.register.line,
        impl.state === 'Implemented' ? 'Recorded implementation state of record; the cited code paths were verified to exist at discovery'
          : impl.state === 'Partial' ? 'Recorded partial realisation of record; present machinery and missing scope carried verbatim from the register'
            : 'Recorded absence of realisation; incidental scan findings carried verbatim and no evidence inferred',
        impl.state === 'NotStarted' ? 'MissingEvidence' : 'Draft')], 'implementation');
      // Implementation of record sits directly beneath the Diagram section;
      // the Why It Matters fallback covers pages whose custom sections lack one.
      const implAt = sections.findIndex(s => s.title === 'Diagram');
      if (implAt >= 0) sections.splice(implAt + 1, 0, implSection);
      else {
        const whyAt = sections.findIndex(s => s.title === 'Why It Matters');
        if (whyAt >= 0) sections.splice(whyAt + 1, 0, implSection); else sections.push(implSection);
      }
    } else {
      const template = node.type.toLowerCase() === 'reference' ? 'reference' : node.type.toLowerCase();
      const fields = {
        Description: 'description', Topology: 'topology', Indicators: 'indicators', Examples: 'examples',
        'Related Concepts': 'participating_concepts', 'Related Patterns': 'related_patterns',
        Goal: 'goal', Problem: 'problem', Discovery: 'discovery',
        Adoption: 'adoption', Expansion: 'expansion', Outcome: 'outcome', Scenario: 'scenario',
        Conflict: 'conflict', 'Understanding Evolution': 'understandingEvolution', Lessons: 'lessons',
        Purpose: 'summary', Permissions: 'permissions', 'Related Documentation': 'sources',
        'Evidence Gaps': node.record.unresolved !== undefined ? 'unresolved' : 'missing_material',
      };
      sections = policy.templates[template].filter(t => t !== 'Status').map(title => {
        const relatedUsable = title === 'Related Concepts' && !Object.hasOwn(node.record, 'participating_concepts') && node.record.related?.length;
      const gapUsable = title === 'Evidence Gaps' && node.type === 'Journey' && !Object.hasOwn(node.record, 'missing_material') && !Object.hasOwn(node.record, 'unresolved') && node.record.gap;
      const key = node.type === 'Story' && title === 'Outcome' && !Object.hasOwn(node.record, 'outcome') && Object.hasOwn(node.record, 'resolution') ? 'resolution'
        : relatedUsable ? 'related' : gapUsable ? 'gap' : fields[title];
      const scope = relatedUsable ? 'Candidate navigation associations, not confirmed semantic edges'
        : gapUsable ? 'Recorded journey evidence gap'
        : node.type === 'Journey' ? 'Source-scoped title/technical sequence, not an observed adoption journey'
            : node.type === 'Story' ? 'Recorded narrative field; absent scenarios remain missing'
              : 'Recorded inventory field; not semantic approval';
        return section(title, Object.hasOwn(node.record, key) ? [claimField(source, `${node.record_pointer}/${key}`, scope,
          node.record[key] === null ? 'MissingEvidence' : 'Draft')] : []);
      });
      if (node.type === 'Journey' && node.record.related?.length) {
        const relSection = section('Related Concepts', [claimField(source, `${node.record_pointer}/related`,
          'Candidate navigation associations, not confirmed semantic edges')]);
        const at = sections.findIndex(s => s.title === 'Evidence Gaps');
        if (at >= 0) sections.splice(at, 0, relSection); else sections.push(relSection);
      }
      if (node.type === 'Journey' && node.record.validation_evidence) {
        const valSection = section('Validation Evidence', [claimField(source, `${node.record_pointer}/validation_evidence`,
          'Ratified corpus validation of record; classification, not runtime proof')]);
        const at = sections.findIndex(s => s.title === 'Evidence Gaps');
        if (at >= 0) sections.splice(at, 0, valSection); else sections.push(valSection);
      }
      sections.push(section('Source classification and boundaries', nodeClaims(node)));
    }
    if (node.refresh_source) sections.push(section('Latest discovery qualification', [{
      label: 'Discovery refresh; does not approve the candidate', state: 'Draft',
      value: atPointer(JSON.parse([...sources.values()].find(x => x.id === node.refresh_source.source_id).content), node.refresh_source.pointer),
      sources: [node.refresh_source],
    }]));
    const interview = interviews.find(i => i.title.toLowerCase() === node.record_id);
    const p = page(node.id, node.title, node.type === 'Concept' ? 'concept' : node.type === 'Reference' ? 'review' : 'example',
      node.status, `${folder}/${node.record_id}.html`, sections, refs, interview?.lifecycle);
    p.metadata.audience = node.audience;
    if (node.implementation) p.metadata.implementation = node.implementation;
    if (node.lexicon) p.lexicon_ref = {term: node.record_id, title: node.lexicon.title};
    if (interview) {
      p.metadata.interview_set = interview.id; p.metadata.closure_record = interview.closure_record; p.metadata.hold_record = interview.hold_record;
      p.metadata.question_ids = [...new Set(get(interview.record).content.match(new RegExp(`\\b${interview.id}-\\d{2}\\b`, 'g')) ?? [])];
    }
    p.gaps = gaps.filter(g => g.source_id === node.record_source && (g.ref.pointer === node.record_pointer || g.ref.pointer?.startsWith(node.record_pointer + '/')));
    p.metadata.unknowns = p.gaps.filter(g => /unknown|unresolved/i.test(g.text)).map(g => g.id);
    p.metadata.missing_evidence = p.gaps.filter(g => /missing/i.test(g.text) || /missing_material/.test(g.ref.pointer ?? '')).map(g => g.id);
    p.relationships = relationships.filter(r => r.from === node.record_id || r.to === node.record_id);
    p.metadata.related_concepts = [...new Set(p.relationships.flatMap(r => [r.from, r.to]).filter(id => id !== node.record_id))];
  }
  // Candidate lexicon pages: one per drafted entry, carrying the entry's own
  // section spans verbatim. Page status stays Draft; publication never
  // promotes the candidate (publication rule 10).
  const lexiconEntries = [...lexiconByConcept.entries()];
  for (const [term, lex] of lexiconEntries) {
    const spanClaim = (name, label) => linesClaim(lex.source, lex.spans[name].start, lex.spans[name].end, label);
    const p = page(`lexicon:${term}`, lex.title, 'lexicon', 'Draft', `lexicon/${term}.html`, [
      section('Status of record', [linesClaim(lex.source, 2, 5,
        'Recorded front matter of the drafted entry; candidate lexicon material pending authority disposition')]),
      section('Definition', [spanClaim('Definition', 'Drafted candidate lexicon definition; not a canonical lexicon promotion; authority disposition pending')]),
      section('Why It Matters', [spanClaim('Why It Matters', 'Drafted candidate rationale; carries no canonical standing')]),
      section('What It Is Not', [spanClaim('What It Is Not', 'Drafted candidate boundary list; carries no canonical standing')]),
      section('Human Example', [spanClaim('Human Example', 'Drafted candidate illustration; not an approved canonical example')]),
      section('Organisational Example', [spanClaim('Organisational Example', 'Drafted candidate illustration; not an approved canonical example')]),
      section('Related Concepts', [spanClaim('Related Concepts', 'Candidate associations carried verbatim from the drafted entry; not confirmed semantic edges')]),
      section('Diagram', [spanClaim('Diagram', 'Candidate lexicon diagram derived only from the drafted entry; carries no canonical standing')], 'lexicon-diagram'),
      section('Evidence', [spanClaim('Evidence', 'Recorded evidence citations carried verbatim from the drafted entry')]),
      section('See Also', [spanClaim('See Also', 'Pointers of record carried verbatim from the drafted entry')]),
    ], [{source_id: lex.source.id, line: 1}]);
    p.source = lex.source;
    p.concept_ref = term;
    p.gaps = gaps.filter(g => g.source_id === lex.source.id);
  }
  const lexiconIndex = page('lexicon', 'Lexicon', 'index', 'Draft', 'lexicon/index.html', [
    section('Status of the lexicon area', [claimField(policySource, '/publication_rules/9',
      'Commissioned publication boundary for drafted lexicon entries and gap-evidence closure registers')]),
    section('Diagram standing', [claimField(policySource, '/publication_rules/7',
      'Candidate lexicon diagrams remain Draft and never acquire canonical standing')]),
  ]);
  lexiconIndex.cards = lexiconEntries.map(([term, lex]) => ({title: lex.title, path: `lexicon/${term}.html`, status: 'Draft'}));
  for (const i of interviews) {
    const source = get(i.record);
    const claims = source.format === '.json' ? [claimField(source, '', 'Current controlling machine record', i.status)]
      : [linesClaim(source, 1, Math.min(source.content.split('\n').length, i.id === 'TEN' || i.id === 'TENR2' ? 10000 : 38), 'Controlling lifecycle record; semantic status remains separately recorded', i.status)];
    const p = page(`interview:${i.id}`, `${i.id} — ${i.title}`, 'interview', i.status, `interviews/${i.id.toLowerCase()}.html`, [
      section('Purpose and Findings', claims), section('Unresolved Items'),
      section('Closure Decision', i.id === 'TEN' ? [linesClaim(source, 1, 30, 'Closed, not ratified; Level 2 retained and Level 3 deferred', 'WorkingPosition')]
        : i.id === 'TENR2' ? [linesClaim(source, 1, 30, 'Closed, not ratified; Draft umbrella working position retained; authority determination recorded (INTERVIEW-AUTHORITY-TEN-R2-01)', 'WorkingPosition')] : []),
    ], [{source_id: source.id, ...(source.format === '.json' ? {pointer: ''} : {line: 1})}], i.lifecycle);
    p.metadata.interview_set = i.id; p.metadata.closure_record = i.closure_record; p.metadata.hold_record = i.hold_record;
    p.metadata.question_ids = [...new Set(source.content.match(new RegExp(`\\b${i.id}-\\d{2}\\b`, 'g')) ?? [])];
    const relevant = [...sources.values()].filter(s => i.id === 'TOP' ? /topology/.test(s.path)
      : i.id === 'TEN' || i.id === 'TENR2' ? /tension|INTERVIEW-CLOSURE-TEN/.test(s.path)
        : i.id === 'AUTH' ? /candidates\/auth-01/.test(s.path) : /candidates\/sig-01/.test(s.path));
    p.gaps = gaps.filter(g => relevant.some(s => s.id === g.source_id));
    p.cards = relevant.map(s => ({title: s.path.split('/').at(-1), path: `evidence/${s.id}.html`, status: s.status}));
    if (i.id === 'AUTH') {
      const hold = get(i.hold_record), search = get(`${candidates}auth-01/authority-evidence-reports/AUTH-EVIDENCE-SEARCH-01.md`);
      p.sections.push(section('Hold rationale', [matchingSection(hold, /Rationale/, 'Hold rationale; no new authority assignment', 'Held')]),
        section('Evidence search status', [matchingSection(search, /Result/, 'Initial bounded research findings; not a governance determination')]));
    }
  }
  const architecture = get('chorais/docs/adr/ADR-0115-knowledge-ontology-stewardship-foundations.md');
  const mapping = matchingSection(architecture, /Determination 4/, 'Ratified stewardship table. Read Engram wording alongside the separate construction-stage amendment, not as a direct-output rule. Not appointments or deployment topology.', architecture.status);
  const constructionAmendment = matchingSection(
    get('chorais/.fugue/history/ECOS-ecosystem-expansion/ECOS-F/shared-understanding/knowledge-ontology.md'),
    /C-R1/, 'Controlled Understanding-result reconciliation; preserve its supersession boundary and distinct construction stage');
  const archPage = page('architecture', 'Architecture', 'architecture', 'Draft', 'architecture/index.html', [
    section('Architectural layers', [matchingSection(get('lattice/docs/assertion-path.md'), /Purpose and layering/, 'Delivered assertion-path layering only, not a universal deployment stack')]),
    section('Domains, services, responsibilities and stewardship boundaries', [mapping]),
    section('Understanding and Engram construction qualification', [constructionAmendment]),
    section('Source-backed foundations', [claimField(inventories['design-concerns-summary'].source, '/foundation_evidence', 'Recorded architectural accounts and their qualifications')]),
  ]);
  archPage.cards = [...sources.values()].filter(s => /implementation-architecture\/IA-|platform-decisions\/PSU|shared-understanding\/service-nomenclature/.test(s.path))
    .map(s => ({title: s.path.split('/').at(-1), path: `evidence/${s.id}.html`, status: s.status}));
  const governance = page('governance', 'Authority & Governance', 'governance', 'Held', 'governance/index.html', [
    section('Recorded architectural mappings', [mapping]),
    section('Understanding and Engram construction qualification', [constructionAmendment]),
    section('Ownership, stewardship, review and approval remain distinct', [claimField(policySource, '/publication_rules/3', 'Publication boundary')]),
    section('Governance evidence and unresolved appointments', [matchingSection(get(`${candidates}auth-01/authority-evidence-reports/AUTH-EVIDENCE-SEARCH-01.md`), /Result/, 'Draft evidential findings, not an authority grant')]),
  ], [{source_id: auth.id, pointer: ''}], 'Held');
  governance.metadata.interview_set = 'AUTH'; governance.metadata.hold_record = interviews.find(i => i.id === 'AUTH').hold_record;
  governance.cards = [...sources.values()].filter(s => s.classification === 'Governance' || /ownership|stewardship|reconcil/.test(s.path))
    .map(s => ({title: s.path.split('/').at(-1), path: `evidence/${s.id}.html`, status: s.status}));
  const questions = page('questions', 'Open Questions', 'index', 'Unknown', 'questions/index.html', [
    section('How to read this register', [claimField(policySource, '/gap_register_model', 'Count and provenance rules')]),
  ]);
  questions.gaps = gaps;
  const stories = refreshed['discovered-stories'];
  const examples = page('examples', 'Examples & Narratives', 'example', 'Draft', 'examples/index.html', [
    section('Instructional / architectural examples', [claimField(stories.source, '/example_evidence', 'Source illustrations, not observed project events')]),
    section('Shared instructional examples', [claimField(stories.source, '/shared_format_examples', 'Not approved Lattice cases or observed project narratives')]),
    section('Missing observed narrative evidence', [claimField(stories.source, '/unavailable_evidence', 'Recorded absence of attributable material', 'MissingEvidence')]),
  ]);
  examples.example_classifications = ['Instructional', 'Unknown'];
  examples.cards = nodes.filter(n => n.type === 'Story' || n.type === 'Journey').map(n => ({
    title: n.title, path: `${n.type === 'Story' ? 'stories' : 'journeys'}/${n.record_id}.html`, status: n.status,
  }));
  const cem = get('chorais/.fugue/work/tranche-candidates/ECOS-F-15/LRV/LRV-CEM-all.md');
  const cv = get('chorais/.fugue/work/tranche-candidates/ECOS-F-15/LRV/LRV-S12-CV-all.md');
  const lineageA = matrixRows(cem, /^\| # \| Capability \/ Claim \|/, 'CEM-D1 lineage Section A');
  const lineageB = matrixRows(cem, /^\| # \| Capability \/ Claim \|/, 'CEM-D1 lineage Section B', lineageA.rows.at(-1).line + 1);
  const ledgerA = matrixRows(cv, /^\| ID \| Capability \| Coverage Status \| Strength \| Canonical support \| Evidence basis \(act · verification · replay\) \| Justification \|/, 'CV-D1 ledger Section A');
  const ledgerB = matrixRows(cv, /^\| ID \| Capability \| Coverage Status \| Strength \| Canonical support \| Evidence basis \(act · verification · replay\/execution\) \|/, 'CV-D1 ledger Section B');
  const densityA = matrixRows(cv, /^\| ID \| Capability \| Evidence sources \(estate-level\) \|/, 'CV-D2 density Section A');
  const densityB = matrixRows(cv, /^\| ID \| Capability \| Evidence sources \| Single-Evidence Dependency \|/, 'CV-D2 density Section B', densityA.rows.at(-1).line + 1);
  const ledgerTotals = matrixRows(cv, /^\| Status \| Count \| IDs \|/, 'CV-D1 ledger totals');
  const strengthRows = matrixRows(cv, /^\| Strength \| Count \| IDs \|/, 'CV-D1 strength distribution');
  const gapItems = matrixRows(cv, /^\| ID \| Item \| CV class \| Disposition \| Destination \|/, 'CV-D3 coverage gaps');
  const closureItems = matrixRows(cv, /^\| Item \| Substance \| Why open \| Effect on validation \|/, 'CV-D3 programme-governance closure items');
  const classFindings = matrixRows(cv, /^\| Class \| Items \| Summary \|/, 'CV-D3 findings by class');
  const lineageObservations = matrixRows(cem, /^\| # \| Observation \| Class \| Why non-blocking \| Destination \|/, 'CEM-D2 lineage observations');
  const audiences = matrixRows(cem, /^\| Audience \| Readiness \| Basis \| Caveats \|/, 'CEM-D3 audience readiness');
  const canonical = matrixRows(cv, /^\| CAN \| Example \| Primary concept/, 'CV-D4 canonical corpus coverage');
  const enrichment = matrixRows(cv, /^\| # \| Missing capability-dedicated canonical concept/, 'CV-D4 enrichment candidates');
  const statusKeys = ['FULLY', 'PARTIALLY', 'INSUFFICIENTLY', 'FUTURE'];
  const statusLabel = {FULLY: 'FULLY COVERED', PARTIALLY: 'PARTIALLY COVERED', INSUFFICIENTLY: 'INSUFFICIENTLY COVERED', FUTURE: 'FUTURE WORKSTREAM ITEM'};
  const statusOf = cell => {
    const value = cell.replace(/\*/g, '');
    const key = statusKeys.find(k => statusLabel[k] === value);
    if (!key) throw new Error(`Unrecognised coverage status cell in CV-D1 ledger: ${cell}`);
    return key;
  };
  const derivedTotals = Object.fromEntries(statusKeys.map(k => [k, 0]));
  for (const r of [...ledgerA.rows, ...ledgerB.rows]) derivedTotals[statusOf(r.cells[2])]++;
  const recordedTotals = Object.fromEntries(ledgerTotals.rows
    .filter(r => statusKeys.some(k => r.cells[0].replace(/\*/g, '') === statusLabel[k]))
    .map(r => [statusKeys.find(k => r.cells[0].replace(/\*/g, '') === statusLabel[k]), Number(r.cells[1].replace(/\*/g, ''))]));
  if (statusKeys.some(k => recordedTotals[k] === undefined)) throw new Error('CV-D1 recorded totals table does not carry all four coverage statuses');
  if (JSON.stringify(derivedTotals) !== JSON.stringify(recordedTotals)) throw new Error('CV-D1 ledger rows disagree with the recorded totals table');
  const strengthKeys = ['E5', 'E4', 'E3', 'E1/E2'];
  const strengthOf = cell => {
    const value = cell.replace(/\*/g, '');
    if (!strengthKeys.includes(value)) throw new Error(`Unrecognised strength cell in CV-D1 ledger: ${cell}`);
    return value;
  };
  const derivedStrength = Object.fromEntries(strengthKeys.map(k => [k, 0]));
  for (const r of [...ledgerA.rows, ...ledgerB.rows]) derivedStrength[strengthOf(r.cells[3])]++;
  const recordedStrength = Object.fromEntries(strengthRows.rows.map(r => {
    const key = strengthKeys.find(k => r.cells[0].startsWith(k));
    if (!key) throw new Error(`Unrecognised strength row in the recorded strength table: ${r.cells[0]}`);
    return [key, Number(r.cells[1].replace(/\*/g, ''))];
  }));
  if (strengthKeys.some(k => recordedStrength[k] === undefined)) throw new Error('CV-D1 recorded strength table does not carry all four strength bands');
  if (JSON.stringify(derivedStrength) !== JSON.stringify(recordedStrength)) throw new Error('CV-D1 ledger strengths disagree with the recorded strength distribution');
  const matrixTable = (source, t) => ({source_path: source.path, headers: t.headers, rows: t.rows});
  const capability_coverage = {
    status: 'Draft',
    doctrine: 'Verbatim carriage of the two candidate LRV coverage matrices (LRV-CEM-all and LRV-S12-CV-all) as commissioned evidence for the Lattice lexicon and features; no cross-reference resolution and no classification authority asserted. Both matrices carry CANDIDATE status awaiting Authority disposition, and every row is cited to its recorded source line.',
    sources: [cem, cv].map(({id, path, sha256, original_status}) => ({source_id: id, path, sha256, original_status})),
    parsing: 'Mechanical pipe-delimited split of verbatim source lines at their recorded line numbers; "as A3" and similar cross-reference cells are carried verbatim, never resolved.',
    totals: recordedTotals,
    classified: [...ledgerA.rows, ...ledgerB.rows].length,
    strength_distribution: recordedStrength,
    tables: {
      ledger_section_a: matrixTable(cv, ledgerA), ledger_section_b: matrixTable(cv, ledgerB),
      lineage_section_a: matrixTable(cem, lineageA), lineage_section_b: matrixTable(cem, lineageB),
      density_section_a: matrixTable(cv, densityA), density_section_b: matrixTable(cv, densityB),
      ledger_totals: matrixTable(cv, ledgerTotals), strength_distribution_rows: matrixTable(cv, strengthRows),
      coverage_gaps: matrixTable(cv, gapItems), programme_governance_closure_items: matrixTable(cv, closureItems),
      findings_by_cv_class: matrixTable(cv, classFindings), lineage_observations: matrixTable(cem, lineageObservations),
      audience_readiness: matrixTable(cem, audiences), canonical_corpus_coverage: matrixTable(cv, canonical),
      canonical_enrichment_candidates: matrixTable(cv, enrichment),
    },
  };
  const coveragePage = page('capability-coverage', 'Capability coverage — LRV CEM and CV matrices', 'review', 'Draft', 'reference/capability-coverage.html', [
    section('Commissioned matrices and status of record', [
      linesClaim(cem, 1, 7, 'LRV-CEM commission header and CANDIDATE status of record'),
      linesClaim(cv, 1, 6, 'LRV-S12-CV commission header and CANDIDATE status of record'),
    ]),
    section('Classification rule and disclosed postures', [
      matchingSection(cv, /1\. Classification rule of record/, 'Canonical Support rule and evidence-strength scale of record (CV-D1)'),
      matchingSection(cem, /Lineage postures of record/, 'Disclosed lineage postures applying across CEM rows'),
    ]),
    section('Coverage ledger — Section A: semantic and epistemic capabilities', matrixRowClaims(cv, ledgerA, 'CV-D1')),
    section('Coverage ledger — Section B: runtime realisation capabilities', matrixRowClaims(cv, ledgerB, 'CV-D1')),
    section('Evidence lineage — Section A: semantic and epistemic capabilities', matrixRowClaims(cem, lineageA, 'CEM-D1')),
    section('Evidence lineage — Section B: runtime realisation capabilities', matrixRowClaims(cem, lineageB, 'CEM-D1')),
    section('Evidence density — Section A: semantic and epistemic capabilities', matrixRowClaims(cv, densityA, 'CV-D2')),
    section('Evidence density — Section B: runtime realisation capabilities', matrixRowClaims(cv, densityB, 'CV-D2')),
    section('Ledger totals and strength distribution', [
      ...matrixRowClaims(cv, ledgerTotals, 'CV-D1 totals'),
      ...matrixRowClaims(cv, strengthRows, 'CV-D1 strength'),
      linesClaim(cv, 75, 75, 'Scope-boundary note for WS-F, WS-S and LRV2 classifications'),
    ]),
    section('Coverage gaps of record (CV-D3)', [
      ...matrixRowClaims(cv, gapItems, 'CV-D3'),
      ...matrixRowClaims(cv, closureItems, 'CV-D3 programme-governance closure item'),
      ...matrixRowClaims(cv, classFindings, 'CV-D3 findings by class'),
      matchingSection(cv, /5\. Bottom line for S13/, 'CV-D3 bottom line for S13'),
    ]),
    section('Non-blocking lineage observations (CEM-D2)', [
      matchingSection(cem, /1\. Determination/, 'CEM-D2 determination: no blocking lineage gaps'),
      ...matrixRowClaims(cem, lineageObservations, 'CEM-D2 observation'),
    ]),
    section('Canonical corpus coverage and enrichment candidates (CV-D4)', [
      ...matrixRowClaims(cv, canonical, 'CV-D4 canonical coverage'),
      ...matrixRowClaims(cv, enrichment, 'CV-D4 enrichment candidate'),
    ]),
    section('Documentation generation readiness (CEM-D3)', [
      ...matrixRowClaims(cem, audiences, 'CEM-D3 audience readiness'),
      matchingSection(cem, /2\. Generation-readiness tests/, 'CEM-D3 generation-readiness tests'),
      matchingSection(cem, /4\. Determination/, 'CEM-D3 documentation generation readiness determination'),
    ]),
    section('Coverage validation bottom line (CV-D6)', [
      matchingSection(cv, /8\. Bottom line — RECOMMEND ACCEPTANCE/, 'CV-D6 bottom line — RECOMMEND ACCEPTANCE; READY FOR S13'),
    ]),
  ], [{source_id: cem.id, line: 1}, {source_id: cv.id, line: 1}]);
  coveragePage.gaps = gaps.filter(g => g.source_id === cem.id || g.source_id === cv.id);
  archPage.cards.unshift({title: 'Capability coverage matrices', path: 'reference/capability-coverage.html', status: 'Draft'});
  for (const [area, title, file, type] of policy.areas) {
    if (pages.some(p => p.path === file)) continue;
    const p = page(area, title, type, 'Draft', file, area === 'concepts' ? [
      section('Implementation register — status of record', [linesClaim(implRegister, implStatusStart + 1, implStatusEnd,
        'Dispositioned implementation states of record; re-verifiable by the register\'s recorded scan method')], 'implementation'),
      section('Implementation register — recorded totals', [linesClaim(implRegister, implTotalsLine + 1, implTotalsLine + 1,
        'Mechanical-scan totals of record; per-concept states render on each concept page')], 'implementation'),
      section('Not-yet-realised concepts (register, carried verbatim)', matrixRowClaims(implRegister, implTables.NotStarted, 'Register — NotStarted'), 'implementation'),
      section('Partially realised concepts (register, carried verbatim)', matrixRowClaims(implRegister, implTables.Partial, 'Register — Partial'), 'implementation'),
    ] : []);
    p.cards = area === 'concepts' ? pages.filter(x => x.metadata.page_type === 'concept').map(x => ({
      title: x.metadata.title, path: x.path, status: x.metadata.status, lifecycle: x.metadata.lifecycle_state,
      implementation: x.metadata.implementation?.state,
    })) : area === 'interviews' ? interviews.map(i => ({
      title: `${i.id} — ${i.title}`, path: `interviews/${i.id.toLowerCase()}.html`, status: i.status, lifecycle: i.lifecycle,
    })) : [];
  }
  for (const [folder, title] of [['patterns', 'Patterns'], ['journeys', 'Journeys'], ['stories', 'Stories'], ['reference', 'Implementation Reference']]) {
    const p = page(`index:${folder}`, title, 'index', 'Draft', `${folder}/index.html`);
    p.cards = pages.filter(x => x.path.startsWith(folder + '/') && x.path !== p.path)
      .map(x => ({title: x.metadata.title, path: x.path, status: x.metadata.status}));
    examples.cards.push({title, path: p.path, status: 'Draft'});
  }
  const publication = page('publication', 'Publication model & regeneration', 'index', 'Draft', 'publication/index.html', Object.entries({
    'Website Information Architecture': '/areas', 'Status Model Specification': '/status_model',
    'Page Templates': '/templates', 'Source Traceability Model': '/traceability_model',
    'Concept Publication Rules': '/publication_rules', 'Regeneration Pipeline': '/pipeline',
    'Gap Register': '/gap_register_model', 'Acceptance Criteria': '/acceptance_tests', 'Recorded Deviations': '/deviations',
  }).map(([title, pointer]) => section(title, [claimField(policySource, pointer, 'Commissioned publication/generation behaviour')])));
  publication.cards = [{title: 'Generator and regeneration instructions', path: `evidence/${get('website/lattice/README.md').id}.html`, status: 'Draft'},
    {title: 'Gap register', path: 'questions/index.html', status: 'Unknown'}];
  for (const source of [...sources.values()].sort((a, b) => a.path.localeCompare(b.path, 'en'))) {
    const p = page(`source:${source.id}`, source.path.split('/').at(-1), source.classification === 'Review' ? 'review' : 'index',
      source.status, `evidence/${source.id}.html`, [], [{source_id: source.id, line: 1}],
      interviews.find(i => i.source_id === source.id)?.lifecycle ?? lifecycleText(source.content));
    p.source = source;
  }
  pages.find(p => p.path === 'evidence/index.html').cards = [...sources.values()].map(source => ({
    title: `${source.classification} · ${source.path}`, path: `evidence/${source.id}.html`, status: source.status,
  }));
  const sourceArray = [...sources.values()].sort((a, b) => a.path.localeCompare(b.path, 'en'));
  const revision = hash(json({sources: sourceArray.map(s => [s.path, s.sha256]), policy, timestamp, generator: VERSION}));
  for (const p of pages) {
    p.metadata.graph_revision = revision;
    const claimRefs = p.sections.flatMap(s => s.claims.flatMap(c => c.sources));
    p.metadata.source_passages.push(...claimRefs);
    p.metadata.source_documents = [...new Set(p.metadata.source_passages.map(r => r.source_id))];
    p.metadata.generated_from = p.metadata.source_passages;
    if (p.gaps?.length) {
      p.metadata.unknowns = p.gaps.filter(g => /unknown|unresolved|unestablished/i.test(g.text)).map(g => g.id);
      p.metadata.missing_evidence = p.gaps.filter(g => /missing|unavailable/i.test(g.text) || /missing_material/.test(g.ref.pointer ?? '')).map(g => g.id);
      p.metadata.open_questions = p.gaps.filter(g => /\/questions\//.test(g.ref.pointer ?? '') || /^#{1,4} (?:TOP|TEN|AUTH|SIG)-\d+/.test(g.text)).map(g => g.id);
      p.metadata.future_work = p.gaps.filter(g => /deferred|pending|future work/i.test(g.text)).map(g => g.id);
    }
  }
  return {schema_version: '1.0', generated_by: 'docs-graph', status: 'Draft', timestamp, graph_revision: revision,
    sources: sourceArray, nodes, relationships, gaps, interviews, pages, policy, navigation: policy.areas,
    capability_coverage,
    lexicon: lexiconEntries.map(([term, lex]) => ({term, title: lex.title, source_id: lex.source.id, spans: lex.spans, related: lex.related})),
    source_reference_issues: acquired.referencesMissing, reference_gaps: acquired.referenceGaps,
    graph_health: {orphan_nodes: nodes.filter(n => n.type === 'Concept' && !relationships.some(r => r.from === n.record_id || r.to === n.record_id)).map(n => n.id),
      relationship_count: relationships.length, connectivity_policy: 'Sparse evidence retained; no inferred edges to meet a density target'}};
}

export function validateSchema(value, schema, location = '$') {
  const types = schema.type ? Array.isArray(schema.type) ? schema.type : [schema.type] : [];
  const type = value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value;
  if (types.length && !types.includes(type)) throw new Error(`${location}: invalid type ${type}`);
  if (schema.enum && !schema.enum.includes(value)) throw new Error(`${location}: invalid enum ${value}`);
  if (Object.hasOwn(schema, 'const') && value !== schema.const) throw new Error(`${location}: invalid constant`);
  if (typeof value === 'string' && schema.minLength && value.length < schema.minLength) throw new Error(`${location}: empty string`);
  if (schema.format === 'date-time' && !Number.isFinite(Date.parse(value))) throw new Error(`${location}: invalid timestamp`);
  if (Array.isArray(value)) {
    if (schema.minItems && value.length < schema.minItems) throw new Error(`${location}: missing entries`);
    if (schema.items) value.forEach((v, i) => validateSchema(v, schema.items, `${location}/${i}`));
  } else if (value && typeof value === 'object') {
    for (const key of schema.required ?? []) if (!Object.hasOwn(value, key)) throw new Error(`${location}: missing ${key}`);
    for (const [key, s] of Object.entries(schema.properties ?? {})) if (Object.hasOwn(value, key)) validateSchema(value[key], s, `${location}/${key}`);
  }
}

export function validateGraph(graph, schema) {
  if (!graph?.nodes?.length || !graph.sources?.length) throw new Error('Missing graph or concepts');
  if (!graph.sources.some(s => s.path.endsWith('design-concerns/lattice-theme.md'))) throw new Error('Missing theme');
  const sources = new Map(graph.sources.map(s => [s.id, s]));
  if (sources.size !== graph.sources.length) throw new Error('Duplicate source identity');
  for (const source of graph.sources) {
    if (hash(source.content) !== source.sha256 || source.id !== `src-${hash(source.path).slice(0, 20)}`) throw new Error('Graph source snapshot differs from its recorded identity/hash');
  }
  const ids = new Set();
  const paths = new Set();
  const concepts = new Set(graph.nodes.filter(n => n.type === 'Concept').map(n => n.record_id));
  const inventory = graph.sources.find(s => s.path === 'lattice/design-concerns/generated/discovered-concepts.json');
  if (!inventory || concepts.size !== JSON.parse(inventory.content).concepts.length
    || !JSON.parse(inventory.content).concepts.every(c => concepts.has(c.id))) throw new Error('Graph concept inventory is incomplete');
  const nodeIDs = new Set();
  for (const node of graph.nodes) {
    if (nodeIDs.has(node.id) || !['Foundation', 'Concept', 'Pattern', 'Journey', 'Story', 'Reference'].includes(node.type)) throw new Error('Invalid or duplicate graph node');
    nodeIDs.add(node.id);
    const source = sources.get(node.record_source);
    if (!source || JSON.stringify(atPointer(JSON.parse(source.content), node.record_pointer)) !== JSON.stringify(node.record)) throw new Error('Graph node differs from recorded source');
    if (!graph.pages.some(p => p.metadata.id === node.id && p.metadata.status === node.status)) throw new Error('Graph node lacks matching page/state');
  }
  for (const p of graph.pages) {
    if (ids.has(p.metadata.id) || paths.has(p.path)) throw new Error(`Duplicate page: ${p.metadata.id}`);
    ids.add(p.metadata.id); paths.add(p.path);
    validateSchema(p.metadata, schema);
    const expectedStatus = p.source ? publicationStatus(originalStatus(p.source.content))
      : p.metadata.id === 'concept:tension' ? graph.interviews.find(i => i.id === 'TEN').status
        : p.metadata.id.startsWith('interview:TEN') ? graph.interviews.find(i => i.id === p.metadata.id.slice('interview:'.length)).status
        : ['governance', 'interview:AUTH'].includes(p.metadata.id) ? 'Held'
          : p.metadata.id === 'questions' ? 'Unknown' : 'Draft';
    if (p.metadata.status !== expectedStatus) throw new Error(`Page publication-state escalation: ${p.metadata.id}`);
    const control = graph.interviews.find(i => i.id === p.metadata.interview_set);
    if (control && p.metadata.lifecycle_state !== control.lifecycle) throw new Error('Page lifecycle differs from controlling interview');
    for (const ref of p.metadata.source_passages) {
      const source = sources.get(ref.source_id);
      if (!source) throw new Error('Unresolved source reference');
      if (ref.pointer !== undefined) atPointer(JSON.parse(source.content), ref.pointer);
      if (ref.line !== undefined && (!Number.isInteger(ref.line) || ref.line < 1 || ref.line > source.content.split('\n').length
        || (ref.end_line !== undefined && (!Number.isInteger(ref.end_line) || ref.end_line < ref.line || ref.end_line > source.content.split('\n').length)))) throw new Error('Invalid passage line');
    }
    for (const section of p.sections) for (const claim of section.claims) {
      if (!claim.sources?.length) throw new Error('Unattributed claim');
      if (!Object.hasOwn(graph.policy.status_model, claim.state)) throw new Error('Invalid claim state');
      for (const ref of claim.sources) {
        const source = sources.get(ref.source_id);
        if (!source) throw new Error('Unresolved claim source');
        const original = ref.pointer !== undefined ? atPointer(JSON.parse(source.content), ref.pointer)
          : source.content.split('\n').slice(ref.line - 1, ref.end_line).join('\n');
        if (JSON.stringify(original) !== JSON.stringify(claim.value)) throw new Error(`Claim differs from source: ${claim.label}`);
        if (claim.state === 'Ratified' && source.status !== 'Ratified') throw new Error('Claim authority escalation');
      }
    }
    if (p.metadata.status === 'Draft' && !p.metadata.draft_notice) throw new Error('Draft warning missing');
    for (const field of ['owner', 'steward', 'review_owner', 'approval_authority']) {
      if (p.metadata[field] !== null) throw new Error('Unproven authority assignment');
    }
  }
  for (const r of graph.relationships) {
    if (!allowedEdges.has(r.type) || !r.sources.length || !concepts.has(r.from) || !concepts.has(r.to) || !['high', 'medium', 'low'].includes(r.confidence)) throw new Error('Invalid relationship');
    for (const ref of r.sources) {
      const source = sources.get(ref.source_id);
      const original = source && atPointer(JSON.parse(source.content), ref.pointer);
      if (!original || ['from', 'to', 'type', 'basis', 'confidence', 'scope'].some(key => JSON.stringify(original[key]) !== JSON.stringify(r[key]))) throw new Error('Relationship differs from recorded evidence');
    }
  }
  const states = Object.fromEntries(graph.interviews.map(i => [i.id, i.lifecycle]));
  if (JSON.stringify(states) !== JSON.stringify({TOP: 'Complete', TEN: 'Closed', TENR2: 'Closed', AUTH: 'Held', SIG: 'Active'})) throw new Error('Controlling interview states changed; review source transition before generating this V1 snapshot');
  for (const i of graph.interviews) {
    const source = sources.get(i.source_id);
    const actual = source.format === '.json' ? JSON.parse(source.content) : null;
    const lifecycle = i.id === 'AUTH' ? (/hold/i.test(actual.hold_status) ? 'Held' : actual.status === 'Closed' ? 'Closed' : 'Active')
      : i.id === 'SIG' ? (actual.status === 'Open' ? 'Active' : actual.status === 'Closed' ? 'Closed' : 'Held') : lifecycleText(source.content);
    if (i.lifecycle !== lifecycle) throw new Error('Interview registry differs from controlling source');
    if (i.id === 'TEN' && i.status !== (/Level 2 retained as accepted working position/.test(source.content) ? 'WorkingPosition' : 'Draft')) throw new Error('Unproven working position');
    if (i.id === 'TENR2' && i.status !== (/Draft working position retained/.test(source.content) ? 'WorkingPosition' : 'Draft')) throw new Error('Unproven reopened working position');
  }
  return true;
}

export function render(graph) {
  const files = new Map();
  for (const page of graph.pages) files.set(page.path, renderPage(page, graph));
  files.set('metadata/pages.json', json(graph.pages.map(p => ({path: p.path, ...p.metadata}))));
  files.set('metadata/gap-register.json', json(graph.gaps));
  files.set('metadata/interview-registry.json', json(graph.interviews));
  files.set('metadata/concept-registry.json', json(graph.nodes.filter(n => n.type === 'Concept')));
  files.set('metadata/document-classification-index.json', json(graph.sources.map(({content, ...rest}) => rest)));
  files.set('metadata/knowledge-metadata-graph.json', json({nodes: graph.nodes, relationships: graph.relationships}));
  files.set('metadata/capability-coverage.json', json(graph.capability_coverage));
  files.set('metadata/lexicon-register.json', json(graph.lexicon ?? []));
  files.set('metadata/evidence-registry.json', json(graph.pages.flatMap(p => p.sections.flatMap(s => s.claims))));
  files.set('metadata/site-model.json', json(graph.pages.map(p => ({path: p.path, id: p.metadata.id, status: p.metadata.status}))));
  files.set('navigation/navigation-model.json', json(graph.navigation));
  files.set('search-index.json', json(graph.pages.map(p => ({title: p.metadata.title, path: p.path, status: p.metadata.status,
    lifecycle_state: p.metadata.lifecycle_state, context: p.source?.path ?? `${p.metadata.id} ${p.sections.map(s => s.title).join(' ')}`}))));
  files.set('metadata/source-inventory.json', json(graph.sources.map(({content, ...rest}) => rest)));
  files.set('metadata/graph-health-report.json', json(graph.graph_health));
  return files;
}

export function validateRendered(graph, files, knownAssets = assetNames()) {
  const results = [];
  const pass = (id, ok, detail) => { if (!ok) throw new Error(`${id} failed: ${detail}`); results.push({id, status: 'Pass', detail}); };
  pass('AT-01', graph.policy.areas.every(a => files.has(a[2])), 'All nine required areas generated');
  pass('AT-02', graph.nodes.filter(n => n.type === 'Concept').every(n => files.has(`concepts/${n.record_id}.html`)), 'Every discovered concept has a page');
  pass('AT-03', graph.pages.every(p => files.get(p.path).includes(`>${graph.policy.status_labels[p.metadata.status]}</span>`)), 'Publication states visible');
  pass('AT-04', graph.pages.every(p => p.sections.every(s => s.claims.every(c => c.state !== 'Draft' || files.get(p.path).includes('data-state="Draft"')))), 'Draft claim states retained');
  const recomputed = graph.sources.flatMap(extractGaps).concat(graph.reference_gaps);
  pass('AT-05', recomputed.filter(g => /unknown/i.test(g.text)).every(g => graph.gaps.some(x => x.id === g.id && x.text === g.text)), 'Unknown source units retained');
  pass('AT-06', graph.pages.filter(p => p.metadata.page_type === 'concept').every(p => files.get(p.path).includes('Evidence Gaps')), 'Concept evidence-gap sections present');
  pass('AT-07', graph.interviews.every(i => graph.pages.some(p => p.metadata.id === `interview:${i.id}` && p.metadata.lifecycle_state === i.lifecycle)), 'Controlling lifecycle metadata retained');
  const linkCount = validateLinks(graph, files, knownAssets);
  pass('AT-08', graph.pages.every(p => p.sections.every(s => s.claims.every(c => c.sources.length && c.sources.every(r => graph.sources.some(x => x.id === r.source_id))))), `Every projected claim attributed; ${linkCount} local links/assets/anchors resolve`);
  pass('AT-09', graph.pages.every(p => ['owner', 'steward', 'review_owner', 'approval_authority'].every(k => Object.hasOwn(p.metadata, k) && p.metadata[k] === null)), 'Authority fields distinct; no assignments inferred');
  pass('AT-10', [...render(graph)].every(([name, text]) => files.get(name) === text), 'Independent render reproduces identical bytes');
  pass('AT-11', json(recomputed) === json(graph.gaps) && files.get('metadata/gap-register.json') === json(recomputed), `${graph.gaps.length} source uncertainty units preserved exactly; not unique semantic issues`);
  pass('AT-12', graph.interviews.find(i => i.id === 'TEN').lifecycle === 'Closed' && graph.interviews.find(i => i.id === 'TENR2').lifecycle === 'Closed' && graph.interviews.find(i => i.id === 'AUTH').lifecycle === 'Held' && graph.interviews.find(i => i.id === 'SIG').lifecycle === 'Active', 'TEN Closed; TENR2 Closed; AUTH Held; SIG Active; sources checked before writing');
  pass('AT-13', ![...files.keys()].some(n => /\.(?:svg|png|mmd)$/.test(n)), 'No canonical diagram or replacement illustration generated');
  pass('AT-14', graph.pages.every(p => p.metadata.schema_version === '1.0'), 'Metadata schema validated before rendering');
  pass('AT-15', graph.pages.every(p => JSON.parse(files.get(p.path).match(/id="page-metadata">([\s\S]*?)<\/script>/)[1]).status === p.metadata.status), 'Rendered publication states equal graph states');
  const coverage = graph.capability_coverage;
  pass('AT-16', !!coverage && coverage.sources.length === 2 && coverage.totals.FULLY === 27 && coverage.totals.PARTIALLY === 10
    && coverage.totals.INSUFFICIENTLY === 0 && coverage.totals.FUTURE === 0 && coverage.classified === 37
    && coverage.tables.ledger_section_a.rows.length === 18 && coverage.tables.ledger_section_b.rows.length === 19
    && graph.pages.some(p => p.path === 'reference/capability-coverage.html') && files.has('reference/capability-coverage.html'),
    'LRV CEM and CV matrices ingested verbatim; 37 capability rows at recorded line numbers; recorded totals reproduced');
  const lexicon = graph.lexicon ?? [];
  pass('AT-17', lexicon.length === 24 && lexicon.every(l => files.has(`lexicon/${l.term}.html`)
      && graph.nodes.some(n => n.type === 'Concept' && n.record_id === l.term)
      && Object.keys(l.spans).length === 9 && knownAssets.has(`assets/diagrams/${l.term}.svg`)),
    'Drafted candidate lexicon entries cover the Required Initial Lexicon of record; every entry has a page, complete sections and a rendered candidate diagram asset');
  return results;
}

export function validateLinks(graph, files, knownAssets = assetNames()) {
  const pages = new Map(graph.pages.map(p => [p.path, p]));
  const anchors = new Map();
  const lineCounts = new Map();
  let count = 0;
  for (const [file, html] of files) {
    if (!file.endsWith('.html')) continue;
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const target = match[1];
      if (/^[a-z]+:/i.test(target) || target.startsWith('//')) throw new Error(`Unexpected external resource: ${target}`);
      const [name, fragment] = target.split('#');
      const resolved = name ? path.posix.normalize(path.posix.join(path.posix.dirname(file), name)) : file;
      // '../index.html' is the sidebar brand's target — the site homepage,
      // which lives outside the generated tree (website/lattice/index.html).
      if (!files.has(resolved) && !knownAssets.has(resolved) && resolved !== '../index.html') throw new Error(`Broken local link: ${file} -> ${target}`);
      if (fragment) {
        const source = pages.get(resolved)?.source;
        if (source && /^L\d+$/.test(fragment)) {
          if (!lineCounts.has(source.id)) lineCounts.set(source.id, source.content.split('\n').length);
          if (Number(fragment.slice(1)) < 1 || Number(fragment.slice(1)) > lineCounts.get(source.id)) throw new Error(`Broken source line anchor: ${target}`);
        } else {
          if (!anchors.has(resolved)) anchors.set(resolved, new Set([...files.get(resolved).matchAll(/\bid="([^"]+)"/g)].map(m => m[1])));
          if (!anchors.get(resolved).has(fragment)) throw new Error(`Broken anchor: ${file} -> ${target}`);
        }
      }
      count++;
    }
  }
  return count;
}

async function writeFiles(root, files) {
  await fs.mkdir(root, {recursive: true});
  const previous = path.join(root, 'generation-manifest.json');
  const old = await exists(previous) ? JSON.parse(await fs.readFile(previous, 'utf8')) : null;
  const owned = new Set(old?.outputs ?? []);
  const safe = name => {
    const full = path.resolve(root, name);
    if (full === path.resolve(root) || !full.startsWith(path.resolve(root) + path.sep)) throw new Error(`Unsafe generated path: ${name}`);
    return full;
  };
  for (const name of files.keys()) if (await exists(safe(name)) && !owned.has(name)) throw new Error(`Refusing to overwrite unowned file: ${name}`);
  for (const name of owned) if (!files.has(name) && await exists(safe(name))) await fs.unlink(safe(name));
  for (const [name, text] of files) { const dest = safe(name); await fs.mkdir(path.dirname(dest), {recursive: true}); await fs.writeFile(dest, text); }
}

export async function build({workspace, output = path.join(HERE, 'generated'), graphDir, renderOnly = false, timestamp} = {}) {
  workspace ??= path.resolve(HERE, '../..');
  graphDir ??= path.join(workspace, 'lattice/design-concerns/generated/docs-v1');
  // content-graph.json is stored gzipped (it exceeds GitHub's 100 MB limit);
  // decompress in memory, falling back to a locally inflated copy if present.
  const graphPath = path.join(graphDir, 'content-graph.json');
  const graphGzPath = path.join(graphDir, 'content-graph.json.gz');
  const readGraph = async () => {
    try {
      return JSON.parse(zlib.gunzipSync(await fs.readFile(graphGzPath)).toString('utf8'));
    } catch (err) {
      if (err.code !== 'ENOENT') throw err;
      return JSON.parse(await fs.readFile(graphPath, 'utf8'));
    }
  };
  const acquired = renderOnly ? null : await acquire({workspace});
  const graph = renderOnly ? await readGraph() : compile(acquired, {timestamp});
  const schema = JSON.parse(await fs.readFile(path.join(HERE, 'page-metadata.schema.json'), 'utf8'));
  validateGraph(graph, schema);
  const files = render(graph);
  const assets = await readAssets(ASSETS_DIR);
  const results = validateRendered(graph, files, assetNames());
  for (const file of ['site.css', 'site.js']) files.set(`assets/${file}`, await fs.readFile(path.join(HERE, file), 'utf8'));
  for (const [name, data] of assets) files.set(`assets/${name}`, data);
  files.set('metadata/page-metadata.schema.json', json(schema));
  files.set('metadata/validation-report.json', json({status: 'Pass', semantic_correctness_certified: false, results}));
  files.set('metadata/regeneration-report.json', json({status: 'Pass', method: 'Two independent renders of the same graph compared byte-for-byte',
    graph_revision: graph.graph_revision, timestamp: graph.timestamp, source_files_unchanged: true}));
  files.set('generation-manifest.json', json({project: 'lattice', generator: 'docs-generate', generated_by: 'docs-generate',
    generator_version: VERSION, generated_at: graph.timestamp, timestamp: graph.timestamp, graph_revision: graph.graph_revision,
    page_count: graph.pages.length, inputs: graph.sources.map(s => ({path: s.path, sha256: s.sha256})),
    outputs: [...files.keys(), 'generation-manifest.json'].sort(), source_reference_issues: graph.source_reference_issues,
    release_gate: 'Pass — AT-01 through AT-17; no semantic correctness or authority certification'}));
  for (const source of graph.sources) {
    const slash = source.path.indexOf('/');
    const repository = source.path.slice(0, slash);
    const root = repository === 'website' ? path.dirname(HERE) : path.join(workspace, repository);
    const current = await fs.readFile(path.join(root, source.path.slice(slash + 1)));
    if (hash(current) !== source.sha256) throw new Error(`Source changed during generation: ${source.path}`);
  }
  if (!renderOnly) {
    await fs.mkdir(graphDir, {recursive: true});
    const graphFiles = {'content-graph.json.gz': zlib.gzipSync(json(graph), {level: 9}), 'navigation-model.json': graph.navigation,
      'concept-map.json': graph.nodes.filter(n => n.type === 'Concept'), 'pattern-map.json': graph.nodes.filter(n => n.type === 'Pattern'),
      'journey-map.json': graph.nodes.filter(n => n.type === 'Journey'), 'audience-map.json': acquired.inventories['discovered-audiences'].data,
      'orphan-concepts.json': graph.graph_health.orphan_nodes, 'graph-health-report.json': graph.graph_health};
    for (const [name, value] of Object.entries(graphFiles))
      await fs.writeFile(path.join(graphDir, name), Buffer.isBuffer(value) ? value : json(value));
    const degree = id => graph.relationships.filter(r => r.from === id || r.to === id).length;
    const concepts = graph.nodes.filter(n => n.type === 'Concept');
    await fs.writeFile(path.join(graphDir, 'relationship-report.md'),
      `# Documentation relationship projection\n\nDraft evidence projection, not semantic ratification. Only the nine pre-existing discovery evidence records are projected; candidate related lists are not new edges.\n\n${graph.relationships.map(r => `- ${r.from} ${r.type} ${r.to}; ${r.confidence}; source ${r.sources[0].source_id} ${r.sources[0].pointer}`).join('\n')}\n`);
    await fs.writeFile(path.join(graphDir, 'topology-report.md'),
      `# Documentation graph connectivity\n\nThis reports documentation graph structure, not the protected concept Topology. Sparse connectivity remains intentional; no semantic clusters or bridges are invented.\n\n${concepts.map(n => `- ${n.id}: degree ${degree(n.record_id)}`).join('\n')}\n\n${graph.graph_health.orphan_nodes.length} concepts have no recorded explicit graph edge. Candidate navigation associations are not semantic edges.\n`);
    await fs.writeFile(path.join(graphDir, 'graph-health-report.md'),
      `# Documentation graph health\n\nDraft projection; no semantic or governance approval.\n\n- Nodes: ${graph.nodes.length}\n- Concepts: ${concepts.length}\n- Recorded edges: ${graph.relationships.length}\n- Orphan concepts: ${graph.graph_health.orphan_nodes.length}\n- Mean concept degree: ${(2 * graph.relationships.length / concepts.length).toFixed(3)}\n- Clusters: not established from the sparse source graph.\n- Pattern, audience, journey and story coverage: retained in the corresponding maps and node records, with source qualifications. No observed journey, audience demand or story-to-concept mapping is invented to satisfy density targets.\n`);
  }
  await writeFiles(output, files);
  console.log(`Generated ${graph.pages.length} pages, ${graph.nodes.filter(n => n.type === 'Concept').length} concepts, ${graph.gaps.length} source uncertainty units. AT-01–AT-17 Pass.`);
  if (graph.source_reference_issues.length) console.warn(`${graph.source_reference_issues.length} unavailable referenced paths retained in generation-manifest.json; no content invented.`);
  return {graph, results, output};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const value = flag => { const i = args.indexOf(flag); if (i < 0) return undefined; if (!args[i + 1] || args[i + 1].startsWith('--')) throw new Error(`Missing value for ${flag}`); return path.resolve(args[i + 1]); };
  await build({workspace: value('--workspace'), output: value('--output'), graphDir: value('--graph-dir'), renderOnly: args.includes('--render-only')});
}
