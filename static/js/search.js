const pages = JSON.parse(document.querySelector('#search-index').textContent);
const field = document.querySelector('#site-search');
const results = document.querySelector('#search-results');
const statusLine = document.querySelector('#search-status');

function showResult(page, pattern) {
  const link = document.createElement('a');
  const destination = new URL(page.url, location.href);
  destination.searchParams.set('highlight', field.value.trim());
  link.href = destination.href;
  const title = document.createElement('h2');
  title.className = 'text-lg font-medium';
  title.textContent = page.title;
  const excerpt = document.createElement('p');
  const text = page.body || page.description;
  const position = text.search(pattern);
  const start = Math.max(0, position - 70);
  const end = start + 220;
  if (start) excerpt.append('…');
  const passage = text.slice(start, end);
  let cursor = 0;
  for (const match of passage.matchAll(pattern)) {
    const mark = document.createElement('mark');
    mark.textContent = match[0];
    excerpt.append(passage.slice(cursor, match.index), mark);
    cursor = match.index + match[0].length;
  }
  excerpt.append(passage.slice(cursor), end < text.length ? '…' : '');
  link.append(title, excerpt);
  results.append(link);
}

function search() {
  results.replaceChildren();
  statusLine.textContent = '';
  const query = field.value.trim().toLowerCase();
  if (!query) return;
  const terms = [...new Set(query.split(/\s+/))];
  const matches = [];
  for (const page of pages) {
    const title = page.title.toLowerCase();
    const text = [title, page.description, page.tags, page.body].join(' ').toLowerCase();
    if (!terms.every(term => text.includes(term))) continue;
    const score = terms.filter(term => title.includes(term)).length + Number(text.includes(query));
    matches.push({ page, score });
  }
  statusLine.textContent = matches.length === 0 ? 'No matches. Try a different word.'
    : matches.length === 1 ? '1 result' : matches.length + ' results';
  const pattern = highlightPattern(terms);
  matches.sort((a, b) => b.score - a.score);
  for (const { page } of matches) showResult(page, pattern);
}

field.addEventListener('input', search);
search();
