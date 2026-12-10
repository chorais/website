---
title: CHORAIS Foundations Anti-Collapse Index
status: Draft
publication_status: DRAFT - PENDING REVIEW
generated: 2026-11-30
generated_at: 2026-11-30
generator: docs-generate / CHORAIS-FOUNDATIONS-LEXICON-01
generated_from: [foundations-narrative-draft.md, foundation-concept-graph-draft.md, audience-translation-matrix-draft.md, boundary-register-draft.md, documentation-entry-framework-draft.md]
source_revision: Uncommitted input snapshots recorded in generation-manifest.json
graph_revision: sha256:eef504d6fd96ad4f0c603973dd340072727b41491126b3e7d703c457da13a6cb
category: Foundations terminology
audience: [End User, Administrator, Developer, AI Engineer, Architect, Executive, Manager, Technical Enthusiast]
---

# LX-02 Anti-Collapse Index

**CHORAIS-FOUNDATIONS-LEXICON-01 | DRAFT - PENDING REVIEW**

Here `!=` means "must not be treated as interchangeable", not mathematical
inequality, mutual exclusion or an assertion of separate deployments. A concept
can use a database without being reducible to "database". Comparison phrases
such as authority or temporary cache are source language, not additional
graph nodes, new definitions or invented graph relationships.

The catalogue covers all twelve Boundary Register entries and the explicit
role, authority, evidence and navigation distinctions elsewhere in the five
inputs. Closely related forms are grouped where they express the same recorded
distinction. Sources describe distinctions, not evidence that readers
repeatedly confuse them.

## Anti-collapse catalogue

