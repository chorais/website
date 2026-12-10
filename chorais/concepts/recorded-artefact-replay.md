---
title: "Recorded-Artefact Replay"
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

# Recorded-Artefact Replay

**DRAFT / PRE-RC / PENDING REVIEW**

No publication approval. No authority approval. No implementation guarantee.

[Home](../index.md) · [Section](index.md) ·
[Master Index](../master-index.md) · [Learning Paths](../learning/index.md) ·
[Review Status](../publication/review-status.md) · [Evidence Companion](../evidence/companion.md)

## Definition

Recorded-Artefact Replay validates recorded exchanges without re-delegating capability.

**Purpose:** Examine recorded evidence rather than invoke the capability again.

**Scope:** Recorded-artefact validation, distinct from selection-equivalence checking.

**What It Is Not:** Not fresh execution, repeated side effects, Selection-Equivalence Replay or Restart.

## Related Concepts

- [Replay](replay.md)

### Recorded Relationships

These are the original directed edges, not reading prerequisites.

| Edge | Source | Relationship | Target | Scope | Support / Basis |
|---|---|---|---|---|---|
| [E32](../relationships/index.md#e32) | [Replay](replay.md) | Contains | [Recorded-Artefact Replay](recorded-artefact-replay.md) | The grouping also includes recorded-artefact validation, a distinct scope | H; R006 |

## Key Distinctions

- [AC-29](../distinctions/anti-collapse-index.md#ac-29): Selection-Equivalence Replay != Recorded-Artefact Replay
- [AC-31](../distinctions/anti-collapse-index.md#ac-31): Recorded-Artefact Replay != capability re-delegation

The selected contrasts are editorial exact-name lookup aids, not additional
semantic edges or empirical evidence of misunderstanding. See the
[complete index](../distinctions/anti-collapse-index.md) for all 63 constraints.

## Context For This Explanation

- [Replay](replay.md)
- [Engine Boundaries](engine-boundaries.md)

Replay separates replay scopes; Engine Boundaries explains the delegated exchange that is not re-delegated: LX-01 Recorded-Artefact Replay; LX-03 E32; AC-31

Context is a reading aid, not runtime order or authority. Detailed Registry teaching
may supply Chord/Runtime role awareness inline rather than require completed pages.
In particular,
Resolution -> Selection applies only to stage comparison, Admission -> Resolution to that stage model,
and Freeze is context for selection-equivalence replay, not all replay.

## Relevant Evidence

[Narrative 6](../foundations/handbook.md#6-registry-and-participation); [Concept graph](../reference/concept-graph.md#3-concept-catalogue), E32; [BR-07](../reference/boundary-register.md#br-07-freeze--replay), [BR-08](../reference/boundary-register.md#br-08-replay--restart); [invariant 6](../learning/audience-matrix.md#3-invariants); [Level 4](../reference/entry-framework.md#level-4---boundaries); [R006](../evidence/sources.md#source-82), F06.

## Current Status

Draft concept explanation; no implementation guarantee. No new concept-specific review disposition is inferred. Consult the complete findings for shared and concept-specific limits.
The [review companion](../publication/review-status.md) preserves current and
historical findings; [reservations](../evidence/reservations.md) remain explicit.

## Return To A Reading Path

- [Administrator](../learning/administrator.md)
- [Developer](../learning/developer.md)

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
