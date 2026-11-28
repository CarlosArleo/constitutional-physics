> **Update.** The public (anonymous) site ships only the first dataset, the real counts from the planning audit, shown as a single chart. The illustration and the four scanned code views are a technical appendix in the full build only (`js/sankey-appendix.js`, `data/lineage.js`). Reason: the code views show how the software is wired, not how data flows, and the illustration used invented values. A better chart is planned: a strip of the 70 layers sorted by how often each answered, once the latest national run's per-layer counts are located.

# Sankey layer

Four tabs, in `js/sankey-data.js` (hand-written) and `data/lineage.js` (generated).

| Tab | Source | Real? |
|---|---|---|
| Conceptual flow | hand-written | No: illustrative values, labelled as such |
| Evidence seed: 652 sites | P02 draft_v3 counts (E-37, E-38, E-40, E-57) | Yes |
| Data lineage | `RegenerativeSystem/scan_lineage.py`, Stage 4 collapsed | Yes, a scan of the code |
| Lineage, Stage 4 by phase | same scan, Stage 4 split into phases 0 to 10 | Yes |
| Architecture: circuit | `scan_architecturev5.py`, only the eight circuit groups it defines (26 nodes, 34 links) | Yes, a scan of the code |
| Architecture: all modules | same scan, every submodule with 2+ imports between them (70 nodes, 128 links) | Yes, a scan of the code |

## Which lineage script

Use `scan_lineage.py` (v2, 13 October 2026, tracked in git). `scan_lineage copy.py` is the older v1 with a hand-typed field table; it is not wired in. v2 discovers fields by reading zod schemas, interfaces and property access, and already writes JSON, so the scan script is unchanged.

`scan_architecturev5.py` has no JSON output; it embeds its Sankey arrays in the HTML it writes. The exporter runs it unchanged into a temp folder and reads `SANKEY_LABELS`, `SANKEY_SRC`, `SANKEY_TGT`, `SANKEY_VAL`, `SANKEY_CG` and `CIRCUIT_GL` back out of that HTML (so it depends on those constant names). About 10 seconds.

Import graphs contain cycles and a Sankey cannot draw them. The exporter keeps only edges that run forward in the scanner's own submodule order and reports the rest in each tab's note. In the circuit tab 25 of 59 edges (96 imports) run backwards and are not drawn, so read it as a layered sketch of coupling, not a complete graph.

## Refresh

```powershell
python scripts/export_lineage.py
```

About 80 seconds (three scans). Writes `data/lineage*.json`, `data/architecture-*.json` and the `data/lineage.js` bundle the page loads. Read-only on the source repo. `--arch-only` re-runs just the architecture scan; `--bundle-only` rebuilds the bundle without scanning; `--root` points at another checkout.

## Schema

```json
{ "id": "...", "tab": "...", "title": "...", "illustrative": false, "height": 560, "note": "...",
  "nodes": [{ "id": "s4", "label": "...", "group": "data|reason|life|frame", "item": "D2" }],
  "links": [{ "source": "s1", "target": "s2", "value": 5 }] }
```

`item` (optional) is a box id from `js/content.js`; clicking that node opens the same panel as the diagram. The mapping from stage to box is `ITEM` in `scripts/export_lineage.py` and is a first guess: please check it.

## Reading the lineage honestly

- Link width = number of fields one stage writes and another reads. Names are matched by text, so it maps coupling; it does not prove data flow.
- Fields touching a single stage, ambiguous names and back-flow edges are left out (counts are in the note on the page).
- The scan reports many fields as "differs" from its own declared contract. The page does not show that; read the script's HTML dashboard for it.
