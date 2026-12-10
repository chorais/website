---
title: "Foundation Concept Graph"
generated: 2026-12-01
generated_at: 2026-12-01
generator: CHORAIS-WEBSITE-GENERATION-01
generator_revision: sha256:019dbc053784d0eb7532e393d386237d6a1a25c14f7e708172979945d0b0a02d
source_revision: sha256:c91af2a5a2a44262de5bf9cccb706f209eabf88052e81eab8870fe846b840d21
graph_revision: sha256:eef504d6fd96ad4f0c603973dd340072727b41491126b3e7d703c457da13a6cb
category: "Reference"
audience: ["Foundations readers"]
generated_from: ["docs/foundations/foundation-concept-graph-draft.md"]
status: Draft
publication_stage: PRE-RC
publication_status: PENDING REVIEW
---

# Foundation Concept Graph

**DRAFT / PRE-RC / PENDING REVIEW**

No publication approval. No authority approval. No implementation guarantee.

[Home](../index.md) · [Section](index.md) ·
[Master Index](../master-index.md) · [Learning Paths](../learning/index.md) ·
[Review Status](../publication/review-status.md) · [Evidence Companion](../evidence/companion.md)

The text catalogues are the accessible reference. Mermaid source is shown as text; no visual renderer or new graph edge is introduced. Captions and governance scopes remain part of the account.

**Status:** Draft - pending review  
**Commission:** CHORAIS-FOUNDATIONS-01, Deliverable B  
**Purpose:** Explanatory relationships, not new architecture or doctrine

Chorais remains the platform-first anchor. This graph distinguishes how a
concept explains the platform from what a model contains, what governance
controls, who participates and which scoped inputs are prerequisites.

## 1. Relationship classes and direction

| Class | Meaning of source -> target | Limit |
|---|---|---|
| Contains | A conceptual family or model includes the named concern | Not deployment containment, ownership or authority transfer |
| Governs | The source constrains the target within the stated governance scope | Not an unrestricted override of other authorities |
| Explains | The source provides an explanatory lens on the target | Not equality, implementation or a dependency |
| Participates In | The source contributes the stated role in the target context | Not an authority or trust grant |
| Depends On | The target is a required input or condition for the source in the stated scope | Not a universal execution sequence or reading prerequisite |

These commission-specific classes do not replace the relationship schema of
the canonical DOCS-V1 content graph. The old generic source-evidence projection
is not silently relabelled; each edge below states its intended meaning.

## 2. Visual hierarchy

The edge catalogue in section 4 is the graph. The diagrams are selected
projections of it, not additional relationships. Arrows retain their catalogue
direction; concepts explaining Chorais point towards the platform anchor.
Visual position is not execution order.

**Diagram metadata:** generated 2026-11-30; generator: commission-specific
draft synthesis; source graph revision: this draft's edge catalogue,
uncommitted; theme revision: not applied. Default Mermaid styling carries no
branding decision.

### Platform explanation

```mermaid
flowchart BT
    Chorais["Chorais"]
    Governance["Governance"] -->|Explains| Chorais
    Chord["Chord"] -->|Explains| Chorais
    Runtime["Runtime"] -->|Explains| Chorais
    Cognition["Cognition"] -->|Explains| Chorais
    Registry["Registry"] -->|Explains| Chorais
    Memory["Memory"] -->|Explains| Chorais
    Federation["Federation"] -->|Explains| Chorais
    EngineBoundaries["Engine Boundaries"] -->|Explains| Chorais
    Fugue["Fugue"] -->|Explains| Chorais
```

### Governance and engine responsibilities

```mermaid
flowchart TD
    Governance["Governance"] -->|Contains| RuntimeGovernance["Runtime Governance"]
    Governance -->|Contains| ArchitecturalGovernance["Architectural Governance"]
    Governance -->|Contains| ProgrammeGovernance["Programme Governance"]
    RuntimeGovernance -->|Governs| Runtime["Runtime"]
    ArchitecturalGovernance -->|Governs| EngineBoundaries["Engine Boundaries"]
    ProgrammeGovernance -->|Governs| Chorais["Chorais"]
    Host["Host"] -->|Governs| EngineBoundaries
    Host -->|Participates In| EngineBoundaries
    Boundary["Boundary"] -->|Participates In| EngineBoundaries
    Engine["Engine"] -->|Participates In| EngineBoundaries
```

