---
title: "Documentation Entry Framework"
generated: 2026-12-01
generated_at: 2026-12-01
generator: CHORAIS-WEBSITE-GENERATION-01
generator_revision: sha256:019dbc053784d0eb7532e393d386237d6a1a25c14f7e708172979945d0b0a02d
source_revision: sha256:c91af2a5a2a44262de5bf9cccb706f209eabf88052e81eab8870fe846b840d21
graph_revision: sha256:eef504d6fd96ad4f0c603973dd340072727b41491126b3e7d703c457da13a6cb
category: "Reference"
audience: ["Foundations readers"]
generated_from: ["docs/foundations/documentation-entry-framework-draft.md"]
status: Draft
publication_stage: PRE-RC
publication_status: PENDING REVIEW
---

# Documentation Entry Framework

**DRAFT / PRE-RC / PENDING REVIEW**

No publication approval. No authority approval. No implementation guarantee.

[Home](../index.md) · [Section](index.md) ·
[Master Index](../master-index.md) · [Learning Paths](../learning/index.md) ·
[Review Status](../publication/review-status.md) · [Evidence Companion](../evidence/companion.md)

Current amended source. AM-01 is satisfied for wording only; this ladder is pedagogical, not an enforcement mechanism.

**Status:** Draft - pending review  
**Commission:** CHORAIS-FOUNDATIONS-01, Deliverable E  
**Basis:** Agreed foundations hierarchy, documentation ladder and audience work

The default entrance introduces Chorais as a governance-first platform for
coordinating intelligence, execution and participation. It begins with purpose,
not a list of technologies.

This synthesis uses the commissioned level names: Foundations, Execution,
Participation, Boundaries and Programme. These organise the interview's earlier
why/works/coordinates/scales/evolves ladder without redefining concepts.
In particular, Boundaries is not a claim that memory matters only at scale.

Prerequisites below are reading prerequisites, not runtime dependencies,
authority grants or a compulsory route for every audience.

## Level 1 - Foundations

**Purpose:** Answer what Chorais is and why coordination matters before
introducing implementation detail.

**Concepts:** Chorais as a platform; intelligence organised through governed
participation; intrinsic governance. Introduce the existence of the three
governance scopes without requiring their mechanics.

**Audience suitability:** All eight audiences. Executives and end users can
start here without language, registry or runtime knowledge.

**Prerequisites:** None. A reader need not know Chord, Runtime, Cognition,
Registry, Federation or Fugue to grasp the foundation.

**Rationale:** Architectural importance and first-contact usefulness differ.
The interview explicitly replaces a five-component minimum with a three-part
purpose-first explanation. Components become easier to understand once they
answer an already meaningful question.

**Suggested entry:** [Foundations narrative](../foundations/handbook.md),
sections 1-4. Keep the provider-adoption question illustrative, not a promise
of improved outcomes.

## Level 2 - Execution

**Purpose:** Explain how described collaboration, performed work and reasoning
capability cooperate without collapsing them into one thing.

**Concepts:** Chord, Runtime, Cognition; participants and personas.
Scena and EffectiveIR are later technical details within this level, not
requirements for its first explanation.

**Audience suitability:** Developers, AI engineers, administrators and technical
enthusiasts; selected explanations for end users and architects.

**Prerequisites:** The purpose-level foundation. Runtime internals and compiler
representations are not prerequisites for understanding that description,
execution and reasoning have different roles.

**Rationale:** Chord, Runtime and Cognition explain how the foundation is
realised, not why it exists. Their cooperation is not a containment stack.
Introduce the Host/Boundary/Engine ownership rule briefly whenever delegated
work appears; its detailed treatment belongs at Level 4.

**Suggested entry:** Narrative section 5 and the execution-related concepts in
the [concept graph](concept-graph.md). Later developer material
can distinguish the documented language pipeline from the CLI adapter view;
do not merge them into an invented ordering.

## Level 3 - Participation

**Purpose:** Explain how entries, participants and capabilities become
identifiable, discoverable, selected and usable.

**Concepts:** Registry, RegistryHub, Registry Identity, Discovery, Candidate Sets,
Selection, Resolution and Admission. Introduce Freeze here as recording a
choice, and point to Level 4 for the full Freeze/Replay/Restart distinction.

**Audience suitability:** Developers, administrators, architects and AI
engineers; conceptual treatments for executives and enthusiasts.

**Prerequisites:** Platform purpose and a basic distinction between described
work and executed capability. Readers should understand that identity and
availability are not authority.

**Rationale:** Related participation questions are not interchangeable
operations. Selection consuming candidates, Resolution consuming Selection
outcomes and Admission following Resolution are scoped stage relationships,
not a universal ordering of every registry activity.

