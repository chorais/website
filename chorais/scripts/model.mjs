import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

export const siteRoot = fileURLToPath(new URL('../', import.meta.url));
export const repoRoot = path.resolve(siteRoot, '../../chorais');
export const read = file => fs.readFileSync(file, 'utf8');
export const digest = value => crypto.createHash('sha256').update(value).digest('hex');
export const source = file => read(path.join(repoRoot, file));
export const commission = 'CHORAIS-WEBSITE-GENERATION-01';
export const slug = text => text.toLowerCase().replace(/[^\p{L}\p{N}\p{M}_\-\s]/gu, '').replace(/\s/g, '-');
export const relative = (from, to) => path.posix.relative(path.posix.dirname(from), to) || path.posix.basename(to);
export const stripMetadata = text => text.replace(/^---\n[\s\S]*?\n---\n/, '');
export const withoutTitle = text => stripMetadata(text).replace(/^# .+\n/, '').trim();
export const tableRows = text => text.split('\n').filter(line => line.startsWith('| '))
  .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()));
export const definitions = text => new Map([...text.matchAll(/^\[([^\]]+)\]: (\S+)$/gm)]
  .map(match => [match[1].toLowerCase(), match[2]]));
export const sections = (text, pattern = /^## (.+)$/gm) => {
  const headings = [...text.matchAll(pattern)];
  return headings.map((match, index) => ({
    heading: match[1],
    body: text.slice(match.index + match[0].length, headings[index + 1]?.index ?? text.length).trim()
  }));
};

const generated = 'design-concerns/generated/';
const lx = 'website/chorais/generated/foundations-lexicon/';
const fr = 'docs/foundations/reviews/AUTHORITY-CHORAIS-FOUNDATIONS-REVIEW-01/';
export const paths = {
  narrative: 'docs/foundations/foundations-narrative-draft.md',
  graph: 'docs/foundations/foundation-concept-graph-draft.md',
  boundaries: 'docs/foundations/boundary-register-draft.md',
  audience: 'docs/foundations/audience-translation-matrix-draft.md',
  entry: 'docs/foundations/documentation-entry-framework-draft.md',
  lx1: lx + 'LX-01-foundations-lexicon-draft.md',
  lx2: lx + 'LX-02-anti-collapse-index-draft.md',
  lx3: lx + 'LX-03-relationship-index-draft.md',
  lx5: lx + 'LX-05-terminology-gap-report-draft.md',
  fr1: fr + 'FR-01-findings-report.md',
  fr2: fr + 'FR-02-reservations-register.md',
  fr3: fr + 'FR-03-required-amendments.md',
  am: 'docs/foundations/amendments/AUTHORITY-CHORAIS-FOUNDATIONS-AMENDMENT-01/AM-01-application-review.md',
  dm3: generated + 'chorais-concept-dependency-matrix-01/DM-03-learning-dependencies-draft.md',
  dm6: generated + 'chorais-concept-dependency-matrix-01/DM-06-anti-collapse-dependencies-draft.md',
  journeys: generated + 'chorais-website-information-architecture-01/IA-04-reader-journeys-draft.md',
  kg9: generated + 'chorais-knowledge-graph-validation-01/KG-09-findings-register-draft.md',
  pr2: generated + 'authority-chorais-publication-review-01/PR-02-publication-blocker-assessment-draft.md',
  psr2: generated + 'authority-chorais-publication-staging-review-01/PSR-02-existing-blocker-reclassification-draft.md',
  psr7: generated + 'authority-chorais-publication-staging-review-01/PSR-07-publication-stage-decision-matrix-draft.md',
  dpc8: generated + 'authority-chorais-draft-publication-candidate-01/DPC-08-candidate-readiness-matrix-draft.md',
  dpc10: generated + 'authority-chorais-draft-publication-candidate-01/DPC-10-draft-publication-recommendation-draft.md',
  candidates: 'design-concerns/candidates/chorais-foundations-01/foundations-deliverables.md'
};

export function loadModel() {
  const dpcRoot = generated + 'authority-chorais-draft-publication-candidate-01/';
  const previous = JSON.parse(source(dpcRoot + 'validation-manifest.json'));
  const inputHashes = {...previous.inputs};
  for (const [file, hash] of Object.entries(previous.outputs)) inputHashes[dpcRoot + file] = hash;
  assert.equal(Object.keys(inputHashes).length, 73);
  for (const [file, hash] of Object.entries(inputHashes)) {
    assert.equal(digest(source(file)), hash, `Source changed since assessment: ${file}`);
  }
  inputHashes[paths.candidates] = digest(source(paths.candidates));
  const lexicon = source(paths.lx1);
  const concepts = sections(lexicon).filter(section => /^C\d{2} /.test(section.heading))
    .map(section => {
      const id = section.heading.slice(0, 3), name = section.heading.slice(4);
      const field = label => {
        const match = section.body.match(new RegExp(`\\*\\*${label}:\\*\\* (.+)`));
        assert.ok(match, `${id}: missing ${label}`);
        return match[1].trim();
      };
      return {id, name, file: `concepts/${slug(name)}.md`, anchor: slug(section.heading),
        definition: field('One-Sentence Summary'), purpose: field('Purpose'),
        scope: field('Scope'), not: field('What It Is Not'), evidence: field('Evidence'),
        body: section.body};
    });
  assert.equal(concepts.length, 40);
  const edges = tableRows(source(paths.lx3)).filter(row => /^E\d{2}$/.test(row[0]))
    .map(row => ({id: row[0], from: row[1].match(/\((C\d{2})\)$/)[1], type: row[2],
      to: row[3].match(/\((C\d{2})\)$/)[1], scope: row[4], support: row[5]}));
  assert.equal(edges.length, 47);
  const constraints = tableRows(source(paths.lx2)).filter(row => /^AC-\d{2}$/.test(row[0]))
    .map(row => ({id: row[0], distinction: row[1], rationale: row[2], evidence: row[3]}));
  assert.equal(constraints.length, 63);
  const contexts = tableRows(source(paths.dm3).split('## Scoped additions')[0])
    .filter(row => /^C\d{2}$/.test(row[0]));
  assert.equal(contexts.length, 38);
  const journeys = sections(source(paths.journeys)).filter(section => section.heading.endsWith(' Journey'))
    .map(section => ({...section, name: section.heading.replace(/ Journey$/, ''),
      file: `learning/${slug(section.heading.replace(/ Journey$/, ''))}.md`}));
  assert.equal(journeys.length, 8);
  return {concepts, edges, constraints, contexts, journeys, inputHashes};
}

export function mentionedConcepts(text) {
  const result = new Set();
  for (const match of text.matchAll(/\bC(\d{2})(?:-C(\d{2}))?\b/g)) {
    const first = Number(match[1]), last = Number(match[2] || match[1]);
    for (let id = first; id <= last; id++) result.add('C' + String(id).padStart(2, '0'));
  }
  return result;
}
