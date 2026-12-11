/* The map: glyph nodes on a cream canvas. Select a node and the map reorganises around it.
   Everything it shows comes from js/content.js (nodes, edges, items, spine, track). */
(function () {
  const C = window.CP;
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.getElementById('graph');
  let W = 920, H = 880;
  const phone = matchMedia('(max-width: 700px)');
  const tablet = matchMedia('(max-width: 1100px)');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  const root = document.documentElement;

  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach((k) => e.setAttribute(k, attrs[k]));
    if (parent) parent.appendChild(e);
    return e;
  };
  const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  /* ---- model ------------------------------------------------------------ */
  const TYPE_BY_KIND = { data: 'circle', reason: 'triangle', life: 'diamond' };
  const TYPE_LABEL = { circle: 'Data', triangle: 'Algorithm', diamond: 'Liveable life', square: 'Paper', hex: 'Spine step', star: 'Thesis', concept: 'Concept', horizon: 'Horizon', intersect: 'Intersection' };
  const TYPE_ORDER = ['star', 'concept', 'horizon', 'circle', 'triangle', 'diamond', 'square', 'hex'];
  const POS = {
    A1: [80, 170], B1: [230, 170], C1: [380, 170], D1: [530, 170], D2: [680, 170], D3: [830, 170],
    A2: [80, 290], B2: [230, 290], C2: [380, 290], D5: [530, 410], D4: [680, 290], E1: [830, 290],
    A3: [80, 410], E2: [830, 410], thesis: [468, 492], F1: [605, 235], mut: [530, 290], fit: [680, 410], gini: [755, 235], stack: [255, 492], hyp: [680, 492], gen: [850, 492], neuro: [400, 50], lat: [268, 50], fbpr: [717, 50],
    'tri-data': [155, 50], 'tri-algo': [605, 50], 'tri-life': [830, 50],
    T1: [155, 565], T2: [380, 565], T3: [605, 565], T4: [830, 565],
    S1: [100, 650], S2: [285, 650], S3: [470, 650], S4: [655, 650], S5: [840, 650],
    rh: [502, 50], facade: [75, 492], H1: [255, 735], H2: [470, 735], H3: [685, 735],
    theory: [255, 825], methods: [470, 825], norm: [685, 825]
  };
  const REGIONS = [
    { id: 'zoneA', x: 24, y: 104, w: 432, h: 350, label: C.zones[0].title },
    { id: 'zoneB', x: 480, y: 104, w: 416, h: 350, label: C.zones[1].title }
  ];

  /* depth: the map is shown in three layers, from the thread alone to everything */
  const SURFACE = ['lat', 'A1', 'A2', 'B2', 'D2', 'A3', 'E2', 'norm'];
  const MIDDLE = SURFACE.concat(['C1', 'C2', 'D1', 'D3', 'E1', 'rh', 'theory', 'methods']);
  const SPOS = { lat: [460, 270], A1: [130, 410], A2: [295, 410], B2: [460, 410], D2: [625, 410], A3: [790, 410], norm: [625, 560], E2: [790, 560] };
  const MPOS = { theory: [255, 560], methods: [470, 560], norm: [685, 560] };
  /* on a phone the surface runs top to bottom instead of left to right */
  const PPOS = { lat: [320, 150], A1: [120, 150], A2: [120, 270], B2: [120, 390], D2: [120, 510], norm: [320, 510], A3: [120, 630], E2: [120, 750] };
  const PPOS2 = { lat: [70, 90], rh: [210, 90], A1: [70, 210], A3: [210, 210], norm: [350, 210], A2: [70, 330], D1: [210, 330], D2: [350, 330], B2: [70, 450], C1: [210, 450], D3: [350, 450], C2: [210, 570], E1: [350, 570], theory: [70, 690], methods: [210, 690], E2: [350, 690] };
  const THREAD_EDGES = [['A1', 'A2', 'flow'], ['A2', 'B2', 'flow'], ['B2', 'D2', 'flow'], ['D2', 'A3', 'flow'], ['A3', 'E2', 'flow'], ['lat', 'A1', 'rel'], ['norm', 'D2', 'rel']];
  const depthOf = (id) => (SURFACE.includes(id) ? 1 : MIDDLE.includes(id) ? 2 : 3);
  const D_NAME = ['', 'Surface', 'Middle', 'Deep'];
  const initDepth = (() => { const q = parseInt(new URLSearchParams(location.search).get('depth'), 10); return q >= 1 && q <= 3 ? q : 1; })();

  const nodes = {};
  let archPath = 'thesis';
  const archOf = (id) => { const a = C.arch && C.arch[id]; return a ? (archPath === 'live' && a.live ? a.live : a) : null; };
  function add(id, type, title, sub, extra) {
    const it = C.items[id] || {};
    nodes[id] = Object.assign({ id, type, title, sub, status: it.status, ox: POS[id][0], oy: POS[id][1], x: POS[id][0], y: POS[id][1], o: 1 }, extra || {});
  }
  C.nodes.forEach((n) => {
    if (n.id === 'thesis') add('thesis', 'star', 'Candidate thesis', 'Index', { status: 'candidate' });
    else add(n.id, n.band === 'concept' ? 'concept' : n.band === 'horizon' ? 'horizon' : TYPE_BY_KIND[n.kind], n.title, n.sub, { shape: n.shape, thread: !!n.thread, group: n.band === 'triad', open: n.open, status: n.status || (C.items[n.id] || {}).status });
  });
  C.spine.forEach((s, i) => add(s.id, 'hex', s.title.replace(/^\d+\s*/, ''), s.sub, { num: i + 1 }));
  C.track.forEach((t) => add(t.id, 'square', t.title, t.sub));

  const adj = {};
  const RANK = { flow: 3, group: 2, rel: 1 };
  function link(a, b, kind) {
    if (!nodes[a] || !nodes[b] || a === b) return;
    [[a, b], [b, a]].forEach(([x, y]) => {
      adj[x] = adj[x] || new Map();
      const cur = adj[x].get(y);
      if (!cur || RANK[kind] > RANK[cur]) adj[x].set(y, kind);
    });
  }
  C.edges.forEach((e) => link(e.from, e.to, 'flow'));
  for (let i = 1; i < C.spine.length; i++) link(C.spine[i - 1].id, C.spine[i].id, 'flow');
  C.nodes.filter((n) => n.band === 'triad' || n.band === 'concept' || n.band === 'horizon').forEach((n) => n.focus.forEach((m) => link(n.id, m, 'group')));
  [...C.spine, ...C.track].forEach((c) => c.focus.forEach((m) => link(c.id, m, 'group')));
  ['tri-data', 'tri-algo', 'tri-life'].forEach((d) => link('thesis', d, 'group'));
  Object.keys(C.items).forEach((id) => (C.items[id].related || []).forEach((r) => link(id, r, 'rel')));

  const overviewEdges = C.edges.map((e) => ({ a: e.from, b: e.to, kind: 'flow', dashed: e.dashed, arrow: true }))
    .concat(C.spine.slice(1).map((s, i) => ({ a: C.spine[i].id, b: s.id, kind: 'flow' })));

  /* ---- layers ----------------------------------------------------------- */
  const defs = el('defs', {}, svg);
  const mk = el('marker', { id: 'arr', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto' }, defs);
  el('path', { d: 'M2 1.5L8 5L2 8.5', fill: 'none', stroke: 'context-stroke', 'stroke-width': 1.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, mk);
  const gRegions = el('g', { class: 'regions' }, svg);
  const gEdges = el('g', { class: 'edges' }, svg);
  const gNodes = el('g', { class: 'nodes' }, svg);

  REGIONS.forEach((r) => {
    r.el = el('g', { class: 'region' }, gRegions);
    el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, rx: 16, class: 'region-fill' }, r.el);
    const t = el('text', { x: r.x + 18, y: r.y + 26, class: 'region-label' }, r.el);
    t.textContent = r.label.toUpperCase();
  });

  /* ---- glyphs ----------------------------------------------------------- */
  const star = (() => {
    const pts = [];
    for (let i = 0; i < 24; i++) { const a = (Math.PI * 2 * i) / 24 - Math.PI / 2, r = i % 2 ? 10.5 : 14; pts.push((Math.cos(a) * r).toFixed(2) + ',' + (Math.sin(a) * r).toFixed(2)); }
    return pts.join(' ');
  })();
  const hex = (r) => [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 3) * i - Math.PI / 2; return (Math.cos(a) * r).toFixed(2) + ',' + (Math.sin(a) * r).toFixed(2); }).join(' ');

  function drawGlyph(parent, n, scale) {
    const g = el('g', { class: 'glyph' }, parent);
    if (scale && scale !== 1) g.setAttribute('transform', 'scale(' + scale + ')');
    const cls = { class: 'shape' };
    const T = n.shape || n.type;
    if (T === 'circle') el('circle', Object.assign({ r: 10 }, cls), g);
    if (T === 'triangle') el('polygon', Object.assign({ points: '0,-11 10.5,8 -10.5,8' }, cls), g);
    if (T === 'diamond') el('rect', Object.assign({ x: -8, y: -8, width: 16, height: 16, transform: 'rotate(45)' }, cls), g);
    if (T === 'square') el('rect', Object.assign({ x: -9.5, y: -9.5, width: 19, height: 19 }, cls), g);
    if (T === 'hex') {
      el('polygon', Object.assign({ points: hex(12) }, cls), g);
      const t = el('text', { class: 'hexnum', 'text-anchor': 'middle', 'dominant-baseline': 'central', y: 0.5 }, g);
      t.textContent = n.num;
    }
    if (T === 'concept') el('polygon', Object.assign({ points: [0, 1, 2, 3, 4].map((i) => { const a = (Math.PI * 2 * i) / 5 - Math.PI / 2; return (Math.cos(a) * 11.5).toFixed(2) + ',' + (Math.sin(a) * 11.5).toFixed(2); }).join(' ') }, cls), g);
    if (T === 'intersect') {
      el('circle', { r: 13, class: 'isect-bg' }, g);
      el('path', { d: 'M-8 9V-1a8 8 0 0 1 16 0V9', class: 'shape isect', 'stroke-linecap': 'round' }, g);
    }
    if (T === 'horizon') el('polygon', Object.assign({ points: '-10,-8 3,-8 11,0 3,8 -10,8' }, cls), g);
    if (T === 'star') el('polygon', { points: star, class: 'shape starshape' }, g);
    if (n.group) el('circle', { r: 2.2, class: 'dotmark' }, g);
    const x = el('g', { class: 'xmark' }, g);
    el('path', { d: 'M-4 -4L4 4M4 -4L-4 4' }, x);
    return g;
  }

  /* ---- nodes ------------------------------------------------------------ */
  function wrap(title) {
    if (title.length <= 18) return [title];
    const mid = title.length / 2;
    let best = -1;
    for (let i = 0; i < title.length; i++) if (title[i] === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
    return best < 0 ? [title] : [title.slice(0, best), title.slice(best + 1)];
  }
  Object.values(nodes).forEach((n) => {
    const it = C.items[n.id];
    const g = el('g', { class: 'node st-' + (n.status || 'none') + (n.thread ? ' th' : ''), tabindex: 0, role: 'button', 'data-id': n.id, 'aria-label': (it && it.title) || n.title }, gNodes);
    el('circle', { r: 30, class: 'hit' }, g);
    drawGlyph(g, n, n.group ? 1.35 : 1);
    if (C.arch && C.arch[n.id]) {
      const ab = el('g', { class: 'archbadge', transform: 'translate(14 -14)' }, g);
      n.abC = el('circle', { r: 6.5 }, ab);
      n.abT = el('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', y: 0.5 }, ab);
    }
    const lblY = (n.group ? 16 : 12) + 14;
    const label = el('text', { class: 'lbl', 'text-anchor': 'middle', y: lblY }, g);
    wrap(n.title).forEach((line, i) => { const s = el('tspan', { x: 0, dy: i ? 15 : 0 }, label); s.textContent = line; });
    const sub = el('text', { class: 'sub', 'text-anchor': 'middle', y: lblY + wrap(n.title).length * 15 + 2 }, g);
    sub.textContent = String(n.sub || '').toUpperCase();
    n.g = g;
    g.addEventListener('click', (ev) => { ev.stopPropagation(); select(n.id); });
    g.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); select(n.id); } });
    g.addEventListener('mouseenter', () => hover(n.id));
    g.addEventListener('mouseleave', () => hover(null));
  });
  svg.addEventListener('click', () => { if (state.sel) select(null); });

  function paintBadges() {
    Object.values(nodes).forEach((n) => {
      if (!n.abC) return;
      const a = archOf(n.id);
      n.abC.setAttribute('class', 'ab ab-' + a.c);
      n.abT.setAttribute('class', 'abt abt-' + a.c);
      n.abT.textContent = a.c;
    });
  }

  /* ---- layout + animation ---------------------------------------------- */
  const state = { sel: null, edges: [], k: 1, raf: 0, depth: initDepth };
  const vis = (id) => depthOf(id) <= state.depth;
  const portrait = () => phone.matches && state.depth < 3;
  function fitView() {
    W = portrait() ? 420 : 920; H = portrait() ? (state.depth === 1 ? 830 : 780) : 880;
    const crop = !portrait() && tablet.matches && state.depth === 1;
    svg.setAttribute('viewBox', crop ? '0 200 920 420' : '0 0 ' + W + ' ' + H);
    svg.classList.toggle('portrait', portrait());
  }
  function posFor(n) {
    if (portrait()) return (state.depth === 1 ? PPOS : PPOS2)[n.id] || [n.ox, n.oy];
    if (state.depth === 1 && SPOS[n.id]) return SPOS[n.id];
    if (state.depth === 2) return MPOS[n.id] || [n.ox, n.oy + 80];
    return [n.ox, n.oy];
  }
  const sortNb = (a, b) => TYPE_ORDER.indexOf(nodes[a].type) - TYPE_ORDER.indexOf(nodes[b].type) || nodes[a].title.localeCompare(nodes[b].title);
  const neighbours = (id) => [...(adj[id] ? adj[id].keys() : [])].sort(sortNb);

  function targets(sel) {
    const t = {};
    Object.values(nodes).forEach((n) => { const p = posFor(n); t[n.id] = vis(n.id) ? { x: p[0], y: p[1], o: 1 } : { x: n.ox, y: n.oy, o: 0 }; });
    if (!sel) return t;
    Object.values(nodes).forEach((n) => { t[n.id] = { x: n.x, y: n.y, o: 0 }; });
    t[sel] = { x: W / 2, y: H / 2, o: 1 };
    const nb = neighbours(sel).filter(vis), n = nb.length;
    const rx = (n <= 4 ? 230 : 320) * (W / 920), ry = (n <= 4 ? 190 : 245) * (H / 880);
    nb.forEach((id, i) => {
      const a = -Math.PI / 2 + (Math.PI * 2 * i) / n + (n === 1 ? Math.PI / 2 : 0);
      t[id] = { x: W / 2 + Math.cos(a) * rx, y: H / 2 + Math.sin(a) * ry, o: 1 };
    });
    return t;
  }
  function edgeList(sel) {
    if (!sel) return state.depth === 1 ? THREAD_EDGES.map(([a, b, kind]) => ({ a, b, kind, arrow: kind === 'flow' })) : overviewEdges.filter((e) => vis(e.a) && vis(e.b));
    return neighbours(sel).filter(vis).map((id) => ({ a: sel, b: id, kind: adj[sel].get(id) }));
  }

  function path(a, b, trimA, trimB) {
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
    const ux = dx / d, uy = dy / d;
    return 'M' + (a.x + ux * trimA).toFixed(1) + ' ' + (a.y + uy * trimA).toFixed(1) + 'L' + (b.x - ux * trimB).toFixed(1) + ' ' + (b.y - uy * trimB).toFixed(1);
  }
  function paintEdges() {
    state.edges.forEach((e) => {
      const a = nodes[e.a], b = nodes[e.b];
      const ra = a.group || a.id === state.sel ? 22 : 17, rb = b.group || b.id === state.sel ? 22 : 17;
      e.p.setAttribute('d', path(a, b, ra, rb + (e.arrow ? 4 : 0)));
    });
  }
  function paint(k) {
    Object.values(nodes).forEach((n) => {
      n.g.setAttribute('transform', 'translate(' + n.x.toFixed(1) + ' ' + n.y.toFixed(1) + ')');
      n.g.style.opacity = n.o.toFixed(3);
      n.g.style.pointerEvents = n.o < 0.5 ? 'none' : '';
      n.g.setAttribute('tabindex', n.o < 0.5 ? '-1' : '0');
    });
    paintEdges();
    gEdges.style.opacity = Math.min(1, Math.max(0, (k - 0.35) / 0.65));
    gRegions.style.opacity = state.depth < 3 ? 0 : state.sel ? 1 - k : k;
    if (state.depth === 3 && state.sel === null && k === 1) gRegions.style.opacity = 1;
  }
  function buildEdges() {
    gEdges.replaceChildren();
    state.edges = edgeList(state.sel).map((e) => {
      const cls = 'edge ' + (e.kind === 'flow' ? 'flow' : e.kind === 'group' ? 'group' : 'rel') + (e.dashed ? ' alt' : '');
      const p = el('path', { class: cls }, gEdges);
      if (e.arrow) p.setAttribute('marker-end', 'url(#arr)');
      return Object.assign({ p }, e);
    });
  }
  function toneNodes() {
    const sel = state.sel;
    Object.values(nodes).forEach((n) => {
      n.g.classList.toggle('sel', n.id === sel);
      n.g.classList.remove('t-flow', 't-group', 't-rel');
      if (sel && n.id !== sel && adj[sel] && adj[sel].has(n.id)) n.g.classList.add('t-' + adj[sel].get(n.id));
    });
    svg.classList.toggle('focus', !!sel);
  }
  const ease = (k) => 1 - Math.pow(1 - k, 3);
  function go(sel, instant) {
    cancelAnimationFrame(state.raf);
    state.sel = sel;
    const to = targets(sel);
    const from = {};
    Object.values(nodes).forEach((n) => { from[n.id] = { x: n.x, y: n.y, o: n.o }; });
    toneNodes();
    buildEdges();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now(), dur = reduce || instant ? 1 : 640;
    (function frame(now) {
      const k = Math.min(1, (now - t0) / dur), e = ease(k);
      Object.values(nodes).forEach((n) => {
        n.x = from[n.id].x + (to[n.id].x - from[n.id].x) * e;
        n.y = from[n.id].y + (to[n.id].y - from[n.id].y) * e;
        n.o = from[n.id].o + (to[n.id].o - from[n.id].o) * e;
      });
      paint(k);
      if (k < 1) state.raf = requestAnimationFrame(frame);
    })(t0);
  }

  function hover(id) {
    if (state.sel) return;
    Object.values(nodes).forEach((n) => {
      const on = !id || n.id === id || (adj[id] && adj[id].has(n.id));
      n.g.classList.toggle('faded', !on);
    });
    state.edges.forEach((e) => e.p.classList.toggle('faded', !!id && e.a !== id && e.b !== id));
  }

  /* ---- panel ------------------------------------------------------------ */
  const panel = document.getElementById('panel');
  const ARCH_NAME = { N: 'Neural', S: 'Symbolic', B: 'Bridge' };
  const ICON = {
    details: '<svg viewBox="0 0 16 16" width="14" height="14"><path d="M2 4h3M7 4h7M2 8h3M7 8h7M2 12h3M7 12h7" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>',
    reading: '<svg viewBox="0 0 16 16" width="14" height="14"><path d="M4 12L12 4M6 4h6v6" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>',
    conn: '<svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 5h10M10 2l3 3-3 3M13 11H3M6 8l-3 3 3 3" stroke="currentColor" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    code: '<svg viewBox="0 0 16 16" width="14" height="14"><path d="M6 4L2 8l4 4M10 4l4 4-4 4" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    fig: '<svg viewBox="0 0 16 16" width="14" height="14"><path d="M2 13V3M2 13h12M5 10l3-3 2 2 3-4" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    open: '<svg viewBox="0 0 16 16" width="14" height="14"><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.3" fill="none"/><path d="M8 5v3.5M8 10.8v.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>'
  };
  function glyphIcon(type, group) {
    const s = el('svg', { viewBox: '-14 -14 28 28', width: 14, height: 14, class: 'gi' });
    drawGlyph(s, { type, num: '', group: !!group }, 1);
    return s;
  }
  function acc(iconNode, label, build, open) {
    const wrapEl = h('div', 'acc' + (open ? ' open' : ''));
    const btn = h('button', 'acc-head');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    const ic = h('span', 'acc-ic'); if (typeof iconNode === 'string') ic.innerHTML = iconNode; else ic.appendChild(iconNode);
    btn.appendChild(ic); btn.appendChild(h('span', 'acc-label', label)); btn.appendChild(h('span', 'acc-sign'));
    const body = h('div', 'acc-body'); build(body);
    btn.addEventListener('click', () => { const o = wrapEl.classList.toggle('open'); btn.setAttribute('aria-expanded', String(o)); });
    wrapEl.appendChild(btn); wrapEl.appendChild(body);
    return wrapEl;
  }
  function listOf(ids, body) {
    const ul = h('ul', 'nlist');
    ids.forEach((id) => {
      const n = nodes[id]; if (!n) return;
      const li = h('li'); const b = h('button', 'nitem');
      b.appendChild(h('span', 'nt', n.title)); b.appendChild(h('span', 'ns', (n.type === 'hex' ? 'Step ' + n.num + ' · ' : '') + (n.sub || TYPE_LABEL[n.type])));
      b.addEventListener('click', () => select(id));
      li.appendChild(b); ul.appendChild(li);
    });
    body.appendChild(ul);
  }
  function linkList(items, body) {
    const ul = h('ul', 'nlist');
    items.forEach((l) => {
      const li = h('li');
      const a = h('a', 'nitem'); a.href = l.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.appendChild(h('span', 'nt', l.title + ' \u2197'));
      a.appendChild(h('span', 'ns', [l.venue, l.date].filter(Boolean).join(' \u00b7 ')));
      li.appendChild(a); ul.appendChild(li);
    });
    body.appendChild(ul);
  }
  function buildBalance(body) {
    const st = { nl: 0.9, sl: 0.2, th: 0.5 };
    const S = 180, P = 28, T = S + P * 2;
    const root = h('div', 'bal');
    const pl = el('svg', { viewBox: '0 0 ' + T + ' ' + T, class: 'balplane', role: 'img', 'aria-label': 'Plane of natural law and social law scores. The shaded corner is the admissible region.' });
    el('rect', { x: P, y: P, width: S, height: S, class: 'bal-frame' }, pl);
    const adm = el('rect', { class: 'bal-adm' }, pl);
    const dot = el('circle', { r: 7, class: 'bal-dot' }, pl);
    el('text', { x: P + S / 2, y: T - 8, class: 'bal-ax', 'text-anchor': 'middle' }, pl).textContent = 'natural law (NL) \u2192';
    el('text', { x: 11, y: P + S / 2, class: 'bal-ax', 'text-anchor': 'middle', transform: 'rotate(-90 11 ' + (P + S / 2) + ')' }, pl).textContent = 'social law (SL) \u2192';
    root.appendChild(pl);
    const sliders = {};
    const mkSlider = (key, label) => {
      const row = h('label', 'bal-slider'); row.appendChild(h('span', '', label));
      const inp = h('input'); inp.type = 'range'; inp.min = 0; inp.max = 1; inp.step = 0.01; inp.value = st[key];
      const val = h('output', '', '');
      inp.addEventListener('input', () => { st[key] = parseFloat(inp.value); draw(); });
      row.appendChild(inp); row.appendChild(val); root.appendChild(row);
      sliders[key] = { inp, val };
    };
    mkSlider('nl', 'NL score'); mkSlider('sl', 'SL score'); mkSlider('th', 'Gate threshold (illustrative)');
    const pre = h('div', 'bal-presets');
    [['Strong NL, weak SL', 0.95, 0.15], ['Balanced', 0.6, 0.6], ['Both weak', 0.2, 0.2], ['Strong both', 0.9, 0.85]].forEach(([l, a, b]) => {
      const bt = h('button', 'rel', l); bt.addEventListener('click', () => { st.nl = a; st.sl = b; draw(); }); pre.appendChild(bt);
    });
    root.appendChild(pre);
    const rows = {};
    [['avg', 'Average (live path, v10)'], ['geo', 'Geometric mean (thesis judge, v11)'], ['gate', 'Intersection gate (admission)']].forEach(([k, l]) => {
      const r = h('div', 'bal-row'); r.appendChild(h('span', 'bal-l', l));
      const val = h('b', 'bal-v', ''); r.appendChild(val);
      const bar = h('div', 'bal-bar'); const fill = h('span', 'bal-fill'); bar.appendChild(fill); r.appendChild(bar);
      const note = h('span', 'bal-note', ''); r.appendChild(note);
      root.appendChild(r); rows[k] = { val, fill, note, bar };
    });
    root.appendChild(h('p', 'bal-cap', 'Illustration only. The average and the geometric mean are the formulas in the live (v10) and v11 evaluators. The gate threshold is a free setting here, not a value from the code.'));
    const px = (v) => P + v * S, py = (v) => P + (1 - v) * S;
    function draw() {
      adm.setAttribute('x', px(st.th)); adm.setAttribute('y', P); adm.setAttribute('width', S * (1 - st.th)); adm.setAttribute('height', S * (1 - st.th));
      dot.setAttribute('cx', px(st.nl)); dot.setAttribute('cy', py(st.sl));
      const avg = (st.nl + st.sl) / 2, geo = Math.sqrt(Math.max(st.nl, 0.001) * Math.max(st.sl, 0.001));
      const ok = st.nl >= st.th && st.sl >= st.th;
      rows.avg.val.textContent = avg.toFixed(2); rows.avg.fill.style.width = (avg * 100) + '%'; rows.avg.note.textContent = 'a strong field offsets a weak one';
      rows.geo.val.textContent = geo.toFixed(2); rows.geo.fill.style.width = (geo * 100) + '%'; rows.geo.note.textContent = 'a weak field drags the whole down';
      rows.gate.val.textContent = ok ? 'admitted' : 'refused'; rows.gate.fill.style.width = ok ? '100%' : '0%'; rows.gate.bar.className = 'bal-bar ' + (ok ? 'ok' : 'no');
      rows.gate.note.textContent = ok ? 'both classes pass' : (st.nl < st.th && st.sl < st.th ? 'both are below the threshold' : st.nl < st.th ? 'NL is below the threshold' : 'SL is below the threshold');
      Object.keys(sliders).forEach((k) => { sliders[k].inp.value = st[k]; sliders[k].val.textContent = st[k].toFixed(2); });
    }
    let drag = false;
    const move = (ev) => { const r = pl.getBoundingClientRect(), k = T / r.width; const x = (ev.clientX - r.left) * k, y = (ev.clientY - r.top) * k; st.nl = Math.min(1, Math.max(0, (x - P) / S)); st.sl = Math.min(1, Math.max(0, 1 - (y - P) / S)); draw(); };
    pl.addEventListener('pointerdown', (ev) => { drag = true; pl.setPointerCapture(ev.pointerId); move(ev); });
    pl.addEventListener('pointermove', (ev) => { if (drag) move(ev); });
    pl.addEventListener('pointerup', () => { drag = false; });
    draw();
    body.appendChild(root);
  }

  const byType = (t) => Object.values(nodes).filter((n) => n.type === t).map((n) => n.id);

  function card(headerIcon, label, tools) {
    const c = h('section', 'card');
    const head = h('div', 'card-head');
    const ic = h('span', 'card-ic'); if (typeof headerIcon === 'string') ic.innerHTML = headerIcon; else ic.appendChild(headerIcon);
    head.appendChild(ic); head.appendChild(h('span', 'card-label', label));
    (tools || []).forEach((t) => head.appendChild(t));
    c.appendChild(head);
    return c;
  }
  function indexCard(collapsed) {
    const dot = '<span class="orange-dot"></span>';
    const tools = [];
    if (collapsed) { const b = h('button', 'tool', '←'); b.setAttribute('aria-label', 'Back to the whole map'); b.addEventListener('click', () => select(null)); tools.push(b); }
    const c = card(dot, 'Index', tools);
    c.classList.add('idx'); if (collapsed) c.classList.add('collapsed');
    if (collapsed) return c;
    const body = h('div', 'card-body');
    body.appendChild(h('p', 'lede', 'An LLM proposes. Deterministic gates decide. The generator is never the judge.'));
    const fm = h('p', 'formula');
    fm.appendChild(document.createTextNode('RH = NL '));
    fm.appendChild(h('span', 'cap', '∩'));
    fm.appendChild(document.createTextNode(' SL'));
    body.appendChild(fm);
    body.appendChild(h('p', 'formula-cap', 'Natural law and social law at the same time. Admissible means inside the intersection: not a balance of the two.'));
    body.appendChild(h('p', '', 'A map of the data, the algorithms and the liveable life they act on. Select any node and the map reorganises around it.'));
    body.appendChild(h('p', '', state.depth === 1 ? 'This is the surface: only the thread that runs through it all, missing data and accountability in planning. Use Go deeper, below the map, to add the evidence and then the machinery.' : state.depth === 2 ? 'Middle layer: the thread plus the evidence and the gates. The thread button, top right, dims everything but the thread.' : 'Deep layer: the whole map. The thread button, top right, dims everything but the thread.'));
    const t = h('button', 'linklike', 'Read the candidate thesis'); t.addEventListener('click', () => select('thesis')); body.appendChild(t);
    const groups = [['circle', 'Data'], ['triangle', 'Algorithms'], ['diamond', 'Liveable life'], ['concept', 'Concepts'], ['horizon', 'Horizon'], ['square', 'Papers'], ['hex', 'Spine']];
    const list = h('div', 'accs');
    groups.forEach(([type, label]) => list.appendChild(acc(glyphIcon(type), label, (b) => listOf(byType(type).filter((id) => !nodes[id].group), b), false)));
    if (C.links && C.links.length) list.appendChild(acc(ICON.reading, 'Prior work', (b) => linkList(C.links, b), false));
    const fl = h('a', 'acc-link'); fl.href = '#flows';
    fl.innerHTML = '<span class="acc-ic">' + ICON.reading + '</span><span class="acc-label">Evidence counts</span><span class="acc-sign arrow">↓</span>';
    list.appendChild(fl);
    body.appendChild(list); c.appendChild(body);
    return c;
  }
  function nodeCard(id) {
    const n = nodes[id], it = C.items[id] || {};
    const close = h('button', 'tool', '×'); close.setAttribute('aria-label', 'Close'); close.addEventListener('click', () => select(null));
    const c = card(n.type === 'star' ? '<span class="orange-dot"></span>' : glyphIcon(n.shape || n.type, n.group), TYPE_LABEL[n.shape || n.type], [close]);
    const body = h('div', 'card-body');
    body.appendChild(h('h2', 'ntitle', (it.title && n.type !== 'hex' && n.type !== 'square' ? it.title : n.title)));
    if (n.sub) body.appendChild(h('div', 'nsubt', n.sub));
    if (n.status) body.appendChild(h('div', 'nstat st-' + n.status, n.status));
    if (C.arch && C.arch[id]) {
      const a = C.arch[id];
      (a.live ? [['Thesis path', a], ['Live path', a.live]] : [[null, a]]).forEach(([lab, v]) => {
        const na = h('div', 'narch');
        if (lab) na.appendChild(h('i', '', lab + ' · '));
        na.appendChild(h('b', '', ARCH_NAME[v.c]));
        na.appendChild(document.createTextNode(' · ' + v.why));
        body.appendChild(na);
      });
    }
    if (it.summary) body.appendChild(h('p', 'summary', it.summary));
    const accs = h('div', 'accs');
    const secs = it.sections || [];
    if (secs.length) accs.appendChild(acc(ICON.details, 'Details', (b) => secs.forEach((s) => {
      if (s.h) b.appendChild(h('h4', '', s.h));
      if (s.body) b.appendChild(h('p', '', s.body));
      if (s.items) { const ul = h('ul'); s.items.forEach((i) => ul.appendChild(h('li', '', i))); b.appendChild(ul); }
    }), true));
    if (it.widget === 'balance') accs.appendChild(acc(ICON.fig, 'Try it: balance or intersection', buildBalance, true));
    if (it.code && it.code.length) accs.appendChild(acc(ICON.code, 'Code', (b) => it.code.forEach((c) => {
      if (c.title) b.appendChild(h('h4', '', c.title));
      const pre = h('pre'); const cd = h('code', '', c.text); pre.appendChild(cd); b.appendChild(pre);
      if (c.note) b.appendChild(h('p', 'cap', c.note));
    }), false));
    if (it.figures && it.figures.length) accs.appendChild(acc(ICON.fig, 'Figures', (b) => it.figures.forEach((f) => {
      if (f.title) b.appendChild(h('h4', '', f.title));
      if (f.src) { const im = h('img', 'fig'); im.src = f.src; im.alt = f.alt || f.title || ''; b.appendChild(im); } else b.appendChild(h('div', 'figph', 'Figure to come'));
      if (f.caption) b.appendChild(h('p', 'cap', f.caption));
    }), false));
    if (it.open && it.open.length) accs.appendChild(acc(ICON.open, 'Open questions', (b) => { const ul = h('ul'); it.open.forEach((i) => ul.appendChild(h('li', '', i))); b.appendChild(ul); }, false));
    if (it.sources && it.sources.length) accs.appendChild(acc(ICON.reading, 'Further reading', (b) => { const ul = h('ul', 'src'); it.sources.forEach((i) => ul.appendChild(h('li', '', i))); b.appendChild(ul); }, false));
    const myLinks = (C.links || []).filter((l) => (l.attach || []).includes(id));
    if (myLinks.length) accs.appendChild(acc(ICON.reading, 'Links', (b) => linkList(myLinks, b), false));
    const nb = neighbours(id);
    if (nb.length) accs.appendChild(acc(ICON.conn, 'Connections', (b) => listOf(nb, b), false));
    body.appendChild(accs); c.appendChild(body);
    return c;
  }
  function renderPanel() {
    panel.replaceChildren();
    if (!state.sel) { panel.appendChild(indexCard(false)); }
    else { panel.appendChild(indexCard(true)); panel.appendChild(nodeCard(state.sel)); }
    panel.scrollTop = 0;
  }

  /* ---- key + theme ------------------------------------------------------ */
  const keyBtn = document.getElementById('key-btn'), keyCard = document.getElementById('key-card');
  (function buildKey() {
    const rows = [['star', 'Thesis'], ['circle', 'Data'], ['triangle', 'Algorithm'], ['diamond', 'Liveable life'], ['concept', 'Concept'], ['intersect', 'Intersection (∩)'], ['horizon', 'Horizon step'], ['square', 'Paper or track'], ['hex', 'Spine step']];
    const g1 = h('div', 'key-col'); g1.appendChild(h('div', 'key-h', 'Shape'));
    rows.forEach(([t, l]) => { const r = h('div', 'key-row'); r.appendChild(t === 'star' ? (() => { const s = el('svg', { viewBox: '-16 -16 32 32', width: 16, height: 16 }); drawGlyph(s, { type: 'star' }, 1); return s; })() : glyphIcon(t)); r.appendChild(h('span', '', l)); g1.appendChild(r); });
    const g2 = h('div', 'key-col'); g2.appendChild(h('div', 'key-h', 'Line'));
    [['flow', 'flows into'], ['group', 'belongs with'], ['rel', 'related to']].forEach(([k, l]) => { const r = h('div', 'key-row'); const s = el('svg', { viewBox: '0 0 28 10', width: 28, height: 10 }); el('path', { d: 'M1 5H27', class: 'edge ' + k }, s); r.appendChild(s); r.appendChild(h('span', '', l)); g2.appendChild(r); });
    g2.appendChild(h('div', 'key-h', 'Outline'));
    [['evidenced', 'evidenced'], ['candidate', 'candidate'], ['unverified', 'unverified']].forEach(([k, l]) => { const r = h('div', 'key-row st-' + k); const s = el('svg', { viewBox: '-12 -12 24 24', width: 16, height: 16, class: 'node st-' + k }); drawGlyph(s, { type: 'circle' }, 1); r.appendChild(s); r.appendChild(h('span', '', l)); g2.appendChild(r); });
    g2.appendChild(h('div', 'key-h', 'Architecture layer'));
    [['N', 'neural'], ['S', 'symbolic'], ['B', 'bridge']].forEach(([k, l]) => { const r = h('div', 'key-row'); const sv = el('svg', { viewBox: '-8 -8 16 16', width: 16, height: 16, class: 'archbadge-key' }); el('circle', { r: 6.5, class: 'ab ab-' + k }, sv); const t = el('text', { class: 'abt abt-' + k, 'text-anchor': 'middle', 'dominant-baseline': 'central', y: 0.5 }, sv); t.textContent = k; r.appendChild(sv); r.appendChild(h('span', '', l)); g2.appendChild(r); });
    keyCard.appendChild(g1); keyCard.appendChild(g2);
  })();
  keyBtn.addEventListener('click', (e) => { e.stopPropagation(); const o = keyCard.hidden; keyCard.hidden = !o; keyBtn.setAttribute('aria-expanded', String(o)); });
  document.addEventListener('click', (e) => { if (!keyCard.contains(e.target) && e.target !== keyBtn) { keyCard.hidden = true; keyBtn.setAttribute('aria-expanded', 'false'); } });
  const threadBtn = document.getElementById('thread-btn');
  threadBtn.addEventListener('click', () => { const on = !svg.classList.contains('thread-on'); svg.classList.toggle('thread-on', on); threadBtn.setAttribute('aria-pressed', String(on)); });
  if (new URLSearchParams(location.search).get('thread') === '1') threadBtn.click();
  const archBtn = document.getElementById('arch-btn');
  const pathBtn = document.getElementById('path-btn');
  archBtn.addEventListener('click', () => { const on = !svg.classList.contains('arch-on'); svg.classList.toggle('arch-on', on); archBtn.setAttribute('aria-pressed', String(on)); pathBtn.hidden = !on; });
  pathBtn.addEventListener('click', () => { archPath = archPath === 'thesis' ? 'live' : 'thesis'; pathBtn.textContent = archPath === 'thesis' ? 'Thesis path (v11)' : 'Live path (v10)'; paintBadges(); });
  if (new URLSearchParams(location.search).get('arch') === '1') archBtn.click();
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const cur = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    root.dataset.theme = cur === 'dark' ? 'light' : 'dark';
    window.dispatchEvent(new Event('themechange'));
  });
  const forced = new URLSearchParams(location.search).get('theme');
  if (forced === 'dark' || forced === 'light') root.dataset.theme = forced;

  /* ---- selection -------------------------------------------------------- */
  function select(id, instant) {
    if (id && !nodes[id]) return;
    if (id === state.sel) return;
    if (id && depthOf(id) > state.depth) { state.depth = depthOf(id); fitView(); paintDepthUi(); }
    go(id, instant);
    renderPanel();
    history.replaceState(null, '', id ? '#' + id : location.pathname + location.search);
    if (id && !instant) document.getElementById('hero').scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!keyCard.hidden) keyCard.hidden = true; else if (state.sel) select(null); } });

  /* ---- depth ------------------------------------------------------------ */
  const hero = document.getElementById('hero');
  const depthBtns = [...document.querySelectorAll('.depth [data-d]')];
  const dive = document.getElementById('dive');
  function paintDepthUi() {
    hero.dataset.depth = state.depth; document.body.dataset.depth = state.depth;
    depthBtns.forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.d === state.depth)));
    const more = state.depth === 1 ? MIDDLE.length - SURFACE.length : Object.keys(nodes).length - MIDDLE.length;
    dive.textContent = state.depth === 3 ? 'Back to the surface \u2191' : 'Go deeper (+' + more + ') \u2193';
  }
  function setDepth(d) {
    d = Math.max(1, Math.min(3, d)); if (d === state.depth) return;
    state.depth = d; fitView(); paintDepthUi();
    const keep = state.sel && depthOf(state.sel) <= d ? state.sel : null;
    if (state.sel && !keep) history.replaceState(null, '', location.pathname + location.search);
    go(keep); renderPanel();
  }
  depthBtns.forEach((b) => b.addEventListener('click', () => setDepth(+b.dataset.d)));
  dive.addEventListener('click', () => setDepth(state.depth === 3 ? 1 : state.depth + 1));
  fitView(); paintDepthUi();
  phone.addEventListener('change', () => { fitView(); go(state.sel, true); });
  tablet.addEventListener('change', fitView);

  state.edges = []; buildEdges(); paint(1); toneNodes(); paintBadges(); renderPanel();
  const start = location.hash.slice(1);
  if (nodes[start]) { state.sel = null; select(start, true); } else { go(null, true); }

  window.CPUI = { openItem: (id) => select(id), closeDrawer: () => select(null) };
})();
