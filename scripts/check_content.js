#!/usr/bin/env node
/* Content check: every reference resolves, every node and card has what it needs, every figure exists.
   Run:  node scripts/check_content.js         (checks the full version)
         node scripts/check_content.js --anon  (checks the anonymous version: content-full.js is not loaded) */
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
global.window = {};
require(path.join(root, 'js', 'content.js'));
const anon = process.argv.includes('--anon');
if (!anon) require(path.join(root, 'js', 'content-full.js'));
const C = window.CP;
const problems = [];
const bad = (m) => problems.push(m);

const graph = fs.readFileSync(path.join(root, 'js', 'graph.js'), 'utf8');
const posBlock = graph.slice(graph.indexOf('const POS = {'), graph.indexOf('};', graph.indexOf('const POS = {')));
const posIds = new Set([...posBlock.matchAll(/(?:'([^']+)'|\b([A-Za-z0-9]+)\b)\s*:\s*\[\s*\d+\s*,\s*\d+\s*\]/g)].map((m) => m[1] || m[2]));

const ids = new Set([...C.nodes.map((n) => n.id), ...C.spine.map((s) => s.id), ...C.track.map((t) => t.id)]);
const STATUS = new Set(['evidenced', 'candidate', 'unverified']);

ids.forEach((id) => { if (!posIds.has(id)) bad(`no position in graph.js POS for node ${id}`); if (!C.items[id]) bad(`node ${id} has no card in items`); });
C.edges.forEach((e) => { if (!ids.has(e.from) || !ids.has(e.to)) bad(`edge ${e.from} -> ${e.to} points at a missing node`); });
C.nodes.concat(C.spine, C.track).forEach((n) => (n.focus || []).forEach((m) => { if (!ids.has(m)) bad(`${n.id} focus lists missing node ${m}`); }));
Object.entries(C.items).forEach(([k, it]) => {
  if (!ids.has(k)) bad(`card ${k} has no node`);
  if (!it.title) bad(`card ${k} has no title`);
  if (!it.summary) bad(`card ${k} has no summary`);
  if (it.status && !STATUS.has(it.status)) bad(`card ${k} has an unknown status '${it.status}'`);
  if (!(it.sources && it.sources.length)) bad(`card ${k} lists no sources`);
  (it.related || []).forEach((r) => { if (!ids.has(r)) bad(`card ${k} relates to missing node ${r}`); });
  (it.sections || []).forEach((s) => { if (!s.h) bad(`card ${k} has a section without a heading`); if (!s.body && !(s.items && s.items.length)) bad(`card ${k}, section '${s.h}' is empty`); });
  (it.code || []).forEach((c) => { if (!c.note) bad(`card ${k}, code '${c.title}' has no note saying where it came from`); });
  (it.figures || []).forEach((f) => { if (f.src && !fs.existsSync(path.join(root, f.src))) bad(`card ${k}, figure file missing: ${f.src}`); if (f.src && !f.alt) bad(`card ${k}, figure ${f.src} has no alt text`); });
});
(C.links || []).forEach((l) => { (l.attach || []).forEach((a) => { if (!ids.has(a)) bad(`link '${l.title.slice(0, 30)}' attaches to missing node ${a}`); }); if (!/^https:\/\//.test(l.url)) bad(`link not https: ${l.url}`); });

console.log(`${anon ? 'anonymous' : 'full'} version: ${ids.size} nodes, ${Object.keys(C.items).length} cards, ${C.edges.length} edges, ${(C.links || []).length} links`);
if (problems.length) { console.log(`\n${problems.length} problem(s):`); problems.forEach((p) => console.log('  - ' + p)); process.exit(1); }
console.log('content check: clean');
