---
title: "Boundary Register"
generated: 2026-12-01
generated_at: 2026-12-01
generator: CHORAIS-WEBSITE-GENERATION-01
generator_revision: sha256:019dbc053784d0eb7532e393d386237d6a1a25c14f7e708172979945d0b0a02d
source_revision: sha256:c91af2a5a2a44262de5bf9cccb706f209eabf88052e81eab8870fe846b840d21
graph_revision: sha256:eef504d6fd96ad4f0c603973dd340072727b41491126b3e7d703c457da13a6cb
category: "Reference"
audience: ["Foundations readers"]
generated_from: ["docs/foundations/boundary-register-draft.md"]
status: Draft
publication_stage: PRE-RC
publication_status: PENDING REVIEW
---

# Boundary Register

**DRAFT / PRE-RC / PENDING REVIEW**

No publication approval. No authority approval. No implementation guarantee.

[Home](../index.md) · [Section](index.md) ·
[Master Index](../master-index.md) · [Learning Paths](../learning/index.md) ·
[Review Status](../publication/review-status.md) · [Evidence Companion](../evidence/companion.md)

All twelve entries retain their evidence classification and Recurrence Unknown.

**Status:** Draft - pending review  
**Commission:** CHORAIS-FOUNDATIONS-01, Deliverable D  
**Purpose:** Anti-collapse register, not a history of recurring reader mistakes

Chorais is introduced as a governance-first platform for coordinating
intelligence, execution and participation. Its explanatory components do not
replace the platform or absorb one another's responsibilities.

## Classification and evidence rules

Entries can have more than one classification:

- **Known Clarification:** a specific ambiguity or clarification need is
  documented in this interview; this does not establish recurrence.
- **Source-Backed Distinction:** the recorded concepts are explicitly separated;
  that fact does not prove that readers confuse them.
- **Plausible Reader Risk:** an explanatory shortcut could hide the distinction;
  this is a preventive concern, not observed audience research.
- **Recurrence Unknown:** no repeated misunderstanding is established.

**Recurrence Unknown applies to every entry.** No entry is classified as a
recurring misunderstanding. The interview's O/K/P/S/U vocabulary is translated
into the requested labels without upgrading its evidence. In particular, a
known clarification need is not necessarily a known erroneous belief.

