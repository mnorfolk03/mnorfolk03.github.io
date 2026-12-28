// Match literal search terms, preferring longer words with the same prefix.
function highlightPattern(terms) {
  const escaped = [...terms].sort((a, b) => b.length - a.length)
    .map(term => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(escaped.join('|'), 'gi');
}

document.addEventListener('DOMContentLoaded', () => {
  const url = new URL(location.href);
  const query = url.searchParams.get('highlight')?.trim();
  if (!query || document.getElementById('site-search')) return;

  const pattern = highlightPattern(new Set(query.split(/\s+/)));
  const content = document.querySelector('.front main, #dream-single-post-main, .front > .container');
  if (!content) return;

  const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    // Diagram and equation renderers need their source text intact.
    if (!node.parentElement.closest('script, style, textarea, button, footer, mark, .mermaid, .mathjax, mjx-container, [hidden], [aria-hidden="true"]')
        && node.data.search(pattern) !== -1) nodes.push(node);
  }

  const marks = [];
  for (const node of nodes) {
    const fragment = document.createDocumentFragment();
    let cursor = 0;
    for (const match of node.data.matchAll(pattern)) {
      const mark = document.createElement('mark');
      mark.className = 'search-hit';
      mark.textContent = match[0];
      fragment.append(node.data.slice(cursor, match.index), mark);
      marks.push(mark);
      cursor = match.index + match[0].length;
    }
    fragment.append(node.data.slice(cursor));
    node.replaceWith(fragment);
  }

  if (!marks.length) return;
  const clear = document.createElement('button');
  clear.className = 'clear-highlights';
  clear.textContent = 'Clear highlights';
  clear.addEventListener('click', () => {
    for (const mark of marks) mark.replaceWith(mark.textContent);
    const current = new URL(location.href);
    current.searchParams.delete('highlight');
    history.replaceState(history.state, '', current);
    clear.remove();
  });
  document.body.append(clear);
  if (!url.hash) marks[0].scrollIntoView({ block: 'center' });
});
