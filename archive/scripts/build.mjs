import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import MarkdownIt from 'markdown-it';
import {siteRoot, repoRoot, read, digest, slug, relative, stripMetadata, commission} from './model.mjs';

const manifest = JSON.parse(read(path.join(siteRoot, 'generation-manifest.json')));
const outputRoot = path.join(siteRoot, 'dist');
const files = new Set(manifest.pages.map(page => page.file));
const expectedFiles = new Set([...files].map(file => file.replace(/\.md$/, '.html')));
for (const file of ['assets/site.css', 'robots.txt', 'build-manifest.json']) expectedFiles.add(file);
function existingFiles(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, {withFileTypes: true}).flatMap(entry => {
    const file = path.join(directory, entry.name);
    assert.ok(!entry.isSymbolicLink(), `Symlink not allowed in export: ${file}`);
    return entry.isDirectory() ? existingFiles(file) : [file];
  });
}
for (const file of existingFiles(outputRoot)) {
  const local = path.relative(outputRoot, file).split(path.sep).join('/');
  assert.ok(expectedFiles.has(local), `Unlisted file in export; inspect and remove explicitly before building: ${local}`);
}
const md = new MarkdownIt({html: false, linkify: false, typographer: false});
const escape = md.utils.escapeHtml;
const rewrites = [];
md.renderer.rules.heading_open = (tokens, index, options, env, renderer) => {
  const base = slug(tokens[index + 1].content);
  const count = env.headingCounts.get(base) || 0;
  env.headingCounts.set(base, count + 1);
  tokens[index].attrSet('id', base + (count ? '-' + count : ''));
  return renderer.renderToken(tokens, index, options);
};
md.renderer.rules.link_open = (tokens, index, options, env, renderer) => {
  const token = tokens[index], href = token.attrGet('href');
  if (href && !href.startsWith('#')) {
    assert.ok(!/^[a-z]+:/i.test(href) && !href.startsWith('//'),
      `Unexpected external URL in local-only site: ${env.file}: ${href}`);
    const [target, anchor] = href.split('#');
    const absolute = path.resolve(siteRoot, path.dirname(env.file), decodeURI(target));
    const local = path.relative(siteRoot, absolute).split(path.sep).join('/');
    let destination;
    if (files.has(local)) {
      destination = relative(env.file, local.replace(/\.md$/, '.html')) + (anchor ? '#' + anchor : '');
    } else {
      const repositoryFile = path.relative(repoRoot, absolute).split(path.sep).join('/');
      const notice = manifest.source_notices[repositoryFile];
      assert.ok(notice, `Unmapped source link: ${env.file}: ${href}`);
      destination = relative(env.file, 'evidence/sources.html') + '#' + notice;
      rewrites.push({page: env.file, original_href: href, notice});
    }
    token.attrSet('href', destination);
  }
  return renderer.renderToken(tokens, index, options);
};
md.renderer.rules.image = () => {
  throw new Error('Images require an explicitly scoped local asset and text alternative; none is declared.');
};
md.renderer.rules.table_open = () =>
  '<div class="table-scroll" role="region" aria-label="Reference table" tabindex="0"><table>\n';
md.renderer.rules.table_close = () => '</table></div>\n';

const navigation = [
  ['index.md', 'Home'], ['foundations/index.md', 'Foundations'], ['concepts/index.md', 'Concepts'],
  ['distinctions/index.md', 'Distinctions'], ['relationships/index.md', 'Relationships'],
  ['learning/index.md', 'Learning'], ['evidence/index.md', 'Evidence'],
  ['reference/index.md', 'Reference'], ['publication/index.md', 'Publication'],
  ['master-index.md', 'Master Index']
];
const outputs = {};
function write(file, content) {
  const destination = path.join(outputRoot, file);
  fs.mkdirSync(path.dirname(destination), {recursive: true});
  fs.writeFileSync(destination, content);
  outputs[file] = digest(content);
}
for (const page of manifest.pages) {
  const content = read(path.join(siteRoot, page.file));
  assert.equal(digest(content), manifest.outputs[page.file], `Generated page edited: ${page.file}`);
  const body = md.render(stripMetadata(content), {file: page.file, headingCounts: new Map()});
  const href = file => relative(page.file, file.replace(/\.md$/, '.html'));
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="generator" content="${commission}">
<meta name="description" content="Draft, pre-RC Chorais Foundations documentation. Pending review; no publication or authority approval.">
<title>${escape(page.title)} | Chorais Foundations - Draft</title>
<link rel="stylesheet" href="${relative(page.file, 'assets/site.css')}">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header>
<a class="site-title" href="${href('index.md')}">Chorais Foundations</a>
<p class="status">DRAFT / PRE-RC / PENDING REVIEW</p>
<p>No publication approval. No authority approval. No implementation guarantee.</p>
<nav aria-label="Primary">${navigation.map(([file, label]) =>
    `<a href="${href(file)}"${file === page.file ? ' aria-current="page"' : ''}>${label}</a>`).join('\n')}</nav>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer>
<p>DRAFT / PRE-RC / PENDING REVIEW. Generated explanation, not authority.</p>
<p><small>Generated ${escape(manifest.generated_at)}. Source collection:
<code>sha256:${manifest.source_revision}</code>. Individual source snapshots:
<a href="${href('evidence/sources.md')}">Source Inventory</a>.</small></p>
<p><a href="${href('publication/review-status.md')}">Review status companion</a> ·
<a href="${href('evidence/companion.md')}">Evidence companion</a> ·
<a href="${href('evidence/reservations.md')}">Reservations</a> ·
<a href="${href('master-index.md')}">Master Index</a></p>
</footer>
</body>
</html>
`;
  write(page.file.replace(/\.md$/, '.html'), html);
}
write('assets/site.css', read(new URL('../assets/site.css', import.meta.url)));
write('robots.txt', 'User-agent: *\nDisallow: /\n');
const buildManifest = {
  project: 'Chorais', generator: commission, status: manifest.status,
  renderer_revision: digest(read(new URL(import.meta.url)) + read(new URL('../package-lock.json', import.meta.url))),
  source_revision: manifest.source_revision,
  generation_manifest_sha256: digest(read(path.join(siteRoot, 'generation-manifest.json'))),
  disclosure_state: manifest.disclosure_state,
  export_scope: 'Only manifest-listed page projections and local CSS; no original source records, node_modules, scripts or private evidence copied',
  targets: 'Relative explicit HTML destinations; no server rewrites, client routing, external assets or JavaScript required',
  original_source_link_treatment: 'Explicit source availability notices, not evidence supplied or disclosure approval',
  rewritten_source_links: rewrites,
  outputs
};
fs.writeFileSync(path.join(outputRoot, 'build-manifest.json'), JSON.stringify(buildManifest, null, 2) + '\n');
console.log(`Built ${manifest.pages.length} HTML pages with local assets; ${rewrites.length} original-source links explicitly routed to availability notices.`);