**Suggested entry:** Narrative section 6 and
[BR-01 through BR-04](boundary-register.md#br-01-registry--registryhub).
The dependency edges in the concept graph identify the scope of each ordering,
not the order in which every audience must read.

## Level 4 - Boundaries

**Purpose:** Make responsibility, memory, evidence and cross-domain distinctions
explicit once readers can recognise the activity being constrained.

**Concepts:** Host authority, Boundary translation, Engine capability, envelopes;
Execution Memory, Provider Memory and Memory Boundary; authority domains and
Federation; Freeze, selection-equivalence replay, recorded-artefact replay and
Restart. Revisit Runtime and Architectural Governance in their distinct scopes.

**Audience suitability:** Architects, administrators, developers and AI engineers.
Managers and executives may use a less technical route through authority and
accountability. End users need only the boundary explanations relevant to
their questions.

**Prerequisites:** A basic purpose-level orientation plus the relevant earlier
concept. Comparing Freeze with selection replay requires knowing what a
selection records; a federation explanation requires knowing what an authority
domain means. Completing every page in Levels 2-3 is not compulsory.

**Rationale:** This level explains conceptual distinctions so readers do not
conflate capability with authority, private working material with automatically
shared knowledge, validation with re-execution, or distribution with federation.
These explanations do not assert implementation enforcement. Federation requires
interaction crossing an authority boundary between independent domains. Memory
remains relevant to ordinary execution; its placement is pedagogical, not a
scaling threshold.

**Suggested entry:** Narrative sections 5, 7 and 8, the concept graph's scoped
edge catalogue, and BR-05 through BR-12 in the
[boundary register](boundary-register.md). A boundary explanation must
not invent a new owner or conflate Memory Boundary with Engine Boundary.

## Level 5 - Programme

**Purpose:** Explain how the estate evolves and how decisions, objections,
reviews, evidence and reconciliations remain understandable over time.

**Concepts:** Fugue, Programme Governance, Programme Records, Working State;
the distinction between review evidence and an authority act; historical
context and the limits of corroborated chronology.

**Audience suitability:** Managers, architects, contributors and governance-
focused readers, with selected material for executives and technical enthusiasts.
It is not a prerequisite for every platform user.

**Prerequisites:** The foundation and awareness that runtime, architectural
and programme governance govern different objects. Detailed engine integration
or registry internals are unnecessary for understanding the methodology's role.

**Rationale:** Explaining how Chorais evolves is different from explaining
how it executes. Fugue supports governed evolution without owning runtime
authority. Programme acceptance does not prove implementation conformance or
authorise an individual execution.

**Suggested entry:** Narrative sections 4 and 9 and BR-12.
Programme Records and Working State retain their different recorded roles;
neither is reduced to a generic folder of documentation.

## Cross-level consistency and unresolved uncertainties

All levels preserve platform identity and intrinsic governance. Audience
entrances can differ, but the
[audience matrix's invariants](../learning/audience-matrix.md#3-invariants)
still apply. An architect can start early with boundaries; a manager can reach
programme evolution before compiler detail.

Unresolved: whether these routes improve comprehension; exact technical depth
needed by real readers; current implementation and recovery coverage; and
measured adoption or organisational outcomes. Historical and recurrence claims
remain as recorded in the
[shared uncertainty register](../foundations/handbook.md#unresolved-uncertainties).

Evidence:
[R002 - purpose-first minimum and ladder](../evidence/sources.md#source-77),
[R009 - audience routes](../evidence/sources.md#source-84),
and [R010 - evidence classification](../evidence/sources.md#source-85).
This framework creates no conformance requirement or new platform concept.

## Recommended reader journeys

### Executive Journey

**Question:** Why organise intelligence rather than rely only on a capable model?

Read Level 1, then selected Level 3 material on understandable participation.
Use Level 4 to distinguish identity, authority, accountability and federation;
visit Level 5 when programme decision lineage matters. Defer compiler,
integration and registry internals.

**Intended outcome:** Explain the organisational purpose and the evidence still
needed for business value or trust, without claiming ROI or adoption success.

### Technical Journey

**Question:** How do I describe work and follow its governed execution?

Read Level 1 -> Level 2 -> Level 3 -> the relevant Level 4 boundaries.
Visit Level 5 for contribution and programme context. Use the same
provider-adoption scenario to connect description, candidate selection,
resolution, capability work and recorded evidence.

**Intended outcome:** Explain technical collaboration while preserving Host
authority, scope-qualified replay and explicit memory sharing. This is not
an installation guide or evidence that the whole scenario runs today.

### Architecture Journey

**Question:** How are responsibilities and authority domains separated?

Read Level 1 and the Level 2 role overview, then Level 4's responsibility
model. Return to Level 3 for the distinct registry-family stages and consult
Level 5 for architectural rationale and programme history.

**Intended outcome:** Distinguish design rules, runtime permission and programme
decisions, without mistaking a reading hierarchy for a deployment architecture.

### Governance Journey

**Question:** Who decides what, under which authority and within which scope?

Start at Level 1's three governance scopes. Follow Level 4 for runtime and
architectural responsibility, then Level 5 for evidence and programme evolution.
Use the concrete activity in Levels 2-3 to compare permission, resolution and
recorded decisions rather than treating approval as one universal act.

**Intended outcome:** Preserve the separation between governed actions,
governed structure and governed evolution. Fugue remains a methodology;
reviews, acceptance, conformance and runtime authorisation remain distinct.

## Sources And Review Context

Original source links below require the repository; the HTML export uses explicit
availability notices, not an assumed public mirror.

- [docs/foundations/documentation-entry-framework-draft.md](../../../chorais/docs/foundations/documentation-entry-framework-draft.md)

[Review findings and current status](../publication/review-status.md) ·
[Reservations](../evidence/reservations.md) ·
[Evidence availability](../evidence/companion.md) ·
[Related concept lookup](../concepts/index.md) ·
[Return to reading paths](../learning/index.md) ·
[Master Index](../master-index.md)
