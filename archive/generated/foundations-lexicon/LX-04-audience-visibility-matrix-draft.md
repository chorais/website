---
title: CHORAIS Foundations Audience Visibility Matrix
status: Draft
publication_status: DRAFT - PENDING REVIEW
generated: 2026-11-30
generated_at: 2026-11-30
generator: docs-generate / CHORAIS-FOUNDATIONS-LEXICON-01
generated_from: [foundation-concept-graph-draft.md, audience-translation-matrix-draft.md, documentation-entry-framework-draft.md]
source_revision: Uncommitted input snapshots recorded in generation-manifest.json
graph_revision: sha256:eef504d6fd96ad4f0c603973dd340072727b41491126b3e7d703c457da13a6cb
category: Foundations terminology
audience: [End User, Administrator, Developer, AI Engineer, Architect, Executive, Manager, Technical Enthusiast]
---

# LX-04 Audience Visibility Matrix

**CHORAIS-FOUNDATIONS-LEXICON-01 | DRAFT - PENDING REVIEW**

The [Entry Framework][EF] supplies default reading levels; the
[Audience Matrix][AM] supplies audience-relative depths. These are navigation
recommendations, not meaning changes, technical prerequisites or observations
of reader behaviour. Lexicon categories and navigation clusters are different
classifications, not semantic Contains edges.

## How to read the matrix

Priority codes, in the fixed order **EU / AD / DV / AI / AR / EX / MG / TE**:

| Code | Audience |
|---|---|
| EU | End User |
| AD | Administrator |
| DV | Developer |
| AI | AI Engineer |
| AR | Architect |
| EX | Executive |
| MG | Manager |
| TE | Technical Enthusiast |

- **F / I / A:** First, Intermediate or Advanced in the source audience row.
- **F\* / I\* / A\*:** A limited editorial mapping from the common foundation,
  a named family/variant, or the shared first example. It is not a directly
  specified per-term placement. The reason is stated in the deferral column.
- **U:** Per-term audience priority is Unknown in the inputs, not "unimportant",
  "never introduce" or absent audience interest. LX-01 still explains why each
  audience might care.
- **L1-L5:** Foundations, Execution, Participation, Boundaries and Programme.
  A starred level is a family mapping rather than an explicitly named term.

"First Introduction Level" means recommended introduction in the framework,
not the first literal occurrence of a word in the Narrative. A brief ownership
rule or provider example can precede its detailed treatment. For governance
scopes, F* means awareness of the three scopes, not mastery of their mechanics.
Unknown priorities are deliberately not filled from intuition.

## Term visibility

Every term links to its full entry. Level links locate the source framework
section; audience codes trace to [the eight source rows][AM] and
[their common invariants][AI].

