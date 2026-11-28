/* Public Sankey data: the real counts from the planning audit. Common schema, shared with the exporter:
   { id, tab, title, note, illustrative, nodes: [{id, label, group}], links: [{source, target, value}] }
   group is one of: data, reason, life, frame. Values must be above zero: d3-sankey does not draw zero links. */
window.SANKEY_DATASETS = [{
  "id": "evidence",
  "tab": "Evidence seed: 652 sites",
  "title": "What the cohort recorded for two layers",
  "illustrative": false,
  "note": "Real counts from P02 draft_v3 (coal: 28 TRUE, 624 FALSE, 0 ERROR; flood, in the old v6 record: 574 of 652 Zone 1 assumed; a repaired query later determined all 652: 600 Zone 1, 20 Zone 2, 32 Zone 3a). The coal ERROR branch is zero, so it cannot be drawn: that absence is itself the point of tri-state typing. Evidence tags E-37, E-38, E-40, E-57.",
  "nodes": [
    {
      "id": "coal",
      "label": "Coal run: 652 sites",
      "group": "data"
    },
    {
      "id": "coalT",
      "label": "Coal TRUE: 28",
      "group": "data"
    },
    {
      "id": "coalF",
      "label": "Coal FALSE: 624",
      "group": "data"
    },
    {
      "id": "flood",
      "label": "Flood, v6 record: 652 sites",
      "group": "data"
    },
    {
      "id": "floodA",
      "label": "Zone 1 assumed (v6): 574",
      "group": "frame"
    },
    {
      "id": "floodO",
      "label": "Other: 78",
      "group": "data"
    }
  ],
  "links": [
    {
      "source": "coal",
      "target": "coalT",
      "value": 28
    },
    {
      "source": "coal",
      "target": "coalF",
      "value": 624
    },
    {
      "source": "flood",
      "target": "floodA",
      "value": 574
    },
    {
      "source": "flood",
      "target": "floodO",
      "value": 78
    }
  ]
}];
