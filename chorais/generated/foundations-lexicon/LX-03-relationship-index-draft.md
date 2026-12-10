---
title: CHORAIS Foundations Relationship Index
status: Draft
publication_status: DRAFT - PENDING REVIEW
generated: 2026-11-30
generated_at: 2026-11-30
generator: docs-generate / CHORAIS-FOUNDATIONS-LEXICON-01
generated_from: [foundation-concept-graph-draft.md]
source_revision: Uncommitted input snapshots recorded in generation-manifest.json
graph_revision: sha256:eef504d6fd96ad4f0c603973dd340072727b41491126b3e7d703c457da13a6cb
category: Foundations terminology
audience: [End User, Administrator, Developer, AI Engineer, Architect, Executive, Manager, Technical Enthusiast]
---

# LX-03 Relationship Index

**CHORAIS-FOUNDATIONS-LEXICON-01 | DRAFT - PENDING REVIEW**

These are exactly the 47 [catalogued graph edges][GE], alphabetised by source,
relationship and target, ignoring spaces/hyphens for sorting. Canonical labels
replace C identifiers for browsing; both original IDs remain visible.
Scope and support are retained rather than inferred from the labels.

Contains means conceptual inclusion, not deployment containment. Governs is
scope-limited. Participates In grants no authority. Depends On is the recorded
condition, not an unqualified technical or reading order. Explains is not
equality. H/M preserve the graph's explanatory-support labels, not implementation
confidence, ratification or observed interview-confidence scores.

## Original directed edges

