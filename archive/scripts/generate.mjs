import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {
  siteRoot, repoRoot, read, source, paths, loadModel, mentionedConcepts,
  digest, relative, slug, withoutTitle, definitions, sections, tableRows, commission
} from './model.mjs';

const model = loadModel();
const {concepts, edges, constraints, contexts, journeys, inputHashes} = model;
const pages = new Map(), notices = new Map();
const conceptMap = new Map(concepts.map(concept => [concept.id, concept]));
const projections = new Map([
  [paths.narrative, 'foundations/handbook.md'],
  [paths.graph, 'reference/concept-graph.md'],
  [paths.boundaries, 'reference/boundary-register.md'],
  [paths.entry, 'reference/entry-framework.md'],
  [paths.audience, 'learning/audience-matrix.md'],
  [paths.lx1, 'reference/lexicon.md'],
  [paths.lx2, 'distinctions/anti-collapse-index.md'],
  [paths.lx3, 'relationships/index.md'],
  [paths.lx5, 'reference/known-gaps.md'],
  [paths.fr1, 'evidence/foundations-review.md'],
  [paths.fr2, 'evidence/reservations.md'],
  [paths.fr3, 'evidence/amendment-requirement.md'],
  [paths.am, 'evidence/am-01.md'],
  [paths.kg9, 'evidence/knowledge-findings.md'],
  [paths.pr2, 'publication/blockers.md'],
  [paths.psr2, 'publication/stage-gates.md'],
  [paths.psr7, 'publication/stage-matrix.md'],
  [paths.dpc8, 'publication/candidate-assessment.md'],
  [paths.dpc10, 'publication/candidate-recommendation.md']
]);

function notice(file, anchor = '') {
  if (!notices.has(file)) notices.set(file, {id: `source-${notices.size + 1}`, locators: new Set()});
  const record = notices.get(file);
  if (anchor) record.locators.add(anchor);
  return `evidence/sources.md#${record.id}`;
}
for (const file of Object.keys(inputHashes)) notice(file);

function link(file, target, label) {
  const [pathname, anchor] = target.split('#');
  return `[${label}](${relative(file, pathname)}${anchor ? '#' + anchor : ''})`;
}
function conceptLink(file, id) {
  const concept = conceptMap.get(id);
  assert.ok(concept, `Unknown concept ${id}`);
  return link(file, concept.file, `${id} ${concept.name}`);
}
function project(text, origin, destination) {
  const refs = definitions(source(origin));
  let expanded = text.replace(/^\[[^\]]+\]: \S+$/gm, '');
  expanded = expanded.replace(/\[([^\]\n]+)\]\[([^\]\n]+)\]/g, (_, label, key) => {
    assert.ok(refs.has(key.toLowerCase()), `${origin}: undefined reference ${key}`);
    return `[${label}](${refs.get(key.toLowerCase())})`;
  });
  expanded = expanded.replace(/\[([^\]\n]+)\](?![([])/g, (original, key) =>
    refs.has(key.toLowerCase()) ? `[${key}](${refs.get(key.toLowerCase())})` : original);
  return expanded.replace(/\[([^\]\n]+)\]\(([^)]+)\)/g, (_, label, href) => {
    assert.ok(!/^[a-z]+:/i.test(href), `External source destination needs explicit treatment: ${href}`);
    const [target, anchor = ''] = href.split('#');
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(origin),
      target || path.posix.basename(origin)));
    assert.ok(fs.existsSync(path.join(repoRoot, resolved)), `${origin}: missing ${href}`);
    let projected;
    if (resolved === paths.lx1 && anchor) {
      const concept = concepts.find(concept => concept.anchor === anchor);
      if (concept) projected = concept.file;
    }
    if (!projected && resolved === paths.lx1 && anchor) projected = notice(resolved, anchor);
    if (!projected && projections.has(resolved)) {
      projected = projections.get(resolved) + (anchor ? '#' + anchor : '');
    }
    projected ||= notice(resolved, anchor);
    return link(destination, projected, label);
  }).trim();
}
function page(file, title, body, sources, category, ids = []) {
  assert.ok(!pages.has(file), `Duplicate generated page: ${file}`);
  for (const origin of sources) assert.ok(inputHashes[origin], `Untracked input: ${origin}`);
  pages.set(file, {title, body, sources: [...new Set(sources)], category, ids});
}
function copied(file, title, origin, category, prefix = '') {
  page(file, title, `${prefix}\n\n${project(withoutTitle(source(origin)), origin, file)}`,
    [origin], category);
}
function lists(file, ids) {
  return [...ids].map(id => `- ${conceptLink(file, id)}`).join('\n');
}
const commonLimits = 'These are conceptual explanations, not installation instructions, executable examples or proof of implementation conformance. Outcomes, reader comprehension and detailed policies remain bounded by the reservations.';

