const input = document.querySelector('#site-search');
const filter = document.querySelector('#status-filter');
const results = document.querySelector('#search-results');
let index;
let request;
async function search() {
  if (!input.value.trim() && !filter.value) { results.replaceChildren(); return; }
  try {
    request ??= fetch(input.dataset.index).then(response => {
      if (!response.ok) throw new Error(`Search index HTTP ${response.status}`);
      return response.json();
    });
    index ??= await request;
    const query = input.value.toLocaleLowerCase().trim();
    const matches = index.filter(page => (!filter.value || page.status === filter.value)
      && `${page.title} ${page.context}`.toLocaleLowerCase().includes(query));
    const summary = document.createElement('p');
    summary.textContent = `${matches.length} results; showing ${Math.min(matches.length, 50)}. Refine the query to narrow results.`;
    const links = matches.slice(0, 50).map(page => {
      const a = document.createElement('a');
      a.href = new URL(page.path, new URL(input.dataset.root, location.href)).href;
      a.textContent = `${page.title} — ${page.status} · ${page.lifecycle_state}`;
      return a;
    });
    results.replaceChildren(summary, ...links);
  } catch (error) {
    console.error('Documentation search failed:', error);
    results.textContent = 'Search is unavailable. Use the navigation indexes; serve this site over HTTP rather than file://.';
    request = undefined;
  }
}
input.addEventListener('input', search);
filter.addEventListener('change', search);

// Markdown evidence sources: preview by default, raw source on toggle.
// Deep links to line anchors (#Lnn) always reveal the raw view so claim
// citations land on the verbatim lines they cite.
const lineHash = /^#L\d+$/.test(location.hash);
for (const view of document.querySelectorAll('.source-views')) {
  const buttons = [...view.querySelectorAll('.view-btn')];
  const set = mode => {
    view.dataset.view = mode;
    for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.viewTarget === mode));
  };
  for (const b of buttons) b.addEventListener('click', () => set(b.dataset.viewTarget));
  if (lineHash) set('raw');
}
window.addEventListener('hashchange', () => {
  if (!/^#L\d+$/.test(location.hash)) return;
  for (const view of document.querySelectorAll('.source-views')) view.dataset.view = 'raw';
});
