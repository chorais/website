---
title: "Foundations Handbook"
generated: 2026-12-01
generated_at: 2026-12-01
generator: CHORAIS-WEBSITE-GENERATION-01
generator_revision: sha256:019dbc053784d0eb7532e393d386237d6a1a25c14f7e708172979945d0b0a02d
source_revision: sha256:c91af2a5a2a44262de5bf9cccb706f209eabf88052e81eab8870fe846b840d21
graph_revision: sha256:eef504d6fd96ad4f0c603973dd340072727b41491126b3e7d703c457da13a6cb
category: "Foundations"
audience: ["Foundations readers"]
generated_from: ["docs/foundations/foundations-narrative-draft.md"]
status: Draft
publication_stage: PRE-RC
publication_status: PENDING REVIEW
---

# Foundations Handbook

**DRAFT / PRE-RC / PENDING REVIEW**

No publication approval. No authority approval. No implementation guarantee.

[Home](../index.md) · [Section](index.md) ·
[Master Index](../master-index.md) · [Learning Paths](../learning/index.md) ·
[Review Status](../publication/review-status.md) · [Evidence Companion](../evidence/companion.md)

**Status:** Draft - pending review  
**Commission:** CHORAIS-FOUNDATIONS-01, Deliverable A  
**Audience:** All eight foundation audiences  
**Basis:** Completed foundations interview and its explicit clarifications

This handbook explains the platform described by the interview. It does not
ratify definitions, change architectural responsibilities or certify present
implementation. Examples are illustrative, not reports of executed workflows.

## 1. What Is Chorais?

Chorais is a governance-first platform for coordinating intelligence, execution
and participation across people, AI systems, tools, services and knowledge
sources.

The platform comes first. Chord, Runtime, Cognition, Registry, Memory,
Federation and Fugue help explain different aspects of Chorais, but none
individually explains the whole. Introducing only Chord makes the project look
like a language. Introducing only Runtime makes it look like an execution
engine. Introducing only Cognition hides the wider questions of participation,
authority and continuity. These are risks in explanation, not claims about
measured reader behaviour.

The smallest useful introduction therefore begins with three ideas. Chorais
is a platform. Intelligence is organised through governed participation.
Governance is intrinsic to that participation. A reader can understand these
ideas before learning a language construct, a registry interface or an
execution representation.

This ordering does not diminish the components. It gives them a purpose.
Once the reader understands why coordination matters, Chord, Runtime and
Cognition can explain how the platform realises that purpose.

## 2. Why Chorais Exists

A capable model and a capable organisation are not the same thing. Better
reasoning does not, by itself, explain who authorised an action, which
participants contributed, what evidence informed a recommendation or how a
decision can later be examined.

Chorais addresses those system concerns. Its organising question is not only
how to make a participant more capable, but how to make different participants
work together while preserving accountability. Some participants contribute
reasoning. Others contribute information, tools, execution or human judgement.
They need not have identical responsibilities or share one authority.

Consider the interview's shared example: **Should an organisation adopt a new
AI provider?** A useful answer may require technical, operational and
organisational perspectives. A recommendation becomes more understandable
when the reader can distinguish the evidence considered, the contributions
made and the decisions that remained with an authorised decision-maker.

This is a teaching scenario, not proof that a complete provider-adoption
workflow has been demonstrated. Nor does it establish that Chorais produces
better answers, saves money or makes adoption successful. Those would be
separate claims requiring separate evidence.

## 3. Organised Intelligence

The foundation interview treats intelligence as something that can be
organised through interaction, rather than locating all useful capability in
one isolated participant. Discussion, challenge, differing perspectives,
review and dissent matter alongside agreement.

In the provider example, one perspective might examine capability while
another questions an operational assumption. Their usefulness does not depend
on reaching immediate consensus. Exposing a disagreement can be valuable
because it makes the recommendation's limits visible. Coordination should
not erase the difference between a participant's suggestion and an authorised
decision.

People, AI systems, services, tools and knowledge sources can occupy different
roles in this account. Calling them participants does not imply that they are
equally autonomous, equally trustworthy or interchangeable. Participation
describes their contribution to the activity, not a grant of authority.

This is the project's explanatory premise, not a universal scientific
definition of intelligence or a guarantee of improved reasoning. It also
does not redefine protected concepts such as Understanding or Confidence.

## 4. Governance First

Governance is part of the platform's organising model, not an optional
compliance wrapper added after capability has been assembled. It asks who
may act, under what authority, with which evidence and within which limits.
The same word nevertheless covers three different concerns.

**Runtime Governance governs actions.** It concerns whether a particular
activity is permitted in its execution context. An available capability is
not automatically an authorised capability for every request.

**Architectural Governance governs structure.** It concerns responsibilities
and boundaries: where authority belongs, what an engine may own and how
different parts of the system are allowed to interact.