| ID | Distinction | Rationale | Source |
|---|---|---|---|
| AC-01 | Chorais != Chord, Runtime, Cognition, Registry, Memory, Federation or Fugue alone | No component or methodology is the complete platform. | [N1]; [B5] |
| AC-02 | Chord != Runtime | Description and performed work have different responsibilities. | [N5]; [B5] |
| AC-03 | Runtime != Cognition | Execution and reasoning capability are not the same concern. | [N5]; [AM] |
| AC-04 | Chord != Cognition | Describing collaboration does not itself perform reasoning; cooperation is not containment. | [N5]; [B5] |
| AC-05 | Governance != optional compliance wrapper | Governance is intrinsic to participation, not added after capability. | [N4]; [AI] |
| AC-06 | Runtime Governance != Architectural Governance | Actions and structure are different governed objects. | [BR-12]; [N4] |
| AC-07 | Runtime Governance != Programme Governance | Execution permission and governed evolution are different scopes. | [BR-12]; [N4] |
| AC-08 | Architectural Governance != Programme Governance | Structural constraints and change acceptance are not interchangeable. | [BR-12]; [N4] |
| AC-09 | Review recommendation != ratification | Evidence and advice do not perform the authority act. | [N4]; [BR-12] |
| AC-10 | Programme acceptance != runtime permission | Acceptance does not authorise an individual execution. | [BR-12]; [L5] |
| AC-11 | Architectural rule != proof of implementation conformance | A design rule does not establish that implementation follows it. | [N4]; [L5] |
| AC-12 | Runtime permission != ADR amendment or programme-policy amendment | Scope-local permission does not change architecture or future programme policy. | [N4]; [BR-12] |
| AC-13 | Host Authority != Engine Capability | Performing permitted work does not confer authority ownership. | [BR-05]; [N5] |
| AC-14 | Host != Boundary; Host != Engine; Boundary != Engine | Deciding, translating and performing are distinct roles, not an authority-transfer chain. | [N5]; [GC] Host-Engine |
| AC-15 | Boundary Translation != Governance | The translating role does not own governance or policy. | [BR-06] |
| AC-16 | Crossing validation != Host policy/admissibility decisions | Rejecting an invalid exchange differs from deciding whether the activity is permitted. | [BR-06]; [N5] |
| AC-17 | Delegation of capability work != transfer of authority | Work moves while authority ownership stays with Host. | [BR-05]; [N5] |
| AC-18 | Registry != RegistryHub | An implementation/consultation mechanism is not the governed logical concept. | [BR-01]; [N6] |
| AC-19 | Registry != API, store, database or Discovery alone | These views do not exhaust the participation concern. | [BR-01]; [N6]; [GE] E24 |
| AC-20 | Discovery != Selection | Candidate visibility does not make the comparative choice. | [BR-02] |
| AC-21 | Selection != Resolution | Choosing differs from making a reference usable under a governing regime or failing explicitly. | [BR-03] |
| AC-22 | Resolution != Admission | Usability and participation permission remain distinct in the stated stage model. | [GC] Resolution/Admission; [GE] E28 |
| AC-23 | Registry Identity != authority, permission or trust | Stable reference is not approval to use or trust an entry. | [BR-04]; [N6] |
| AC-24 | Candidate Sets != selected outcome or authority grant | Possible inputs are not the chosen result or permission to participate. | [BR-02]; [GE] E25/E26 |
| AC-25 | Scoped Selection -> Resolution -> Admission ordering != universal resolution pipeline | Stage and process senses must remain visible. | [BR-03]; [N6]; [L3] |
| AC-26 | Freeze != Replay | Recording a choice is not re-deriving or validating recorded evidence. | [BR-07] |
| AC-27 | Replay != Restart | Comparing/validating evidence is not operational continuation. | [BR-08] |
| AC-28 | Freeze != Restart | Preserving the choice and continuing work answer different questions. | [N6]; [AI] |
| AC-29 | Selection-Equivalence Replay != Recorded-Artefact Replay | Re-deriving a choice and validating an exchange are separate replay scopes. | [BR-07]; [N6] |
| AC-30 | Selection-Equivalence Replay != fresh operational selection | Recorded inputs are used to compare against the frozen outcome, not issue a new operational choice. | [BR-07]; [GE] E30 |
| AC-31 | Recorded-Artefact Replay != capability re-delegation | The validation scope does not execute the capability again. | [BR-07]; [N6] |
| AC-32 | Replay != automatic repetition of side effects | A replay label is not a general side-effect reproduction guarantee. | [BR-07]; [BR-08] |
| AC-33 | Restart != automatic discovery/selection/resolution reset | Continuing from known state need not restart those activities. | [BR-08] |
| AC-34 | Execution Memory != Provider Memory | Execution-private state and sanctioned cross-execution sharing have different scope. | [BR-09] |
| AC-35 | Execution Memory != merely a temporary cache | Ownership and privacy, not just storage lifetime, define the distinction. | [BR-09]; [N7] |
| AC-36 | Provider Memory != merely a database, universal visibility or automatic truth | Continuity does not guarantee retention, access or trust. | [BR-09]; [N7] |
| AC-37 | Memory Boundary != Storage Synchronisation | Promotion, restoration, attribution and identity carriage exceed copying bytes. | [BR-10] |
| AC-38 | Memory Boundary != Engine Boundary | The memory distinction does not import the engine role model wholesale. | [BR-10]; [L4] |
| AC-39 | Promoted artefact != automatically trusted guidance | Attribution and restoration do not mandate trust or the same future selection. | [N7]; [AI] |
| AC-40 | Private working material != automatically shared knowledge | Tentative alternatives do not become shared conclusions merely by existing. | [BR-09]; [N7] |
| AC-41 | Federation != Multiple Machines | Distribution within one authority domain does not establish federation. | [BR-11] |
| AC-42 | Federation != topology, storage layout, deployment shape or a remote call alone | The determining condition is an actual independent authority crossing. | [BR-11]; [N8] |
| AC-43 | Federated cooperation != transfer of authority, ownership or trust | Participating domains retain their own authority. | [BR-11]; [N8] |
| AC-44 | Engine Boundaries != Federation | Integration roles and cooperation between independent authority domains are not the same mechanism at different sizes. | [N8] |
| AC-45 | Fugue != runtime authority/governance | The methodology concerns programme evolution rather than owning runtime authority. | [N9]; [DS] |
| AC-46 | Fugue != the architecture it records | Supporting evolution does not make the methodology the architecture. | [N9] |
| AC-47 | Fugue artefact != automatic authority act | Evidence preparation and authorised decisions remain distinct. | [N9] |
| AC-48 | Working State != Programme Records | Staging/current roles do not automatically become permanent records. | [N9]; [L5] |
| AC-49 | Current programme-state authority != one universal historical-record precedence rule | State and historical records must be read in their recorded scopes. | [N9] |
| AC-50 | Reading prerequisite != runtime dependency or authority grant | The documentation ladder is pedagogical, not an execution contract. | [EF]; [B1] |
| AC-51 | Level 4 placement != a scaling threshold for Memory | Memory matters in ordinary execution; the level organises explanation. | [EF]; [L4] |
| AC-52 | High explanatory graph support != implementation confidence or ratification | H/M assess explanatory support and editorial mapping, not implemented conformance. | [GE]; [B6] |
| AC-53 | Source distinction or bounded clarification != observed recurring misunderstanding | Every BR entry preserves Recurrence Unknown; a known need is not necessarily a known mistaken belief. | [DC] |
| AC-54 | Illustrative provider example != demonstrated workflow, measured improvement or ROI | Examples explain roles without proving execution or outcomes. | [N2]; [AS] |
| AC-55 | Recommendation != authorised adoption decision | The evaluation account does not silently perform provider adoption. | [N4]; [AS] |
| AC-56 | Participation != equal autonomy, trust or authority | Contributors can have unlike capabilities and responsibilities. | [N3]; [AI] |
| AC-57 | Scena/EffectiveIR detail != a minimum platform explanation | Later language and preparation examples need not be first-contact prerequisites. | [GC] Scena/EffectiveIR; [L2] |
| AC-58 | Registry Identity != provenance or Admission | Naming an entry, recording provenance and permitting participation remain separate concerns. | [BR-04] |
| AC-59 | Capability availability != participation permission | An available provider or capability is not automatically authorised for a request. | [AM]; [GE] E47 |
| AC-60 | Memory Boundary != a third storage technology or a layer owned by either memory context | The first-class boundary mediates contexts without belonging to either layer. | [B2]; [BR-10] |
| AC-61 | Explanatory graph != containment tree or execution sequence | Explanatory arrows, visual position and conceptual families do not define a stack or execution order. | [B2]; [B5] |
| AC-62 | Audience-relative depth != different meaning or architectural importance | Audiences change emphasis and order, not the concept being explained. | [AM]; [AI] |
| AC-63 | Chorais != one AI model or replacement for every participant | The platform coordinates contributions rather than collapsing them into one assistant. | [AM]; [AS] |

