(function () {
  const host = document.getElementById('sankey');
  const tabsEl = document.getElementById('sankey-tabs');
  const noteEl = document.getElementById('sankey-note');
  const titleEl = document.getElementById('sankey-title');
  const legendEl = document.getElementById('sankey-legend');
  const GROUPS = [['data', 'Data', '--data'], ['reason', 'Rules and algorithms', '--rules'], ['life', 'Liveable life', '--life'], ['frame', 'Other', '--neutral']];
  let current = null;

  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const colourOf = (g) => css((GROUPS.find((x) => x[0] === g) || GROUPS[3])[2]);

  function legend(ds) {
    legendEl.replaceChildren();
    const used = new Set(ds.nodes.map((n) => n.group));
    GROUPS.filter((g) => used.has(g[0])).forEach((g) => {
      const s = document.createElement('span');
      const i = document.createElement('i'); i.className = 'sw'; i.style.background = 'var(' + g[2] + ')';
      s.appendChild(i); s.appendChild(document.createTextNode(g[1]));
      legendEl.appendChild(s);
    });
  }

  function render(ds) {
    current = ds;
    titleEl.textContent = ds.title + (ds.illustrative ? ' (illustrative values)' : '');
    noteEl.textContent = ds.note;
    legend(ds);
    host.replaceChildren();
    host.style.height = (ds.height || 500) + 'px';
    if (!window.d3 || !d3.sankey) { host.textContent = 'd3-sankey did not load (needs network access).'; return; }
    const W = host.clientWidth || 1100, H = ds.height || 500;
    const svg = d3.select(host).append('svg').attr('viewBox', [0, 0, W, H]).attr('width', '100%').attr('height', H)
      .attr('role', 'img').attr('aria-label', ds.title);
    const sk = d3.sankey().nodeId((d) => d.id).nodeWidth(10).nodePadding(14).extent([[2, 6], [W - 170, H - 6]]);
    const graph = sk({ nodes: ds.nodes.map((n) => Object.assign({}, n)), links: ds.links.map((l) => Object.assign({}, l)) });

    const links = svg.append('g').selectAll('path').data(graph.links).join('path')
      .attr('class', 'link').attr('d', d3.sankeyLinkHorizontal())
      .attr('stroke', (d) => colourOf(d.source.group)).attr('stroke-width', (d) => Math.max(1, d.width))
      .attr('stroke-opacity', 0.16);
    links.append('title').text((d) => d.source.label + ' to ' + d.target.label + ': ' + d.value);

    const nodes = svg.append('g').selectAll('g').data(graph.nodes).join('g').attr('class', 'sn')
      .style('cursor', (d) => (d.item ? 'pointer' : 'default'))
      .on('click', (ev, d) => { if (d.item && window.CPUI) window.CPUI.openItem(d.item); })
      .on('mouseenter', (ev, d) => {
        const on = new Set([d.index]);
        graph.links.forEach((l) => { if (l.source.index === d.index) on.add(l.target.index); if (l.target.index === d.index) on.add(l.source.index); });
        links.attr('stroke-opacity', (l) => (l.source.index === d.index || l.target.index === d.index ? 0.55 : 0.06));
        nodes.select('rect').attr('opacity', (n) => (on.has(n.index) ? 1 : 0.35));
      })
      .on('mouseleave', () => { links.attr('stroke-opacity', 0.16); nodes.select('rect').attr('opacity', 1); });
    nodes.append('rect').attr('x', (d) => d.x0).attr('y', (d) => d.y0).attr('width', (d) => d.x1 - d.x0)
      .attr('height', (d) => Math.max(1, d.y1 - d.y0)).attr('rx', 2).attr('fill', (d) => colourOf(d.group))
      .append('title').text((d) => d.label + ': ' + d.value + (d.item ? ' (select to open its panel)' : ''));
    nodes.append('text').attr('x', (d) => d.x1 + 8).attr('y', (d) => (d.y0 + d.y1) / 2).attr('dy', '0.35em').text((d) => d.label);
  }

  function addTab(ds, first) {
    const b = document.createElement('button');
    b.textContent = ds.id === 'evidence' ? ds.tab : 'Appendix: ' + ds.tab; b.setAttribute('role', 'tab');
    b.addEventListener('click', () => { tabsEl.querySelectorAll('button').forEach((x) => x.classList.remove('active')); b.classList.add('active'); render(ds); });
    if (first) b.classList.add('active');
    tabsEl.appendChild(b);
  }
  if (window.SANKEY_DATASETS.length === 1) {
    tabsEl.hidden = true;
    const set = (id, text) => { const e = document.getElementById(id); if (e) e.textContent = text; };
    set('flows-eyebrow', 'Evidence');
    set('flows-title', 'What the cohort recorded');
    set('flows-intro', 'Counts from the planning audit for two data layers, from the old v6 record. Select a node that matches the map to open its card.');
  }
  window.SANKEY_DATASETS.forEach((ds, i) => addTab(ds, i === 0));
  render(window.SANKEY_DATASETS[0]);
  window.addEventListener('resize', () => { if (current) render(current); });
  window.addEventListener('themechange', () => { if (current) render(current); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (current) render(current); });

  /* Hook for further datasets: window.loadSankeyJSON('data/x.json', 'Tab name') (needs http, not file://). */
  window.loadSankeyJSON = function (url, tab) {
    fetch(url).then((r) => r.json()).then((ds) => { ds.tab = tab || ds.tab || url; window.SANKEY_DATASETS.push(ds); addTab(ds, false); });
  };
})();