**Programme Governance governs evolution.** It concerns how change is
commissioned, examined, accepted and recorded over time.

These scopes inform one another without becoming interchangeable. Programme
acceptance does not authorise an execution. An architectural rule does not
prove that an implementation conforms to it. A runtime permission does not
amend an ADR or establish future programme policy. Even an acceptance example
presupposes the appropriate authority act; a review recommendation alone is
not ratification.

In the provider scenario, authorising the evaluation, defining the architecture
for invoking capabilities and deciding whether to adopt the provider are
different concerns. A recommendation does not silently perform the adoption.

## 5. Chord, Runtime and Cognition

Chord describes behaviour and collaboration. Runtime executes work. Cognition
provides reasoning-oriented capability. They answer different questions and
cooperate; they are not a stack in which each concept contains the next.

A Chord definition is usefully compared with a score: it describes what is
intended without itself performing the work. Runtime concerns the execution
of described activity. Cognition concerns reasoning, including the interview's
account of personas that express different priorities, concerns and
interpretive preferences.

The important boundary is not between a clever engine and an unimportant
host. It is between different responsibilities. **Host owns authority.
Boundary owns translation. Engine owns capability.**

The Host determines the permitted request, including the relevant policy,
identity and admissibility. The Boundary translates and validates the crossing.
The Engine performs the requested capability within Host-owned authority.
The work moves; authority ownership does not. Boundary validation can reject
an invalid exchange without making the Boundary a policy owner.

For an illustrative review task, Cognition might analyse a proposed decision.
It does not thereby acquire the right to authorise its own invocation, issue
identities or own the host's programme records. The interview explicitly
corrected earlier language suggesting that a Boundary was an admissibility
authority or that an Engine received ownership of authority.

This account is not an exhaustive component map. The recorded estate also
has peer roots for Sutarti's distributed runtime, Ensemble's orchestration
and Presence's operator experience. Their omission from the minimum
introduction does not reduce Chorais to the core runtime.

## 6. Registry and Participation

Registry exists to make participation understandable. Its concern is broader
than storing entries: readers need to distinguish what something is, how it is
referenced, which candidates are visible and how a selected reference becomes
usable under the applicable rules.

Registry is a governed logical surface, not synonymous with a database,
discovery service or RegistryHub. RegistryHub is an implementation mechanism
and consultation surface; it does not define the entire Registry concept.

The family becomes clearer when its questions remain distinct. Registry
Identity supports stable reference, not automatic trust or authority.
Discovery contributes candidates. Selection chooses among candidates.
Resolution makes a reference usable under a governing regime, including
authority consultation and validation rather than an unconditional promise
of success. A failure remains an explicit, typed outcome.

There are meaningful ordered relationships. In the recorded stage model,
Selection consumes Candidate Sets, Resolution consumes Selection outcomes
and Admission follows Resolution. That does not make every use of
"resolution" one universal pipeline. Process-level and stage-level senses
remain distinguishable, and identity is not merely a final step.

Freeze records a choice for the relevant execution. Selection-equivalence
replay re-derives a choice from recorded inputs and compares it with the frozen
outcome; it does not make a fresh operational decision. Recorded-artefact
replay validates evidence without re-delegating capability. Restart concerns
continuation from known execution state. Freeze, Replay and Restart are not
synonyms, and replay is not a general promise to reproduce side effects.

For the provider scenario, remembering which candidate was chosen is different
from checking whether recorded inputs lead to an equivalent choice. Both are
different from continuing an interrupted workflow.

## 7. Memory and Continuity

Chorais has one memory concept expressed through distinct architectural
layers and a first-class boundary. The reader-facing shorthand is
execution-scoped understanding, cross-execution understanding and controlled
movement between contexts. These phrases explain responsibilities; they do
not introduce new definitions of Understanding.

Execution Memory belongs to an execution scope. It can contain working
observations, tentative conclusions and unresolved alternatives useful to
that activity. Its defining property is privacy and scope, not simply being
temporary. Another execution does not directly gain access to it.

Provider Memory is the context-free, sanctioned surface for cross-execution
sharing. Its role is continuity beyond one execution, not a guarantee of
unlimited retention, universal visibility or the truth of stored material.
Execution Memory may persist through Provider Memory without becoming a
memory provider itself.

The Memory Boundary mediates promotion, persistence, restoration, attribution
and identity carriage or translation. It is first-class and owned by neither
memory layer. Moving information between contexts is therefore more than
synchronising two stores.

During provider evaluation, a low-confidence hypothesis can remain private
working material. A later promoted artefact can preserve a selected conclusion
with its provenance without exposing every intermediate observation.
Restoration into another execution involves interpreting that attributed
artefact in its new context. Promotion does not automatically make it trusted
guidance or mandate the same future selection.

## 8. Federation and Authority

Federation concerns interaction across independent authority domains. The
important boundary is authority, not physical distance or deployment shape.
Several machines can operate within one domain; counting them does not
establish federation.

