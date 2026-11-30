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
