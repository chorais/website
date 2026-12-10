// Candidate diagram render pipeline: the mermaid blocks authored inside drafted
// lexicon entries (lattice/design-concerns/lexicon/*.md) are the authoring
// source; the committed SVG assets in website/lattice/assets/diagrams/ are the
// canonical render used by the generated pages. Run this before generate.mjs —
// compile() refuses to build if a rendered asset is missing. The SVGs are
// candidate artefacts only: they carry Draft status in their metadata and never
// acquire canonical diagram standing (publication rules 7 and 9).
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import zlib from 'node:zlib';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE = path.resolve(HERE, '../..');
const ASSETS_DIR = path.join(HERE, 'assets', 'diagrams');
const LEXICON_DIR = path.join(WORKSPACE, 'lattice', 'design-concerns', 'lexicon');
const GRAPH_GZ = path.join(WORKSPACE, 'lattice', 'design-concerns', 'generated', 'docs-v1', 'content-graph.json.gz');
const THEME = path.join(WORKSPACE, 'lattice', 'design-concerns', 'lattice-theme.md');

const sha256 = value => crypto.createHash('sha256').update(value).digest('hex');

// content-graph.json.gz is never inflated on disk (GitHub rejects >100 MB
// blobs); the graph revision is read from the gzip stream in memory.
const sourceGraphRevision = JSON.parse(zlib.gunzipSync(fs.readFileSync(GRAPH_GZ)).toString('utf8')).graph_revision;
const themeRevision = sha256(fs.readFileSync(THEME));
const generated = new Date().toISOString();

const entries = fs.readdirSync(LEXICON_DIR).filter(name => name.endsWith('.md')).sort((a, b) => a.localeCompare(b, 'en'));
if (!entries.length) throw new Error(`No drafted lexicon entries found in ${LEXICON_DIR}`);

fs.mkdirSync(ASSETS_DIR, {recursive: true});
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'lattice-diagrams-'));
const puppeteerConfig = path.join(scratch, 'puppeteer.json');
fs.writeFileSync(puppeteerConfig, JSON.stringify({args: ['--no-sandbox']}));
// securityLevel loose is required for `click <node> href "..."` statements to
// be emitted into the rendered SVG. Pages embed the SVG as an <object>, and an
// anchor without a target navigates the object's own browsing context; every
// anchor therefore gets target="_top" so a click replaces the whole page. The
// links are internal to the docs site, so no new-tab behaviour is wanted.
const mermaidConfig = path.join(scratch, 'mermaid.json');
fs.writeFileSync(mermaidConfig, JSON.stringify({securityLevel: 'loose'}));

const diagrams = [];
try {
  for (const name of entries) {
    const term = name.replace(/\.md$/, '');
    const content = fs.readFileSync(path.join(LEXICON_DIR, name), 'utf8');
    const lines = content.split('\n');
    const heading = lines.findIndex(line => /^## Diagram\s*$/.test(line));
    if (heading < 0) throw new Error(`Lexicon entry lacks a Diagram section: ${name}`);
    let end = heading + 1;
    while (end < lines.length && !/^##\s/.test(lines[end])) end++;
    const mermaid = lines.slice(heading + 1, end).join('\n').match(/```mermaid\n([\s\S]*?)```/)?.[1];
    if (!mermaid) throw new Error(`Lexicon entry Diagram section lacks a mermaid block: ${name}`);
    if (/-->|==>/.test(mermaid)) throw new Error(`Candidate diagram carries a solid edge: ${name}`);
    const input = path.join(scratch, `${term}.mmd`);
    const output = path.join(ASSETS_DIR, `${term}.svg`);
    fs.writeFileSync(input, `${mermaid}\n`);
    const result = spawnSync('npx', ['--yes', '@mermaid-js/mermaid-cli', '-i', input, '-o', output,
      '-t', 'dark', '-b', 'transparent', '-c', mermaidConfig, '--puppeteerConfigFile', puppeteerConfig], {stdio: 'inherit'});
    if (result.status !== 0) throw new Error(`mermaid-cli failed for ${term} (exit ${result.status})`);
    let svg = fs.readFileSync(output, 'utf8').replaceAll('<a ', '<a target="_top" ');
    const open = svg.indexOf('<svg');
    const close = svg.indexOf('>', open);
    if (open < 0 || close < 0) throw new Error(`Rendered SVG lacks an <svg> tag: ${term}`);
    const viewBox = svg.slice(open, close).match(/viewBox="([^"]+)"/)?.[1];
    if (!viewBox) throw new Error(`Rendered SVG lacks a viewBox: ${term}`);
    const metadata = `<!-- candidate diagram; generated ${generated} by render-diagrams.mjs; source: lattice/design-concerns/lexicon/${term}.md; source_graph_revision: ${sourceGraphRevision}; theme_revision: ${themeRevision}; status: Draft; not canonical -->`;
    svg = svg.slice(0, close + 1) + '\n' + metadata + svg.slice(close + 1);
    fs.writeFileSync(output, svg);
    diagrams.push({concept: term, source: `lattice/design-concerns/lexicon/${term}.md`, sha256: sha256(svg), viewBox});
    console.log(`rendered assets/diagrams/${term}.svg`);
  }
} finally {
  fs.rmSync(scratch, {recursive: true, force: true});
}

const manifest = {
  generated,
  generator: 'render-diagrams.mjs',
  source_graph_revision: sourceGraphRevision,
  theme_revision: themeRevision,
  status: 'Draft — candidate diagrams derived from drafted lexicon entries; no canonical standing',
  diagrams,
};
fs.writeFileSync(path.join(ASSETS_DIR, 'diagram-manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`rendered ${diagrams.length} candidate diagrams; manifest written`);