page('index.md', 'Chorais Foundations', `## What Chorais Is

${concepts[0].definition}

Start with [What Is Chorais](foundations/what-is-chorais.md), then
[Why Chorais Exists](foundations/why-chorais-exists.md).
The platform is not any one language, runtime, model, store or methodology.

## Why Chorais Exists

The organising question is how participants can contribute reasoning,
information, tools, execution and human judgement while accountability remains
visible. The provider-adoption example is illustrative, not a demonstrated
workflow or evidence of improved reasoning, trust or ROI.

## Key Concepts

${lists('index.md', ['C02', 'C03', 'C04', 'C05', 'C06', 'C07', 'C08', 'C09', 'C10'])}

Use the [40-concept index](concepts/index.md), [63 distinctions](distinctions/anti-collapse-index.md)
and [47 scoped relationships](relationships/index.md) for precise lookup.

## Learning Paths

[Choose a reading path](learning/index.md): Executive, Manager, Architect,
Developer, Technical Reader, End User, Administrator, AI Engineer or Technical
Enthusiast. These change reading emphasis, not definitions or execution order.

## Current Review Status

This is a generated **DRAFT / PRE-RC / PENDING REVIEW** website, not a release
approval. AM-01 is Satisfied for its wording correction only. The original
publication review recommended Option C for an unqualified package; PSR
recommended staged publication; DPC recommended Outcome B, a candidate that
requires controls. Building this larger site does not silently supersede those
reviews or authorise public disclosure.

## Findings And Reservations

Read [current findings](evidence/findings.md), [all ten reservations](evidence/reservations.md),
the [review-status companion](publication/review-status.md), and the
[evidence companion](evidence/companion.md). One Major source-navigation finding
remains recorded; site-level controls do not close historical source findings.

## Reference Material

[Lexicon](reference/lexicon.md) · [Relationship reference](reference/relationships.md) ·
[Anti-collapse reference](reference/anti-collapse.md) · [Known gaps](reference/known-gaps.md) ·
[Source inventory](evidence/sources.md) · [Master Index](master-index.md)`,
[paths.narrative, paths.lx1, paths.lx2, paths.lx3, paths.dpc10], 'Home', ['C01', 'C02']);

const foundationSpecs = [
  ['what-is-chorais', 'What Is Chorais', [1], ['C01']],
  ['why-chorais-exists', 'Why Chorais Exists', [2], ['C01', 'C39', 'C40']],
  ['organised-intelligence', 'Organised Intelligence', [3], ['C05', 'C35', 'C39']],
  ['governance-first', 'Governance First', [4], ['C02', 'C11', 'C12', 'C13']],
  ['participation', 'Participation', [6], ['C06', 'C18', 'C19', 'C20', 'C21', 'C22', 'C23', 'C39', 'C40']],
  ['execution', 'Execution', [5], ['C03', 'C04', 'C05', 'C14', 'C15', 'C16']],
  ['boundaries', 'Boundaries', [7, 8], ['C07', 'C08', 'C09', 'C29', 'C30', 'C31', 'C32']]
];
const narrativeSections = sections(source(paths.narrative));
for (const [name, title, indexes, ids] of foundationSpecs) {
  const file = `foundations/${name}.md`;
  const body = indexes.map(number => {
    const section = narrativeSections.find(section => section.heading.startsWith(number + '. '));
    assert.ok(section, `Missing narrative section ${number}`);
    return project(`## ${section.heading}\n\n${section.body}`, paths.narrative, file);
  }).join('\n\n');
  page(file, title, `${body}\n\n## Concept Lookup\n\n${lists(file, ids)}`,
    [paths.narrative, paths.lx1], 'Foundations', ids);
}
page('foundations/index.md', 'Foundations', `${commonLimits}\n\n` +
  foundationSpecs.map(([name, title]) => `- [${title}](${name}.md)`).join('\n') +
  '\n\nContinue with the [complete handbook](handbook.md) or the [concept index](../concepts/index.md).',
  [paths.narrative, paths.entry], 'Foundations', ['C01', 'C02']);
copied('foundations/handbook.md', 'Foundations Handbook', paths.narrative, 'Foundations');

