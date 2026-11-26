(function () {
  const C = window.CP;
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.getElementById('diagram');
  const drawer = document.getElementById('drawer');
  const state = { focus: null, active: null };

  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k]));
    if (parent) parent.appendChild(e);
    return e;
  }
  function txt(parent, x, y, str, cls, anchor) {
    const t = el('text', { x, y, class: cls, 'text-anchor': anchor || 'middle', 'dominant-baseline': 'central' }, parent);
    t.textContent = str;
    return t;
  }
  const colorOf = (kind) => (C.kinds[kind] || C.kinds.frame).color;

  /* layers */
  const gZones = el('g', { id: 'layer-zones' }, svg);
  const gEdges = el('g', { id: 'layer-edges' }, svg);
  const gSpine = el('g', { id: 'layer-spine' }, svg);
  const gTrack = el('g', { id: 'layer-track' }, svg);
  const gNodes = el('g', { id: 'layer-nodes' }, svg);

  const defs = el('defs', {}, svg);
  const mk = el('marker', { id: 'arrow', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, defs);
  el('path', { d: 'M2 1L8 5L2 9', fill: 'none', stroke: 'context-stroke', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, mk);
  svg.insertBefore(defs, svg.firstChild);

  /* header over the triad */
  const head = el('text', { x: 40, y: 22, class: 'eyebrow' }, svg);
  head.textContent = 'ALGORITHMIC LIFE · THE PHD FRAME';
  [[420, 75], [820, 75]].forEach((p) => txt(svg, p[0], p[1], '+', 'plus'));

  /* zones */
  C.zones.forEach((z) => {
    const g = el('g', { class: 'zone', 'data-zone': z.id }, gZones);
    el('rect', { x: z.x, y: z.y, width: z.w, height: z.h, rx: 18, fill: z.color, 'fill-opacity': 0.05, stroke: z.color, 'stroke-opacity': 0.45, 'stroke-dasharray': '5 4', 'stroke-width': 1 }, g);
    txt(g, z.x + 20, z.y + 24, z.title, 'zone-title', 'start').setAttribute('fill', z.color);
    txt(g, z.x + 20, z.y + z.h - 20, z.foot, 'zone-foot', 'start');
  });

  /* edges */
  const edgeEls = C.edges.map((e) => {
    const p = el('path', { d: e.d, class: 'edge' + (e.dashed ? ' dashed' : ''), 'marker-end': 'url(#arrow)', fill: 'none' }, gEdges);
    return { e, p };
  });

  /* node drawing */
  const nodeEls = {};
  function drawNode(n) {
    const g = el('g', { class: 'node', tabindex: 0, role: 'button', 'data-id': n.id }, gNodes);
    const color = colorOf(n.kind);
    const item = C.items[n.id];
    g.setAttribute('aria-label', (item && item.title) || n.title || n.id);
    el('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 10, fill: color, 'fill-opacity': 0.12, stroke: color, 'stroke-opacity': 0.85, 'stroke-width': 1 }, g);
    if (n.id === 'thesis') {
      C.thesisLines.forEach((l, i) => txt(g, n.x + n.w / 2, n.y + 22 + i * 21, l, 'thesis-text'));
      txt(g, n.x + 14, n.y + 12, 'CANDIDATE THESIS', 'tag', 'start');
    } else {
      txt(g, n.x + n.w / 2, n.y + n.h / 2 - 9, n.title, 'ntitle');
      txt(g, n.x + n.w / 2, n.y + n.h / 2 + 11, n.sub, 'nsub');
    }
    if (n.status) {
      const dot = el('circle', { cx: n.x + n.w - 12, cy: n.y + 12, r: 4.5, class: 'dot ' + n.status }, g);
      const t = el('title', {}, dot);
      t.textContent = n.status;
    }
    if (n.open) {
      el('circle', { cx: n.x + 12, cy: n.y + 12, r: 7, class: 'qbadge' }, g);
      txt(g, n.x + 12, n.y + 12.5, '?', 'qmark');
    }
    g.addEventListener('click', () => openItem(n.id));
    g.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openItem(n.id); } });
    nodeEls[n.id] = g;
    return g;
  }
  C.nodes.forEach(drawNode);

  /* chips for spine and track */
  function drawChips(list, g, y, label, kind) {
    txt(g, 40, y - 14, label, 'eyebrow', 'start');
    const w = list.length === 5 ? 224 : 288, gap = list.length === 5 ? 15 : 16;
    list.forEach((c, i) => {
      const x = 40 + i * (w + gap);
      const cg = el('g', { class: 'chip', tabindex: 0, role: 'button', 'data-id': c.id }, g);
      cg.setAttribute('aria-label', c.title);
      el('rect', { x, y, width: w, height: 58, rx: 10, fill: kind === 'spine' ? '#F3D794' : '#B8B5B2', 'fill-opacity': 0.08, stroke: kind === 'spine' ? '#F3D794' : '#B8B5B2', 'stroke-opacity': 0.6 }, cg);
      txt(cg, x + w / 2, y + 22, c.title, 'ntitle');
      txt(cg, x + w / 2, y + 42, c.sub, 'nsub');
      cg.addEventListener('click', () => { toggleFocus(c); openItem(c.id); });
      cg.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); toggleFocus(c); openItem(c.id); } });
      c._el = cg;
    });
  }
  drawChips(C.spine, gSpine, 664, 'FIVE-STEP SPINE · click to focus', 'spine');
  drawChips(C.track, gTrack, 774, 'THE TRACK · diagnosis, instrument, response, inspection', 'track');

  /* focus handling */
  function toggleFocus(src) {
    const same = state.active === src.id;
    state.active = same ? null : src.id;
    state.focus = same ? null : new Set(src.focus);
    applyFocus();
  }
  function applyFocus() {
    const f = state.focus;
    Object.keys(nodeEls).forEach((id) => {
      const n = C.nodes.find((x) => x.id === id);
      const structural = n.band === 'thesis';
      nodeEls[id].classList.toggle('dim', !!f && !f.has(id) && !structural);
    });
    edgeEls.forEach(({ e, p }) => p.classList.toggle('dim', !!f && !(f.has(e.from) && f.has(e.to))));
    C.zones.forEach((z) => {
      const g = svg.querySelector('[data-zone="' + z.id + '"]');
      g.classList.toggle('dim', !!f && !z.items.some((i) => f.has(i)));
    });
    [...C.spine, ...C.track].forEach((c) => c._el.classList.toggle('on', state.active === c.id));
    ['tri-data', 'tri-algo', 'tri-life'].forEach((id) => nodeEls[id].classList.toggle('on', state.active === id));
    document.getElementById('clear-focus').hidden = !f;
  }
  document.getElementById('clear-focus').addEventListener('click', () => { state.active = null; state.focus = null; applyFocus(); });

  /* triad nodes also focus */
  C.nodes.filter((n) => n.band === 'triad').forEach((n) => {
    nodeEls[n.id].addEventListener('click', () => toggleFocus({ id: n.id, focus: n.focus }));
  });

  /* layer toggles */
  document.querySelectorAll('[data-layer]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const k = cb.dataset.layer;
      if (k === 'zones') gZones.style.display = cb.checked ? '' : 'none';
      if (k === 'spine') gSpine.style.display = cb.checked ? '' : 'none';
      if (k === 'track') gTrack.style.display = cb.checked ? '' : 'none';
      if (k === 'open') svg.classList.toggle('hide-open', !cb.checked);
    });
  });

  /* drawer */
  function h(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function openItem(id) {
    const it = C.items[id];
    if (!it) return;
    drawer.replaceChildren();
    const close = h('button', 'close', 'Close');
    close.setAttribute('aria-label', 'Close panel');
    close.addEventListener('click', closeDrawer);
    drawer.appendChild(close);
    const tag = h('div', 'dtag', (C.kinds[it.kind] || C.kinds.frame).label);
    tag.style.color = colorOf(it.kind);
    drawer.appendChild(tag);
    drawer.appendChild(h('h2', '', it.title));
    if (it.status) drawer.appendChild(h('div', 'status ' + it.status, it.status));
    drawer.appendChild(h('p', 'summary', it.summary));
    (it.sections || []).forEach((s) => {
      drawer.appendChild(h('h3', '', s.h));
      if (s.body) drawer.appendChild(h('p', '', s.body));
      if (s.items) { const ul = h('ul'); s.items.forEach((i) => ul.appendChild(h('li', '', i))); drawer.appendChild(ul); }
    });
    if (it.open && it.open.length) {
      drawer.appendChild(h('h3', 'q', 'Open questions'));
      const ul = h('ul', 'q'); it.open.forEach((i) => ul.appendChild(h('li', '', i))); drawer.appendChild(ul);
    }
    if (it.related && it.related.length) {
      drawer.appendChild(h('h3', '', 'Connected'));
      const row = h('div', 'related');
      it.related.forEach((r) => {
        const t = C.items[r]; if (!t) return;
        const b = h('button', 'rel', t.title);
        b.addEventListener('click', () => openItem(r));
        row.appendChild(b);
      });
      drawer.appendChild(row);
    }
    if (it.sources && it.sources.length) {
      drawer.appendChild(h('h3', '', 'Sources'));
      const ul = h('ul', 'src'); it.sources.forEach((i) => ul.appendChild(h('li', '', i))); drawer.appendChild(ul);
    }
    drawer.classList.add('open');
    drawer.scrollTop = 0;
    close.focus();
  }
  function closeDrawer() { drawer.classList.remove('open'); }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeDrawer(); });
  window.CPUI = { openItem, closeDrawer };
})();
