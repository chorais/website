---
title: CHORAIS Foundations Lexicon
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

# CHORAIS Foundations Lexicon

**LX-01 | CHORAIS-FOUNDATIONS-LEXICON-01 | DRAFT - PENDING REVIEW**

This is the common terminology lookup for this extraction, not a ratified
dictionary. Canonical names mean the labels in the commissioned foundations
graph. The five foundations drafts are authoritative inputs for this exercise;
extracting them does not promote their architectural or publication status.

All 40 graph concepts have entries. Categories are editorial classifications,
not new ownership assignments. Summaries explain the recorded roles rather
than replace doctrine. Audience notes are concise projections of the shared
foundation and [audience matrix][AM], not independently evidenced guidance for
every term/audience pair; LX-05 records those limitations.

## Finding a term

- [Admission](#c23-admission); [Architectural Governance](#c12-architectural-governance); [Authority Domains](#c32-authority-domains).
- [Boundary](#c15-boundary); [Candidate Sets](#c20-candidate-sets); [Chord](#c03-chord); [Chorais](#c01-chorais); [Cognition](#c05-cognition).
- [Discovery](#c19-discovery); [EffectiveIR](#c37-effectiveir); [Engine](#c16-engine); [Engine Boundaries](#c09-engine-boundaries); [Envelopes](#c38-envelopes); [Execution Memory](#c29-execution-memory).
- [Federation](#c08-federation); [Freeze](#c24-freeze); [Fugue](#c10-fugue); [Governance](#c02-governance); [Host](#c14-host).
- [Memory](#c07-memory); [Memory Boundary](#c31-memory-boundary); [Participants](#c39-participants); [Personas](#c35-personas).
- [Programme Governance](#c13-programme-governance); [Programme Records](#c33-programme-records); [Provider Memory](#c30-provider-memory); [Providers](#c40-providers).
- [Recorded-Artefact Replay](#c27-recorded-artefact-replay); [Registry](#c06-registry); [RegistryHub](#c17-registryhub); [Registry Identity](#c18-registry-identity); [Replay](#c25-replay); [Resolution](#c22-resolution); [Restart](#c28-restart).
- [Runtime](#c04-runtime); [Runtime Governance](#c11-runtime-governance); [Scena](#c36-scena); [Selection](#c21-selection); [Selection-Equivalence Replay](#c26-selection-equivalence-replay); [Working State](#c34-working-state).

## Reading the relationships

Every relationship cites an E identifier in the [graph edge catalogue][GE].
Each of the eight slots makes this entry its grammatical subject:

- Contains, Explains, Depends On, Participates In and Governs retain edge direction.
- Contained By, Explained By and Governed By are display inverses of Contains,
  Explains and Governs, not additional graph edges.
- None means no edge in that direction is recorded in this bounded graph,
  not that an architectural relationship is impossible.
- Incoming Depends On and Participates In edges have no requested inverse
  slot. They are explicitly shown in their original direction where present.
- Related Terms includes all directly adjacent concepts, including incoming
  edges. Anti-collapse links and audience/navigation groupings are not extra
  semantic edges.

Scope qualifications are essential. In particular, governance of evolution
is not permission for an invocation; an authority-domain dependency requires
an actual crossing; stage dependencies do not define every use of Resolution.
See [LX-03](LX-03-relationship-index-draft.md) for all 47 original triples.

## C01 Chorais

**Term:** Chorais  
**Category:** Platform Concept  
**One-Sentence Summary:** Chorais is a governance-first platform coordinating intelligence, execution and participation across people, AI systems, tools, services and knowledge sources.

**Purpose:** Organise contributions while preserving accountability beyond one participant's capability.

**Scope:** Platform identity and governed participation; not a claim of measured reasoning or business improvement.

**What It Is Not:** Not primarily Chord, Runtime, Cognition, Registry, Memory, Federation or Fugue considered alone.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: [Governance](#c02-governance) (E01); [Chord](#c03-chord) (E02); [Runtime](#c04-runtime) (E03); [Cognition](#c05-cognition) (E04); [Registry](#c06-registry) (E05); [Memory](#c07-memory) (E06); [Federation](#c08-federation) (E07); [Engine Boundaries](#c09-engine-boundaries) (E08); [Fugue](#c10-fugue) (E09).
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: [Programme Governance](#c13-programme-governance), evolution only (E15).

Incoming edges, original direction: Participants Participates In Chorais (E46); Providers Participates In Chorais (E47).

**Related Terms:** [Governance](#c02-governance), [Chord](#c03-chord), [Runtime](#c04-runtime), [Cognition](#c05-cognition), [Registry](#c06-registry), [Memory](#c07-memory), [Federation](#c08-federation), [Engine Boundaries](#c09-engine-boundaries), [Fugue](#c10-fugue), [Programme Governance](#c13-programme-governance), [Participants](#c39-participants), [Providers](#c40-providers).

**Audience Notes:**
- End User: Explains why several contributions can inform one question.
- Administrator: Frames operational control as part of a wider platform.
- Developer: Places language and execution within their platform purpose.
- AI Engineer: Locates reasoning capability within governed participation.
- Architect: Supplies the platform anchor before component responsibilities.
- Executive: Distinguishes organisational coordination from model capability.
- Manager: Connects work, decisions and governed evolution.
- Technical Enthusiast: Introduces the organising idea without promising superiority.

**Evidence:** [Narrative 1][N1], [2][N2], [3][N3]; [Graph C01][GC], E01-E09/E15/E46/E47; [audience matrix][AM], [invariants][AI]; [Level 1][L1]. Basis: R001/R002.

**Status:** Draft

## C02 Governance

**Term:** Governance  
**Category:** Governance Concept  
**One-Sentence Summary:** Governance is intrinsic accountability and control, distinguished by the actions, structure or evolution being governed.

**Purpose:** Keep permission, responsibility and evidence visible alongside capability.

**Scope:** Three named scopes; decisions do not automatically cross between them.

**What It Is Not:** Not an optional compliance wrapper or one universal approval mechanism.

**Relationships:**
- Contains: [Runtime Governance](#c11-runtime-governance) (E10); [Architectural Governance](#c12-architectural-governance) (E11); [Programme Governance](#c13-programme-governance) (E12).
- Contained By: None.
- Explains: [Chorais](#c01-chorais) (E01).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Chorais](#c01-chorais), [Runtime Governance](#c11-runtime-governance), [Architectural Governance](#c12-architectural-governance), [Programme Governance](#c13-programme-governance).

**Audience Notes:**
- End User: Separates contributions from authorised decisions.
- Administrator: Identifies the control question behind an activity.
- Developer: Prevents availability being mistaken for permission.
- AI Engineer: Keeps reasoning within relevant constraints.
- Architect: Requires governance to name its object and scope.
- Executive: Frames accountability without asserting guaranteed trust.
- Manager: Distinguishes execution permission from change acceptance.
- Technical Enthusiast: Shows why governance is part of the organising premise.

**Evidence:** [Narrative 4][N4]; [Graph C02][GC], E01/E10-E12; [BR-12][D12]; [matrix/invariants][AI]; [Level 1][L1]. Basis: R008.

**Status:** Draft

## C03 Chord

**Term:** Chord  
**Category:** Language Concept  
**One-Sentence Summary:** Chord describes behaviour and collaboration in the platform's language account.

**Purpose:** Express intended activity without confusing description with performance.

**Scope:** The descriptive concern; later language examples include Scena.

**What It Is Not:** Not Runtime, Cognition or the whole platform, and not a containment stack above them.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Chorais](#c01-chorais) (E02).
- Explained By: [Scena](#c36-scena) (E44).
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Chorais](#c01-chorais), [Scena](#c36-scena).

**Audience Notes:**
- End User: Distinguishes an intended activity from its outcome.
- Administrator: Separates the description from what executes.
- Developer: Provides the language entrance into building with Chorais.
- AI Engineer: Separates describing collaboration from reasoning capability.
- Architect: Keeps language responsibility distinct from execution ownership.
- Executive: Avoids reducing the platform to a programming language.
- Manager: Distinguishes described work from authorised or completed work.
- Technical Enthusiast: Offers the score analogy without equating it with performance.

**Evidence:** [Narrative 5][N5]; [Graph C03][GC], E02/E44; [developer matrix route][AM]; [Level 2][L2]. Basis: R001/R003; F03 via [source register][SR].

**Status:** Draft

## C04 Runtime

**Term:** Runtime  
**Category:** Execution Concept  
**One-Sentence Summary:** Runtime executes work rather than defining the whole Chorais platform.

**Purpose:** Explain performed activity separately from description and reasoning capability.

**Scope:** Execution, its action-governance constraint and the recorded explanatory examples of preparation and continuation.

**What It Is Not:** Not Chord, Cognition or Chorais as a whole; continuation is not automatically replay.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Chorais](#c01-chorais) (E03).
- Explained By: [Restart](#c28-restart) (E33); [EffectiveIR](#c37-effectiveir) (E45).
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: [Runtime Governance](#c11-runtime-governance), permitted actions (E13).

**Related Terms:** [Chorais](#c01-chorais), [Runtime Governance](#c11-runtime-governance), [Restart](#c28-restart), [EffectiveIR](#c37-effectiveir).

**Audience Notes:**
- End User: Separates asking or describing from work being performed.
- Administrator: Locates the execution-control concern.
- Developer: Connects descriptions to governed activity.
- AI Engineer: Separates reasoning capability from execution responsibility.
- Architect: Identifies a concern, not a complete platform topology.
- Executive: Avoids treating the execution engine as the whole value proposition.
- Manager: Distinguishes execution permission from programme acceptance.
- Technical Enthusiast: Explains how described activity becomes performed work.

**Evidence:** [Narrative 5][N5], [6][N6]; [Graph C04][GC], E03/E13/E33/E45; [BR-08][D8]; [administrator/developer routes][AM]; [Level 2][L2]. Basis: R003; F04.

**Status:** Draft

## C05 Cognition

**Term:** Cognition  
**Category:** Cognition Concept  
**One-Sentence Summary:** Cognition supplies reasoning-oriented capability within governed platform activity.

**Purpose:** Explain reasoning and differing perspectives without locating all platform responsibility in one model.

**Scope:** Reasoning capability, persona contributions and the recorded engine-integration example.

**What It Is Not:** Not Runtime or an owner of Host authority; more perspectives do not establish measured improvement.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Chorais](#c01-chorais) (E04).
- Explained By: None.
- Depends On: None.
- Participates In: [Engine Boundaries](#c09-engine-boundaries), recorded integration example (E20).
- Governs: None.
- Governed By: None.

Incoming edge, original direction: Personas Participates In Cognition (E43).

**Related Terms:** [Chorais](#c01-chorais), [Engine Boundaries](#c09-engine-boundaries), [Personas](#c35-personas).

**Audience Notes:**
- End User: Explains why different perspectives can contribute.
- Administrator: Keeps capability performance distinct from authorisation.
- Developer: Identifies reasoning as a capability concern.
- AI Engineer: Provides the primary entrance into organised reasoning.
- Architect: Supplies an integration example, not every possible engine.
- Executive: Distinguishes reasoning contribution from accountable adoption.
- Manager: Keeps recommendations separate from decisions.
- Technical Enthusiast: Opens the perspective-driven exploration without superiority claims.

**Evidence:** [Narrative 3][N3], [5][N5]; [Graph C05][GC], E04/E20/E43; [BR-05][D5]; [AI Engineer route][AM]; [Level 2][L2]. Basis: R001/R003; F05.

**Status:** Draft

## C06 Registry

**Term:** Registry  
**Category:** Registry Concept  
**One-Sentence Summary:** Registry is a governed logical surface that makes participation understandable.

**Purpose:** Distinguish reference, visibility, choice and usability rather than merely store entries.

**Scope:** The participation concern illustrated by identity, discovery and the RegistryHub mechanism.

**What It Is Not:** Not RegistryHub, a database, an API or a discovery service taken as its complete meaning.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Chorais](#c01-chorais) (E05).
- Explained By: [RegistryHub](#c17-registryhub) (E22); [Registry Identity](#c18-registry-identity) (E23); [Discovery](#c19-discovery) (E24).
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Chorais](#c01-chorais), [RegistryHub](#c17-registryhub), [Registry Identity](#c18-registry-identity), [Discovery](#c19-discovery).

**Audience Notes:**
- End User: Explains how contributors become understandable rather than interchangeable.
- Administrator: Separates visible capability from permission to use it.
- Developer: Introduces distinct participation questions before implementation APIs.
- AI Engineer: Frames participant usability beyond reasoning quality.
- Architect: Preserves the logical concept apart from a hub implementation.
- Executive: Makes accountable participation explainable without implementation detail.
- Manager: Distinguishes participant information from approval decisions.
- Technical Enthusiast: Connects platform participation with its resolution family.

**Evidence:** [Narrative 6][N6]; [Graph C06][GC], E05/E22-E24; [BR-01][D1]; [matrix][AM]; [Level 3][L3]. Basis: R005; F17 retains its recorded Submitted-header caveat.

**Status:** Draft

## C07 Memory

**Term:** Memory  
**Category:** Memory Concept  
**One-Sentence Summary:** Memory is one concept expressed through private execution state, cross-execution sharing and mediated movement between contexts.

**Purpose:** Explain scoped working understanding and continuity without making every observation shared knowledge.

**Scope:** Two layers and a first-class boundary; detailed access, retention and promotion policies remain unspecified here.

**What It Is Not:** Not a generic persistence label or three interchangeable storage technologies.

**Relationships:**
- Contains: [Execution Memory](#c29-execution-memory) (E34); [Provider Memory](#c30-provider-memory) (E35).
- Contained By: None.
- Explains: [Chorais](#c01-chorais) (E06).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

Incoming edge, original direction: Memory Boundary Participates In Memory (E36).

**Related Terms:** [Chorais](#c01-chorais), [Execution Memory](#c29-execution-memory), [Provider Memory](#c30-provider-memory), [Memory Boundary](#c31-memory-boundary).

**Audience Notes:**
- End User: Separates private exploration from material shared later.
- Administrator: Frames access and continuity questions without inventing policy.
- Developer: Distinguishes memory responsibility from backend choice.
- AI Engineer: Keeps working alternatives separate from promoted conclusions.
- Architect: Identifies two contexts and a boundary without assigning a new owner.
- Executive: Explains continuity without promising universal truth or visibility.
- Manager: Distinguishes recorded knowledge from tentative working material.
- Technical Enthusiast: Introduces continuity as more than persistence.

**Evidence:** [Narrative 7][N7]; [Graph C07][GC], E06/E34-E36; [BR-09][D9], [BR-10][D10]; [matrix][AM]; [Level 4][L4]. Basis: R007; F11.

**Status:** Draft

## C08 Federation

**Term:** Federation  
**Category:** Federation Concept  
**One-Sentence Summary:** Federation concerns interaction across independent authority boundaries.

**Purpose:** Explain cooperation while local authority remains with the participating domains.

**Scope:** An actual independent authority-boundary crossing, not merely the existence of domains.

**What It Is Not:** Not machine count, topology, storage layout, a remote call alone or automatic transfer of trust and ownership.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Chorais](#c01-chorais) (E07).
- Explained By: None.
- Depends On: [Authority Domains](#c32-authority-domains), with an actual crossing (E39).
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Chorais](#c01-chorais), [Authority Domains](#c32-authority-domains).

**Audience Notes:**
- End User: Explains why remote participation need not mean shared authority.
- Administrator: Distinguishes cross-domain control from deployment layout.
- Developer: Requires the authority crossing to be named in an example.
- AI Engineer: Separates cross-domain participation from model placement.
- Architect: Identifies the relevant boundary independently of topology.
- Executive: Preserves accountability when organisations or domains interact.
- Manager: Avoids treating cooperation as transfer of decision rights.
- Technical Enthusiast: Distinguishes federation from ordinary distribution.

**Evidence:** [Narrative 8][N8]; [Graph C08][GC], E07/E39; [BR-11][D11]; [scenario/invariants][AI]; [Level 4][L4]. Basis: R003/R004; F12.

**Status:** Draft

## C09 Engine Boundaries

**Term:** Engine Boundaries  
**Category:** Boundary Concept  
**One-Sentence Summary:** Engine Boundaries explain separation of Host authority, Boundary translation and Engine capability at integration.

**Purpose:** Keep delegated work from being described as a transfer of authority ownership.

**Scope:** The responsibility model and its interaction context; design governance and Host admission remain different scopes.

**What It Is Not:** Not a chain moving authority, a new containment stack, Federation or the Memory Boundary.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Chorais](#c01-chorais) (E08).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: [Architectural Governance](#c12-architectural-governance), design only (E14); [Host](#c14-host), permission for the interaction (E16).

Incoming edges, original direction: Boundary Participates In Engine Boundaries (E17); Engine Participates In Engine Boundaries (E18); Host Participates In Engine Boundaries (E19); Cognition Participates In Engine Boundaries (E20); Envelopes Participates In Engine Boundaries (E21).

**Related Terms:** [Chorais](#c01-chorais), [Architectural Governance](#c12-architectural-governance), [Host](#c14-host), [Boundary](#c15-boundary), [Engine](#c16-engine), [Cognition](#c05-cognition), [Envelopes](#c38-envelopes).

**Audience Notes:**
- End User: Shows why a capable participant does not decide its own authority.
- Administrator: Separates permission from exchange validation.
- Developer: Frames integration responsibilities before contract details.
- AI Engineer: Places reasoning work within Host-owned constraints.
- Architect: Provides the responsibility-separation entrance.
- Executive: Explains accountability without relying on a deployment diagram.
- Manager: Keeps authorisation distinct from task delegation.
- Technical Enthusiast: Clarifies how unlike responsibilities cooperate.

**Evidence:** [Narrative 5][N5], [8][N8]; [Graph C09][GC], E08/E14/E16-E21; [BR-05][D5], [BR-06][D6]; [architect route][AM]; [Levels 2][L2]/[4][L4]. Basis: R004; F06.

**Status:** Draft

## C10 Fugue

**Term:** Fugue  
**Category:** Programme Concept  
**One-Sentence Summary:** Fugue is a programme methodology for governed evolution of the estate and its records.

**Purpose:** Organise evidence, reviews, reconciliation and recorded reasoning around change.

**Scope:** Programme evolution; authorised decisions remain distinct from evidence preparation.

**What It Is Not:** Not runtime authority, the architecture itself or an automatic source of authority acts.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Chorais](#c01-chorais) (E09).
- Explained By: [Programme Records](#c33-programme-records) (E41); [Working State](#c34-working-state) (E42).
- Depends On: None.
- Participates In: [Programme Governance](#c13-programme-governance), methodology rather than decision authority (E40).
- Governs: None.
- Governed By: None.

**Related Terms:** [Chorais](#c01-chorais), [Programme Governance](#c13-programme-governance), [Programme Records](#c33-programme-records), [Working State](#c34-working-state).

**Audience Notes:**
- End User: Distinguishes the platform's evolution from its execution.
- Administrator: Prevents programme records being mistaken for execution permission.
- Developer: Provides context for contribution and recorded change.
- AI Engineer: Separates experimental reasoning from programme acceptance.
- Architect: Connects rationale and history without replacing architectural authority.
- Executive: Frames change governance without guaranteeing outcomes.
- Manager: Provides the primary methodology entrance into governed evolution.
- Technical Enthusiast: Supports exploration of decisions and historical reasoning.

**Evidence:** [Narrative 9][N9]; [Graph C10][GC], E09/E40-E42; [BR-12/additional safeguards][D12]; [manager route][AM]; [Level 5][L5]. Basis: R001/R008; F14.

**Status:** Draft

## C11 Runtime Governance

**Term:** Runtime Governance  
**Category:** Governance Concept  
**One-Sentence Summary:** Runtime Governance governs permitted actions in an execution context.

**Purpose:** Distinguish available capability from permission to perform an activity.

**Scope:** Actions, not programme evolution or structural approval.

**What It Is Not:** Not Architectural Governance or Programme Governance; programme acceptance is not execution permission.

**Relationships:**
- Contains: None.
- Contained By: [Governance](#c02-governance) (E10).
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: [Runtime](#c04-runtime), actions in context (E13).
- Governed By: None.

**Related Terms:** [Governance](#c02-governance), [Runtime](#c04-runtime).

**Audience Notes:**
- End User: Separates a suggestion from an authorised action.
- Administrator: Identifies the execution-permission concern.
- Developer: Keeps a callable capability from implying permission.
- AI Engineer: Constrains reasoning activity without granting it authority.
- Architect: Distinguishes operational permission from design governance.
- Executive: Locates action accountability within the wider governance model.
- Manager: Prevents change acceptance being treated as runtime approval.
- Technical Enthusiast: Explains one concrete scope of intrinsic governance.

**Evidence:** [Narrative 4][N4]; [Graph C11][GC], E10/E13; [BR-12][D12]; [invariant 3][AI]; [Levels 1][L1]/[4][L4]. Basis: R008.

**Status:** Draft

## C12 Architectural Governance

**Term:** Architectural Governance  
**Category:** Governance Concept  
**One-Sentence Summary:** Architectural Governance governs structure, responsibilities and allowed interactions.

**Purpose:** Keep responsibility separation explicit rather than inferred from capability.

**Scope:** Design constraints, including the Engine Boundary model, not admission to a particular invocation.

**What It Is Not:** Not Runtime Governance, Programme Governance or proof of implemented conformance.

**Relationships:**
- Contains: None.
- Contained By: [Governance](#c02-governance) (E11).
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: [Engine Boundaries](#c09-engine-boundaries), design of responsibility separation (E14).
- Governed By: None.

**Related Terms:** [Governance](#c02-governance), [Engine Boundaries](#c09-engine-boundaries).

**Audience Notes:**
- End User: Explains why capability and authority have different roles.
- Administrator: Separates structural rules from permission for one action.
- Developer: Frames integration responsibilities without claiming conformance.
- AI Engineer: Keeps reasoning engines from absorbing Host responsibilities.
- Architect: Supplies the design-governance scope.
- Executive: Distinguishes architectural intent from demonstrated implementation.
- Manager: Separates design decisions from programme acceptance.
- Technical Enthusiast: Explains why boundaries have recorded rationale.

**Evidence:** [Narrative 4][N4]; [Graph C12][GC], E11/E14; [BR-12][D12]; [invariant 3][AI]; [Levels 1][L1]/[4][L4]. Basis: R008; F06.

**Status:** Draft

## C13 Programme Governance

**Term:** Programme Governance  
**Category:** Governance Concept  
**One-Sentence Summary:** Programme Governance governs evolution through commissioned change, evidence, review and recorded decisions.

**Purpose:** Make change and its reasoning understandable over time.

**Scope:** Evolution of the estate only; participation by Fugue does not make the methodology decision authority.

**What It Is Not:** Not Runtime Governance, Architectural Governance or universal authority over every platform action.

**Relationships:**
- Contains: None.
- Contained By: [Governance](#c02-governance) (E12).
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: [Chorais](#c01-chorais), evolution only (E15).
- Governed By: None.

Incoming edge, original direction: Fugue Participates In Programme Governance (E40).

**Related Terms:** [Governance](#c02-governance), [Chorais](#c01-chorais), [Fugue](#c10-fugue).

**Audience Notes:**
- End User: Distinguishes platform change from permission for current work.
- Administrator: Keeps accepted change separate from execution authorisation.
- Developer: Explains the programme context for contributions.
- AI Engineer: Separates assessment evidence from adoption authority.
- Architect: Locates evolution decisions without overriding design or runtime scope.
- Executive: Frames accountable change without implying automatic ratification.
- Manager: Provides a direct route into decisions, reviews and lineage.
- Technical Enthusiast: Makes architectural evolution and objections discoverable.

**Evidence:** [Narrative 4][N4], [9][N9]; [Graph C13][GC], E12/E15/E40; [BR-12][D12]; [manager route/invariants][AM]; [Levels 1][L1]/[5][L5]. Basis: R008.

**Status:** Draft

## C14 Host

**Term:** Host  
**Category:** Boundary Concept  
**One-Sentence Summary:** Host owns authority throughout delegated capability work.

**Purpose:** Keep permission, policy, identity and admissibility decisions with their recorded owner.

**Scope:** Authority for the engine interaction; work is delegated without moving ownership.

**What It Is Not:** Not the translating Boundary or performing Engine; delegation is not authority transfer.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: [Engine Boundaries](#c09-engine-boundaries), retaining authority (E19).
- Governs: [Engine Boundaries](#c09-engine-boundaries), interaction permission only (E16).
- Governed By: None.

**Related Terms:** [Engine Boundaries](#c09-engine-boundaries).

**Audience Notes:**
- End User: Identifies who authorises work rather than merely suggesting it.
- Administrator: Locates policy and admissibility responsibility.
- Developer: Prevents a capability call from being described as authority transfer.
- AI Engineer: Keeps the reasoning engine within Host-owned authority.
- Architect: Anchors the responsibility-separation model.
- Executive: Identifies accountability despite delegation.
- Manager: Distinguishes task assignment from transfer of decision rights.
- Technical Enthusiast: Explains the "decides" role in the boundary example.

**Evidence:** [Narrative 5][N5]; [Graph C14][GC], E16/E19; [BR-05][D5], [BR-06][D6]; [invariant 4][AI]; [Levels 2][L2]/[4][L4]; [R004][R4], F06.

**Status:** Draft

## C15 Boundary

**Term:** Boundary  
**Category:** Boundary Concept  
**One-Sentence Summary:** Boundary owns translation and crossing validation in the Host/Boundary/Engine model.

**Purpose:** Carry an authorised exchange across the integration seam without becoming its policy owner.

**Scope:** Translation and boundary-local validation; this entry is the engine role, not every use of the word boundary.

**What It Is Not:** Not Host, Engine, governance ownership or the Memory Boundary.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: [Engine Boundaries](#c09-engine-boundaries), translation and validation (E17).
- Governs: None.
- Governed By: None.

**Related Terms:** [Engine Boundaries](#c09-engine-boundaries).

**Audience Notes:**
- End User: Separates conveying a request from deciding it is permitted.
- Administrator: Distinguishes invalid-exchange rejection from policy ownership.
- Developer: Locates translation and contract-validation concerns.
- AI Engineer: Separates capability exchange from reasoning responsibility.
- Architect: Preserves the non-governance integration role.
- Executive: Prevents a technical seam being presented as the accountable authority.
- Manager: Distinguishes communication responsibilities from approval.
- Technical Enthusiast: Explains the "translates" role without a conductor analogy.

**Evidence:** [Narrative 5][N5]; [Graph C15][GC], E17; [BR-06][D6]; [architect route/invariant 4][AI]; [Levels 2][L2]/[4][L4]; [R004][R4], F06.

**Status:** Draft

## C16 Engine

**Term:** Engine  
**Category:** Boundary Concept  
**One-Sentence Summary:** Engine owns capability and performs the permitted request within Host-owned authority.

**Purpose:** Explain capability work separately from the decision to permit it.

**Scope:** The performing role in engine integration, not the owner of the Host's policy or identity.

**What It Is Not:** Not Host, Boundary or an authority owner merely because work is delegated.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: [Engine Boundaries](#c09-engine-boundaries), capability work only (E18).
- Governs: None.
- Governed By: None.

**Related Terms:** [Engine Boundaries](#c09-engine-boundaries).

**Audience Notes:**
- End User: Distinguishes useful work from decision authority.
- Administrator: Keeps capability execution separate from permission.
- Developer: Describes the performer without transferring Host responsibilities.
- AI Engineer: Places reasoning capability within permitted requests.
- Architect: Anchors the capability side of responsibility separation.
- Executive: Avoids equating technical capability with accountability.
- Manager: Distinguishes performing a task from approving its consequences.
- Technical Enthusiast: Explains the "performs" role in the model.

**Evidence:** [Narrative 5][N5]; [Graph C16][GC], E18; [BR-05][D5]; [invariant 4][AI]; [Levels 2][L2]/[4][L4]; [R004][R4], F06.

**Status:** Draft

## C17 RegistryHub

**Term:** RegistryHub  
**Category:** Registry Concept  
**One-Sentence Summary:** RegistryHub is an implementation and consultation mechanism illustrating Registry.

**Purpose:** Provide a concrete implementation view without defining the broader logical concept.

**Scope:** The recorded mechanism; this extraction does not establish current deployment or implementation completeness.

**What It Is Not:** Not Registry itself or its entire meaning.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Registry](#c06-registry), implementation example only (E22).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Registry](#c06-registry).

**Audience Notes:**
- End User: Keeps an implementation name from obscuring participation's purpose.
- Administrator: Separates consultation mechanism from permission.
- Developer: Frames implementation references beneath the concept.
- AI Engineer: Avoids equating a hub with reasoning or participant authority.
- Architect: Preserves concept/implementation separation.
- Executive: Defers mechanism detail without changing Registry's meaning.
- Manager: Keeps implementation references from becoming approval claims.
- Technical Enthusiast: Supplies a concrete example rather than a complete definition.

**Evidence:** [Narrative 6][N6]; [Graph C17][GC], E22; [BR-01][D1]; [Registry audience family][AM]; [Level 3][L3]. Basis: R005/F17; F17's Submitted header is not promoted.

**Status:** Draft

## C18 Registry Identity

**Term:** Registry Identity  
**Category:** Registry Concept  
**One-Sentence Summary:** Registry Identity supports stable reference and comparison without granting authority.

**Purpose:** Distinguish what an entry is from whether it may be trusted or used.

**Scope:** Reference identity; not a final permission step in a universal pipeline.

**What It Is Not:** Not authority, permission or trust.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Registry](#c06-registry) (E23).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Registry](#c06-registry).

**Audience Notes:**
- End User: Separates knowing a contributor's identity from trusting it.
- Administrator: Keeps identifiers distinct from authorisation.
- Developer: Prevents stable references being treated as permissions.
- AI Engineer: Separates participant identity from reasoning quality.
- Architect: Preserves reference and authority as different concerns.
- Executive: Avoids treating identification as evidence of trust.
- Manager: Distinguishes who is named from who may decide.
- Technical Enthusiast: Explains why an identifier alone does not authorise participation.

**Evidence:** [Narrative 6][N6]; [Graph C18][GC], E23; [BR-04][D4]; [administrator route/invariants][AM]; [Level 3][L3]. Basis: R005/F10.

**Status:** Draft

## C19 Discovery

**Term:** Discovery  
**Category:** Registry Concept  
**One-Sentence Summary:** Discovery contributes visibility of candidates.

**Purpose:** Make possible contributors visible before a choice is made.

**Scope:** Candidate visibility, not the whole Registry or every resolution operation.

**What It Is Not:** Not Selection, permission or a guarantee of improved choice.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Registry](#c06-registry), one concern only (E24).
- Explained By: [Candidate Sets](#c20-candidate-sets) (E25).
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Registry](#c06-registry), [Candidate Sets](#c20-candidate-sets).

**Audience Notes:**
- End User: Separates seeing options from selecting one.
- Administrator: Distinguishes visible capability from permitted use.
- Developer: Identifies candidate input before choice.
- AI Engineer: Keeps available participants separate from evaluated outcomes.
- Architect: Preserves candidate visibility as one Registry concern.
- Executive: Avoids interpreting more options as proven value.
- Manager: Separates awareness of an option from an adoption decision.
- Technical Enthusiast: Explains the finding side of the resolution family.

**Evidence:** [Narrative 6][N6]; [Graph C19][GC], E24/E25; [BR-02][D2]; [Registry-family audience projection][AM]; [Level 3][L3]. Basis: R005/F07/F09.

**Status:** Draft

## C20 Candidate Sets

**Term:** Candidate Sets  
**Category:** Registry Concept  
**One-Sentence Summary:** Candidate Sets are candidate inputs consumed by Selection in the recorded stage model.

**Purpose:** Keep available inputs distinguishable from the selected outcome.

**Scope:** The scoped input role; exact structure and membership rules are not explained in the five drafts.

**What It Is Not:** Not a selected result or an authority grant.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Discovery](#c19-discovery) (E25).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

Incoming edge, original direction: Selection Depends On Candidate Sets (E26).

**Related Terms:** [Discovery](#c19-discovery), [Selection](#c21-selection).

**Audience Notes:**
- End User: Distinguishes possible options from the chosen option.
- Administrator: Prevents candidate visibility being mistaken for admission.
- Developer: Names the stage-model input to Selection.
- AI Engineer: Separates candidate consideration from an evaluation outcome.
- Architect: Preserves input/output roles without inventing a schema.
- Executive: Keeps options distinct from authorised adoption.
- Manager: Distinguishes consideration from commitment.
- Technical Enthusiast: Makes the find/choose distinction concrete.

**Evidence:** [Narrative 6][N6]; [Graph C20][GC], E25/E26; [BR-02][D2]; [family-level audience projection][AM]; [Level 3][L3]. Basis: F08 NR-2 via [source register][SR].

**Status:** Draft

## C21 Selection

**Term:** Selection  
**Category:** Registry Concept  
**One-Sentence Summary:** Selection chooses among candidates under the relevant policy.

**Purpose:** Distinguish comparative choice from candidate visibility and reference usability.

**Scope:** Candidate consumption and the choice subsequently used by the recorded stage model and Freeze.

**What It Is Not:** Not Discovery, Resolution or automatic adoption authority.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: [Candidate Sets](#c20-candidate-sets), stage-model inputs (E26).
- Participates In: None.
- Governs: None.
- Governed By: None.

Incoming edges, original direction: Resolution Depends On Selection (E27); Freeze Depends On Selection (E29).

**Related Terms:** [Candidate Sets](#c20-candidate-sets), [Resolution](#c22-resolution), [Freeze](#c24-freeze).

**Audience Notes:**
- End User: Explains choosing rather than merely seeing options.
- Administrator: Keeps choice separate from permission and usability.
- Developer: Identifies the choice consumed by later stage operations.
- AI Engineer: Distinguishes an evaluated choice from new operational authority.
- Architect: Preserves the stage model without universalising it.
- Executive: Separates a recommendation's choice from adoption approval.
- Manager: Keeps option selection distinct from a decision-right transfer.
- Technical Enthusiast: Connects finding candidates with recording a choice.

**Evidence:** [Narrative 6][N6]; [Graph C21][GC], E26/E27/E29; [BR-02][D2], [BR-03][D3]; [family-level audience projection][AM]; [Level 3][L3]. Basis: R005/F07/F08.

**Status:** Draft

## C22 Resolution

**Term:** Resolution  
**Category:** Registry Concept  
**One-Sentence Summary:** Resolution makes a reference usable under its governing authority or regime, or fails explicitly.

**Purpose:** Distinguish choosing a candidate from obtaining a usable result under applicable rules.

**Scope:** Both process-level and stage-level language occur; the Selection dependency is explicitly stage-scoped.

**What It Is Not:** Not Selection, Admission, unconditional success or one universal pipeline for every Registry activity.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: [Selection](#c21-selection), stage-sense outcomes only (E27).
- Participates In: None.
- Governs: None.
- Governed By: None.

Incoming edge, original direction: Admission Depends On Resolution (E28).

**Related Terms:** [Selection](#c21-selection), [Admission](#c23-admission).

**Audience Notes:**
- End User: Separates an option being chosen from being usable.
- Administrator: Keeps explicit failure visible rather than implying availability.
- Developer: Explains usability under authority and validation.
- AI Engineer: Distinguishes participant selection from usable capability.
- Architect: Requires the process/stage sense to be named.
- Executive: Avoids treating a named choice as an authorised outcome.
- Manager: Separates preparation for use from approval.
- Technical Enthusiast: Explains why finding and choosing do not finish the story.

**Evidence:** [Narrative 6][N6]; [Graph C22][GC], E27/E28; [BR-03][D3]; [developer/AI Engineer routes][AM]; [Level 3][L3]. Basis: R005/F09; F08 NR-3.

**Status:** Draft

## C23 Admission

**Term:** Admission  
**Category:** Registry Concept  
**One-Sentence Summary:** Admission concerns participation permission distinguished from Resolution in the recorded stage model.

**Purpose:** Keep permission separate from resolving a reference.

**Scope:** Follows Resolution in that model; wider mechanisms are not described by these drafts.

**What It Is Not:** Not Resolution itself or permission implied merely by identity or visibility.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: [Resolution](#c22-resolution), recorded stage model only (E28).
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Resolution](#c22-resolution).

**Audience Notes:**
- End User: Separates an available contribution from permitted participation.
- Administrator: Names the participation-permission concern.
- Developer: Prevents a resolved reference being treated as automatic admission.
- AI Engineer: Keeps selected reasoning capability within permission limits.
- Architect: Preserves the scoped stage relationship.
- Executive: Distinguishes technical usability from authorisation.
- Manager: Separates participation permission from programme approval.
- Technical Enthusiast: Shows why usability and permission are different questions.

**Evidence:** [Narrative 6][N6]; [Graph C23][GC], E28; [BR-03][D3], [BR-04][D4]; [permission themes, not term-specific guidance][AM]; [Level 3][L3]. Basis: R005; F08 NR-4.

**Status:** Draft

## C24 Freeze

**Term:** Freeze  
**Category:** Registry Concept  
**One-Sentence Summary:** Freeze records the selected choice for the relevant execution context.

**Purpose:** Preserve which choice was made rather than leave it as an open candidate comparison.

**Scope:** Selection-family recording, including a comparison outcome for equivalence checking.

**What It Is Not:** Not Replay, Restart, fresh selection or an API-freeze claim.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: [Selection](#c21-selection), the choice being recorded (E29).
- Participates In: None.
- Governs: None.
- Governed By: None.

Incoming edge, original direction: Selection-Equivalence Replay Depends On Freeze (E30).

**Related Terms:** [Selection](#c21-selection), [Selection-Equivalence Replay](#c26-selection-equivalence-replay).

**Audience Notes:**
- End User: Distinguishes remembering a choice from making it again.
- Administrator: Keeps recorded selection separate from continuation.
- Developer: Identifies the recorded outcome used by later comparison.
- AI Engineer: Separates original choice from validation of its derivation.
- Architect: Limits the term to its recorded selection scope.
- Executive: Explains a recorded choice without implying business approval.
- Manager: Distinguishes evidence of selection from renewed decision-making.
- Technical Enthusiast: Connects choice preservation with replay's comparison question.

**Evidence:** [Narrative 6][N6]; [Graph C24][GC], E29/E30; [BR-07][D7]; [invariant 6][AI]; [Levels 3][L3]/[4][L4]; [R006][R6], F07.

**Status:** Draft

## C25 Replay

**Term:** Replay  
**Category:** Execution Concept  
**One-Sentence Summary:** Replay is a scope label covering distinct selection-equivalence and recorded-artefact validation accounts.

**Purpose:** Require the reader to ask which comparison or validation is intended.

**Scope:** An explanatory grouping, not one uniform execution mechanism.

**What It Is Not:** Not Freeze, Restart, fresh live selection or a promise to reproduce side effects.

**Relationships:**
- Contains: [Selection-Equivalence Replay](#c26-selection-equivalence-replay) (E31); [Recorded-Artefact Replay](#c27-recorded-artefact-replay) (E32).
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Selection-Equivalence Replay](#c26-selection-equivalence-replay), [Recorded-Artefact Replay](#c27-recorded-artefact-replay).

**Audience Notes:**
- End User: Separates checking past evidence from doing the work again.
- Administrator: Requires scope before interpreting a replay claim.
- Developer: Prevents a generic replay label hiding different behaviours.
- AI Engineer: Separates derivation checks from repeated reasoning execution.
- Architect: Keeps two scopes without claiming one common mechanism.
- Executive: Distinguishes reviewable evidence from guaranteed reproduction.
- Manager: Prevents validation being mistaken for resumed activity.
- Technical Enthusiast: Offers two precise meanings rather than one broad metaphor.

**Evidence:** [Narrative 6][N6]; [Graph C25][GC], E31/E32; [BR-07][D7], [BR-08][D8]; [administrator route/invariants][AM]; [Level 4][L4]; [R006][R6].

**Status:** Draft

## C26 Selection-Equivalence Replay

**Term:** Selection-Equivalence Replay  
**Category:** Execution Concept  
**One-Sentence Summary:** Selection-Equivalence Replay re-derives a choice from recorded inputs and compares it with the frozen outcome.

**Purpose:** Check equivalence with a recorded choice rather than make a fresh operational decision.

**Scope:** Comparison requires both recorded inputs and the frozen comparison outcome.

**What It Is Not:** Not fresh live discovery/selection/execution, recorded-artefact validation or Restart.

**Relationships:**
- Contains: None.
- Contained By: [Replay](#c25-replay) (E31).
- Explains: None.
- Explained By: None.
- Depends On: [Freeze](#c24-freeze), comparison outcome plus recorded inputs (E30).
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Replay](#c25-replay), [Freeze](#c24-freeze).

**Audience Notes:**
- End User: Explains checking whether the recorded choice can be re-derived.
- Administrator: Separates equivalence evidence from recovery.
- Developer: Identifies the recorded-input comparison scope.
- AI Engineer: Keeps comparison distinct from a newly authorised choice.
- Architect: Preserves the frozen-outcome dependency without general re-execution.
- Executive: Frames a validation question rather than guaranteed reproducibility.
- Manager: Distinguishes checking a decision trail from reopening adoption.
- Technical Enthusiast: Makes the compare-versus-continue distinction concrete.

**Evidence:** [Narrative 6][N6]; [Graph C26][GC], E30/E31; [BR-07][D7], [BR-08][D8]; [invariant 6][AI]; [Level 4][L4]; [R006][R6], F07/F08.

**Status:** Draft

## C27 Recorded-Artefact Replay

**Term:** Recorded-Artefact Replay  
**Category:** Execution Concept  
**One-Sentence Summary:** Recorded-Artefact Replay validates recorded exchanges without re-delegating capability.

**Purpose:** Examine recorded evidence rather than invoke the capability again.

**Scope:** Recorded-artefact validation, distinct from selection-equivalence checking.

**What It Is Not:** Not fresh execution, repeated side effects, Selection-Equivalence Replay or Restart.

**Relationships:**
- Contains: None.
- Contained By: [Replay](#c25-replay) (E32).
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Replay](#c25-replay).

**Audience Notes:**
- End User: Separates examining a record from repeating an action.
- Administrator: Explains validation without automatic re-delegation.
- Developer: Preserves the recorded-exchange scope of replay.
- AI Engineer: Avoids assuming a validation request reruns reasoning capability.
- Architect: Keeps artefact validation distinct from execution responsibility.
- Executive: Frames evidence review without promising side-effect reproduction.
- Manager: Distinguishes examining evidence from continuing work.
- Technical Enthusiast: Explains why replay need not mean performing again.

**Evidence:** [Narrative 6][N6]; [Graph C27][GC], E32; [BR-07][D7], [BR-08][D8]; [invariant 6][AI]; [Level 4][L4]; [R006][R6], F06.

**Status:** Draft

## C28 Restart

**Term:** Restart  
**Category:** Execution Concept  
**One-Sentence Summary:** Restart concerns operational continuation from known execution state.

**Purpose:** Explain the question of continuing work separately from comparing or validating evidence.

**Scope:** The explanatory continuation account; exact recovery support remains unverified.

**What It Is Not:** Not Replay or automatic resetting of discovery, selection and resolution.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Runtime](#c04-runtime), continuation without a recovery guarantee (E33).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Runtime](#c04-runtime).

**Audience Notes:**
- End User: Distinguishes continuing an activity from checking its past record.
- Administrator: Prevents illustrative continuation from implying arbitrary recovery support.
- Developer: Separates operational continuation from replay APIs not specified here.
- AI Engineer: Avoids treating continuation as fresh participant evaluation.
- Architect: Keeps recovery capability claims separate from the conceptual role.
- Executive: Avoids reading the example as an availability guarantee.
- Manager: Distinguishes resumed work from validation or renewed approval.
- Technical Enthusiast: Explains the "continue" question beside compare and validate.

**Evidence:** [Narrative 6][N6], [U-03][NU]; [Graph C28][GC], E33; [BR-08][D8]; [administrator route/invariants][AM]; [Level 4][L4]; [R006][R6].

**Status:** Draft

## C29 Execution Memory

**Term:** Execution Memory  
**Category:** Memory Concept  
**One-Sentence Summary:** Execution Memory is private working state belonging to an execution scope.

**Purpose:** Support observations, tentative conclusions and alternatives without automatically sharing them.

**Scope:** Execution-bound ownership and privacy; governed persistence need not imply immediate deletion.

**What It Is Not:** Not Provider Memory or simply a temporary cache accessible to other executions.

**Relationships:**
- Contains: None.
- Contained By: [Memory](#c07-memory) (E34).
- Explains: [Memory Boundary](#c31-memory-boundary), execution-private side (E37).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Memory](#c07-memory), [Memory Boundary](#c31-memory-boundary).

**Audience Notes:**
- End User: Explains why private exploration is not automatically shared knowledge.
- Administrator: Locates execution privacy without inventing retention policy.
- Developer: Separates scope from storage technology.
- AI Engineer: Protects the distinction between tentative reasoning and promoted conclusions.
- Architect: Defines one side of mediated memory movement.
- Executive: Avoids treating all intermediate material as established knowledge.
- Manager: Distinguishes working alternatives from shared conclusions.
- Technical Enthusiast: Explains why temporary-versus-permanent is insufficient.

**Evidence:** [Narrative 7][N7]; [Graph C29][GC], E34/E37; [BR-09][D9]; [memory invariant][AI]; [Level 4][L4]; [R007][R7], F11.

**Status:** Draft

## C30 Provider Memory

**Term:** Provider Memory  
**Category:** Memory Concept  
**One-Sentence Summary:** Provider Memory is the context-free, sanctioned surface for cross-execution sharing and continuity.

**Purpose:** Explain information existing beyond one execution without automatically promoting every observation.

**Scope:** The cross-execution layer; "context-free" is retained source language whose detailed meaning is not expanded in the five drafts.

**What It Is Not:** Not Execution Memory, merely a database, universal visibility, unlimited retention or automatic truth/trust.

**Relationships:**
- Contains: None.
- Contained By: [Memory](#c07-memory) (E35).
- Explains: [Memory Boundary](#c31-memory-boundary), cross-execution side (E38).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Memory](#c07-memory), [Memory Boundary](#c31-memory-boundary).

**Audience Notes:**
- End User: Explains continuity without promising every execution sees everything.
- Administrator: Keeps sharing separate from unspecified access and retention rules.
- Developer: Separates provider-layer responsibility from a backend choice.
- AI Engineer: Distinguishes promoted material from private reasoning state.
- Architect: Preserves the context distinction and its unresolved detail.
- Executive: Avoids equating persistent knowledge with trusted knowledge.
- Manager: Separates shared conclusions from automatic approval.
- Technical Enthusiast: Explains continuity beyond one execution without storage reduction.

**Evidence:** [Narrative 7][N7]; [Graph C30][GC], E35/E38; [BR-09][D9]; [memory invariant][AI]; [Level 4][L4]; [R007][R7], F11.

**Status:** Draft

## C31 Memory Boundary

**Term:** Memory Boundary  
**Category:** Boundary Concept  
**One-Sentence Summary:** Memory Boundary mediates movement between memory contexts, including promotion, restoration, attribution and identity carriage.

**Purpose:** Keep movement and interpretation controlled and visible rather than automatic.

**Scope:** A first-class boundary owned by neither memory layer; this account does not specify detailed policies or assign another owner.

**What It Is Not:** Not storage synchronisation, a third storage technology or the Engine Boundary model imported wholesale.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: [Execution Memory](#c29-execution-memory) (E37); [Provider Memory](#c30-provider-memory) (E38).
- Depends On: None.
- Participates In: [Memory](#c07-memory), mediated movement (E36).
- Governs: None.
- Governed By: None.

**Related Terms:** [Memory](#c07-memory), [Execution Memory](#c29-execution-memory), [Provider Memory](#c30-provider-memory).

**Audience Notes:**
- End User: Explains why private material is not shared invisibly.
- Administrator: Identifies attribution and identity questions without inventing policy.
- Developer: Distinguishes semantic mediation from copying bytes.
- AI Engineer: Connects private reasoning with controlled promotion and restoration.
- Architect: Preserves the boundary without assigning ownership to either layer.
- Executive: Explains why continuity needs more than persistence.
- Manager: Keeps tentative work distinct from promoted material.
- Technical Enthusiast: Highlights interpretation as well as transport.

**Evidence:** [Narrative 7][N7]; [Graph C31][GC], E36-E38; [BR-10][D10]; [architect route/memory invariant][AM]; [Level 4][L4]; [R007][R7], F11.

**Status:** Draft

## C32 Authority Domains

**Term:** Authority Domains  
**Category:** Federation Concept  
**One-Sentence Summary:** Authority Domains are independently authoritative contexts whose crossing defines the federation concern.

**Purpose:** Identify the relevant separation without substituting machine or storage boundaries.

**Scope:** Independent authority and actual interaction across it; domain granularity and implementation are not specified here.

**What It Is Not:** Not simply several machines, named locations or automatic shared authority.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

Incoming edge, original direction: Federation Depends On Authority Domains, with an actual crossing required (E39).

**Related Terms:** [Federation](#c08-federation).

**Audience Notes:**
- End User: Separates remote participation from shared control.
- Administrator: Frames which authority boundary an interaction crosses.
- Developer: Prevents network placement alone establishing federation.
- AI Engineer: Keeps participant location separate from authority scope.
- Architect: Supplies the condition needed to explain federation.
- Executive: Preserves local accountability during cooperation.
- Manager: Separates collaboration from transfer of decision rights.
- Technical Enthusiast: Explains why two named domains alone are insufficient.

**Evidence:** [Narrative 8][N8]; [Graph C32][GC], E39; [BR-11][D11]; [federation invariant][AI]; [Level 4][L4]. Basis: R003/R004/F12.

**Status:** Draft

## C33 Programme Records

**Term:** Programme Records  
**Category:** Programme Concept  
**One-Sentence Summary:** Programme Records preserve recorded evolution and reasoning distinct from working or staging material.

**Purpose:** Make decisions, objections and historical development understandable over time.

**Scope:** Recorded programme history in its stated authority scope, not a universal precedence rule.

**What It Is Not:** Not Working State or any artefact automatically promoted by its existence.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Fugue](#c10-fugue), preserving programme reasoning/history (E41).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Fugue](#c10-fugue).

**Audience Notes:**
- End User: Provides context for why the platform changed.
- Administrator: Keeps historical records separate from present execution permission.
- Developer: Makes contribution rationale and recorded change discoverable.
- AI Engineer: Distinguishes assessment evidence from approved conclusions.
- Architect: Preserves rationale without replacing architectural authority.
- Executive: Supports examination of change lineage without guaranteeing outcomes.
- Manager: Makes decision and programme history understandable.
- Technical Enthusiast: Opens the historical account beyond current implementation.

**Evidence:** [Narrative 9][N9]; [Graph C33][GC], E41; [manager route][AM]; [Level 5][L5]. Basis: R008/F14; no dedicated BR entry.

**Status:** Draft

## C34 Working State

**Term:** Working State  
**Category:** Programme Concept  
**One-Sentence Summary:** Working State has a current reconstruction or staging role rather than automatically being a permanent programme record.

**Purpose:** Separate work in progress from recorded programme history.

**Scope:** Current/staging roles in their recorded context; no universal precedence across every record type is inferred.

**What It Is Not:** Not Programme Records or automatic historical-record authority.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Fugue](#c10-fugue), current/staging role only (E42).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Fugue](#c10-fugue).

**Audience Notes:**
- End User: Distinguishes current preparation from settled recorded history.
- Administrator: Avoids mistaking a staging artefact for execution authority.
- Developer: Keeps working material separate from record promotion.
- AI Engineer: Separates ongoing assessment from programme conclusions.
- Architect: Preserves current-state and historical-record scopes.
- Executive: Prevents provisional work being presented as accepted change.
- Manager: Distinguishes programme work in progress from permanent records.
- Technical Enthusiast: Makes the evolution process visible without flattening its records.

**Evidence:** [Narrative 9][N9]; [Graph C34][GC], E42; [manager route][AM]; [Level 5][L5]. Basis: F14/F15; no dedicated BR entry.

**Status:** Draft

## C35 Personas

**Term:** Personas  
**Category:** Cognition Concept  
**One-Sentence Summary:** Personas express differing reasoning perspectives, priorities, concerns and interpretive preferences.

**Purpose:** Explain how unlike perspectives can contribute without requiring immediate consensus.

**Scope:** One expression of perspectives in the cognition account, not a measured effectiveness result.

**What It Is Not:** Not an independent grant of Host authority or proof that more participants improve decisions.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: [Cognition](#c05-cognition), perspective contribution (E43).
- Governs: None.
- Governed By: None.

**Related Terms:** [Cognition](#c05-cognition).

**Audience Notes:**
- End User: Explains differing views on the same question.
- Administrator: Separates a reasoning perspective from authority or identity control.
- Developer: Names a contribution to cognition without inventing an API.
- AI Engineer: Provides a direct term for perspective-driven reasoning.
- Architect: Keeps perspective expression separate from Host responsibility.
- Executive: Explains contributions without promising better recommendations.
- Manager: Distinguishes differing viewpoints from authorised decisions.
- Technical Enthusiast: Supports exploration of challenge and dissent beside agreement.

**Evidence:** [Narrative 3][N3], [5][N5]; [Graph C35][GC], E43; [End User/AI Engineer routes][AM]; [Level 2][L2]. Basis: R001/R009; no dedicated BR entry.

**Status:** Draft

## C36 Scena

**Term:** Scena  
**Category:** Language Concept  
**One-Sentence Summary:** Scena is a named declaration/execution concept used in the later explanation of Chord.

**Purpose:** Provide a language-level example after the platform foundation.

**Scope:** The declaration role recorded by C36/E44; syntax and lifecycle mechanics are not explained in these five drafts.

**What It Is Not:** Not Chorais as a whole or a first-contact prerequisite.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Chord](#c03-chord), later declaration example (E44).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Chord](#c03-chord).

**Audience Notes:**
- End User: Can defer language detail without losing the platform purpose.
- Administrator: Distinguishes declaration terminology from execution permission.
- Developer: Identifies a later language term requiring deeper reference.
- AI Engineer: Separates a declaration concept from reasoning capability.
- Architect: Avoids making a language example the platform boundary model.
- Executive: Can understand purpose without learning this construct.
- Manager: Does not need its mechanics to understand programme evolution.
- Technical Enthusiast: Offers a later route into the language account.

**Evidence:** [Graph C36][GC], E44; [Level 2][L2]; [developer route as family context][AM]. Basis: R002/F01/F03 via [source register][SR]. No standalone Narrative explanation or BR entry.

**Status:** Draft

## C37 EffectiveIR

**Term:** EffectiveIR  
**Category:** Execution Concept  
**One-Sentence Summary:** EffectiveIR is the execution-preparation representation used as a later Runtime example.

**Purpose:** Illustrate preparation for execution after the basic role distinction is understood.

**Scope:** C37/E45's representation role; the drafts do not specify its full shape or transformation pipeline.

**What It Is Not:** Not the platform, all Runtime responsibilities or an introductory prerequisite.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: [Runtime](#c04-runtime), preparation example only (E45).
- Explained By: None.
- Depends On: None.
- Participates In: None.
- Governs: None.
- Governed By: None.

**Related Terms:** [Runtime](#c04-runtime).

**Audience Notes:**
- End User: Can defer representation detail while understanding performed work.
- Administrator: Avoids making compiler detail necessary for the control question.
- Developer: Points to later execution-preparation reference.
- AI Engineer: Separates execution representation from reasoning.
- Architect: Keeps one preparation example from becoming the whole runtime model.
- Executive: Does not need this detail for the platform purpose.
- Manager: Can understand decision lineage without compiler internals.
- Technical Enthusiast: Provides a later technical route without inventing a pipeline.

**Evidence:** [Graph C37][GC], E45; [Level 2][L2]; [developer technical-depth context][AM]. Basis: R002/F01/F03 via [source register][SR]. No standalone Narrative explanation or BR entry.

**Status:** Draft

## C38 Envelopes

**Term:** Envelopes  
**Category:** Boundary Concept  
**One-Sentence Summary:** Envelopes carry meaning across the engine integration exchange.

**Purpose:** Name the exchange-carriage role in the boundary model.

**Scope:** C38/E21's engine-seam account; payload fields and protocol mechanics are not specified here.

**What It Is Not:** Not the Host's authority decision or an invented exchange schema.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: [Engine Boundaries](#c09-engine-boundaries), exchange carriage (E21).
- Governs: None.
- Governed By: None.

**Related Terms:** [Engine Boundaries](#c09-engine-boundaries).

**Audience Notes:**
- End User: Shows that carrying a request is distinct from deciding it.
- Administrator: Locates an exchange concern without promising complete observability.
- Developer: Points to the exchange contract without inventing fields.
- AI Engineer: Separates capability requests from reasoning implementation.
- Architect: Places exchange carriage within the responsibility model.
- Executive: Keeps technical communication separate from decision authority.
- Manager: Distinguishes carried information from programme approval.
- Technical Enthusiast: Names how meaning crosses an integration seam.

**Evidence:** [Graph C38][GC], E21; [BR-06 as responsibility context][D6]; [Level 4][L4]; [boundary-family audience projection][AM]. Basis: F06 via [source register][SR]. No Narrative term definition or dedicated BR entry.

**Status:** Draft

## C39 Participants

**Term:** Participants  
**Category:** Participation Concept  
**One-Sentence Summary:** Participants are people, systems, tools, services and knowledge-source contributors to governed platform activity.

**Purpose:** Explain organised contributions without reducing intelligence to one model.

**Scope:** Different roles and responsibilities under relevant constraints.

**What It Is Not:** Not a claim that contributors are equally autonomous, trustworthy or authorised.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: [Chorais](#c01-chorais), constrained contributions (E46).
- Governs: None.
- Governed By: None.

**Related Terms:** [Chorais](#c01-chorais).

**Audience Notes:**
- End User: Explains whose contributions inform an answer.
- Administrator: Separates who contributes from who is permitted.
- Developer: Frames contributors beyond one implementation type.
- AI Engineer: Distinguishes perspectives and capability roles without equal authority.
- Architect: Keeps participation from implying ownership.
- Executive: Makes contribution and accountability different questions.
- Manager: Separates involvement from decision rights.
- Technical Enthusiast: Opens the multi-participant premise without outcome guarantees.

**Evidence:** [Narrative 2-3][N3]; [Graph C39][GC], E46; [End User route/invariant 2][AM]; [Levels 1][L1]/[2][L2]. Basis: R001/R009; no dedicated BR entry.

**Status:** Draft

## C40 Providers

**Term:** Providers  
**Category:** Participation Concept  
**One-Sentence Summary:** Providers are capability participants in the illustrative selection account.

**Purpose:** Give a concrete capability-participation example for the shared provider-adoption question.

**Scope:** The foundations' illustrative provider role; no complete provider taxonomy or interface is established here.

**What It Is Not:** Not automatic permission because capability is available, and not the Provider Memory layer merely because the names share a word.

**Relationships:**
- Contains: None.
- Contained By: None.
- Explains: None.
- Explained By: None.
- Depends On: None.
- Participates In: [Chorais](#c01-chorais), illustrative capability contribution (E47).
- Governs: None.
- Governed By: None.

**Related Terms:** [Chorais](#c01-chorais).

**Audience Notes:**
- End User: Makes the shared evaluation question concrete.
- Administrator: Separates available capability from permitted participation.
- Developer: Provides a participant example without an invented provider API.
- AI Engineer: Separates capability choice from reasoning effectiveness.
- Architect: Keeps the example within authority and participation boundaries.
- Executive: Distinguishes evaluating a provider from approving adoption.
- Manager: Keeps recommendation and adoption decision separate.
- Technical Enthusiast: Connects the scenario with governed participation.

**Evidence:** [Narrative 2][N2], [6][N6]; [Graph C40][GC], E47; [shared audience scenario][AS]; [Level 3 as family placement][L3]. Basis: R005/R007; no dedicated BR entry or complete taxonomy.

**Status:** Draft

## Companion indexes and evidence discipline

- [LX-02 Anti-Collapse Index](LX-02-anti-collapse-index-draft.md): distinctions,
  not additional graph edges or evidence of recurring confusion.
- [LX-03 Relationship Index](LX-03-relationship-index-draft.md): original scoped triples.
- [LX-04 Audience Visibility Matrix](LX-04-audience-visibility-matrix-draft.md):
  reading placements and five terminology clusters, not technical dependencies.
- [LX-05 Terminology Gap Report](LX-05-terminology-gap-report-draft.md): thin
  explanations, limited audience evidence and unresolved boundaries.

F/R identifiers are upstream provenance through the [source register][SR].
The register and relevant passages in R004/R006/R007/R009/R010 were consulted;
this is not a fresh audit of every primary document or an authority act.
R004's authority clarification and R006's replay clarification are retained.
Ratified labels on upstream sources do not make these entries Ratified.

[N1]: ../../../../docs/foundations/foundations-narrative-draft.md#1-what-is-chorais
[N2]: ../../../../docs/foundations/foundations-narrative-draft.md#2-why-chorais-exists
[N3]: ../../../../docs/foundations/foundations-narrative-draft.md#3-organised-intelligence
[N4]: ../../../../docs/foundations/foundations-narrative-draft.md#4-governance-first
[N5]: ../../../../docs/foundations/foundations-narrative-draft.md#5-chord-runtime-and-cognition
[N6]: ../../../../docs/foundations/foundations-narrative-draft.md#6-registry-and-participation
[N7]: ../../../../docs/foundations/foundations-narrative-draft.md#7-memory-and-continuity
[N8]: ../../../../docs/foundations/foundations-narrative-draft.md#8-federation-and-authority
[N9]: ../../../../docs/foundations/foundations-narrative-draft.md#9-fugue-and-evolution
[NU]: ../../../../docs/foundations/foundations-narrative-draft.md#unresolved-uncertainties
[GC]: ../../../../docs/foundations/foundation-concept-graph-draft.md#3-concept-catalogue
[GE]: ../../../../docs/foundations/foundation-concept-graph-draft.md#4-edge-catalogue
[AM]: ../../../../docs/foundations/audience-translation-matrix-draft.md#1-translation-matrix
[AS]: ../../../../docs/foundations/audience-translation-matrix-draft.md#2-shared-example-should-an-organisation-adopt-a-new-ai-provider
[AI]: ../../../../docs/foundations/audience-translation-matrix-draft.md#3-invariants
[D1]: ../../../../docs/foundations/boundary-register-draft.md#br-01-registry--registryhub
[D2]: ../../../../docs/foundations/boundary-register-draft.md#br-02-discovery--selection
[D3]: ../../../../docs/foundations/boundary-register-draft.md#br-03-selection--resolution
[D4]: ../../../../docs/foundations/boundary-register-draft.md#br-04-registry-identity--authority
[D5]: ../../../../docs/foundations/boundary-register-draft.md#br-05-host-authority--engine-capability
[D6]: ../../../../docs/foundations/boundary-register-draft.md#br-06-boundary-translation--governance
[D7]: ../../../../docs/foundations/boundary-register-draft.md#br-07-freeze--replay
[D8]: ../../../../docs/foundations/boundary-register-draft.md#br-08-replay--restart
[D9]: ../../../../docs/foundations/boundary-register-draft.md#br-09-execution-memory--provider-memory
[D10]: ../../../../docs/foundations/boundary-register-draft.md#br-10-memory-boundary--storage-synchronisation
[D11]: ../../../../docs/foundations/boundary-register-draft.md#br-11-federation--multiple-machines
[D12]: ../../../../docs/foundations/boundary-register-draft.md#br-12-runtime-governance--architectural-governance--programme-governance
[L1]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-1---foundations
[L2]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-2---execution
[L3]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-3---participation
[L4]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-4---boundaries
[L5]: ../../../../docs/foundations/documentation-entry-framework-draft.md#level-5---programme
[SR]: ../../../../design-concerns/candidates/chorais-foundations-01/candidate-interviews/foundations.json
[R4]: ../../../../design-concerns/candidates/chorais-foundations-01/interview-sessions/responses/chf-r004.md
[R6]: ../../../../design-concerns/candidates/chorais-foundations-01/interview-sessions/responses/chf-r006.md
[R7]: ../../../../design-concerns/candidates/chorais-foundations-01/interview-sessions/responses/chf-r007.md