function edgeTable(file, selected) {
  return '| Edge | Source | Relationship | Target | Scope | Support / Basis |\n|---|---|---|---|---|---|\n' +
    selected.map(edge => `| ${link(file, `relationships/index.md#${edge.id.toLowerCase()}`, edge.id)} | ${conceptLink(file, edge.from)} | ${edge.type} | ${conceptLink(file, edge.to)} | ${edge.scope} | ${edge.support} |`).join('\n');
}
function relevantConstraints(concept) {
  return constraints.filter(constraint =>
    constraint.distinction.toLowerCase().includes(concept.name.toLowerCase()));
}
for (const concept of concepts) {
  const {id, file} = concept;
  const incident = edges.filter(edge => edge.from === id || edge.to === id);
  const related = [...new Set(incident.flatMap(edge => [edge.from, edge.to]))].filter(other => other !== id);
  const context = contexts.find(row => row[0] === id);
  const contrasts = relevantConstraints(concept);
  const routes = journeys.filter(journey => mentionedConcepts(journey.body).has(id));
  const limit = id === 'C22' ? 'KGF-04 remains: stage/process warnings exist, but paired worked contrasts are not supplied. Selection context is stage-specific, not universal.'
    : id === 'C30' ? 'FND-03 / KGF-03 remain: the precise plain-language meaning of context-free is not supplied. Do not infer missing provider rules.'
      : id === 'C31' ? 'KGF-07 / RSV-06 retain unspecified detailed memory policy. No owner or automatic sharing rule is invented here.'
        : 'No new concept-specific review disposition is inferred. Consult the complete findings for shared and concept-specific limits.';
  page(file, `${id} ${concept.name}`, `## Definition

${concept.definition}

**Purpose:** ${concept.purpose}

**Scope:** ${concept.scope}

**What It Is Not:** ${concept.not}

## Related Concepts

${lists(file, related)}

### Recorded Relationships

These are the original directed edges, not reading prerequisites.

${edgeTable(file, incident)}

## Key Distinctions

${contrasts.length ? contrasts.map(item => `- ${link(file, `distinctions/anti-collapse-index.md#${item.id.toLowerCase()}`, item.id)}: ${item.distinction}`).join('\n') : 'No exact-name shortcut is selected here. The full anti-collapse catalogue remains available; this does not assert that the concept has no distinctions.'}

The selected contrasts are editorial exact-name lookup aids, not additional
semantic edges or empirical evidence of misunderstanding. See the
[complete index](../distinctions/anti-collapse-index.md) for all 63 constraints.

## Context For This Explanation

${context ? `${lists(file, mentionedConcepts(context[1]))}\n\n${context[2]}` : 'No formal prerequisite is recorded for C01/C02. Start from purpose and accountability.'}

Context is a reading aid, not runtime order or authority. Detailed C06 teaching
may supply C03/C04 role awareness inline rather than require completed pages.
In particular,
C22 -> C21 applies only to stage comparison, C23 -> C22 to that stage model,
and Freeze is context for selection-equivalence replay, not all replay.

## Relevant Evidence

${project(concept.evidence, paths.lx1, file)}

## Current Status

Draft concept explanation; no implementation guarantee. ${limit}
The [review companion](../publication/review-status.md) preserves current and
historical findings; [reservations](../evidence/reservations.md) remain explicit.

## Return To A Reading Path

${routes.map(route => `- ${link(file, route.file, route.name)}`).join('\n') || '- [Choose a reading path](../learning/index.md)'}

Reading routes are optional. Browser Back also returns to your previous context.`,
  [paths.lx1, paths.lx2, paths.lx3, paths.dm3, paths.journeys, paths.kg9], 'Concept', [id, ...related]);
}
const alphabetic = [...concepts].sort((a, b) => a.name.localeCompare(b.name, 'en'));
page('concepts/index.md', 'Concept Index', 'All 40 existing concepts, alphabetically. Definitions are reused from LX-01, not regenerated doctrine.\n\n' +
  alphabetic.map(concept => `- ${conceptLink('concepts/index.md', concept.id)}`).join('\n'),
  [paths.lx1], 'Concepts', concepts.map(concept => concept.id));

const distinctionsFile = 'distinctions/anti-collapse-index.md';
page(distinctionsFile, 'Anti-Collapse Index', `Here \`!=\` means "must not be treated as interchangeable",
not mathematical inequality, separate deployments or mutual exclusion.
All 63 recorded constraints follow unchanged. Recurrence remains Unknown;
these are not claims of repeatedly observed reader mistakes.

## Anti-collapse catalogue

${constraints.map(item => `## ${item.id}

**Distinction:** ${item.distinction}

${item.rationale}

**Source:** ${project(item.evidence, paths.lx2, distinctionsFile)}`).join('\n\n')}

## Boundary Register coverage and classification

${project(source(paths.lx2).split('## Boundary Register coverage and classification')[1].split('For BR-07')[0], paths.lx2, distinctionsFile)}

For BR-07 the known event is replay-scope drift, not a separately observed
literal Freeze=Replay belief. For BR-12 it is a clarification need, not proven
reader error. New groupings receive no new observation classification.`,
[paths.lx2, paths.boundaries], 'Distinctions');
const keyConstraintIds = [1, 6, 8, 14, 18, 20, 21, 22, 26, 27, 34, 37, 41];
page('distinctions/key-distinctions.md', 'Key Distinctions',
  keyConstraintIds.map(number => {
    const item = constraints.find(item => item.id === 'AC-' + String(number).padStart(2, '0'));
    return `## ${item.distinction}\n\n${item.rationale}\n\n${link('distinctions/key-distinctions.md', `${distinctionsFile}#${item.id.toLowerCase()}`, item.id)}`;
  }).join('\n\n'), [paths.lx2], 'Distinctions');
page('distinctions/common-misunderstandings.md', 'Common Misunderstandings',
  'These are risks in explanation and source-backed distinctions, **not evidence of recurring audience behaviour**. Recurrence is Unknown.\n\n' +
  constraints.filter(item => ['AC-01', 'AC-09', 'AC-17', 'AC-25', 'AC-32', 'AC-40', 'AC-42', 'AC-54', 'AC-61'].includes(item.id))
    .map(item => `- ${link('distinctions/common-misunderstandings.md', `${distinctionsFile}#${item.id.toLowerCase()}`, item.id)}: ${item.distinction}. ${item.rationale}`).join('\n'),
  [paths.lx2, paths.boundaries], 'Distinctions');
page('distinctions/index.md', 'Distinctions',
  '[All 63 anti-collapse constraints](anti-collapse-index.md) · [Key distinctions](key-distinctions.md) · [Common misunderstanding risks](common-misunderstandings.md)\n\nDistinctions preserve meaning. They do not create new graph edges or evidence of recurring confusion.',
  [paths.lx2], 'Distinctions');

page('relationships/index.md', 'Relationship Index', `Exactly 47 recorded edges. Contains means conceptual inclusion, not deployment containment.
Governs is scope-limited. Participates In grants no authority. Depends On is the
recorded condition, not an unqualified execution or reading order. Explains is
not equality. H/M are explanatory-support labels, not implementation confidence
or ratification.

## Original directed edges

${edgeTable('relationships/index.md', edges)}

${[...edges].sort((a, b) => a.id.localeCompare(b.id)).map(edge => `## ${edge.id}

${conceptLink('relationships/index.md', edge.from)} **${edge.type}**
${conceptLink('relationships/index.md', edge.to)}.

**Scope:** ${edge.scope}

**Support / basis:** ${edge.support}`).join('\n\n')}`,
[paths.lx3, paths.graph], 'Relationships', concepts.map(concept => concept.id));
page('relationships/concept-relationships.md', 'Concept Relationships',
  concepts.map(concept => `## ${concept.id} ${concept.name}\n\n${edgeTable('relationships/concept-relationships.md', edges.filter(edge => edge.from === concept.id || edge.to === concept.id))}`).join('\n\n'),
  [paths.lx3], 'Relationships', concepts.map(concept => concept.id));
page('relationships/navigation.md', 'Relationship Navigation', `Follow an edge by its original source, type, target and scope. Incoming links
make related concepts discoverable; they do not reverse semantic direction or
add an inverse edge.

1. Choose a [concept](../concepts/index.md).
2. Read its related concepts and original directed edge rows.
3. Use an E identifier to inspect scope in the [relationship index](index.md).
4. Compare a [distinction](../distinctions/index.md), then read
   [findings](../evidence/findings.md) and [reservations](../evidence/reservations.md).
5. Return through the concept, its suggested reading paths, or Browser Back.

The graph is not a containment tree or universal execution sequence. C01, C32
and C27 have incoming edges without outgoing edges in this bounded catalogue;
no missing edge is invented to make navigation work.`,
[paths.lx3, paths.lx2], 'Relationships', ['C01', 'C32', 'C27']);

for (const journey of journeys) {
  const ids = [...mentionedConcepts(journey.body)];
  page(journey.file, journey.name + ' Reading Path',
    `Reading suggestions reused from IA-04, DM and the Audience Matrix.
Completion is an intended conceptual stopping point, not demonstrated learning,
operator competence or authorisation. Arrows below indicate **reading order only**.

${project(journey.body, paths.journeys, journey.file)}

## Concept Lookup Stops

The narrative above supplies the order and optionality. This lookup list is not
a second ordered curriculum.

${lists(journey.file, ids)}

## Route Context

Read the [shared platform foundation](../foundations/what-is-chorais.md) and
[governance scopes](../foundations/governance-first.md) first or inline.
Return to [Learning Paths](index.md) at any time.`,
    [paths.journeys, paths.audience, paths.dm3, paths.dm6], 'Learning', ids);
}
page('learning/technical-reader.md', 'Technical Reader Reading Path', `Technical Reader is an entry label for the existing Technical/Developer path,
not a ninth researched audience or a new concept definition.

Begin with [What Is Chorais](../foundations/what-is-chorais.md) and
[Governance First](../foundations/governance-first.md), then follow the
[Developer reading path](developer.md). If your question is operational
control, choose [Administrator](administrator.md); if it is reasoning and
memory, choose [AI Engineer](ai-engineer.md).

No route is an execution sequence or proof that a procedure is implemented.`,
[paths.journeys, paths.audience, paths.entry], 'Learning', ['C01', 'C02', 'C03', 'C04']);
page('learning/index.md', 'Learning Paths', `All routes share platform purpose and governance-scope awareness.
They change emphasis and depth, never meaning or authority. Reading order is
not execution order. Audience comprehension remains untested (RSV-03).

${journeys.map(journey => `- ${link('learning/index.md', journey.file, journey.name)}`).join('\n')}
- [Technical Reader](technical-reader.md): existing Technical/Developer route.

[Audience Matrix](audience-matrix.md) · [Entry Framework](../reference/entry-framework.md) ·
[All concepts](../concepts/index.md). Browser Back and each concept's route links
let you return after a lookup.`,
[paths.journeys, paths.audience, paths.dm3, paths.entry], 'Learning', ['C01', 'C02']);
copied('learning/audience-matrix.md', 'Audience Translation Matrix', paths.audience, 'Learning');

for (const [key, file, title, category, prefix] of [
  ['graph', 'reference/concept-graph.md', 'Foundation Concept Graph', 'Reference', 'The text catalogues are the accessible reference. Mermaid source is shown as text; no visual renderer or new graph edge is introduced. Captions and governance scopes remain part of the account.'],
  ['boundaries', 'reference/boundary-register.md', 'Boundary Register', 'Reference', 'All twelve entries retain their evidence classification and Recurrence Unknown.'],
  ['entry', 'reference/entry-framework.md', 'Documentation Entry Framework', 'Reference', 'Current amended source. AM-01 is satisfied for wording only; this ladder is pedagogical, not an enforcement mechanism.'],
  ['lx5', 'reference/known-gaps.md', 'Terminology Gaps', 'Reference', 'Historical extraction snapshot. TG-21 / AM-01 Open is superseded for wording by the later AM-01 record; the original report is not rewritten. Read the current review companion.'],
  ['fr1', 'evidence/foundations-review.md', 'Foundations Review Findings', 'Evidence', 'Historical FR-01 findings follow. FND-01 subsequently received AM-01 wording closure; FND-02/03 remain non-blocking recommendations. No new authority act is implied.'],
  ['fr2', 'evidence/reservations.md', 'Reservations Summary And Register', 'Evidence', 'All ten reservations are retained below. This website adds a reading surface; it does not retrospectively change this historical review or certify public disclosure, independent assurance, implementation or complete RC accessibility.'],
  ['fr3', 'evidence/amendment-requirement.md', 'Original AM-01 Requirement', 'Evidence', 'Historical required-amendment record. Its Open status is not the current wording disposition: AM-01 is Satisfied for wording only. Follow the AM-01 summary and review companion.'],
  ['am', 'evidence/am-01.md', 'AM-01 Summary And Application Review', 'Evidence', 'Current wording disposition: **Satisfied**. All four recorded checks pass for the Level 4 wording correction only. Same-assistant review; no authority or publication effect. The historical wording below is retained as comparison evidence, not current doctrine.'],
  ['kg9', 'evidence/knowledge-findings.md', 'Knowledge Validation Findings', 'Evidence', 'All thirteen historical findings and original severities are preserved. Generated site controls do not silently close KGF-01/02/10 or replace a focused re-review.'],
  ['pr2', 'publication/blockers.md', 'Publication Blocker Assessment', 'Publication', 'Historical PRB states and severities remain unchanged. Candidate-specific generation/testing evidence is separate; no blocker is closed by rendering it here.'],
  ['psr2', 'publication/stage-gates.md', 'Proposed Stage Gates', 'Publication', 'Advisory stage classification, not an adopted policy. Permission, truthful status and basic access apply at every stage.'],
  ['psr7', 'publication/stage-matrix.md', 'Proposed Publication Stage Matrix', 'Publication', 'Draft / Preview / RC / GA are a recommended maturity model, not an authority act.'],
  ['dpc8', 'publication/candidate-assessment.md', 'Historical Draft Candidate Assessment', 'Publication', 'DPC assessed an eleven-document Markdown selection, not this broader website. Its historical Outcome B and readiness cells are preserved, not regraded here.'],
  ['dpc10', 'publication/candidate-recommendation.md', 'Historical Draft Candidate Recommendation', 'Publication', 'DPC Outcome B remains a historical recommendation. Building this broader candidate is not a new approval or a silent adoption of the proposed publication model.']
]) copied(file, title, paths[key], category, prefix);

page('evidence/findings.md', 'Review Findings Summary', `## Foundations Review

- **FND-01 / Moderate:** Level 4 wording ambiguity. AM-01 subsequently satisfies
  the wording correction; historical finding preserved.
- **FND-02 / Minor:** governance diagrams need captions and scoped catalogues.
- **FND-03 / Minor:** Provider Memory's context-free property lacks a full
  plain-language explanation. No invented provider semantics are supplied.

[Full Foundations findings](foundations-review.md) · [AM-01](am-01.md).

## Knowledge Validation

One Major, three Moderate, two Minor and seven Observation findings remain
recorded. Read [all thirteen findings](knowledge-findings.md) for their original
questions, sources, evidence and recommended treatments.

${sections(source(paths.kg9)).filter(section => section.heading.startsWith('KGF-')).map(section =>
  `- ${link('evidence/findings.md', `evidence/knowledge-findings.md#${slug(section.heading)}`, section.heading)}`).join('\n')}

## Publication And Candidate Reviews

[All six PRB records](../publication/blockers.md) retain their states:
PRB-01 Resolved; PRB-03 Partially Resolved; PRB-02/04/05/06 Open.
These are not six independent defects. KGF-01 is a confirmed Major source
navigation defect; PRB-04/05/06 are separately scoped assurance holds.

The [review-status companion](../publication/review-status.md) joins historical
findings to current wording status without erasing any report.
[All ten reservations](reservations.md) remain visible.`,
[paths.fr1, paths.fr2, paths.am, paths.kg9, paths.pr2], 'Evidence');
page('evidence/companion.md', 'Evidence Companion', `## What Counts As Evidence Here

This website projects the existing Foundations, Lexicon, Dependency, IA and
review corpus. Its [source inventory](sources.md) records exact repository
identities and hashes. The generator does not re-audit primary F-series records,
interview responses or implementation behaviour.

## Availability And Disclosure

Repository existence, source status, permission to disclose and recipient access
are different. The static export does **not** copy the source repository,
interview responses, working records or arbitrary linked files. Original-source
links in Markdown are repository links; in HTML they lead to explicit source
availability notices. These notices are locators, not replacement evidence.

No source-disclosure approval is inferred from this generation commission.
PRB-04 remains Open pending an appropriate item/audience/destination decision
for an actual external distribution. The local site is a reviewable candidate,
not proof that public release is authorised. Even identifiers, summaries and
availability notices must be within the scope of any later disclosure decision.

## Follow A Claim

1. Open a concept's exact definition and scoped relationship rows.
2. Follow its source links and original source identifiers.
3. Inspect [findings](findings.md), [reservations](reservations.md) and
   [AM-01](am-01.md).
4. Read [current review status](../publication/review-status.md) and the
   source's availability notice; do not mistake a notice for public verification.
5. Return through the concept or [Master Index](../master-index.md).

## Known Evidence Limits

${commonLimits} Reported history is not a corroborated chronology. Recurrence
remains Unknown. Missing full primary evidence is not proof that doctrine is
absent, and a source marked Ratified does not ratify a generated page.

## Current And Historical Records

AM-01 satisfies wording only. Historical Open and Not Ready assertions retain
their original dates/scopes. New generation checks are mechanical/reading-surface
evidence, not independent review or authority acceptance.`,
[paths.fr2, paths.pr2, paths.dpc8, paths.am], 'Evidence', ['C01', 'C02']);
page('evidence/index.md', 'Evidence And Review', `[Review Findings Summary](findings.md) · [Reservations](reservations.md) ·
[AM-01 Summary](am-01.md) · [Publication Status Summary](publication-status.md) ·
[Evidence Companion](companion.md) · [Source Inventory](sources.md).

Evidence access is explicit, not assumed. No linked primary record is silently
bundled or declared public. All historical findings retain their scopes.`,
[paths.fr1, paths.fr2, paths.am, paths.kg9, paths.dpc8], 'Evidence');
page('evidence/publication-status.md', 'Publication Status Summary',
  'The site is **DRAFT / PRE-RC / PENDING REVIEW**. Generation is not approval.\n\n' +
  '[Current Publication State](../publication/current-state.md) · [Review Status Companion](../publication/review-status.md) · [All Blockers](../publication/blockers.md) · [Reservations](reservations.md).',
  [paths.pr2, paths.psr2, paths.dpc10], 'Evidence');

page('reference/lexicon.md', 'Lexicon', `This is a browseable lookup of the forty LX-01 concepts, not a new dictionary.
Each definition link leads to the exact reused summary plus scope, distinctions,
relationships, review status and source evidence.

${alphabetic.map(concept => `## ${concept.id} ${concept.name}\n\n${conceptLink('reference/lexicon.md', concept.id)}`).join('\n\n')}`,
[paths.lx1], 'Reference', concepts.map(concept => concept.id));
page('reference/relationships.md', 'Relationship Reference',
  '[All 47 original edges, scope and support](../relationships/index.md) · [By concept](../relationships/concept-relationships.md) · [Navigation guidance](../relationships/navigation.md).\n\nNo new edges or inverse classes are inferred.',
  [paths.lx3], 'Reference');
page('reference/anti-collapse.md', 'Anti-Collapse Reference',
  '[All 63 unchanged distinctions](../distinctions/anti-collapse-index.md) · [Key distinctions](../distinctions/key-distinctions.md) · [Full Boundary Register](boundary-register.md).\n\nRecurrence remains Unknown; teaching checkpoints are not runtime dependencies.',
  [paths.lx2, paths.dm6], 'Reference');
page('reference/index.md', 'Reference',
  '[Lexicon](lexicon.md) · [Relationships](relationships.md) · [Anti-collapse](anti-collapse.md) · [Concept graph and captions](concept-graph.md) · [Entry framework](entry-framework.md) · [Known gaps](known-gaps.md).\n\nReference does not replace the purpose-first [Foundations](../foundations/index.md).',
  [paths.lx1, paths.lx2, paths.lx3, paths.entry], 'Reference', ['C01']);

page('publication/review-status.md', 'Review Status Companion', `## Current Dispositions

| Record | Preserved Disposition | Meaning Here |
|---|---|---|
| FR | One Moderate and two Minor findings | Conceptual review complete; drafts remain drafts |
| AM-01 / FND-01 | Satisfied for wording only | Current Level 4 is corrected; historical Open remains a snapshot |
| FND-02 / FND-03 | Non-blocking recommendations retained | Captions/scopes and context-free explanation limits remain visible |
| KG | One Major, three Moderate, two Minor, seven Observations | All thirteen findings retained; no source-navigation defect silently closed |
| PR | Option C | Unqualified publication deferred pending amendments |
| PSR | Staged publication recommended; conditional Outcome B | No maturity model adopted or candidate cleared |
| DPC | Outcome B | Bounded eleven-document candidate identified but minimum controls were not yet demonstrated |
| This website | Generated Draft / Pre-RC / Pending Review | Broader new reading surface; not a new readiness review or permission decision |

## Required Review Routes

[FR findings](../evidence/foundations-review.md) ·
[KG findings](../evidence/knowledge-findings.md) ·
[All reservations](../evidence/reservations.md) ·
[Original AM requirement](../evidence/amendment-requirement.md) ·
[AM-01 application and four checks](../evidence/am-01.md) ·
[Current Level 4](../reference/entry-framework.md#level-4---boundaries) ·
[Six publication blockers](blockers.md).

## Historical Status Is Not Current Wording Status

FR-03/05, LX-05 TG-21 and older DM reports may state AM-01 Open. Do not rewrite
those snapshots or treat them as contradicting the later scoped closure.
Likewise the old PR/PSR/DPC recommendations retain their original scope; the
presence of this website is not a finding that every condition now passes.

## Remaining Holds

PRB-04 disclosure permission remains unestablished. Source KGF-01/02 remain
recorded. Site navigation/status controls and local build tests are new evidence
for a later focused review, not automatic blocker closure. Full RC acceptance,
complete accessibility assurance and GA maintenance are not claimed.

Return to the [Master Index](../master-index.md), [Concepts](../concepts/index.md)
or [Learning Paths](../learning/index.md). Browser Back preserves your entry.`,
[paths.fr1, paths.fr2, paths.fr3, paths.am, paths.kg9, paths.pr2, paths.psr2, paths.dpc10], 'Publication');
page('publication/draft-status.md', 'Draft Status', `**DRAFT / PRE-RC / PENDING REVIEW** describes this generated documentation.

- No publication approval.
- No authority approval.
- No implementation guarantee.
- No ratification, adoption act or release decision is performed by generation.

Publication stage, source status, review result and external authority are
separate. A reviewed source or a source with a stronger status does not
silently promote this page. Draft does not waive permission, honest evidence
treatment, visible reservations or basic usability.

See the [proposed stage gates](stage-gates.md), [stage matrix](stage-matrix.md),
[current state](current-state.md) and [review companion](review-status.md).`,
[paths.psr2, paths.psr7, paths.dpc10], 'Publication');
page('publication/current-state.md', 'Current Publication State', `## Generated, Not Approved

This commission creates a local public-facing **Draft / Pre-RC / Pending Review**
website. No deployment, publication approval, authority approval, ratification
or implementation guarantee is implied.

This website is broader than DPC's eleven-document source collection. The
historical [DPC assessment](candidate-assessment.md) and
[recommendation](candidate-recommendation.md) remain valid for their snapshot;
they are not a completed review of this new surface.

## Controls Now Represented

The [Master Index](../master-index.md), [Review Status Companion](review-status.md)
and [Evidence Companion](../evidence/companion.md) provide explicit reading,
review, reservation, AM-status and return paths. Exact source snapshots and
generation outputs are recorded in the generation manifest. Local generation
and route checks do not constitute a disclosure approval or independent
reader/accessibility study.

## What Still Needs An External Decision Or Further Evidence

Permission for external disclosure, a focused review of this actual candidate,
and acceptance of its recorded limitations remain outstanding. Historical
PRB states are not changed here. Full RC supported-target/accessibility
acceptance and GA maintained-edition assurance are not claimed.

## Reading The Review Lineage

PR-10: Option C for unqualified publication. PSR: proposed stages with
conditional Draft viability. DPC: Outcome B for a bounded source collection.
This generation: a new candidate reading surface, not an Outcome C/D decision.

[Findings and Reservations](findings-and-reservations.md) ·
[Disclosure and evidence limits](../evidence/companion.md).`,
[paths.pr2, paths.psr2, paths.dpc8, paths.dpc10], 'Publication');
page('publication/findings-and-reservations.md', 'Findings And Reservations',
  '[All Findings](../evidence/findings.md) · [All Ten Reservations](../evidence/reservations.md) · [AM-01](../evidence/am-01.md) · [Six Blocker Records](blockers.md) · [Current Dispositions](review-status.md).\n\nNo finding is silently removed or regraded by website generation. Later wording closure is shown alongside, not in place of, historical evidence.',
  [paths.fr1, paths.fr2, paths.kg9, paths.pr2, paths.am], 'Publication');
page('publication/index.md', 'Publication And Status',
  '[Draft Status](draft-status.md) · [Review Status Companion](review-status.md) · [Findings And Reservations](findings-and-reservations.md) · [Current Publication State](current-state.md) · [Proposed Stage Gates](stage-gates.md).\n\nThe site remains Draft, Pre-RC and Pending Review. Publication and authority approval remain external.',
  [paths.pr2, paths.psr2, paths.dpc10], 'Publication');

const sourceFile = 'evidence/sources.md';
page(sourceFile, 'Source Inventory And Availability', `This inventory identifies the existing source snapshots used by the generator
and any additional locators encountered in projected citations. It is not a
public-disclosure permission ledger. Original source documents and primary
interview/evidence records are **not bundled** with the HTML export.

A source notice is a locator and availability limit, not the underlying
evidence or a claim of independent verification. Source-derived explanations
and selected review projections are on this site; the original record remains
in the repository. Requested section identifiers below preserve precise
locators even where the full record is not included.

${[...notices].map(([file, record]) => `## ${record.id}

**Repository locator:** \`${file}\`

**Snapshot:** ${inputHashes[file] ? '`sha256:' + inputHashes[file] + '`' : 'Not a substantively consumed input; cited locator only.'}

**Availability:** original source not bundled. Recipient access and permission
for external disclosure are not established by this site.

${record.locators.size ? '**Cited sections:** ' + [...record.locators].map(anchor => '`#' + anchor + '`').join(', ') : ''}`).join('\n\n')}`,
Object.keys(inputHashes), 'Evidence');

page('master-index.md', 'Master Index', `This is the primary inventory and escape route for the generated collection.
All pages keep review, evidence, reservation and return links. Reading order is
not execution order. The exact source/output hashes are in the generation
manifest; no broader release or evidence-disclosure authority is claimed.

${['Home', 'Foundations', 'Concepts', 'Concept', 'Distinctions', 'Relationships', 'Learning', 'Evidence', 'Reference', 'Publication'].map(category => {
    const entries = [...pages].filter(([, item]) => item.category === category);
    return `## ${category}\n\n${entries.map(([file, item]) => `- ${link('master-index.md', file, item.title)}`).join('\n')}`;
  }).join('\n\n')}

