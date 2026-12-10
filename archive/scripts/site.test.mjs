import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import MarkdownIt from 'markdown-it';
import {
  siteRoot, repoRoot, read, source, paths, loadModel, digest, stripMetadata, slug
} from './model.mjs';

const manifestPath = path.join(siteRoot, 'generation-manifest.json');
const manifest = JSON.parse(read(manifestPath));
const model = loadModel();
const outputRoot = path.join(siteRoot, 'dist');
const build = JSON.parse(read(path.join(outputRoot, 'build-manifest.json')));
const md = new MarkdownIt({html: false});
const html = file => read(path.join(outputRoot, file.replace(/\.md$/, '.html')));
const body = file => stripMetadata(read(path.join(siteRoot, file)));
const decode = text => text.replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const outputPages = new Set(manifest.pages.map(page => page.file.replace(/\.md$/, '.html')));
const ids = new Map([...outputPages].map(file => [file,
  new Set([...read(path.join(outputRoot, file)).matchAll(/\bid="([^"]+)"/g)].map(match => match[1]))]));

test('all source snapshots and the existing Lexicon remain unchanged', () => {
  assert.equal(Object.keys(manifest.inputs).length, 74);
  for (const [file, hash] of Object.entries(manifest.inputs)) assert.equal(digest(source(file)), hash, file);
  assert.equal(digest(source(paths.entry)), 'f99223d334040d6694b2b8d4217286f411509b7c6953e18a48c732d1f4fe2353');
  assert.equal(build.generation_manifest_sha256, digest(read(manifestPath)));
  for (const [file, hash] of Object.entries(build.outputs)) {
    assert.equal(digest(read(path.join(outputRoot, file))), hash, file);
  }
});

test('every concept keeps its exact definition and original incident edge scopes', () => {
  assert.equal(manifest.concepts.length, 40);
  assert.deepEqual(manifest.edges, model.edges);
  assert.equal(manifest.edges.length, 47);
  for (const concept of model.concepts) {
    const text = body(concept.file);
    assert.equal(text.match(/## Definition\n\n(.+)\n/)[1], concept.definition, concept.id);
    assert.ok(text.includes(`**Scope:** ${concept.scope}`));
    assert.ok(text.includes(`**What It Is Not:** ${concept.not}`));
    for (const edge of model.edges.filter(edge => edge.from === concept.id || edge.to === concept.id)) {
      assert.ok(text.includes(edge.scope), concept.id + ' ' + edge.id);
      assert.ok(text.includes(edge.support), concept.id + ' ' + edge.id);
    }
    for (const heading of ['Definition', 'Related Concepts', 'Key Distinctions', 'Relevant Evidence', 'Current Status']) {
      assert.ok(text.includes('## ' + heading), concept.id + ' ' + heading);
    }
  }
  const relationships = body('relationships/index.md');
  assert.equal([...relationships.matchAll(/^## E\d{2}$/gm)].length, 47);
});

test('all distinctions, findings, reservations and historical blocker states survive projection', () => {
  const distinctions = body('distinctions/anti-collapse-index.md');
  assert.equal([...distinctions.matchAll(/^## AC-\d{2}$/gm)].length, 63);
  for (const constraint of model.constraints) {
    assert.ok(distinctions.includes(`**Distinction:** ${constraint.distinction}`), constraint.id);
    assert.ok(distinctions.includes(constraint.rationale), constraint.id);
  }
  for (let i = 1; i <= 10; i++) {
    assert.ok(body('evidence/reservations.md').includes('RSV-' + String(i).padStart(2, '0')));
  }
  for (let i = 1; i <= 13; i++) {
    assert.ok(body('evidence/knowledge-findings.md').includes('## KGF-' + String(i).padStart(2, '0')));
  }
  for (let i = 1; i <= 3; i++) assert.ok(body('evidence/foundations-review.md').includes('## FND-0' + i));
  const sourceRows = source(paths.pr2).split('\n').filter(line => /^\| PRB-\d{2} \|/.test(line));
  const projectedRows = body('publication/blockers.md').split('\n').filter(line => /^\| PRB-\d{2} \|/.test(line));
  assert.equal(projectedRows.length, 6);
  for (let i = 0; i < 6; i++) {
    const before = sourceRows[i].split('|'), after = projectedRows[i].split('|');
    assert.equal(after.at(-2), before.at(-2), 'Blocker status changed');
    assert.equal(after[5], before[5], 'Historical severity changed');
  }
  assert.ok(body('publication/review-status.md').includes('Satisfied for wording only'));
  assert.ok(body('publication/current-state.md').includes('not an Outcome C/D decision'));
});

test('every page visibly carries status, authority limits, source metadata and return controls', () => {
  for (const page of manifest.pages) {
    const raw = read(path.join(siteRoot, page.file)), rendered = html(page.file);
    for (const label of ['DRAFT / PRE-RC / PENDING REVIEW', 'No publication approval.',
      'No authority approval.', 'No implementation guarantee.']) {
      assert.ok(raw.includes(label), page.file + ': ' + label);
      assert.ok(rendered.includes(label), page.file + ': rendered ' + label);
    }
    for (const key of ['title', 'generated_at', 'generator_revision', 'source_revision',
      'graph_revision', 'category', 'audience', 'generated_from']) {
      assert.ok(new RegExp('^' + key + ':', 'm').test(raw), page.file + ': ' + key);
    }
    for (const destination of ['publication/review-status.html', 'evidence/reservations.html',
      'evidence/companion.html', 'master-index.html', 'learning/index.html']) {
      const expected = path.posix.relative(path.posix.dirname(page.file), destination);
      assert.ok(rendered.includes(`href="${expected}"`), page.file + ': ' + destination);
    }
    assert.ok(rendered.includes('Skip to content'));
    assert.ok(!/<script\b|https?:\/\/|<iframe\b|<img\b/.test(rendered), page.file + ': unexpected network/script dependency');
  }
});

test('all Markdown links resolve and all exported HTML anchors/assets stay inside the portable bundle', () => {
  let markdownTargets = 0, htmlTargets = 0;
  const visit = tokens => tokens.flatMap(token => [token, ...visit(token.children || [])]);
  for (const page of manifest.pages) {
    const tokens = visit(md.parse(body(page.file), {}));
    for (const token of tokens.filter(token => token.type === 'link_open')) {
      const href = decode(token.attrGet('href'));
      assert.ok(!/^[a-z]+:/i.test(href), page.file + ': ' + href);
      const [target, anchor] = href.split('#');
      const resolved = path.resolve(siteRoot, path.dirname(page.file), target || path.basename(page.file));
      assert.ok(fs.existsSync(resolved), page.file + ': ' + href);
      if (anchor) {
        const content = read(resolved);
        const headings = [...content.matchAll(/^#{1,6} (.+)$/gm)].map(match => slug(match[1]));
        assert.ok(headings.includes(anchor), page.file + ': source anchor ' + href);
      }
      markdownTargets++;
    }
    const currentHtml = page.file.replace(/\.md$/, '.html');
    for (const match of html(page.file).matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const href = decode(match[1]);
      assert.ok(!/^[a-z]+:|^\/\//i.test(href), currentHtml + ': ' + href);
      const [target, anchor] = href.split('#');
      const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(currentHtml),
        target || path.posix.basename(currentHtml)));
      assert.ok(!resolved.startsWith('../') && !path.posix.isAbsolute(resolved), currentHtml + ': bundle escape ' + href);
      assert.ok(fs.existsSync(path.join(outputRoot, resolved)), currentHtml + ': missing ' + href);
      if (anchor) assert.ok(ids.get(resolved)?.has(anchor), currentHtml + ': missing anchor ' + href);
      htmlTargets++;
    }
    const allIds = [...html(page.file).matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    assert.equal(allIds.length, new Set(allIds).size, page.file + ': duplicate HTML id');
  }
  console.log(`Checked ${markdownTargets} Markdown targets and ${htmlTargets} portable HTML targets.`);
});

test('all pages are reachable from Home and every concept can reach review, reservations and AM status', () => {
  const graph = new Map([...outputPages].map(file => [file,
    [...read(path.join(outputRoot, file)).matchAll(/href="([^"#]+)(?:#[^"]*)?"/g)]
      .map(match => path.posix.normalize(path.posix.join(path.posix.dirname(file), decode(match[1]))))
      .filter(target => outputPages.has(target))]));
  const reach = start => {
    const seen = new Set(), pending = [start];
    while (pending.length) {
      const file = pending.pop();
      if (!seen.has(file)) {
        seen.add(file);
        pending.push(...graph.get(file));
      }
    }
    return seen;
  };
  assert.equal(reach('index.html').size, outputPages.size);
  for (const concept of model.concepts) {
    const reached = reach(concept.file.replace(/\.md$/, '.html'));
    for (const target of ['evidence/findings.html', 'evidence/reservations.html',
      'evidence/am-01.html', 'publication/review-status.html', 'master-index.html']) {
      assert.ok(reached.has(target), concept.id + ': unreachable ' + target);
    }
  }
  for (const journey of model.journeys) {
    assert.ok(fs.existsSync(path.join(outputRoot, journey.file.replace(/\.md$/, '.html'))));
    assert.ok(body(journey.file).includes('reading order only'));
  }
  assert.ok(body('learning/technical-reader.md').includes('not a ninth researched audience'));
});

test('export contains only declared projections and local assets, with honest source notices', () => {
  const walk = directory => fs.readdirSync(directory, {withFileTypes: true}).flatMap(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(file) : [path.relative(outputRoot, file).split(path.sep).join('/')];
  });
  assert.deepEqual(walk(outputRoot).sort(), [...Object.keys(build.outputs), 'build-manifest.json'].sort());
  assert.ok(build.rewritten_source_links.length > 0);
  for (const rewrite of build.rewritten_source_links) {
    assert.ok(ids.get('evidence/sources.html').has(rewrite.notice), rewrite.notice);
  }
  assert.ok(body('evidence/sources.md').includes('not bundled'));
  assert.ok(body('evidence/companion.md').includes('PRB-04 remains Open'));
  assert.ok(!walk(outputRoot).some(file => /(?:node_modules|candidate-interviews|scripts\/|\.jsonl$)/.test(file)));
  for (const file of ['index.html', 'concepts/chorais.html', 'evidence/reservations.html']) {
    assert.ok(html(file.replace(/\.html$/, '.md')).includes('noindex, nofollow'));
  }
});

test('regeneration is deterministic and does not change sources or historical generated inputs', () => {
  const before = read(manifestPath);
  execFileSync(process.execPath, ['scripts/generate.mjs'], {cwd: siteRoot, stdio: 'pipe'});
  assert.equal(read(manifestPath), before);
  for (const [file, hash] of Object.entries(manifest.outputs)) {
    assert.equal(digest(read(path.join(siteRoot, file))), hash, file);
  }
  for (const [file, hash] of Object.entries(manifest.inputs)) assert.equal(digest(source(file)), hash, file);
});

test('build refuses unlisted files instead of silently including them in a distributable export', () => {
  const probe = path.join(outputRoot, '__unlisted-build-test__.txt');
  assert.ok(!fs.existsSync(probe));
  fs.writeFileSync(probe, 'Harmless build-boundary test fixture.\n');
  try {
    assert.throws(() => execFileSync(process.execPath, ['scripts/build.mjs'],
      {cwd: siteRoot, encoding: 'utf8', stdio: 'pipe'}), error => {
      assert.match(error.stderr, /Unlisted file in export/);
      return true;
    });
  } finally {
    fs.unlinkSync(probe);
  }
});
