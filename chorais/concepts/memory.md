---
title: "C07 Memory"
generated: 2026-12-01
generated_at: 2026-12-01
generator: CHORAIS-WEBSITE-GENERATION-01
generator_revision: sha256:019dbc053784d0eb7532e393d386237d6a1a25c14f7e708172979945d0b0a02d
source_revision: sha256:c91af2a5a2a44262de5bf9cccb706f209eabf88052e81eab8870fe846b840d21
graph_revision: sha256:eef504d6fd96ad4f0c603973dd340072727b41491126b3e7d703c457da13a6cb
category: "Concept"
audience: ["Foundations readers"]
generated_from: ["website/chorais/generated/foundations-lexicon/LX-01-foundations-lexicon-draft.md","website/chorais/generated/foundations-lexicon/LX-02-anti-collapse-index-draft.md","website/chorais/generated/foundations-lexicon/LX-03-relationship-index-draft.md","design-concerns/generated/chorais-concept-dependency-matrix-01/DM-03-learning-dependencies-draft.md","design-concerns/generated/chorais-website-information-architecture-01/IA-04-reader-journeys-draft.md","design-concerns/generated/chorais-knowledge-graph-validation-01/KG-09-findings-register-draft.md"]
status: Draft
publication_stage: PRE-RC
publication_status: PENDING REVIEW
---

# C07 Memory

**DRAFT / PRE-RC / PENDING REVIEW**

No publication approval. No authority approval. No implementation guarantee.

[Home](../index.md) · [Section](index.md) ·
[Master Index](../master-index.md) · [Learning Paths](../learning/index.md) ·
[Review Status](../publication/review-status.md) · [Evidence Companion](../evidence/companion.md)

## Definition

Memory is one concept expressed through private execution state, cross-execution sharing and mediated movement between contexts.

**Purpose:** Explain scoped working understanding and continuity without making every observation shared knowledge.

**Scope:** Two layers and a first-class boundary; detailed access, retention and promotion policies remain unspecified here.

**What It Is Not:** Not a generic persistence label or three interchangeable storage technologies.

## Related Concepts

- [C29 Execution Memory](execution-memory.md)
- [C30 Provider Memory](provider-memory.md)
- [C01 Chorais](chorais.md)
- [C31 Memory Boundary](memory-boundary.md)

### Recorded Relationships

These are the original directed edges, not reading prerequisites.