Programme Governance governs Chorais's evolution, not all platform actions.
Host governs admission to the engine crossing; Boundary translates and
validates; Engine performs capability. Neither of the latter roles receives
ownership of authority.

### Memory contexts and replay scopes

```mermaid
flowchart TD
    Memory["Memory"] -->|Contains| ExecutionMemory["Execution Memory"]
    Memory -->|Contains| ProviderMemory["Provider Memory"]
    MemoryBoundary["Memory Boundary"] -->|Participates In| Memory
    ExecutionMemory -->|Explains| MemoryBoundary
    ProviderMemory -->|Explains| MemoryBoundary
    Replay["Replay"] -->|Contains| SelectionEquivalenceReplay["Selection-Equivalence Replay"]
    Replay -->|Contains| RecordedArtefactReplay["Recorded-Artefact Replay"]
    SelectionEquivalenceReplay -->|Depends On| Freeze["Freeze"]
    Restart["Restart"] -->|Explains| Runtime["Runtime"]
```

Replay's grouping contains two explanatory scopes, not one uniform mechanism.
The absence of a Contains edge from Replay to Restart or Freeze is intentional.
The Memory Boundary is not a third storage technology or a layer owned by
either memory context.

## 3. Concept catalogue

These are explanatory descriptions, not replacement definitions.
R identifiers refer to interview responses; F identifiers refer to primary
evidence in the source register linked in section 7.

| ID | Concept | Explanatory role | Basis |
|---|---|---|---|
| Chorais | Chorais | Governance-first platform; the introduction's anchor | R001/R002; commission |
| Governance | Governance | Intrinsic accountability and control, distinguished by scope | R008 |
| Chord | Chord | Describes behaviour and collaboration | R001/R003; F03 |
| Runtime | Runtime | Executes work | R003; F04 |
| Cognition | Cognition | Reasoning-oriented capability | R001/R003; F05 |
| Registry | Registry | Governed logical surface making participation understandable | R005; F17 |
| Memory | Memory | One memory concept with distinct contexts/layers | R007; F11 |
| Federation | Federation | Interaction across independent authority domains | R003/R004; F12 |
| Engine Boundaries | Engine Boundaries | Separation of authority, translation and capability at engine integration | R004; F06 |
| Fugue | Fugue | Methodology for programme evolution and its records | R001/R008; F14 |
| Runtime Governance | Runtime Governance | Governs actions in execution context | R008 |
| Architectural Governance | Architectural Governance | Governs structure and responsibilities | R008 |
| Programme Governance | Programme Governance | Governs change, evidence and decisions | R008 |
| Host | Host | Owns authority throughout delegated capability work | R004; F06 |
| Boundary | Boundary | Owns translation and crossing validation, not governance | R004; F06 |
| Engine | Engine | Owns capability, not authority | R004; F06 |
| RegistryHub | RegistryHub | Implementation/consultation mechanism, not the Registry concept | R005; F17 |
| Registry Identity | Registry Identity | Stable reference without an authority grant | R005; F10 |
| Discovery | Discovery | Contributes candidate visibility | R005; F07/F09 |
| Candidate Sets | Candidate Sets | Candidate inputs consumed by Selection | F08 |
| Selection | Selection | Chooses among candidates under the relevant policy | R005; F07/F08 |
| Resolution | Resolution | Makes a reference usable under governing authority/regime, or fails explicitly | R005; F09 |
| Admission | Admission | Participation permission distinguished from resolution | R005; F08 |
| Freeze | Freeze | Records the selected choice in this family's execution context | R006; F07 |
| Replay | Replay | Scope label, not a synonym for execution or recovery | R006 |
| Selection-Equivalence Replay | Selection-Equivalence Replay | Re-derives from recorded inputs and compares with the frozen outcome | R006; F07/F08 |
| Recorded-Artefact Replay | Recorded-Artefact Replay | Validates recorded exchanges without re-delegation | R006; F06 |
| Restart | Restart | Continuation from known state; not automatically reselection | R006; operational support unverified |
| Execution Memory | Execution Memory | Execution-private working state | R007; F11 |
| Provider Memory | Provider Memory | Context-free, sanctioned cross-execution sharing surface | R007; F11 |
| Memory Boundary | Memory Boundary | Mediates promotion/restoration, attribution and identity carriage | R007; F11 |
| Authority Domains | Authority Domains | Independently authoritative domains whose crossing defines federation | R003/R004; F12 |
| Programme Records | Programme Records | Recorded programme evolution, distinct from staging state | R008; F14 |
| Working State | Working State | Current working/staging role, not automatically a programme record | F14/F15 |
| Personas | Personas | One expression of differing reasoning perspectives | R001/R009 |
| Scena | Scena | Named declaration/execution concept introduced after the foundation | R002; F01/F03 |
| EffectiveIR | EffectiveIR | Execution-preparation representation, not the platform itself | R002; F01/F03 |
| Envelopes | Envelopes | Carry the engine boundary exchange | F06 |
| Participants | Participants | People, systems, tools, services and knowledge-source contributors | R001/R009 |
| Providers | Providers | Capability participants in the illustrative selection account | R005/R007 |