## Boundary Register coverage and classification

| Boundary entry | Catalogue coverage | Classification retained from the input |
|---|---|---|
| BR-01 | AC-18/19 | Source-Backed Distinction; Recurrence Unknown |
| BR-02 | AC-20/24 | Source-Backed Distinction; Recurrence Unknown |
| BR-03 | AC-21/25 | Source-Backed Distinction; Recurrence Unknown |
| BR-04 | AC-23 | Source-Backed Distinction; Recurrence Unknown |
| BR-05 | AC-13/17 | Known Clarification; Source-Backed Distinction; Recurrence Unknown |
| BR-06 | AC-15/16 | Known Clarification; Source-Backed Distinction; Recurrence Unknown |
| BR-07 | AC-26/29/30/31/32 | Known Clarification; Source-Backed Distinction; Recurrence Unknown |
| BR-08 | AC-27/33 | Known Clarification; Source-Backed Distinction; Recurrence Unknown |
| BR-09 | AC-34/35/36/40 | Source-Backed Distinction; Plausible Reader Risk; Recurrence Unknown |
| BR-10 | AC-37/38 | Source-Backed Distinction; Plausible Reader Risk; Recurrence Unknown |
| BR-11 | AC-41/42/43 | Source-Backed Distinction; Plausible Reader Risk; Recurrence Unknown |
| BR-12 | AC-06/07/08/09/10/12 | Known Clarification; Source-Backed Distinction; Plausible Reader Risk; Recurrence Unknown |