| Edge | Concept (source) | Relationship | Concept (target) | Scope | Support / basis |
|---|---|---|---|---|---|
| E28 | [Admission](LX-01-foundations-lexicon-draft.md#admission) (Admission) | Depends On | [Resolution](LX-01-foundations-lexicon-draft.md#resolution) (Resolution) | Admission follows Resolution in that stage model | H; F08 NR-4 |
| E14 | [Architectural Governance](LX-01-foundations-lexicon-draft.md#architectural-governance) (Architectural Governance) | Governs | [Engine Boundaries](LX-01-foundations-lexicon-draft.md#engine-boundaries) (Engine Boundaries) | Constrains the design of responsibility separation, not a specific invocation | H; R008/F06 |
| E17 | [Boundary](LX-01-foundations-lexicon-draft.md#boundary) (Boundary) | Participates In | [Engine Boundaries](LX-01-foundations-lexicon-draft.md#engine-boundaries) (Engine Boundaries) | Boundary contributes translation and crossing validation, not policy ownership | H; R004 |
| E25 | [Candidate Sets](LX-01-foundations-lexicon-draft.md#candidate-sets) (Candidate Sets) | Explains | [Discovery](LX-01-foundations-lexicon-draft.md#discovery) (Discovery) | Candidate sets make the candidates supplied to later choice intelligible | M; R005/F08 |
| E02 | [Chord](LX-01-foundations-lexicon-draft.md#chord) (Chord) | Explains | [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (Chorais) | Chord explains how collaboration is described | H; R003 |
| E04 | [Cognition](LX-01-foundations-lexicon-draft.md#cognition) (Cognition) | Explains | [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (Chorais) | Cognition explains reasoning-oriented capability | H; R003 |
| E20 | [Cognition](LX-01-foundations-lexicon-draft.md#cognition) (Cognition) | Participates In | [Engine Boundaries](LX-01-foundations-lexicon-draft.md#engine-boundaries) (Engine Boundaries) | Cognition is the recorded engine-integration example, not every possible engine | H; R003/F06 |
| E24 | [Discovery](LX-01-foundations-lexicon-draft.md#discovery) (Discovery) | Explains | [Registry](LX-01-foundations-lexicon-draft.md#registry) (Registry) | Candidate visibility explains one participation concern; Registry is not Discovery | M; R005/F17 |
| E45 | [EffectiveIR](LX-01-foundations-lexicon-draft.md#effectiveir) (EffectiveIR) | Explains | [Runtime](LX-01-foundations-lexicon-draft.md#runtime) (Runtime) | EffectiveIR illustrates preparation for execution, not all runtime responsibilities | M; F01/F03 |
| E18 | [Engine](LX-01-foundations-lexicon-draft.md#engine) (Engine) | Participates In | [Engine Boundaries](LX-01-foundations-lexicon-draft.md#engine-boundaries) (Engine Boundaries) | Engine performs the permitted capability work without owning authority | H; R004 |
| E08 | [Engine Boundaries](LX-01-foundations-lexicon-draft.md#engine-boundaries) (Engine Boundaries) | Explains | [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (Chorais) | Engine Boundaries explain separation of responsibilities | H; R004 |
| E21 | [Envelopes](LX-01-foundations-lexicon-draft.md#envelopes) (Envelopes) | Participates In | [Engine Boundaries](LX-01-foundations-lexicon-draft.md#engine-boundaries) (Engine Boundaries) | Envelopes carry meaning across the integration seam | H; F06 |
| E37 | [Execution Memory](LX-01-foundations-lexicon-draft.md#execution-memory) (Execution Memory) | Explains | [Memory Boundary](LX-01-foundations-lexicon-draft.md#memory-boundary) (Memory Boundary) | The execution-private context explains one side of mediated movement | M; R007 |
| E39 | [Federation](LX-01-foundations-lexicon-draft.md#federation) (Federation) | Depends On | [Authority Domains](LX-01-foundations-lexicon-draft.md#authority-domains) (Authority Domains) | Federation requires a crossing between independent authority domains, not their existence alone | H; R003/F12 |
| E07 | [Federation](LX-01-foundations-lexicon-draft.md#federation) (Federation) | Explains | [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (Chorais) | Federation explains interaction across authority domains | H; R003/R004 |
| E29 | [Freeze](LX-01-foundations-lexicon-draft.md#freeze) (Freeze) | Depends On | [Selection](LX-01-foundations-lexicon-draft.md#selection) (Selection) | This selection freeze needs the choice it records; not an API-freeze claim | H; R006/F07 |
| E09 | [Fugue](LX-01-foundations-lexicon-draft.md#fugue) (Fugue) | Explains | [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (Chorais) | Fugue explains programme evolution, not runtime authority | H; R001/R008 |
| E40 | [Fugue](LX-01-foundations-lexicon-draft.md#fugue) (Fugue) | Participates In | [Programme Governance](LX-01-foundations-lexicon-draft.md#programme-governance) (Programme Governance) | Fugue supplies methodology for evolution without becoming decision authority | H; R008/F14 |
| E11 | [Governance](LX-01-foundations-lexicon-draft.md#governance) (Governance) | Contains | [Architectural Governance](LX-01-foundations-lexicon-draft.md#architectural-governance) (Architectural Governance) | The governance family includes the structure-governance scope | H; R008 |
| E12 | [Governance](LX-01-foundations-lexicon-draft.md#governance) (Governance) | Contains | [Programme Governance](LX-01-foundations-lexicon-draft.md#programme-governance) (Programme Governance) | The governance family includes the evolution-governance scope | H; R008 |
| E10 | [Governance](LX-01-foundations-lexicon-draft.md#governance) (Governance) | Contains | [Runtime Governance](LX-01-foundations-lexicon-draft.md#runtime-governance) (Runtime Governance) | The governance family includes the action-governance scope | H; R008 |
| E01 | [Governance](LX-01-foundations-lexicon-draft.md#governance) (Governance) | Explains | [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (Chorais) | Intrinsic governance explains the platform's organising premise | H; R001/R002 |
| E16 | [Host](LX-01-foundations-lexicon-draft.md#host) (Host) | Governs | [Engine Boundaries](LX-01-foundations-lexicon-draft.md#engine-boundaries) (Engine Boundaries) | Host decides whether the engine interaction is authorised/admissible | H; R004/F06 |
| E19 | [Host](LX-01-foundations-lexicon-draft.md#host) (Host) | Participates In | [Engine Boundaries](LX-01-foundations-lexicon-draft.md#engine-boundaries) (Engine Boundaries) | Host retains identity, policy and other recorded authorities | H; R004/F06 |
| E34 | [Memory](LX-01-foundations-lexicon-draft.md#memory) (Memory) | Contains | [Execution Memory](LX-01-foundations-lexicon-draft.md#execution-memory) (Execution Memory) | One memory concept includes the execution-private layer | H; R007/F11 |
| E35 | [Memory](LX-01-foundations-lexicon-draft.md#memory) (Memory) | Contains | [Provider Memory](LX-01-foundations-lexicon-draft.md#provider-memory) (Provider Memory) | It also includes the context-free sharing layer | H; R007/F11 |
| E06 | [Memory](LX-01-foundations-lexicon-draft.md#memory) (Memory) | Explains | [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (Chorais) | Memory explains scoped working state and continuity | H; R007 |
| E36 | [Memory Boundary](LX-01-foundations-lexicon-draft.md#memory-boundary) (Memory Boundary) | Participates In | [Memory](LX-01-foundations-lexicon-draft.md#memory) (Memory) | The first-class boundary mediates movement; neither layer owns it | H; R007/F11 |
| E46 | [Participants](LX-01-foundations-lexicon-draft.md#participants) (Participants) | Participates In | [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (Chorais) | Diverse contributors participate under the relevant constraints, not equal authority | H; R001/R009 |
| E43 | [Personas](LX-01-foundations-lexicon-draft.md#personas) (Personas) | Participates In | [Cognition](LX-01-foundations-lexicon-draft.md#cognition) (Cognition) | Personas express differing perspectives in the cognition account | H; R001 |
| E15 | [Programme Governance](LX-01-foundations-lexicon-draft.md#programme-governance) (Programme Governance) | Governs | [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (Chorais) | Governs the evolution of the Chorais estate only | H; R008 |
| E41 | [Programme Records](LX-01-foundations-lexicon-draft.md#programme-records) (Programme Records) | Explains | [Fugue](LX-01-foundations-lexicon-draft.md#fugue) (Fugue) | Programme records explain the preservation of programme reasoning/history | M; R001/F14 |
| E38 | [Provider Memory](LX-01-foundations-lexicon-draft.md#provider-memory) (Provider Memory) | Explains | [Memory Boundary](LX-01-foundations-lexicon-draft.md#memory-boundary) (Memory Boundary) | The cross-execution context explains the other side | M; R007 |
| E47 | [Providers](LX-01-foundations-lexicon-draft.md#providers) (Providers) | Participates In | [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (Chorais) | Providers contribute capability in the illustrative account; availability is not permission | H; R005/R007 |
| E05 | [Registry](LX-01-foundations-lexicon-draft.md#registry) (Registry) | Explains | [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (Chorais) | Registry explains understandable participation | H; R005 |
| E22 | [RegistryHub](LX-01-foundations-lexicon-draft.md#registryhub) (RegistryHub) | Explains | [Registry](LX-01-foundations-lexicon-draft.md#registry) (Registry) | A RegistryHub example helps explain Registry without defining the whole concept | M; R005/F17 |
| E23 | [Registry Identity](LX-01-foundations-lexicon-draft.md#registry-identity) (Registry Identity) | Explains | [Registry](LX-01-foundations-lexicon-draft.md#registry) (Registry) | Identity explains stable reference, not trust or authority | H; R005/F10 |
| E32 | [Replay](LX-01-foundations-lexicon-draft.md#replay) (Replay) | Contains | [Recorded-Artefact Replay](LX-01-foundations-lexicon-draft.md#recorded-artefact-replay) (Recorded-Artefact Replay) | The grouping also includes recorded-artefact validation, a distinct scope | H; R006 |
| E31 | [Replay](LX-01-foundations-lexicon-draft.md#replay) (Replay) | Contains | [Selection-Equivalence Replay](LX-01-foundations-lexicon-draft.md#selection-equivalence-replay) (Selection-Equivalence Replay) | Replay's explanatory grouping includes selection-equivalence checking | H; R006 |
| E27 | [Resolution](LX-01-foundations-lexicon-draft.md#resolution) (Resolution) | Depends On | [Selection](LX-01-foundations-lexicon-draft.md#selection) (Selection) | Stage-sense Resolution consumes Selection outcomes; not every process-sense use | H; F08 NR-3/F09 |
| E33 | [Restart](LX-01-foundations-lexicon-draft.md#restart) (Restart) | Explains | [Runtime](LX-01-foundations-lexicon-draft.md#runtime) (Runtime) | Restart explains operational continuation, not a replay subtype or recovery guarantee | H; R006 |
| E03 | [Runtime](LX-01-foundations-lexicon-draft.md#runtime) (Runtime) | Explains | [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (Chorais) | Runtime explains execution, not the whole platform | H; R003 |
| E13 | [Runtime Governance](LX-01-foundations-lexicon-draft.md#runtime-governance) (Runtime Governance) | Governs | [Runtime](LX-01-foundations-lexicon-draft.md#runtime) (Runtime) | Constrains permitted actions in runtime execution context | H; R008 |
| E44 | [Scena](LX-01-foundations-lexicon-draft.md#scena) (Scena) | Explains | [Chord](LX-01-foundations-lexicon-draft.md#chord) (Chord) | Scena declarations provide a later language example, not a first-contact prerequisite | M; R002/F03 |
| E26 | [Selection](LX-01-foundations-lexicon-draft.md#selection) (Selection) | Depends On | [Candidate Sets](LX-01-foundations-lexicon-draft.md#candidate-sets) (Candidate Sets) | Selection consumes Candidate Sets in the recorded stage model | H; F08 NR-2 |
| E30 | [Selection-Equivalence Replay](LX-01-foundations-lexicon-draft.md#selection-equivalence-replay) (Selection-Equivalence Replay) | Depends On | [Freeze](LX-01-foundations-lexicon-draft.md#freeze) (Freeze) | Equivalence checking needs the frozen comparison outcome as well as recorded inputs | H; R006/F07 |
| E42 | [Working State](LX-01-foundations-lexicon-draft.md#working-state) (Working State) | Explains | [Fugue](LX-01-foundations-lexicon-draft.md#fugue) (Fugue) | Working-state roles explain current reconstruction/staging, not automatic promotion | M; F14/F15 |

## Inverse display and incoming-only concepts

LX-01's Contained By, Explained By and Governed By slots display existing
edges from the other endpoint. They add zero edges. Incoming Depends On and
Participates In edges retain their original triples rather than acquire an
invented inverse class.

[Authority Domains](LX-01-foundations-lexicon-draft.md#authority-domains)
(E39), [Chorais](LX-01-foundations-lexicon-draft.md#chorais) (including
E01-E09/E15/E46/E47), and
[Recorded-Artefact Replay](LX-01-foundations-lexicon-draft.md#recorded-artefact-replay)
(E32) have no outgoing catalogue edge. Each has incoming connections and a
lexicon entry; none is an orphan.

**Totals:** 47 edges: Contains 7; Governs 4; Explains 20; Participates In 10;
Depends On 6. The 40 concepts form one weakly connected component. This does
not make the directed graph a reading tree.

See [LX-02](LX-02-anti-collapse-index-draft.md) for non-equivalence distinctions,
and [LX-04](LX-04-audience-visibility-matrix-draft.md) for editorial navigation.
F/R keys resolve through the [source register][SR]; their labels are not upgraded.

[GE]: ../../../../docs/foundations/foundation-concept-graph-draft.md#4-edge-catalogue
[SR]: ../../../../design-concerns/candidates/chorais-foundations-01/candidate-interviews/foundations.json
