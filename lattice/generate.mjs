import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {renderPage} from './templates.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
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
  for (const file of ['publication-policy.json', 'page-metadata.schema.json', 'generate.mjs', 'templates.mjs', 'site.css', 'site.js', 'generate.test.mjs', 'README.md']) {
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
  for (const name of ['discovered-concepts', 'discovered-patterns', 'discovered-journeys', 'discovered-stories', 'discovered-audiences', 'discovered-reference-surfaces', 'evidence-register']) {
    refreshed[name] = read(`docs-discover-02/${name}.json`);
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
  const relationships = inventories['discovered-concepts'].data.relationship_evidence.map((r, i) => {
    if (!allowedEdges.has(r.type) || !conceptIDs.has(r.from) || !conceptIDs.has(r.to)) throw new Error('Invalid existing relationship evidence');
    return {from: r.from, to: r.to, type: r.type, basis: r.basis, confidence: r.confidence, status: 'Draft',
      scope: r.scope, sources: [{source_id: inventories['discovered-concepts'].source.id, pointer: `/relationship_evidence/${i}`}]};
  });
  const candidates = 'lattice/design-concerns/candidates/';
  const top = get(`${candidates}interview-sessions/topology-session.md`);
  const ten = get(`${candidates}interview-sessions/INTERVIEW-CLOSURE-TEN-01.md`);
  const auth = get(`${candidates}auth-01/candidate-interviews/auth-01.json`);
  const sig = get(`${candidates}sig-01/candidate-interviews/sig-01.json`);
  const a = JSON.parse(auth.content), s = JSON.parse(sig.content);
  const interviews = [
    {id: 'TOP', title: 'Topology', status: 'Draft', lifecycle: lifecycleText(top.content), source_id: top.id,
      record: top.path, closure_record: null, hold_record: null},
    {id: 'TEN', title: 'Tension', status: /Level 2 retained as accepted working position/.test(ten.content) ? 'WorkingPosition' : 'Draft',
      lifecycle: lifecycleText(ten.content), source_id: ten.id, record: ten.path, closure_record: ten.path, hold_record: null},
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
  const section = (title, claims = []) => ({title, claims});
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
      sections = [
        section('Meaning', [claimField(source, `${idx}/definition`, 'Discovery-recorded description; scoped and not a canonical lexicon promotion', node.record.definition === null ? 'Unknown' : 'Draft')]),
        section('Why It Matters', node.record.boundary ? [claimField(source, `${idx}/boundary`, 'Recorded scope and boundary')] : []),
        section('Related Concepts', node.record.related?.length ? [claimField(source, `${idx}/related`, 'Candidate navigation associations, not confirmed semantic edges')] : []),
        section('Related Patterns'), section('Related Journeys'), section('Open Questions', [
          claimField(source, `${idx}/definition_status`, 'Recorded definition status; not a new semantic determination'),
          claimField(source, `${idx}/lexicon_entry_state`, 'Recorded lexicon standing'),
        ]),
        section('Evidence Gaps', node.record.missing_material ? [claimField(source, `${idx}/missing_material`, 'Recorded missing material', 'MissingEvidence')] : []),
        section('Examples'), section('Diagram', node.record.missing_material ? [claimField(source, `${idx}/missing_material`, 'Canonical diagram and example standing remain as recorded', 'MissingEvidence')] : []),
      ];
      if (node.record_id === 'topology') {
        sections.unshift(section('Captured candidate wording', [matchingSection(top, /^## TOP-01$/, 'TOP-01 testimony; authority and canonical meaning remain unresolved')]));
      }
      if (node.record_id === 'tension') {
        node.status = interviews.find(i => i.id === 'TEN').status;
        const response = get(`${candidates}interview-sessions/tension-response-002.md`);
        sections.unshift(section('Accepted Level 2 working position', [matchingSection(response, /Submitted working-position/, 'Accepted working level only; semantic material remains Draft', 'WorkingPosition')]));
        sections.push(section('Closure and retained unresolved outcomes', [linesClaim(ten, 1, ten.content.split('\n').length, 'Closed with unresolved outcomes; not final semantics')]));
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
        const key = fields[title];
        return section(title, Object.hasOwn(node.record, key) ? [claimField(source, `${node.record_pointer}/${key}`,
          node.type === 'Journey' ? 'Source-scoped title/technical sequence, not an observed adoption journey'
            : node.type === 'Story' ? 'Recorded narrative field; absent scenarios remain missing'
              : 'Recorded inventory field; not semantic approval',
          node.record[key] === null ? 'MissingEvidence' : 'Draft')] : []);
      });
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
  for (const i of interviews) {
    const source = get(i.record);
    const claims = source.format === '.json' ? [claimField(source, '', 'Current controlling machine record', i.status)]
      : [linesClaim(source, 1, Math.min(source.content.split('\n').length, i.id === 'TEN' ? 10000 : 38), 'Controlling lifecycle record; semantic status remains separately recorded', i.status)];
    const p = page(`interview:${i.id}`, `${i.id} — ${i.title}`, 'interview', i.status, `interviews/${i.id.toLowerCase()}.html`, [
      section('Purpose and Findings', claims), section('Unresolved Items'),
      section('Closure Decision', i.id === 'TEN' ? [linesClaim(source, 1, 30, 'Closed, not ratified; Level 2 retained and Level 3 deferred', 'WorkingPosition')] : []),
    ], [{source_id: source.id, ...(source.format === '.json' ? {pointer: ''} : {line: 1})}], i.lifecycle);
    p.metadata.interview_set = i.id; p.metadata.closure_record = i.closure_record; p.metadata.hold_record = i.hold_record;
    p.metadata.question_ids = [...new Set(source.content.match(new RegExp(`\\b${i.id}-\\d{2}\\b`, 'g')) ?? [])];
    const relevant = [...sources.values()].filter(s => i.id === 'TOP' ? /topology/.test(s.path)
      : i.id === 'TEN' ? /tension|INTERVIEW-CLOSURE-TEN/.test(s.path)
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
  for (const [area, title, file, type] of policy.areas) {
    if (pages.some(p => p.path === file)) continue;
    const p = page(area, title, type, 'Draft', file);
    p.cards = area === 'concepts' ? pages.filter(x => x.metadata.page_type === 'concept').map(x => ({
      title: x.metadata.title, path: x.path, status: x.metadata.status, lifecycle: x.metadata.lifecycle_state,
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
      : ['concept:tension', 'interview:TEN'].includes(p.metadata.id) ? graph.interviews.find(i => i.id === 'TEN').status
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
  if (JSON.stringify(states) !== JSON.stringify({TOP: 'Complete', TEN: 'Closed', AUTH: 'Held', SIG: 'Active'})) throw new Error('Controlling interview states changed; review source transition before generating this V1 snapshot');
  for (const i of graph.interviews) {
    const source = sources.get(i.source_id);
    const actual = source.format === '.json' ? JSON.parse(source.content) : null;
    const lifecycle = i.id === 'AUTH' ? (/hold/i.test(actual.hold_status) ? 'Held' : actual.status === 'Closed' ? 'Closed' : 'Active')
      : i.id === 'SIG' ? (actual.status === 'Open' ? 'Active' : actual.status === 'Closed' ? 'Closed' : 'Held') : lifecycleText(source.content);
    if (i.lifecycle !== lifecycle) throw new Error('Interview registry differs from controlling source');
    if (i.id === 'TEN' && i.status !== (/Level 2 retained as accepted working position/.test(source.content) ? 'WorkingPosition' : 'Draft')) throw new Error('Unproven working position');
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
  files.set('metadata/evidence-registry.json', json(graph.pages.flatMap(p => p.sections.flatMap(s => s.claims))));
  files.set('metadata/site-model.json', json(graph.pages.map(p => ({path: p.path, id: p.metadata.id, status: p.metadata.status}))));
  files.set('navigation/navigation-model.json', json(graph.navigation));
  files.set('search-index.json', json(graph.pages.map(p => ({title: p.metadata.title, path: p.path, status: p.metadata.status,
    lifecycle_state: p.metadata.lifecycle_state, context: p.source?.path ?? `${p.metadata.id} ${p.sections.map(s => s.title).join(' ')}`}))));
  files.set('metadata/source-inventory.json', json(graph.sources.map(({content, ...rest}) => rest)));
  files.set('metadata/graph-health-report.json', json(graph.graph_health));
  return files;
}

export function validateRendered(graph, files) {
  const results = [];
  const pass = (id, ok, detail) => { if (!ok) throw new Error(`${id} failed: ${detail}`); results.push({id, status: 'Pass', detail}); };
  pass('AT-01', graph.policy.areas.every(a => files.has(a[2])), 'All eight required areas generated');
  pass('AT-02', graph.nodes.filter(n => n.type === 'Concept').every(n => files.has(`concepts/${n.record_id}.html`)), 'Every discovered concept has a page');
  pass('AT-03', graph.pages.every(p => files.get(p.path).includes(`>${graph.policy.status_labels[p.metadata.status]}</span>`)), 'Publication states visible');
  pass('AT-04', graph.pages.every(p => p.sections.every(s => s.claims.every(c => c.state !== 'Draft' || files.get(p.path).includes('data-state="Draft"')))), 'Draft claim states retained');
  const recomputed = graph.sources.flatMap(extractGaps).concat(graph.reference_gaps);
  pass('AT-05', recomputed.filter(g => /unknown/i.test(g.text)).every(g => graph.gaps.some(x => x.id === g.id && x.text === g.text)), 'Unknown source units retained');
  pass('AT-06', graph.pages.filter(p => p.metadata.page_type === 'concept').every(p => files.get(p.path).includes('Evidence Gaps')), 'Concept evidence-gap sections present');
  pass('AT-07', graph.interviews.every(i => graph.pages.some(p => p.metadata.id === `interview:${i.id}` && p.metadata.lifecycle_state === i.lifecycle)), 'Controlling lifecycle metadata retained');
  const linkCount = validateLinks(graph, files);
  pass('AT-08', graph.pages.every(p => p.sections.every(s => s.claims.every(c => c.sources.length && c.sources.every(r => graph.sources.some(x => x.id === r.source_id))))), `Every projected claim attributed; ${linkCount} local links/assets/anchors resolve`);
  pass('AT-09', graph.pages.every(p => ['owner', 'steward', 'review_owner', 'approval_authority'].every(k => Object.hasOwn(p.metadata, k) && p.metadata[k] === null)), 'Authority fields distinct; no assignments inferred');
  pass('AT-10', [...render(graph)].every(([name, text]) => files.get(name) === text), 'Independent render reproduces identical bytes');
  pass('AT-11', json(recomputed) === json(graph.gaps) && files.get('metadata/gap-register.json') === json(recomputed), `${graph.gaps.length} source uncertainty units preserved exactly; not unique semantic issues`);
  pass('AT-12', graph.interviews.find(i => i.id === 'TEN').lifecycle === 'Closed' && graph.interviews.find(i => i.id === 'AUTH').lifecycle === 'Held' && graph.interviews.find(i => i.id === 'SIG').lifecycle === 'Active', 'TEN Closed; AUTH Held; SIG Active; sources checked before writing');
  pass('AT-13', ![...files.keys()].some(n => /\.(?:svg|png|mmd)$/.test(n)), 'No canonical diagram or replacement illustration generated');
  pass('AT-14', graph.pages.every(p => p.metadata.schema_version === '1.0'), 'Metadata schema validated before rendering');
  pass('AT-15', graph.pages.every(p => JSON.parse(files.get(p.path).match(/id="page-metadata">([\s\S]*?)<\/script>/)[1]).status === p.metadata.status), 'Rendered publication states equal graph states');
  return results;
}

export function validateLinks(graph, files) {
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
      if (!files.has(resolved) && !['assets/site.css', 'assets/site.js'].includes(resolved)) throw new Error(`Broken local link: ${file} -> ${target}`);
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
  const graphPath = path.join(graphDir, 'content-graph.json');
  const acquired = renderOnly ? null : await acquire({workspace});
  const graph = renderOnly ? JSON.parse(await fs.readFile(graphPath, 'utf8')) : compile(acquired, {timestamp});
  const schema = JSON.parse(await fs.readFile(path.join(HERE, 'page-metadata.schema.json'), 'utf8'));
  validateGraph(graph, schema);
  const files = render(graph);
  const results = validateRendered(graph, files);
  for (const file of ['site.css', 'site.js']) files.set(`assets/${file}`, await fs.readFile(path.join(HERE, file), 'utf8'));
  files.set('metadata/page-metadata.schema.json', json(schema));
  files.set('metadata/validation-report.json', json({status: 'Pass', semantic_correctness_certified: false, results}));
  files.set('metadata/regeneration-report.json', json({status: 'Pass', method: 'Two independent renders of the same graph compared byte-for-byte',
    graph_revision: graph.graph_revision, timestamp: graph.timestamp, source_files_unchanged: true}));
  files.set('generation-manifest.json', json({project: 'lattice', generator: 'docs-generate', generated_by: 'docs-generate',
    generator_version: VERSION, generated_at: graph.timestamp, timestamp: graph.timestamp, graph_revision: graph.graph_revision,
    page_count: graph.pages.length, inputs: graph.sources.map(s => ({path: s.path, sha256: s.sha256})),
    outputs: [...files.keys(), 'generation-manifest.json'].sort(), source_reference_issues: graph.source_reference_issues,
    release_gate: 'Pass — AT-01 through AT-15; no semantic correctness or authority certification'}));
  for (const source of graph.sources) {
    const slash = source.path.indexOf('/');
    const repository = source.path.slice(0, slash);
    const root = repository === 'website' ? path.dirname(HERE) : path.join(workspace, repository);
    const current = await fs.readFile(path.join(root, source.path.slice(slash + 1)));
    if (hash(current) !== source.sha256) throw new Error(`Source changed during generation: ${source.path}`);
  }
  if (!renderOnly) {
    await fs.mkdir(graphDir, {recursive: true});
    const graphFiles = {'content-graph.json': graph, 'navigation-model.json': graph.navigation,
      'concept-map.json': graph.nodes.filter(n => n.type === 'Concept'), 'pattern-map.json': graph.nodes.filter(n => n.type === 'Pattern'),
      'journey-map.json': graph.nodes.filter(n => n.type === 'Journey'), 'audience-map.json': acquired.inventories['discovered-audiences'].data,
      'orphan-concepts.json': graph.graph_health.orphan_nodes, 'graph-health-report.json': graph.graph_health};
    for (const [name, value] of Object.entries(graphFiles)) await fs.writeFile(path.join(graphDir, name), json(value));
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
  console.log(`Generated ${graph.pages.length} pages, ${graph.nodes.filter(n => n.type === 'Concept').length} concepts, ${graph.gaps.length} source uncertainty units. AT-01–AT-15 Pass.`);
  if (graph.source_reference_issues.length) console.warn(`${graph.source_reference_issues.length} unavailable referenced paths retained in generation-manifest.json; no content invented.`);
  return {graph, results, output};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const value = flag => { const i = args.indexOf(flag); if (i < 0) return undefined; if (!args[i + 1] || args[i + 1].startsWith('--')) throw new Error(`Missing value for ${flag}`); return path.resolve(args[i + 1]); };
  await build({workspace: value('--workspace'), output: value('--output'), graphDir: value('--graph-dir'), renderOnly: args.includes('--render-only')});
}