Federation can exchange visibility, discovery candidates, provenance and
authoritative declared state on consultation while each domain retains its
own authority. Participation does not itself transfer authority, ownership
or trust. Discovery of an entry in another domain is not acceptance of every
claim made about it.

The provider scenario becomes a federation example only if the relevant
interaction crosses an authority boundary. Merely invoking a remote service
or storing information on another machine is insufficient to establish that
condition.

Engine Boundaries and Federation both help explain separation of
responsibilities, but they are not identical mechanisms at different sizes.
One distinguishes Host authority, Boundary translation and Engine capability.
The other concerns cooperation between independently authoritative domains.

## 9. Fugue and Evolution

Fugue is a programme methodology. It governs the process of evolving the
estate by organising evidence, reviews, decisions, reconciliation and the
records needed to understand what happened.

This is governance of evolution, not ownership of runtime authority. Fugue
does not become the architecture it helps record, and a Fugue artefact does
not automatically become an authority act. Evidence preparation and the
authorised decision remain distinct.

Working State and Programme Records also have different roles. Staging
material is not automatically a permanent programme record. Current
programme-state authority and historical-record authority need to be read
in their recorded scopes rather than reduced to one universal precedence rule.

This history matters because readers may need to understand why a direction
was taken, what objections were raised and how later work revised an earlier
view. The interview locates early intellectual roots in LiquidGold discussions
about collective reasoning. That account remains interview-sourced history;
this synthesis does not manufacture a complete corroborated chronology.

## 10. Conclusion

Chorais is best approached through purpose before machinery: a platform for
organising intelligence through governed participation. Chord, Runtime and
Cognition explain collaboration, execution and reasoning. Registry makes
participation understandable. Memory provides scoped working state and
mediated continuity. Federation addresses independent authority domains.
Fugue explains how the programme evolves while preserving its reasoning.

Different readers need different entrances into that account. An administrator
may begin with control, an architect with responsibilities and an executive
with the difference between model capability and organisational capability.
The route changes; the meaning does not.

The [audience matrix](../learning/audience-matrix.md) develops those
entrances. The [concept graph](../reference/concept-graph.md) makes the
relationship types explicit. The [boundary register](../reference/boundary-register.md)
protects the distinctions, and the
[entry framework](../reference/entry-framework.md) recommends reading
sequences. All remain drafts pending review.

## Unresolved uncertainties

Interview evidence is complete for synthesis, not for every empirical claim.

| ID | Uncertainty retained |
|---|---|
| U-01 | A fully corroborated historical chronology, including LiquidGold origins, has not been established here. |
| U-02 | Current implementation coverage, operational readiness and conformance to the described responsibilities were not assessed. |
| U-03 | Exact operational restart/recovery support and recorded-input availability require implementation evidence; the examples do not certify them. |
| U-04 | Improved reasoning, persona effectiveness and better decisions are not measured outcomes of this interview. |
| U-05 | Detailed memory promotion, access, retention and restoration policies are not specified by this explanatory account. |
| U-06 | Current cross-domain interoperability and portable orchestration support are not demonstrated; long-term portability remains future framing. |
| U-07 | Audience comprehension, adoption success, ROI and organisational trust have not been empirically validated. |
| U-08 | Recurring audience misunderstandings remain Unknown; source distinctions and bounded interview clarifications do not establish recurrence. |

## Evidence and traceability

The [interview register](../evidence/sources.md#source-75)
maps F01-F18 to primary-source paths, locators and their recorded statuses.
No source status is changed by this draft.

| Narrative sections | Principal interview evidence |
|---|---|
| 1-3 | [R001](../evidence/sources.md#source-76), [R002](../evidence/sources.md#source-77) |
| 4 | [R008](../evidence/sources.md#source-78) |
| 5 | [R003](../evidence/sources.md#source-79), explicitly refined by [R004](../evidence/sources.md#source-80); F02/F06 |
| 6 | [R005](../evidence/sources.md#source-81), explicitly refined by [R006](../evidence/sources.md#source-82); F07-F10/F17 |
| 7 | [R007](../evidence/sources.md#source-83); F11 |
| 8 | R003/R004; F12 |
| 9 | R001/R008; F14/F15/F18 |
| 10 and limitations | [R009](../evidence/sources.md#source-84), [R010](../evidence/sources.md#source-85) |

## Sources And Review Context

Original source links below require the repository; the HTML export uses explicit
availability notices, not an assumed public mirror.

- [docs/foundations/foundations-narrative-draft.md](../../../chorais/docs/foundations/foundations-narrative-draft.md)

[Review findings and current status](../publication/review-status.md) ·
[Reservations](../evidence/reservations.md) ·
[Evidence availability](../evidence/companion.md) ·
[Related concept lookup](../concepts/index.md) ·
[Return to reading paths](../learning/index.md) ·
[Master Index](../master-index.md)
