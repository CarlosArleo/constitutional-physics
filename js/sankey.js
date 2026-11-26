(function () {
  const COLORS = { data: '#6FB3A8', reason: '#F3D794', life: '#E77F63', frame: '#B8B5B2' };
  const host = document.getElementById('sankey');
  const tabsEl = document.getElementById('sankey-tabs');
  const noteEl = document.getElementById('sankey-note');
  const titleEl = document.getElementById('sankey-title');
  let current = null;

  function render(ds) {
    current = ds;
    titleEl.textContent = ds.title + (ds.illustrative ? ' (illustrative)' : '');
    noteEl.textContent = ds.note;
    host.replaceChildren();
    host.style.height = (ds.height || 500) + 'px';
    if (!window.d3 || !d3.sankey) { host.textContent = 'd3-sankey did not load (needs network access).'; return; }
    const W = host.clientWidth || 1100, H = ds.height || 500;
    const svg = d3.select(host).append('svg').attr('viewBox', [0, 0, W, H]).attr('width', '100%').attr('height', H);
    const sk = d3.sankey().nodeId((d) => d.id).nodeWidth(14).nodePadding(16).extent([[4, 8], [W - 150, H - 8]]);
    const graph = sk({ nodes: ds.nodes.map((n) => Object.assign({}, n)), links: ds.links.map((l) => Object.assign({}, l)) });
    const col = (n) => COLORS[n.group] || COLORS.frame;
    svg.append('g').selectAll('path').data(graph.links).join('path')
      .attr('class', 'link').attr('d', d3.sankeyLinkHorizontal())
      .attr('stroke', (d) => col(d.source)).attr('stroke-width', (d) => Math.max(1, d.width))
      .append('title').text((d) => d.source.label + ' to ' + d.target.label + ': ' + d.value);
    const nodes = svg.append('g').selectAll('g').data(graph.nodes).join('g').attr('class', 'sn')
      .style('cursor', (d) => (d.item ? 'pointer' : 'default'))
      .on('click', (ev, d) => { if (d.item && window.CPUI) window.CPUI.openItem(d.item); });
    nodes.append('rect').attr('x', (d) => d.x0).attr('y', (d) => d.y0).attr('width', (d) => d.x1 - d.x0)
      .attr('height', (d) => Math.max(1, d.y1 - d.y0)).attr('rx', 2).attr('fill', col)
      .append('title').text((d) => d.label + ': ' + d.value);
    nodes.append('text').attr('x', (d) => d.x1 + 8).attr('y', (d) => (d.y0 + d.y1) / 2).attr('dy', '0.35em').text((d) => d.label);
  }

  window.SANKEY_DATASETS.forEach((ds, i) => {
    const b = document.createElement('button');
    b.textContent = ds.tab;
    b.addEventListener('click', () => { tabsEl.querySelectorAll('button').forEach((x) => x.classList.remove('active')); b.classList.add('active'); render(ds); });
    tabsEl.appendChild(b);
    if (i === 0) b.classList.add('active');
  });
  render(window.SANKEY_DATASETS[0]);
  window.addEventListener('resize', () => { if (current) render(current); });

  /* Hook for the scan scripts: once a script writes JSON in the common schema,
     window.loadSankeyJSON('data/lineage.json', 'Lineage') adds a tab (needs http, not file://). */
  window.loadSankeyJSON = function (url, tab) {
    fetch(url).then((r) => r.json()).then((ds) => {
      ds.tab = tab || ds.tab || url; window.SANKEY_DATASETS.push(ds);
      const b = document.createElement('button'); b.textContent = ds.tab; b.addEventListener('click', () => render(ds)); tabsEl.appendChild(b);
    });
  };
})();
