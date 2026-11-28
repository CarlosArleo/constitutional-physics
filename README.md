# constitutional-physics

A static concept diagram: an LLM proposes, deterministic gates decide, and both what a system does not know and what it must not do have to be representable. Built to be ready for the LCAL "Latent Spaces" conference (14-15 April 2027) and to keep growing into the PhD research proposal.

No build step, no framework. Open through a local server (the Sankey loader and `fetch` need http, not `file://`):

```powershell
python -m http.server 8794 --directory .
```

then http://127.0.0.1:8794/. d3 and d3-sankey load from a CDN.

## Where to edit

| File | What it holds |
|---|---|
| `js/content.js` | Every box, arrow, zone, spine step, track item and popup text. Edit here to redesign the diagram. |
| `js/diagram.js` | Draws what content.js describes; focus, layers, drawer. |
| `js/sankey-data.js` | Sankey datasets in one common schema. |
| `js/sankey.js` | Draws a dataset with d3-sankey; `loadSankeyJSON(url, tab)` adds a dataset from JSON. |
| `scripts/export_lineage.py` | Runs the lineage scan and writes `data/lineage*.json` and `data/lineage.js`. |
| `docs/SANKEY_LAYER.md` | The four Sankey tabs, the schema, how to refresh. |
| `js/content-full.js` | Named works, links and tools (publications, blog, atlas, other tools). **Full build only.** |
| `scripts/build_public.py` | Stages a deployable copy: `--mode anon` for the anonymised abstract, `--mode full` after review. |
| `img/` | Figures used in the cards (the admissible region, the P02 failure modes, the tri-state counts). |

## Two builds

```powershell
python scripts/build_public.py --mode anon --out <folder>   # abstract link: no names, no links, no source repo names
python scripts/build_public.py --mode full --out <folder>   # after review: everything
```

The anonymous build omits `js/content-full.js` and its script tag and scans every text file for identifying terms, aborting if any is found. Then deploy from `<folder>` with `vercel deploy` (add `--prod` for the stable URL). The dev folder always runs the full version.

## Conventions

- Each node has a `status`: `evidenced` (read in code or data), `candidate` (proposed framing), `unverified` (a check is pending). A `?` badge marks an open question.
- Do not state a number in a popup unless its source is listed in that popup.
- The conference abstract is anonymised. Keep names, institutions and affiliations out of this site until review is over.
- Planning-theory citations in `content.js` are from memory and marked unverified.