## 4. Edge catalogue

**H** means high explanatory support: the stated role or distinction is explicit
in the agreed record. **M** means a supported editorial mapping, such as using
an implementation example to explain its broader concept. Neither is an
implementation-confidence score; original answer confidence remains Unknown.

| Edge | Source | Class | Target | Scoped relationship explanation | Support / basis |
|---|---|---|---|---|---|
| E01 | Governance | Explains | Chorais | Intrinsic governance explains the platform's organising premise | H; R001/R002 |
| E02 | Chord | Explains | Chorais | Chord explains how collaboration is described | H; R003 |
| E03 | Runtime | Explains | Chorais | Runtime explains execution, not the whole platform | H; R003 |
| E04 | Cognition | Explains | Chorais | Cognition explains reasoning-oriented capability | H; R003 |
| E05 | Registry | Explains | Chorais | Registry explains understandable participation | H; R005 |
| E06 | Memory | Explains | Chorais | Memory explains scoped working state and continuity | H; R007 |
| E07 | Federation | Explains | Chorais | Federation explains interaction across authority domains | H; R003/R004 |
| E08 | Engine Boundaries | Explains | Chorais | Engine Boundaries explain separation of responsibilities | H; R004 |
| E09 | Fugue | Explains | Chorais | Fugue explains programme evolution, not runtime authority | H; R001/R008 |
| E10 | Governance | Contains | Runtime Governance | The governance family includes the action-governance scope | H; R008 |
| E11 | Governance | Contains | Architectural Governance | The governance family includes the structure-governance scope | H; R008 |
| E12 | Governance | Contains | Programme Governance | The governance family includes the evolution-governance scope | H; R008 |
| E13 | Runtime Governance | Governs | Runtime | Constrains permitted actions in runtime execution context | H; R008 |
| E14 | Architectural Governance | Governs | Engine Boundaries | Constrains the design of responsibility separation, not a specific invocation | H; R008/F06 |
| E15 | Programme Governance | Governs | Chorais | Governs the evolution of the Chorais estate only | H; R008 |
| E16 | Host | Governs | Engine Boundaries | Host decides whether the engine interaction is authorised/admissible | H; R004/F06 |
| E17 | Boundary | Participates In | Engine Boundaries | Boundary contributes translation and crossing validation, not policy ownership | H; R004 |
| E18 | Engine | Participates In | Engine Boundaries | Engine performs the permitted capability work without owning authority | H; R004 |
| E19 | Host | Participates In | Engine Boundaries | Host retains identity, policy and other recorded authorities | H; R004/F06 |
| E20 | Cognition | Participates In | Engine Boundaries | Cognition is the recorded engine-integration example, not every possible engine | H; R003/F06 |
| E21 | Envelopes | Participates In | Engine Boundaries | Envelopes carry meaning across the integration seam | H; F06 |
| E22 | RegistryHub | Explains | Registry | A RegistryHub example helps explain Registry without defining the whole concept | M; R005/F17 |
| E23 | Registry Identity | Explains | Registry | Identity explains stable reference, not trust or authority | H; R005/F10 |
| E24 | Discovery | Explains | Registry | Candidate visibility explains one participation concern; Registry is not Discovery | M; R005/F17 |
| E25 | Candidate Sets | Explains | Discovery | Candidate sets make the candidates supplied to later choice intelligible | M; R005/F08 |
| E26 | Selection | Depends On | Candidate Sets | Selection consumes Candidate Sets in the recorded stage model | H; F08 NR-2 |
| E27 | Resolution | Depends On | Selection | Stage-sense Resolution consumes Selection outcomes; not every process-sense use | H; F08 NR-3/F09 |
| E28 | Admission | Depends On | Resolution | Admission follows Resolution in that stage model | H; F08 NR-4 |
| E29 | Freeze | Depends On | Selection | This selection freeze needs the choice it records; not an API-freeze claim | H; R006/F07 |
| E30 | Selection-Equivalence Replay | Depends On | Freeze | Equivalence checking needs the frozen comparison outcome as well as recorded inputs | H; R006/F07 |
| E31 | Replay | Contains | Selection-Equivalence Replay | Replay's explanatory grouping includes selection-equivalence checking | H; R006 |
| E32 | Replay | Contains | Recorded-Artefact Replay | The grouping also includes recorded-artefact validation, a distinct scope | H; R006 |
| E33 | Restart | Explains | Runtime | Restart explains operational continuation, not a replay subtype or recovery guarantee | H; R006 |
| E34 | Memory | Contains | Execution Memory | One memory concept includes the execution-private layer | H; R007/F11 |
| E35 | Memory | Contains | Provider Memory | It also includes the context-free sharing layer | H; R007/F11 |
| E36 | Memory Boundary | Participates In | Memory | The first-class boundary mediates movement; neither layer owns it | H; R007/F11 |
| E37 | Execution Memory | Explains | Memory Boundary | The execution-private context explains one side of mediated movement | M; R007 |
| E38 | Provider Memory | Explains | Memory Boundary | The cross-execution context explains the other side | M; R007 |
| E39 | Federation | Depends On | Authority Domains | Federation requires a crossing between independent authority domains, not their existence alone | H; R003/F12 |
| E40 | Fugue | Participates In | Programme Governance | Fugue supplies methodology for evolution without becoming decision authority | H; R008/F14 |
| E41 | Programme Records | Explains | Fugue | Programme records explain the preservation of programme reasoning/history | M; R001/F14 |
| E42 | Working State | Explains | Fugue | Working-state roles explain current reconstruction/staging, not automatic promotion | M; F14/F15 |
| E43 | Personas | Participates In | Cognition | Personas express differing perspectives in the cognition account | H; R001 |
| E44 | Scena | Explains | Chord | Scena declarations provide a later language example, not a first-contact prerequisite | M; R002/F03 |
| E45 | EffectiveIR | Explains | Runtime | EffectiveIR illustrates preparation for execution, not all runtime responsibilities | M; F01/F03 |
| E46 | Participants | Participates In | Chorais | Diverse contributors participate under the relevant constraints, not equal authority | H; R001/R009 |
| E47 | Providers | Participates In | Chorais | Providers contribute capability in the illustrative account; availability is not permission | H; R005/R007 |