## Minimum Controls

[Review Status Companion](publication/review-status.md) ·
[Evidence Companion](evidence/companion.md) ·
[Reservations](evidence/reservations.md) ·
[AM-01 Status](evidence/am-01.md).

This website is not the exact DPC source-only package. The broader inventory
here makes that expansion explicit rather than pretending the eleven-document
assessment already cleared it.`,
[paths.dpc8, paths.dpc10, paths.journeys], 'Navigation');

const buildDate = '2026-12-01';
const generatorRevision = digest(read(new URL(import.meta.url)) + read(new URL('./model.mjs', import.meta.url)));
const sourceRevision = digest(JSON.stringify(inputHashes));
const outputHashes = {};
const pageRecords = [];
for (const file of pages.keys()) {
  const destination = path.join(siteRoot, file);
  if (fs.existsSync(destination) && !read(destination).includes(`generator: ${commission}`)) {
    throw new Error(`Refusing to overwrite a file not owned by this generator: ${file}`);
  }
}
for (const [file, item] of pages) {
  const section = file.includes('/') ? file.split('/')[0] + '/index.md' : 'index.md';
  const href = (target, label) => link(file, target, label);
  const sourceLinks = item.sources.map(origin => {
    const target = path.relative(path.dirname(path.join(siteRoot, file)), path.join(repoRoot, origin))
      .split(path.sep).join('/');
    return `- [${origin}](${target})`;
  }).join('\n');
  const footer = `## Sources And Review Context

