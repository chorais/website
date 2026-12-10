# Lattice evidence-aware V1 documentation

This generator implements DOCS-V1-GENERATION-01. It publishes a local,
deployable static subsite without changing the existing Chorais site,
custom content, interview sources or governance records. Deployment to a
remote host is not performed by the generator.

## Quick start for developers

With the website, lattice and chorais repositories checked out alongside one
another, `lattice/docs.sh` wraps regeneration and serving:

```sh
website/lattice/docs.sh regenerate   # rebuild graph + static site
website/lattice/docs.sh test         # run acceptance tests (AT-01..AT-16)
website/lattice/docs.sh verify       # regenerate, then test
website/lattice/docs.sh serve        # serve at http://127.0.0.1:8768/lattice/generated/
website/lattice/docs.sh serve --fresh 9000   # regenerate, then serve on port 9000
```

`regenerate` passes any extra arguments through to `generate.mjs` (see the
regeneration specification below). `serve` regenerates automatically if the
site has not been generated yet; the default port is 8768.

## Generate

Requires Node.js 18 or later; generation itself needs no packages or network
access. Rendering candidate lexicon diagrams requires `@mermaid-js/mermaid-cli`
(see below). Place the website, lattice and chorais repositories alongside one
another:

```sh
node website/lattice/render-diagrams.mjs   # renders candidate lexicon diagram SVGs (one-time per lexicon change; uses npx)
node website/lattice/generate.mjs
node --test website/lattice/generate.test.mjs
```

From this repository:

```sh
node lattice/generate.mjs
node --test lattice/generate.test.mjs
```

Open `lattice/generated/index.html` through an HTTP static server. For
example, from this repository:

```sh
python -m http.server 8768 --bind 127.0.0.1 --directory lattice/generated
```

The existing GitHub Pages workflow uploads the repository as static files.
The subsite is available at `lattice/generated/` within that deployment.
No edits to the root site, configuration or workflow are required.

## Regeneration specification

The default acquisition root is the common parent of the three repositories.
An alternative root, graph directory and output directory may be supplied:

```sh
node lattice/generate.mjs --workspace /path/to/parent
node lattice/generate.mjs --render-only
node lattice/generate.mjs --render-only --output /tmp/lattice-v1-generated
```

`--render-only` requires an existing validated content graph. It does not
reconstruct definitions from source code. The complete pipeline first
acquires source records, compiles a Draft documentation graph, then renders.
Missing required inventories, controlling records or theme fail the build.

Inputs include all existing discovery/candidate records, Lattice implementation
documentation, the ADR corpus and the ECOS-F Markdown history (Shared
Understanding, PSU, implementation architecture, authority, reviews,
reconciliations and lifecycle records). Explicit baseline citations and
the selected SIG comparison passages are acquired too. No source corpus
is reinterpreted as a new lexicon; no fresh discovery/interview programme
is run. An unavailable cited path is recorded, never filled with invented
content. Git internals, arbitrary external files, symlinks, databases,
audit streams and dependency trees are not acquired.

Versioned graph outputs are under
`lattice/design-concerns/generated/docs-v1/` in the sibling Lattice repository.
They include content-graph, concept-map, pattern-map, journey-map,
audience-map, navigation-model and graph-health metadata. Existing discovery
outputs remain unchanged. Graph sparsity is reported, not repaired with
unsupported relationships.

All website output is under `website/lattice/generated/`. It includes:

- All nine required site areas, 38 discovered concept pages and supporting
  pattern, journey, story and implementation-reference projections, plus
  candidate lexicon pages for the Required Initial Lexicon entries.
- Source views with exact text, line anchors, original status and byte hashes.
- Machine-readable page metadata, source inventory, classification index,
  concept, interview, evidence and gap registries.
- Local search, navigation, schema, validation and regeneration reports.
- A generation manifest listing owned output paths and source hashes.

The schema and templates implement Addendum C plus the shared skill metadata
fields. Display labels use spaces; serialized enums use `WorkingPosition`
and `MissingEvidence`. Every page is either Publish or PublishWithWarning.
No InternalOnly source is selected by this V1 acquisition policy.

The timestamp defaults to the commission's reproducible snapshot timestamp,
not the wall-clock execution time. Set `SOURCE_DATE_EPOCH` to select a
different reproducible build timestamp. Identical sources, policy, generator
and timestamp reproduce the same site bytes. Input hashes identify actual
working-tree bytes, including uncommitted inputs; Git HEAD is not treated as
an adequate snapshot.

Rendering never writes semantic sources. It verifies all acquired source
hashes before writing output. Regeneration may replace only paths owned by
its previous manifest; unowned conflicting files fail explicitly. Stale
owned files are removed individually, with containment checks. Custom content
is outside the output tree and is never read as authoritative generated state.
If the generated tree is absent, a complete source build recreates it.

## Acceptance and interpretation

## Candidate lexicon diagrams

Drafted lexicon entries (`lattice/design-concerns/lexicon/*.md`) carry a
mermaid block in their Diagram section as the authoring source. The generator
`render-diagrams.mjs` renders each block with mermaid-cli into
`website/lattice/assets/diagrams/<term>.svg`, injects Draft-status metadata
(source entry, source graph revision and theme revision) into the SVG, and
writes `assets/diagrams/diagram-manifest.json`. Run it before generating or
testing whenever a lexicon entry changes: `compile()` fails explicitly if a
rendered asset is missing, and AT-17 verifies every entry has its asset. The
committed SVGs are the canonical render used by pages; the mermaid text stays
visible on the page for provenance. Diagram edges are dashed candidate
associations without per-edge labels; non-self nodes carry `click` statements
that mermaid renders into the SVG as anchors (`../../concepts/<id>.html`,
asset-relative) so the embedded diagrams navigate between concept pages. The
pages embed the SVG as an `<object>` (interactive) with an `<img>` fallback;
hrefs inside the SVG resolve relative to `assets/diagrams/`, so they work in
the embedded object but not when the SVG is opened standalone from the site
root. These diagrams are candidate artefacts
only and never acquire canonical standing (publication rules 7 and 9).

## Acceptance and interpretation

The build executes AT-01 through AT-17 before writing a successful release
manifest. Tests also exercise negative cases: missing provenance, altered
claims, authority escalation, missing Draft warnings and invalid metadata.
These checks certify projection behaviour, not semantic correctness.

Publication status, lifecycle, evidence strength and authority assignment are
independent. TEN's Working Position badge applies to the explicitly accepted
Level 2 account only; it does not ratify the retained Draft semantic outputs.
AUTH remains Held, SIG Active, TOP Complete and TEN Closed.

Gap counts are source-record units, not counts of unique unresolved semantic
issues. Structured uncertainty fields and Markdown uncertainty-bearing lines
are retained exactly. Repeated, historical, qualified and negated mentions
remain labelled context references. Historical preparation snapshots never
override current closure/hold records.

The fonts specified by the existing theme are named in CSS with local
fallbacks; no remote font or analytics requests are made. Canonical diagrams,
observed product journeys and approved examples are not generated to fill
missing evidence.