R identifiers below resolve through the
[interview register](../evidence/sources.md#source-75);
F identifiers retain the primary-source paths, locators and original statuses
recorded there.

## BR-01 Registry ≠ RegistryHub

**Distinction:** Registry is the governed logical concept; RegistryHub is an
implementation/consultation mechanism, not its complete meaning.

**Rationale:** An implementation can illustrate a concept without determining
the boundaries of that concept. Registry is not reduced to an API, store or
discovery service.

**Source summary:** R005 separates the architectural concept from the hub;
F17 distinguishes the governed Registry surface and RegistryHub's
resolution-substrate role. Its recorded Submitted header is not upgraded here.

**Misunderstanding evidence classification:** Source-Backed Distinction;
Recurrence Unknown. R010 supplies no evidence of repeated reader confusion.

**Documentation implications:** Introduce the participation concern before the
implementation example. Label RegistryHub diagrams and references as an
implementation view rather than a definition of Registry.

## BR-02 Discovery ≠ Selection

**Distinction:** Discovery contributes candidate visibility. Selection chooses
among candidates under the relevant policy.

**Rationale:** Knowing what is available does not itself choose what should be
used. A candidate list is not a selection outcome or an authority grant.

**Source summary:** R005 separates finding from choosing; F07 records the
vocabulary and F08 NR-2 has Selection consume Candidate Sets.

**Misunderstanding evidence classification:** Source-Backed Distinction;
Recurrence Unknown. The explicit distinction is not evidence of reader error.

**Documentation implications:** Give candidate inputs and chosen outcomes
different labels. Do not describe visibility as selection or imply that more
visible candidates automatically improve a decision.

## BR-03 Selection ≠ Resolution

**Distinction:** Selection chooses a candidate. Resolution makes a reference
usable under its governing authority/regime, with validation or explicit failure.

**Rationale:** Choosing an identity is not the same as obtaining a committed,
usable result. Process-sense and stage-sense resolution also need scope.

**Source summary:** R005 supplies the explanation; F08 NR-3 records Resolution
consuming Selection outcomes in the stage model. F09 retains vocabulary layering,
authority consultation and loud, typed failure.

**Misunderstanding evidence classification:** Source-Backed Distinction;
Recurrence Unknown.

**Documentation implications:** State the model when showing Selection ->
Resolution -> Admission. Do not turn that contextual ordering into a universal
pipeline or omit the possibility of resolution failure.

## BR-04 Registry Identity ≠ Authority

**Distinction:** Registry Identity supports stable reference and comparison; it
does not confer permission, trust or authority.

**Rationale:** Being identifiable is necessary for many interactions but is not
approval to participate in every context.

**Source summary:** R005 explicitly distinguishes what an item is from whether
to trust or use it; F10 records identity as location-independent,
version-bearing and not an authority grant.

**Misunderstanding evidence classification:** Source-Backed Distinction;
Recurrence Unknown. The subject reports no established confusion history.

**Documentation implications:** Keep identity, provenance, admission and trust
separate in examples. Never make an identifier's existence the reason a request
is authorised.

## BR-05 Host Authority ≠ Engine Capability

**Distinction:** Host owns authority. Engine owns capability and performs a
permitted request within Host-owned authority.

**Rationale:** Reasoning or execution ability does not make an engine the owner
of identity, governance, policy or orchestration.

**Source summary:** R003's loose "receives authority" wording is explicitly
refined by R004: capability work is delegated; authority ownership remains with
Host. F06 records the ownership separation.

**Misunderstanding evidence classification:** Known Clarification;
Source-Backed Distinction; Recurrence Unknown. This is one documented correction,
not evidence of an audience-wide pattern.

**Documentation implications:** Say "performs the permitted request", not
"becomes the authority". Illustrations must keep Host authority before, during
and after delegated work.

## BR-06 Boundary Translation ≠ Governance

**Distinction:** Boundary owns translation and boundary-local validation; Host
owns policy and admissibility decisions.

**Rationale:** Rejecting a malformed crossing is different from owning the policy
that decides whether an activity is permitted.

**Source summary:** R004 revises R003's boundary-as-admissibility-layer and
Boundary-as-conductor mapping. F06 states that Boundary does not own execution,
orchestration or governance.

**Misunderstanding evidence classification:** Known Clarification;
Source-Backed Distinction; Recurrence Unknown.

**Documentation implications:** Preserve the distinction between contract
validation and authorisation. If a musical analogy is used, do not place the
conductor's decision authority in the Boundary.

## BR-07 Freeze ≠ Replay

**Distinction:** Freeze records a choice. Selection-equivalence replay re-derives
from recorded inputs and compares with the frozen outcome. Recorded-artefact
replay validates recorded evidence without re-delegation.

**Rationale:** Recording the selected answer, comparing its derivation and
validating recorded exchanges are different operations.

**Source summary:** R006 explicitly refines R005's inconsistent replay passages.
F07 distinguishes freeze and selection replay; F06 supplies the recorded-
artefact/no-redelegation scope. F08 retains the vocabulary and recorded inputs.

**Misunderstanding evidence classification:** Known Clarification;
Source-Backed Distinction; Recurrence Unknown. The known event is replay-scope
drift, not proof of a separate literal assertion that Freeze equals Replay.

**Documentation implications:** Name the replay scope. Do not equate replay with
fresh live discovery, a new operational selection or repeated side effects.

## BR-08 Replay ≠ Restart

**Distinction:** Replay concerns the stated validation/equivalence scope. Restart
concerns operational continuation from known execution state.

**Rationale:** Checking evidence does not itself resume a workflow. Continuing
work does not automatically reset discovery, selection or resolution.

**Source summary:** R006 separates selection-equivalence replay, recorded-
artefact validation and restart. F07 explicitly distinguishes selection replay
from side-effect execution and recovery.

**Misunderstanding evidence classification:** Known Clarification;
Source-Backed Distinction; Recurrence Unknown.

**Documentation implications:** Use different examples and verbs for compare,
validate and continue. A hypothetical paused-step example is not certification
of arbitrary recovery support.

## BR-09 Execution Memory ≠ Provider Memory

**Distinction:** Execution Memory is execution-private working state. Provider
Memory is the context-free, sanctioned cross-execution sharing surface.

**Rationale:** Scope and sharing are not merely a temporary/permanent storage
split. Working hypotheses do not automatically become shared knowledge.

**Source summary:** R007 explains private work and continuity; F11 establishes
two layers of one memory concept, prohibits direct cross-execution access to
Execution Memory and permits governed persistence through Provider Memory.

**Misunderstanding evidence classification:** Source-Backed Distinction;
Plausible Reader Risk; Recurrence Unknown. R010 classifies the storage shortcut
as a temptation, not an observed repeated misconception.

**Documentation implications:** State privacy and context boundaries before
backend technology. Do not imply immediate deletion, universal sharing,
execution-aware providers or automatic trust in promoted artefacts.

## BR-10 Memory Boundary ≠ Storage Synchronisation

**Distinction:** Memory Boundary mediates promotion, persistence, restoration,
attribution and identity carriage/translation between contexts.

**Rationale:** Transporting bytes does not fully explain how attributed
information becomes meaningful in another execution context.

**Source summary:** R007 explains controlled movement and contextualisation;
F11 makes the boundary first-class and owned by neither memory layer.
The analogy does not import Engine Boundary responsibilities wholesale.

**Misunderstanding evidence classification:** Source-Backed Distinction;
Plausible Reader Risk; Recurrence Unknown. No recurring synchronisation
misunderstanding is established.

**Documentation implications:** Explain what crosses, what remains private and
what provenance/identity accompanies the crossing. Do not invent a new boundary
owner or unspecified retention/promotion policies.

## BR-11 Federation ≠ Multiple Machines

**Distinction:** Federation concerns interaction across independent authority
boundaries, not machine count, topology, storage layout or deployment shape.

**Rationale:** Distribution within one authority domain does not establish
federation. Cooperation does not automatically transfer authority, ownership
or trust.

**Source summary:** R003/R004 explain independent domains; F12 makes authority-
boundary crossing the determining condition rather than transport or topology.

**Misunderstanding evidence classification:** Source-Backed Distinction;
Plausible Reader Risk; Recurrence Unknown.

**Documentation implications:** Identify the authority boundary in an example.
Do not label a remote call or a multi-machine diagram federated solely because
of its physical arrangement.

## BR-12 Runtime Governance ≠ Architectural Governance ≠ Programme Governance

**Distinction:** Runtime Governance governs actions; Architectural Governance
governs structure; Programme Governance governs evolution.

**Rationale:** A decision in one scope does not automatically establish authority
in another. Acceptance, conformance and execution permission are different claims.

**Source summary:** R008 brings the scopes together, building on R004's Host
authority and R001's Fugue explanation. F06/F13 concern architecture and
execution controls; F14/F15 preserve programme evidence and state distinctions.

**Misunderstanding evidence classification:** Known Clarification;
Source-Backed Distinction; Plausible Reader Risk; Recurrence Unknown.
The known instance is a clarification need, not an independently observed
mistaken belief.

**Documentation implications:** Qualify every use of governance by its object.
Do not present a review conclusion as ratification, an ADR as runtime permission
or runtime permission as a programme-policy amendment.

## Additional platform-first safeguards

The twelve required entries are not an exhaustive inventory. R010 also records
Chorais-as-Runtime, Chorais-as-Chord and Fugue-as-runtime-governance as
source distinctions and/or plausible risks, with recurrence Unknown.

Use the [narrative](../foundations/handbook.md) to preserve platform identity,
the [typed graph](concept-graph.md) to distinguish relationships,
the [audience matrix](../learning/audience-matrix.md) to vary explanation
without changing meaning, and the
[entry framework](entry-framework.md) to keep reading order
separate from architectural dependence.

## Unresolved uncertainties

No evidence here establishes recurring audience misunderstandings. Whether the
proposed wording prevents confusion remains untested. Current implementation
conformance, operational restart support, detailed memory policy and practical
cross-domain interoperability also remain outside this explanatory synthesis.
See the [shared uncertainty register](../foundations/handbook.md#unresolved-uncertainties).

## Sources And Review Context

Original source links below require the repository; the HTML export uses explicit
availability notices, not an assumed public mirror.

- [docs/foundations/boundary-register-draft.md](../../../chorais/docs/foundations/boundary-register-draft.md)

[Review findings and current status](../publication/review-status.md) ·
[Reservations](../evidence/reservations.md) ·
[Evidence availability](../evidence/companion.md) ·
[Related concept lookup](../concepts/index.md) ·
[Return to reading paths](../learning/index.md) ·
[Master Index](../master-index.md)