Original source links below require the repository; the HTML export uses explicit
availability notices, not an assumed public mirror.

${sourceLinks}

${href('publication/review-status.md', 'Review findings and current status')} ·
${href('evidence/reservations.md', 'Reservations')} ·
${href('evidence/companion.md', 'Evidence availability')} ·
${href('concepts/index.md', 'Related concept lookup')} ·
${href('learning/index.md', 'Return to reading paths')} ·
${href('master-index.md', 'Master Index')}`;
  const content = `---
title: ${JSON.stringify(item.title)}
generated: ${buildDate}
generated_at: ${buildDate}
generator: ${commission}
generator_revision: sha256:${generatorRevision}
source_revision: sha256:${sourceRevision}
graph_revision: sha256:${inputHashes[paths.graph]}
category: ${JSON.stringify(item.category)}
audience: ["Foundations readers"]
generated_from: ${JSON.stringify(item.sources)}
status: Draft
publication_stage: PRE-RC
publication_status: PENDING REVIEW
---

# ${item.title}

**DRAFT / PRE-RC / PENDING REVIEW**

No publication approval. No authority approval. No implementation guarantee.

${href('index.md', 'Home')} · ${href(section, 'Section')} ·
${href('master-index.md', 'Master Index')} · ${href('learning/index.md', 'Learning Paths')} ·
${href('publication/review-status.md', 'Review Status')} · ${href('evidence/companion.md', 'Evidence Companion')}

