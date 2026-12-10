---
title: "C04 Runtime"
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

# C04 Runtime

**DRAFT / PRE-RC / PENDING REVIEW**

No publication approval. No authority approval. No implementation guarantee.

[Home](../index.md) · [Section](index.md) ·
[Master Index](../master-index.md) · [Learning Paths](../learning/index.md) ·
[Review Status](../publication/review-status.md) · [Evidence Companion](../evidence/companion.md)

## Definition

Runtime executes work rather than defining the whole Chorais platform.

**Purpose:** Explain performed activity separately from description and reasoning capability.

**Scope:** Execution, its action-governance constraint and the recorded explanatory examples of preparation and continuation.

**What It Is Not:** Not Chord, Cognition or Chorais as a whole; continuation is not automatically replay.

## Related Concepts

- [C37 EffectiveIR](effectiveir.md)
- [C28 Restart](restart.md)
- [C01 Chorais](chorais.md)
- [C11 Runtime Governance](runtime-governance.md)

### Recorded Relationships

These are the original directed edges, not reading prerequisites.

| Edge | Source | Relationship | Target | Scope | Support / Basis |
|---|---|---|---|---|---|
| [E45](../relationships/index.md#e45) | [C37 EffectiveIR](effectiveir.md) | Explains | [C04 Runtime](runtime.md) | EffectiveIR illustrates preparation for execution, not all runtime responsibilities | M; F01/F03 |
| [E33](../relationships/index.md#e33) | [C28 Restart](restart.md) | Explains | [C04 Runtime](runtime.md) | Restart explains operational continuation, not a replay subtype or recovery guarantee | H; R006 |
| [E03](../relationships/index.md#e03) | [C04 Runtime](runtime.md) | Explains | [C01 Chorais](chorais.md) | Runtime explains execution, not the whole platform | H; R003 |
| [E13](../relationships/index.md#e13) | [C11 Runtime Governance](runtime-governance.md) | Governs | [C04 Runtime](runtime.md) | Constrains permitted actions in runtime execution context | H; R008 |

## Key Distinctions

- [AC-01](../distinctions/anti-collapse-index.md#ac-01): Chorais != Chord, Runtime, Cognition, Registry, Memory, Federation or Fugue alone
- [AC-02](../distinctions/anti-collapse-index.md#ac-02): Chord != Runtime
- [AC-03](../distinctions/anti-collapse-index.md#ac-03): Runtime != Cognition
- [AC-06](../distinctions/anti-collapse-index.md#ac-06): Runtime Governance != Architectural Governance
- [AC-07](../distinctions/anti-collapse-index.md#ac-07): Runtime Governance != Programme Governance
- [AC-10](../distinctions/anti-collapse-index.md#ac-10): Programme acceptance != runtime permission
- [AC-12](../distinctions/anti-collapse-index.md#ac-12): Runtime permission != ADR amendment or programme-policy amendment
- [AC-45](../distinctions/anti-collapse-index.md#ac-45): Fugue != runtime authority/governance
- [AC-50](../distinctions/anti-collapse-index.md#ac-50): Reading prerequisite != runtime dependency or authority grant

The selected contrasts are editorial exact-name lookup aids, not additional
semantic edges or empirical evidence of misunderstanding. See the
[complete index](../distinctions/anti-collapse-index.md) for all 63 constraints.

## Context For This Explanation

- [C01 Chorais](chorais.md)

Establish purpose before performed-work detail: LX-01 C04; LX-04 L2

Context is a reading aid, not runtime order or authority. Detailed C06 teaching
may supply C03/C04 role awareness inline rather than require completed pages.
In particular,
C22 -> C21 applies only to stage comparison, C23 -> C22 to that stage model,
and Freeze is context for selection-equivalence replay, not all replay.

## Relevant Evidence

[Narrative 5](../foundations/handbook.md#5-chord-runtime-and-cognition), [6](../foundations/handbook.md#6-registry-and-participation); [Graph C04](../reference/concept-graph.md#3-concept-catalogue), E03/E13/E33/E45; [BR-08](../reference/boundary-register.md#br-08-replay--restart); [administrator/developer routes](../learning/audience-matrix.md#1-translation-matrix); [Level 2](../reference/entry-framework.md#level-2---execution). Basis: R003; F04.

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