| Edge | Source | Relationship | Target | Scope | Support / Basis |
|---|---|---|---|---|---|
| [E34](../relationships/index.md#e34) | [C07 Memory](memory.md) | Contains | [C29 Execution Memory](execution-memory.md) | One memory concept includes the execution-private layer | H; R007/F11 |
| [E35](../relationships/index.md#e35) | [C07 Memory](memory.md) | Contains | [C30 Provider Memory](provider-memory.md) | It also includes the context-free sharing layer | H; R007/F11 |
| [E06](../relationships/index.md#e06) | [C07 Memory](memory.md) | Explains | [C01 Chorais](chorais.md) | Memory explains scoped working state and continuity | H; R007 |
| [E36](../relationships/index.md#e36) | [C31 Memory Boundary](memory-boundary.md) | Participates In | [C07 Memory](memory.md) | The first-class boundary mediates movement; neither layer owns it | H; R007/F11 |

## Key Distinctions

- [AC-01](../distinctions/anti-collapse-index.md#ac-01): Chorais != Chord, Runtime, Cognition, Registry, Memory, Federation or Fugue alone
- [AC-34](../distinctions/anti-collapse-index.md#ac-34): Execution Memory != Provider Memory
- [AC-35](../distinctions/anti-collapse-index.md#ac-35): Execution Memory != merely a temporary cache
- [AC-36](../distinctions/anti-collapse-index.md#ac-36): Provider Memory != merely a database, universal visibility or automatic truth
- [AC-37](../distinctions/anti-collapse-index.md#ac-37): Memory Boundary != Storage Synchronisation
- [AC-38](../distinctions/anti-collapse-index.md#ac-38): Memory Boundary != Engine Boundary
- [AC-51](../distinctions/anti-collapse-index.md#ac-51): Level 4 placement != a scaling threshold for Memory
- [AC-60](../distinctions/anti-collapse-index.md#ac-60): Memory Boundary != a third storage technology or a layer owned by either memory context

The selected contrasts are editorial exact-name lookup aids, not additional
semantic edges or empirical evidence of misunderstanding. See the
[complete index](../distinctions/anti-collapse-index.md) for all 63 constraints.

## Context For This Explanation

- [C04 Runtime](runtime.md)

Execution context makes the later memory-context contrast intelligible: LX-01 C07/C29; LX-04 L4

Context is a reading aid, not runtime order or authority. Detailed C06 teaching
may supply C03/C04 role awareness inline rather than require completed pages.
In particular,
C22 -> C21 applies only to stage comparison, C23 -> C22 to that stage model,
and Freeze is context for selection-equivalence replay, not all replay.

## Relevant Evidence

[Narrative 7](../foundations/handbook.md#7-memory-and-continuity); [Graph C07](../reference/concept-graph.md#3-concept-catalogue), E06/E34-E36; [BR-09](../reference/boundary-register.md#br-09-execution-memory--provider-memory), [BR-10](../reference/boundary-register.md#br-10-memory-boundary--storage-synchronisation); [matrix](../learning/audience-matrix.md#1-translation-matrix); [Level 4](../reference/entry-framework.md#level-4---boundaries). Basis: R007; F11.

## Current Status

Draft concept explanation; no implementation guarantee. No new concept-specific review disposition is inferred. Consult the complete findings for shared and concept-specific limits.
The [review companion](../publication/review-status.md) preserves current and
historical findings; [reservations](../evidence/reservations.md) remain explicit.

## Return To A Reading Path

- [End User](../learning/end-user.md)
- [Administrator](../learning/administrator.md)
- [Developer](../learning/developer.md)
- [AI Engineer](../learning/ai-engineer.md)
- [Architect](../learning/architect.md)
- [Technical Enthusiast](../learning/technical-enthusiast.md)

Reading routes are optional. Browser Back also returns to your previous context.

## Sources And Review Context

Original source links below require the repository; the HTML export uses explicit
availability notices, not an assumed public mirror.

- [website/chorais/generated/foundations-lexicon/LX-01-foundations-lexicon-draft.md](../../../chorais/website/chorais/generated/foundations-lexicon/LX-01-foundations-lexicon-draft.md)
- [website/chorais/generated/foundations-lexicon/LX-02-anti-collapse-index-draft.md](../../../chorais/website/chorais/generated/foundations-lexicon/LX-02-anti-collapse-index-draft.md)
- [website/chorais/generated/foundations-lexicon/LX-03-relationship-index-draft.md](../../../chorais/website/chorais/generated/foundations-lexicon/LX-03-relationship-index-draft.md)
- [design-concerns/generated/chorais-concept-dependency-matrix-01/DM-03-learning-dependencies-draft.md](../../../chorais/design-concerns/generated/chorais-concept-dependency-matrix-01/DM-03-learning-dependencies-draft.md)
- [design-concerns/generated/chorais-website-information-architecture-01/IA-04-reader-journeys-draft.md](../../../chorais/design-concerns/generated/chorais-website-information-architecture-01/IA-04-reader-journeys-draft.md)
- [design-concerns/generated/chorais-knowledge-graph-validation-01/KG-09-findings-register-draft.md](../../../chorais/design-concerns/generated/chorais-knowledge-graph-validation-01/KG-09-findings-register-draft.md)

[Review findings and current status](../publication/review-status.md) ·
[Reservations](../evidence/reservations.md) ·
[Evidence availability](../evidence/companion.md) ·
[Related concept lookup](index.md) ·
[Return to reading paths](../learning/index.md) ·
[Master Index](../master-index.md)