${item.body.trim()}

${footer}
`;
  const destination = path.join(siteRoot, file);
  fs.mkdirSync(path.dirname(destination), {recursive: true});
  fs.writeFileSync(destination, content);
  outputHashes[file] = digest(content);
  pageRecords.push({file, title: item.title, category: item.category, concepts: item.ids, sources: item.sources});
}
for (const [file, expected] of Object.entries(inputHashes)) assert.equal(digest(source(file)), expected, file);
const manifest = {
  project: 'Chorais', generator: commission, generated_at: buildDate,
  generator_revision: generatorRevision, source_revision: sourceRevision,
  status: 'DRAFT / PRE-RC / PENDING REVIEW',
  publication_approval: 'None', authority_approval: 'None',
  implementation_guarantee: 'None', disclosure_state: 'Not established; PRB-04 remains Open',
  scope: 'Local generated website; broader than the historical DPC source-only selection',
  contract_application: 'Commissioned root-level sections override the usual generated-only output layout. Existing generated/foundations-lexicon inputs and custom content are not modified. This is a bounded Foundations projection, not full canonical DOCS-V1 certification.',
  graph_model: 'Existing 40-concept/47-edge explanatory graph; no canonical schema conversion or density quota',
  inputs: inputHashes, outputs: outputHashes, pages: pageRecords,
  concepts: concepts.map(({id, name, file, definition}) => ({id, name, file, definition})),
  edges, constraints,
  source_notices: Object.fromEntries([...notices].map(([file, record]) => [file, record.id])),
  controls: ['master-index.md', 'publication/review-status.md', 'evidence/companion.md'],
  validation: 'Run npm run build and npm test; no publication or authority decision follows'
};
fs.writeFileSync(path.join(siteRoot, 'generation-manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`Generated ${pages.size} Markdown pages; ${concepts.length} exact concept definitions, ${edges.length} edges, ${constraints.length} constraints; ${Object.keys(inputHashes).length} preserved inputs.`);
