(function () {
  const host = document.getElementById('sankey');
  const tabsEl = document.getElementById('sankey-tabs');
  const noteEl = document.getElementById('sankey-note');
  const titleEl = document.getElementById('sankey-title');
  const legendEl = document.getElementById('sankey-legend');
  const NS = 'http://www.w3.org/2000/svg';

  /* Grayscale, like the map: a group is told apart by its glyph (the same shapes as the diagram)
     and by a shade, never by hue. id, label, glyph, shade token. */
  const GROUPS = [
    ['data', 'Data', 'circle', '--sk-data'],
    ['reason', 'Rules and algorithms', 'triangle', '--sk-rules'],
    ['life', 'Liveable life', 'diamond', '--sk-life'],
    ['frame', 'Other', 'square', '--sk-frame']
  ];
  let current = null;
  let sel = null;        /* { kind: 'node', id } | { kind: 'group', g } | null: what the reader pinned */
  const moved = {};      /* per dataset: { W, o: { nodeId: [dx, dy] } }, so a drag survives a redraw */

  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const group = (g) => GROUPS.find((x) => x[0] === g) || GROUPS[3];
  const shade = (g) => css(group(g)[3]);
  const fmt = (v) => Number(v).toLocaleString('en-GB');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---- controls under the title: a hint, a reset button and a readout for the pinned selection ---- */
  const tools = document.createElement('div');
  tools.className = 'sk-tools';
  const hint = document.createElement('span');
  hint.className = 'sk-hint';
  hint.textContent = 'Select a node, or a symbol in the key, to follow its flows. Drag a node to move it.';
  const reset = document.createElement('button');
  reset.type = 'button'; reset.className = 'pill'; reset.textContent = 'Reset layout';
  tools.appendChild(hint); tools.appendChild(reset);
  const readout = document.createElement('div');
  readout.className = 'sk-sel'; readout.setAttribute('aria-live', 'polite'); readout.hidden = true;
  host.parentNode.insertBefore(tools, host);
  host.parentNode.insertBefore(readout, host);

  /* The same outlines as the map's glyphs (js/graph.js drawGlyph), centred on 0,0. */
  function glyph(parent, shape, scale, fill) {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'sk-glyph');
    if (scale !== 1) g.setAttribute('transform', 'scale(' + scale + ')');
    let e;
    if (shape === 'circle') { e = document.createElementNS(NS, 'circle'); e.setAttribute('r', 10); }
    else if (shape === 'triangle') { e = document.createElementNS(NS, 'polygon'); e.setAttribute('points', '0,-11 10.5,8 -10.5,8'); }
    else if (shape === 'diamond') { e = document.createElementNS(NS, 'rect'); ['x', 'y'].forEach((a) => e.setAttribute(a, -8)); e.setAttribute('width', 16); e.setAttribute('height', 16); e.setAttribute('transform', 'rotate(45)'); }
    else { e = document.createElementNS(NS, 'rect'); ['x', 'y'].forEach((a) => e.setAttribute(a, -9.5)); e.setAttribute('width', 19); e.setAttribute('height', 19); }
    e.setAttribute('class', 'sk-shape');
    e.setAttribute('fill', fill);
    g.appendChild(e);
    parent.appendChild(g);
    return g;
  }

  /* "Coal TRUE: 28" becomes a name and a value; a label with no trailing number shows the node's own flow. */
  function split(label) {
    const m = label.match(/^(.*?):\s+(\d.*)$/);
    return m ? [m[1], m[2]] : [label, null];
  }
  const nameOf = (n) => split(n.label)[0];

  function legend(ds, onPick) {
    legendEl.replaceChildren();
    const used = new Set(ds.nodes.map((n) => n.group));
    GROUPS.filter((g) => used.has(g[0])).forEach((g) => {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.group = g[0];
      b.setAttribute('aria-pressed', sel && sel.kind === 'group' && sel.g === g[0] ? 'true' : 'false');
      b.title = 'Highlight everything in this group';
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', '-13 -13 26 26'); svg.setAttribute('width', 16); svg.setAttribute('height', 16);
      svg.setAttribute('class', 'sk-leg'); svg.setAttribute('aria-hidden', 'true');
      glyph(svg, g[2], 1, shade(g[0]));
      b.appendChild(svg); b.appendChild(document.createTextNode(g[1]));
      b.addEventListener('click', () => onPick(g[0]));
      legendEl.appendChild(b);
    });
  }

  function render(ds) {
    current = ds;
    titleEl.textContent = ds.title + (ds.illustrative ? ' (illustrative values)' : '');
    noteEl.textContent = ds.note;
    host.replaceChildren();
    host.style.height = (ds.height || 500) + 'px';
    if (!window.d3 || !d3.sankey) { host.textContent = 'd3-sankey did not load (needs network access).'; return; }
    const W = host.clientWidth || 1100, H = ds.height || 500;
    const dense = ds.nodes.length > 30;
    const nLinks = ds.links.length;
    const ribbon = nLinks <= 12 ? 0.85 : nLinks <= 60 ? 0.62 : 0.36;
    const gs = dense ? 0.5 : 0.72;
    const LEFT = dense ? 2 : Math.max(170, Math.min(250, Math.round(W * 0.2))); /* room for the first column's labels, left of the bar as in the reference */
    const RIGHT = W - 215;
    const isSrc = (d) => !dense && d.depth === 0;
    const gr = 10 * gs;

    const svg = d3.select(host).append('svg').attr('viewBox', [0, 0, W, H]).attr('width', '100%').attr('height', H)
      .attr('role', 'img').attr('aria-label', ds.title);
    const sk = d3.sankey().nodeId((d) => d.id).nodeWidth(12).nodePadding(dense ? 12 : 18).extent([[LEFT, 6], [RIGHT, H - 6]]);
    const graph = sk({ nodes: ds.nodes.map((n) => Object.assign({}, n)), links: ds.links.map((l) => Object.assign({}, l)) });
    const path = d3.sankeyLinkHorizontal();
    const byId = {}; graph.nodes.forEach((n) => { byId[n.id] = n; n._x0 = n.x0; n._y0 = n.y0; });

    /* put back any positions the reader dragged to, if the chart is still the same width */
    const saved = moved[ds.id];
    if (saved && saved.W === W) {
      Object.keys(saved.o).forEach((id) => { const n = byId[id]; if (!n) return; const o = saved.o[id]; n.x0 += o[0]; n.x1 += o[0]; n.y0 += o[1]; n.y1 += o[1]; });
      sk.update(graph);
    } else delete moved[ds.id];

    const links = svg.append('g').selectAll('path').data(graph.links).join('path')
      .attr('class', 'link').attr('d', path)
      .attr('stroke', (d) => shade(d.source.group)).attr('stroke-width', (d) => Math.max(1, d.width))
      .attr('stroke-opacity', ribbon);
    links.append('title').text((d) => d.source.label + ' to ' + d.target.label + ': ' + fmt(d.value));

    const place = (d) => 'translate(' + (d.x0 - d._x0) + ' ' + (d.y0 - d._y0) + ')';
    const nodes = svg.append('g').selectAll('g').data(graph.nodes).join('g').attr('class', 'sn')
      .attr('tabindex', 0).attr('role', 'button')
      .attr('aria-label', (d) => d.label + (d.item ? ', has a panel on the map' : ''))
      .attr('transform', place);

    nodes.append('rect').attr('class', 'sk-bar').attr('x', (d) => d._x0).attr('y', (d) => d._y0).attr('width', (d) => d.x1 - d.x0)
      .attr('height', (d) => Math.max(1, d.y1 - d.y0)).attr('fill', (d) => shade(d.group))
      .append('title').text((d) => d.label + ': ' + fmt(d.value) + ' (select to follow its flows; drag to move)');

    /* glyph beside the bar, then a bold name over a quieter value, as in the reference chart */
    nodes.each(function (d) {
      const cy = (d._y0 + (d.y1 - d.y0) / 2);
      const holder = document.createElementNS(NS, 'g');
      holder.setAttribute('transform', 'translate(' + (isSrc(d) ? d._x0 - 10 - gr : d._x0 + (d.x1 - d.x0) + 10 + gr) + ' ' + cy + ')');
      this.appendChild(holder);
      glyph(holder, group(d.group)[2], gs, shade(d.group));
    });
    const tx = (d) => (isSrc(d) ? d._x0 - 10 - gr * 2 - 6 : d._x0 + (d.x1 - d.x0) + 10 + gr * 2 + 6);
    nodes.append('text').attr('class', (d) => 'sk-name' + (d.depth === 0 ? ' top' : '')).attr('x', tx)
      .attr('text-anchor', (d) => (isSrc(d) ? 'end' : 'start'))
      .each(function (d) {
        const parts = split(d.label);
        const room = ds.nodes.length <= 8 || d.y1 - d.y0 >= 22; /* a short bar gets one line so neighbours do not collide; the tooltip keeps the value */
        const val = !room ? null : parts[1] !== null ? parts[1] : (dense ? null : fmt(d.value));
        const el = d3.select(this).attr('y', d._y0 + (d.y1 - d.y0) / 2);
        el.append('tspan').attr('x', tx(d)).attr('dy', val ? '-0.15em' : '0.35em').text(parts[0]);
        if (val) el.append('tspan').attr('class', 'sk-val').attr('x', tx(d)).attr('dy', '1.3em').text(val);
      });

    /* ---- highlighting: a pinned selection follows the whole path; hover previews the neighbours ---- */
    function walk(start, dir) {
      const seen = new Set([start.index]), stack = [start];
      while (stack.length) {
        const n = stack.pop();
        (dir === 'down' ? n.sourceLinks : n.targetLinks).forEach((l) => { const m = dir === 'down' ? l.target : l.source; if (!seen.has(m.index)) { seen.add(m.index); stack.push(m); } });
      }
      return seen;
    }
    function paint() {
      nodes.classed('sel', (d) => !!sel && sel.kind === 'node' && sel.id === d.id);
      legendEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', sel && sel.kind === 'group' && sel.g === b.dataset.group ? 'true' : 'false'));
      if (!sel) { links.attr('stroke-opacity', ribbon); nodes.attr('opacity', 1); readout.hidden = true; return; }
      const hi = Math.min(1, ribbon + 0.3);
      let onN, onL;
      if (sel.kind === 'node') {
        const n = byId[sel.id];
        if (!n) { sel = null; return paint(); }
        const up = walk(n, 'up'), down = walk(n, 'down');
        onN = new Set([...up, ...down]);
        onL = new Set(graph.links.filter((l) => (up.has(l.source.index) && up.has(l.target.index)) || (down.has(l.source.index) && down.has(l.target.index))));
      } else {
        const inG = new Set(graph.nodes.filter((n) => n.group === sel.g).map((n) => n.index));
        onL = new Set(graph.links.filter((l) => inG.has(l.source.index) || inG.has(l.target.index)));
        onN = new Set(inG);
      }
      links.attr('stroke-opacity', (l) => (onL.has(l) ? hi : 0.05));
      nodes.attr('opacity', (n) => (onN.has(n.index) ? 1 : 0.25));
      describe();
    }
    function describe() {
      readout.replaceChildren();
      const add = (tag, text, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = text; readout.appendChild(e); return e; };
      const list = (ls, key) => ls.slice().sort((a, b) => b.value - a.value).slice(0, 6).map((l) => nameOf(l[key]) + ' ' + fmt(l.value)).join(', ');
      if (sel.kind === 'node') {
        const n = byId[sel.id];
        add('strong', nameOf(n));
        add('span', fmt(n.value) + ' in total', 'sk-sel-val');
        if (n.targetLinks.length) add('span', 'Receives from ' + list(n.targetLinks, 'source') + (n.targetLinks.length > 6 ? ' and more' : ''), 'sk-sel-line');
        if (n.sourceLinks.length) add('span', 'Feeds ' + list(n.sourceLinks, 'target') + (n.sourceLinks.length > 6 ? ' and more' : ''), 'sk-sel-line');
        if (n.item && window.CPUI) { const b = add('button', 'Open on the map', 'sk-open'); b.type = 'button'; b.addEventListener('click', () => window.CPUI.openItem(n.item)); }
      } else {
        const g = group(sel.g), ns = graph.nodes.filter((n) => n.group === sel.g);
        add('strong', g[1]);
        add('span', ns.length + (ns.length === 1 ? ' node' : ' nodes'), 'sk-sel-val');
        add('span', ns.slice(0, 8).map(nameOf).join(', ') + (ns.length > 8 ? ' and ' + (ns.length - 8) + ' more' : ''), 'sk-sel-line');
      }
      const c = add('button', 'Clear', 'sk-clear'); c.type = 'button'; c.addEventListener('click', () => { sel = null; paint(); });
      readout.hidden = false;
    }
    function pickNode(d) { sel = sel && sel.kind === 'node' && sel.id === d.id ? null : { kind: 'node', id: d.id }; paint(); }
    function pickGroup(g) { sel = sel && sel.kind === 'group' && sel.g === g ? null : { kind: 'group', g }; paint(); }

    nodes
      .on('click', (ev, d) => pickNode(d))
      .on('keydown', (ev, d) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pickNode(d); } })
      .on('mouseenter', (ev, d) => {
        if (sel) return;
        const on = new Set([d.index]);
        graph.links.forEach((l) => { if (l.source.index === d.index) on.add(l.target.index); if (l.target.index === d.index) on.add(l.source.index); });
        links.attr('stroke-opacity', (l) => (l.source.index === d.index || l.target.index === d.index ? Math.min(1, ribbon + 0.3) : 0.07));
        nodes.attr('opacity', (n) => (on.has(n.index) ? 1 : 0.3));
      })
      .on('mouseleave', () => { if (!sel) { links.attr('stroke-opacity', ribbon); nodes.attr('opacity', 1); } });
    svg.on('click', (ev) => { if (ev.target === svg.node()) { sel = null; paint(); } });

    /* ---- dragging: the ribbons re-route as the node moves ---- */
    if (d3.drag) {
      nodes.call(d3.drag()
        .filter((ev) => !ev.button)
        .on('start', function () { d3.select(this).classed('dragging', true).raise(); })
        .on('drag', function (ev, d) {
          const w = d.x1 - d.x0, h = d.y1 - d.y0;
          const nx = clamp(d.x0 + ev.dx, LEFT, RIGHT - w), ny = clamp(d.y0 + ev.dy, 6, H - 6 - h);
          d.x0 = nx; d.x1 = nx + w; d.y0 = ny; d.y1 = ny + h;
          d3.select(this).attr('transform', place(d));
          sk.update(graph);
          links.attr('d', path);
        })
        .on('end', function () {
          d3.select(this).classed('dragging', false);
          const o = {};
          graph.nodes.forEach((n) => { const dx = n.x0 - n._x0, dy = n.y0 - n._y0; if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) o[n.id] = [dx, dy]; });
          if (Object.keys(o).length) moved[ds.id] = { W, o }; else delete moved[ds.id];
        }));
    }

    legend(ds, pickGroup);
    reset.hidden = false;
    reset.onclick = () => { delete moved[ds.id]; render(ds); };
    paint();
  }

  function addTab(ds, first) {
    const b = document.createElement('button');
    b.textContent = ds.tab; b.setAttribute('role', 'tab');
    b.addEventListener('click', () => { tabsEl.querySelectorAll('button').forEach((x) => x.classList.remove('active')); b.classList.add('active'); sel = null; render(ds); });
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
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && sel && current) { sel = null; render(current); } });
  window.addEventListener('resize', () => { if (current) render(current); });
  window.addEventListener('themechange', () => { if (current) render(current); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (current) render(current); });

  /* Hook for further datasets: window.loadSankeyJSON('data/x.json', 'Tab name') (needs http, not file://). */
  window.loadSankeyJSON = function (url, tab) {
    fetch(url).then((r) => r.json()).then((ds) => { ds.tab = tab || ds.tab || url; window.SANKEY_DATASETS.push(ds); addTab(ds, false); });
  };
})();
