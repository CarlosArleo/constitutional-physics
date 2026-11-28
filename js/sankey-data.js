/* Sankey datasets. Common schema, shared with whatever the scan scripts export later:
   { id, title, note, illustrative, nodes: [{id, label, group}], links: [{source, target, value}] }
   group is one of: data, reason, life, frame.  Values must be > 0; d3-sankey does not draw zero links. */
window.SANKEY_DATASETS = [
  {
    id: 'concept',
    tab: 'Conceptual flow',
    title: 'How evidence becomes a decision',
    illustrative: true,
    note: 'Illustrative values. Only the shape is meaningful: what enters, what is kept as unknown, what the gates remove, what reaches residents. Replace with scan output once the script export exists.',
    nodes: [
      { id: 'svc', label: 'Services', group: 'data' },
      { id: 'sites', label: 'Contested sites', group: 'data' },
      { id: 'pipe', label: 'Pipeline', group: 'data' },
      { id: 'known', label: 'True / false', group: 'data' },
      { id: 'unk', label: 'Unknown (kept)', group: 'data' },
      { id: 'pcg', label: 'PCG', group: 'data' },
      { id: 'llm', label: 'Proposals', group: 'reason' },
      { id: 'gates', label: 'Gates', group: 'reason' },
      { id: 'veto', label: 'Vetoed', group: 'frame' },
      { id: 'surv', label: 'Survivors', group: 'reason' },
      { id: 'obj', label: 'Objection', group: 'life' },
      { id: 'part', label: 'Participation', group: 'life' },
      { id: 'amend', label: 'Amended genotype', group: 'reason' }
    ],
    links: [
      { source: 'svc', target: 'pipe', value: 10 },
      { source: 'sites', target: 'pipe', value: 6 },
      { source: 'pipe', target: 'known', value: 12 },
      { source: 'pipe', target: 'unk', value: 4 },
      { source: 'known', target: 'pcg', value: 12 },
      { source: 'unk', target: 'pcg', value: 4 },
      { source: 'pcg', target: 'llm', value: 16 },
      { source: 'llm', target: 'gates', value: 16 },
      { source: 'gates', target: 'veto', value: 10 },
      { source: 'gates', target: 'surv', value: 6 },
      { source: 'surv', target: 'obj', value: 6 },
      { source: 'obj', target: 'part', value: 6 },
      { source: 'part', target: 'amend', value: 3 }
    ]
  },
  {
    id: 'evidence',
    tab: 'Evidence seed: 652 sites',
    title: 'What the cohort recorded for two layers',
    illustrative: false,
    note: 'Real counts from P02 draft_v3 (coal: 28 TRUE, 624 FALSE, 0 ERROR; flood, in the old v6 record: 574 of 652 Zone 1 assumed; a repaired query later determined all 652: 600 Zone 1, 20 Zone 2, 32 Zone 3a). The coal ERROR branch is zero, so it cannot be drawn: that absence is itself the point of tri-state typing. Evidence tags E-37, E-38, E-40, E-57.',
    nodes: [
      { id: 'coal', label: 'Coal run: 652 sites', group: 'data' },
      { id: 'coalT', label: 'Coal TRUE: 28', group: 'data' },
      { id: 'coalF', label: 'Coal FALSE: 624', group: 'data' },
      { id: 'flood', label: 'Flood, v6 record: 652 sites', group: 'data' },
      { id: 'floodA', label: 'Zone 1 assumed (v6): 574', group: 'frame' },
      { id: 'floodO', label: 'Other: 78', group: 'data' }
    ],
    links: [
      { source: 'coal', target: 'coalT', value: 28 },
      { source: 'coal', target: 'coalF', value: 624 },
      { source: 'flood', target: 'floodA', value: 574 },
      { source: 'flood', target: 'floodO', value: 78 }
    ]
  }
];