## 5. Relationship explanations and anti-collapses

The platform's explanatory hierarchy is not a containment tree. In particular,
Chord does not contain Runtime, Runtime does not contain Cognition, and
Federation is not a final execution layer. Contains is reserved here for
explicit conceptual families: governance scopes, memory layers and replay
scope grouping.

Governs always carries an object and scope. Programme Governance -> Chorais
means evolution of the estate, not the right to authorise every execution.
Architectural Governance -> Engine Boundaries concerns design responsibilities.
Host -> Engine Boundaries concerns permission for the interaction. Boundary
and Engine have Participates In edges, not ownership of governance.

Depends On also requires scope. E26-E28 preserve stage consumption ordering
without converting all resolution contexts into that sequence. E30 describes
a comparison requirement, not a rule that replay executes the frozen choice.
E39 requires an actual authority-boundary crossing, not merely two machines
or two named domains.

The graph intentionally has no authority-grant edge from Registry Identity,
no governance-ownership edge from Boundary or Engine, and no Contains edge
placing Restart inside Replay. Missing edges are not supplied for density
or visual balance. The [boundary register](boundary-register.md)
explains the corresponding distinctions.

## 6. Confidence assessment, validation and uncertainties

Validation concerns catalogue/diagram consistency, allowed edge classes,
traceable evidence and agreement with the clarified interview. It is not
ratification of a new architecture or proof that the model is implemented.
Independent subject review of this exact draft remains pending.