| Term | First Introduction Level | Audience Priority: EU / AD / DV / AI / AR / EX / MG / TE | Deferred Until |
|---|---|---|---|
| [Chorais](LX-01-foundations-lexicon-draft.md#c01-chorais) | [L1][L1] | F / F* / F* / F* / F* / F / F* / F | No prerequisite; starred codes are the shared purpose-first foundation |
| [Governance](LX-01-foundations-lexicon-draft.md#c02-governance) | [L1][L1] | F / F / F* / F / F / F / F / F | Intrinsic governance first; mechanics later |
| [Chord](LX-01-foundations-lexicon-draft.md#c03-chord) | [L2][L2] | U / U / F / U / U / U / U / U | Purpose-level foundation before language mechanics |
| [Runtime](LX-01-foundations-lexicon-draft.md#c04-runtime) | [L2][L2] | U / F / F / U / U / U / A* / U | Basic role before internals; MG A* refers only to named Runtime internals |
| [Cognition](LX-01-foundations-lexicon-draft.md#c05-cognition) | [L2][L2] | I / U / U / F / U / U / U / F | Purpose first; EU intermediate does not change its role |
| [Registry](LX-01-foundations-lexicon-draft.md#c06-registry) | [L3][L3] | A / I / I / U / I / A* / A* / I | Basic work/capability distinction; EX/MG A* denotes named internals |
| [Memory](LX-01-foundations-lexicon-draft.md#c07-memory) | [L4*][L4] | I / U / U / I / U / U / U / U | Family mapping from memory layers; EU/AI intermediate routes may introduce it sooner |
| [Federation](LX-01-foundations-lexicon-draft.md#c08-federation) | [L4][L4] | A / A / A / A / I / A* / U / I | Authority-domain meaning before crossing; EX A* denotes internals |
| [Engine Boundaries](LX-01-foundations-lexicon-draft.md#c09-engine-boundaries) | [L2][L2] rule; [L4][L4] detail | U / A* / A / U / F / U / U / U | Brief ownership rule whenever delegation appears; AD A* maps boundary models |
| [Fugue](LX-01-foundations-lexicon-draft.md#c10-fugue) | [L5][L5] | U / U / U / A* / U / U / F / U | Governance-scope awareness; AI A* maps programme evolution |
| [Runtime Governance](LX-01-foundations-lexicon-draft.md#c11-runtime-governance) | [L1][L1] awareness | F* / F* / F* / F* / F* / F* / F* / F* | Action-control detail at L4; shared awareness is not detailed priority evidence |
| [Architectural Governance](LX-01-foundations-lexicon-draft.md#c12-architectural-governance) | [L1][L1] awareness | F* / F* / F* / F* / F* / F* / F* / F* | Structure/responsibility detail at L4 |
| [Programme Governance](LX-01-foundations-lexicon-draft.md#c13-programme-governance) | [L1][L1] awareness | F* / F* / F* / F* / F* / F* / F* / F* | Evolution/method detail at L5 |
| [Host](LX-01-foundations-lexicon-draft.md#c14-host) | [L2][L2] rule; [L4][L4] detail | U / A* / A* / U / F* / U / U / U | Mapped from Engine Boundaries/boundary models; ownership rule is not deferred past delegation |
| [Boundary](LX-01-foundations-lexicon-draft.md#c15-boundary) | [L2][L2] rule; [L4][L4] detail | U / A* / A* / U / F* / U / U / U | Same family mapping; do not defer authority/translation separation |
| [Engine](LX-01-foundations-lexicon-draft.md#c16-engine) | [L2][L2] rule; [L4][L4] detail | U / A* / A* / U / F* / U / U / U | Same family mapping; capability never implies authority |
| [RegistryHub](LX-01-foundations-lexicon-draft.md#c17-registryhub) | [L3][L3] | U / U / U / U / U / U / U / U | Registry concept before implementation example; no per-term audience depth |
| [Registry Identity](LX-01-foundations-lexicon-draft.md#c18-registry-identity) | [L3][L3] | U / F* / U / U / U / U / U / U | AD F* maps the row's generic identity, not proof every identity mention is Registry Identity |
| [Discovery](LX-01-foundations-lexicon-draft.md#c19-discovery) | [L3][L3] | U / U / U / U / U / U / U / U | Visibility before distinguishing choice; no individual depth assigned |
| [Candidate Sets](LX-01-foundations-lexicon-draft.md#c20-candidate-sets) | [L3][L3] | U / U / U / U / U / U / U / U | Explain possible inputs versus selected outcome; detailed structure unspecified |
| [Selection](LX-01-foundations-lexicon-draft.md#c21-selection) | [L3][L3] | U / U / U / U / U / U / U / U | Candidate-input understanding before stage detail |
| [Resolution](LX-01-foundations-lexicon-draft.md#c22-resolution) | [L3][L3] | U / U / I / I / A* / U / U / U | AR A* maps resolution families; state the process/stage sense |
| [Admission](LX-01-foundations-lexicon-draft.md#c23-admission) | [L3][L3] | U / U / U / U / U / U / U / U | Distinguish permission from usability; do not infer automatic admission |
| [Freeze](LX-01-foundations-lexicon-draft.md#c24-freeze) | [L3][L3] | U / U / U / U / U / U / U / U | Choice-recording here; full comparison with Replay/Restart at L4 |
| [Replay](LX-01-foundations-lexicon-draft.md#c25-replay) | [L4][L4] | U / I / U / U / U / U / U / U | Name the scope; administrator route is audience-relative |
| [Selection-Equivalence Replay](LX-01-foundations-lexicon-draft.md#c26-selection-equivalence-replay) | [L4][L4] | U / I* / U / U / U / U / U / U | AD I* maps scope-qualified replay; understand Freeze before comparison |
| [Recorded-Artefact Replay](LX-01-foundations-lexicon-draft.md#c27-recorded-artefact-replay) | [L4][L4] | U / I* / U / U / U / U / U / U | AD I* maps scope-qualified replay; do not conflate with capability execution |
| [Restart](LX-01-foundations-lexicon-draft.md#c28-restart) | [L4][L4] | U / U / U / U / U / U / U / U | Known-state continuation; no inferred recovery capability or replay priority |
| [Execution Memory](LX-01-foundations-lexicon-draft.md#c29-execution-memory) | [L4][L4] | I* / U / U / I* / U / U / U / U | EU/AI mapping from Memory; privacy before storage detail |
| [Provider Memory](LX-01-foundations-lexicon-draft.md#c30-provider-memory) | [L4][L4] | I* / U / U / I* / U / U / U / U | Same family mapping; sharing is not automatic trust |
| [Memory Boundary](LX-01-foundations-lexicon-draft.md#c31-memory-boundary) | [L4][L4] | U / U / U / U / A* / U / U / U | AR A* normalises the source's plural Memory Boundaries; context distinction first |
| [Authority Domains](LX-01-foundations-lexicon-draft.md#c32-authority-domains) | [L4][L4] | U / U / U / U / U / U / U / U | Explain before federation crossing; no per-term audience depth |
| [Programme Records](LX-01-foundations-lexicon-draft.md#c33-programme-records) | [L5][L5] | U / U / U / U / U / U / I / U | Programme-scope awareness before record/state detail |
| [Working State](LX-01-foundations-lexicon-draft.md#c34-working-state) | [L5][L5] | U / U / U / U / U / U / I / U | Same programme orientation; no automatic record promotion |
| [Personas](LX-01-foundations-lexicon-draft.md#c35-personas) | [L2][L2] | I / U / U / F / U / U / U / U | Perspectives before theories of effectiveness; no measured improvement |
| [Scena](LX-01-foundations-lexicon-draft.md#c36-scena) | [L2][L2], later detail | U / U / U / U / U / U / U / U | After Chord's role; no universal requirement to learn the construct |
| [EffectiveIR](LX-01-foundations-lexicon-draft.md#c37-effectiveir) | [L2][L2], later detail | U / U / U / U / U / U / U / U | After Runtime's role; compiler detail can wait |
| [Envelopes](LX-01-foundations-lexicon-draft.md#c38-envelopes) | [L4][L4] | U / U / U / U / U / U / U / U | Ownership model before exchange detail; payload schema unspecified |
| [Participants](LX-01-foundations-lexicon-draft.md#c39-participants) | [L1][L1] premise; [L2][L2] roles | F* / U / U / U / U / U / U / U | EU F* normalises participation; named roles follow the shared premise |
| [Providers](LX-01-foundations-lexicon-draft.md#c40-providers) | [L1][L1] example; [L3*][L3] role | F* / F* / F* / F* / F* / F* / F* / F* | First shared example only; capability-role placement is a participation-family mapping |

## Terminology clusters

These five groupings project the [framework][EF], not extra graph edges or new
ontology. Each concept has one main browsing cluster below; brief earlier
mentions and audience-specific shortcuts remain possible.

### Foundations

**Purpose:** Establish platform identity, governed participation and the existence
of three governance scopes.

**Terms:** Chorais; Governance; Runtime Governance; Architectural Governance;
Programme Governance.

The scopes are visible here as distinctions, with their mechanics deferred.
Participants and Providers can appear in the opening premise/example without
moving their main role explanations into this cluster.

### Execution

**Purpose:** Distinguish description, performed work and reasoning capability.

**Terms:** Chord; Runtime; Cognition; Personas; Scena; EffectiveIR; Participants.

These terms receive different depths: named participants and perspectives
help explain activity; language/representation internals come later.

### Participation

**Purpose:** Explain reference, candidate visibility, choice, usability and permission.

**Terms:** Registry; RegistryHub; Registry Identity; Discovery; Candidate Sets;
Selection; Resolution; Admission; Freeze; Providers.

Freeze begins as a recorded choice. Detailed replay comparisons live under
Boundaries; the cluster is not a universal execution ordering.

### Boundaries

**Purpose:** Keep authority, capability, continuity and evidence scopes distinct.

**Terms:** Engine Boundaries; Host; Boundary; Engine; Envelopes; Memory;
Execution Memory; Provider Memory; Memory Boundary; Federation; Authority Domains;
Replay; Selection-Equivalence Replay; Recorded-Artefact Replay; Restart.

Host/Boundary/Engine ownership is mentioned earlier whenever work is delegated.
Memory is not restricted to large deployments, and Federation is not defined
by deployment shape.

### Programme

**Purpose:** Explain the methodology, records and working roles of governed evolution.

**Terms:** Fugue; Programme Records; Working State.

Programme Governance is introduced in Foundations and revisited here; its
primary browsing placement above is not a claim that the methodology owns it.
No new Contains relationship is implied.

## Journey use and limits

Use the source framework's Executive, Technical, Architecture and Governance
journeys rather than insist every reader complete every level. Executives
can defer internals; architects can reach the ownership model early; managers
can reach programme evolution without compiler detail.

U cells and starred mappings are evidence limits, not empty sections to fill
with invented audience research. The eight explanations in each LX-01 entry
remain editorial "why care" notes. See
[LX-05](LX-05-terminology-gap-report-draft.md) for audience-guidance gaps and
[LX-03](LX-03-relationship-index-draft.md) for the actual graph edges.

[EF]: ../../../../docs/foundations/documentation-entry-framework-draft.md
[L1]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-1---foundations
[L2]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-2---execution
[L3]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-3---participation
[L4]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-4---boundaries
[L5]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-5---programme
[AM]: ../../../../docs/foundations/audience-translation-matrix-draft.md#1-translation-matrix
[AI]: ../../../../docs/foundations/audience-translation-matrix-draft.md#3-invariants