For BR-07 the known event is replay-scope drift, not a separately observed
literal Freeze=Replay belief. For BR-12 it is a clarification need, not proven
reader error. New groupings in this index do not receive a new observation
classification. See [LX-01](LX-01-foundations-lexicon-draft.md) for term entries,
[LX-03](LX-03-relationship-index-draft.md) for actual graph relationships and
[LX-05](LX-05-terminology-gap-report-draft.md) for remaining limits.

[N1]: ../../../../docs/foundations/foundations-narrative-draft.md#1-what-is-chorais
[N2]: ../../../../docs/foundations/foundations-narrative-draft.md#2-why-chorais-exists
[N3]: ../../../../docs/foundations/foundations-narrative-draft.md#3-organised-intelligence
[N4]: ../../../../docs/foundations/foundations-narrative-draft.md#4-governance-first
[N5]: ../../../../docs/foundations/foundations-narrative-draft.md#5-chord-runtime-and-cognition
[N6]: ../../../../docs/foundations/foundations-narrative-draft.md#6-registry-and-participation
[N7]: ../../../../docs/foundations/foundations-narrative-draft.md#7-memory-and-continuity
[N8]: ../../../../docs/foundations/foundations-narrative-draft.md#8-federation-and-authority
[N9]: ../../../../docs/foundations/foundations-narrative-draft.md#9-fugue-and-evolution
[B1]: ../../../../docs/foundations/foundation-concept-graph-draft.md#1-relationship-classes-and-direction
[B2]: ../../../../docs/foundations/foundation-concept-graph-draft.md#2-visual-hierarchy
[B5]: ../../../../docs/foundations/foundation-concept-graph-draft.md#5-relationship-explanations-and-anti-collapses
[B6]: ../../../../docs/foundations/foundation-concept-graph-draft.md#6-confidence-assessment-validation-and-uncertainties
[GC]: ../../../../docs/foundations/foundation-concept-graph-draft.md#3-concept-catalogue
[GE]: ../../../../docs/foundations/foundation-concept-graph-draft.md#4-edge-catalogue
[AM]: ../../../../docs/foundations/audience-translation-matrix-draft.md#1-translation-matrix
[AS]: ../../../../docs/foundations/audience-translation-matrix-draft.md#2-shared-example-should-an-organisation-adopt-a-new-ai-provider
[AI]: ../../../../docs/foundations/audience-translation-matrix-draft.md#3-invariants
[BR-01]: ../../../../docs/foundations/boundary-register-draft.md#br-01-registry--registryhub
[BR-02]: ../../../../docs/foundations/boundary-register-draft.md#br-02-discovery--selection
[BR-03]: ../../../../docs/foundations/boundary-register-draft.md#br-03-selection--resolution
[BR-04]: ../../../../docs/foundations/boundary-register-draft.md#br-04-registry-identity--authority
[BR-05]: ../../../../docs/foundations/boundary-register-draft.md#br-05-host-authority--engine-capability
[BR-06]: ../../../../docs/foundations/boundary-register-draft.md#br-06-boundary-translation--governance
[BR-07]: ../../../../docs/foundations/boundary-register-draft.md#br-07-freeze--replay
[BR-08]: ../../../../docs/foundations/boundary-register-draft.md#br-08-replay--restart
[BR-09]: ../../../../docs/foundations/boundary-register-draft.md#br-09-execution-memory--provider-memory
[BR-10]: ../../../../docs/foundations/boundary-register-draft.md#br-10-memory-boundary--storage-synchronisation
[BR-11]: ../../../../docs/foundations/boundary-register-draft.md#br-11-federation--multiple-machines
[BR-12]: ../../../../docs/foundations/boundary-register-draft.md#br-12-runtime-governance--architectural-governance--programme-governance
[DC]: ../../../../docs/foundations/boundary-register-draft.md#classification-and-evidence-rules
[DS]: ../../../../docs/foundations/boundary-register-draft.md#additional-platform-first-safeguards
[EF]: ../../../../docs/foundations/documentation-entry-framework-draft.md
[L2]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-2---execution
[L3]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-3---participation
[L4]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-4---boundaries
[L5]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-5---programme