The M-rated explanatory mappings are explicit editorial choices for review,
not inferred ownership or technical prerequisites. No numeric interview
confidence has been fabricated. The diagrams do not assert that every
subordinate concept has been exhaustively modelled.

Unresolved: implementation conformance and operational restart behaviour;
the complete extent of cross-domain interoperability; audience comprehension;
and whether additional explanatory edges will be needed after review.
No such edge is added now. Historical, performance and recurrence uncertainties
remain as listed in the [narrative](../foundations/handbook.md#unresolved-uncertainties).

## 7. Evidence key

R001-R010 are the response IDs in the
[interview register](../evidence/sources.md#source-75).
It also resolves F01-F18 to primary-source paths, locators and original
status labels. High support does not upgrade a Submitted source to Ratified.

Critical refinements:
[R004 - Host/Boundary/Engine](../evidence/sources.md#source-80),
[R006 - replay scopes](../evidence/sources.md#source-82),
[R007 - memory](../evidence/sources.md#source-83),
[R008 - governance scopes](../evidence/sources.md#source-78).

## 8. Draft validation record

Internal synthesis validation completed on 2026-11-30. These findings are
consistency and evidence-traceability checks, not publication approval,
independent subject review or implementation certification.

| Commission check | Finding across the five drafts |
|---|---|
| 1. One coherent story | Passed: the narrative, graph, matrix, register and entry routes share the platform / governed participation / intrinsic governance foundation |
| 2. No contradictory accounts | Passed for this synthesis: relationship scopes, examples and qualifiers preserve the clarified record; earlier loose authority and replay wording is not adopted |
| 3. Audience meaning preserved | Passed as an internal content check: all eight routes share the same scenario and explicit invariants; reader comprehension remains untested |
| 4. Boundaries consistent | Passed: the twelve register entries agree with the narrative and scoped graph edges; memory and engine boundaries are not interchanged |
| 5. Governance scopes distinct | Passed: actions, structure and evolution remain different objects; no automatic cross-scope grant is asserted |
| 6. Federation not topology | Passed: an actual independent authority-boundary crossing is the condition, not machine count or deployment shape |
| 7. Freeze, Replay and Restart separate | Passed: choice recording, scoped validation/comparison and operational continuation remain distinct |
| 8. Host/Boundary/Engine consistent | Passed: Host owns authority, Boundary translation, Engine capability; no Boundary/Engine governance-owner edge exists |
| 9. Platform-first identity | Passed: no component, method or reading level replaces Chorais as the platform |
| 10. Uncertainties explicit | Passed: every draft lists retained uncertainties; the narrative provides U-01 through U-08 rather than resolving them by inference |

Mechanical checks passed for 40 unique concepts, 47 unique typed edges with
valid endpoints and evidence keys, and all 28 diagram edges across three
Mermaid projections matching the catalogue. The checks cover the simple
Mermaid statements and graph correspondence, not visual layout in a renderer.
All eight audience rows contain the seven requested fields; all twelve
boundary entries and all five levels contain their required fields.
The four recommended reader journeys, local links and heading anchors were
also checked. Draft review remains pending.

## Sources And Review Context

Original source links below require the repository; the HTML export uses explicit
availability notices, not an assumed public mirror.

- [docs/foundations/foundation-concept-graph-draft.md](../../../chorais/docs/foundations/foundation-concept-graph-draft.md)

[Review findings and current status](../publication/review-status.md) ·
[Reservations](../evidence/reservations.md) ·
[Evidence availability](../evidence/companion.md) ·
[Related concept lookup](../concepts/index.md) ·
[Return to reading paths](../learning/index.md) ·
[Master Index](../master-index.md)
