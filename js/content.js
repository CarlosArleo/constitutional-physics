/* All text, geometry and links for the main diagram live here.
   Edit this file to keep designing; diagram.js only draws what it finds.
   status: 'evidenced' (read in code or data), 'candidate' (proposed framing), 'unverified' (needs a check) */
window.CP = (function () {
  const kinds = {
    data:    { label: 'Data',          color: '#6FB3A8' },
    reason:  { label: 'Algorithms',    color: '#F3D794' },
    life:    { label: 'Livable life',  color: '#E77F63' },
    frame:   { label: 'Frame',         color: '#B8B5B2' }
  };

  /* geometry: x, y, w, h in a 1240 x 850 viewBox */
  const nodes = [
    /* the PhD frame */
    { id: 'tri-data',  kind: 'data',   x: 40,  y: 40, w: 360, h: 70, title: 'Data', sub: 'what the state makes readable', focus: ['A1','A2','B1','B2','C1','C2'], band: 'triad' },
    { id: 'tri-algo',  kind: 'reason', x: 440, y: 40, w: 360, h: 70, title: 'Algorithms', sub: 'propose, select, halt', focus: ['D1','D2','D4','D5'], band: 'triad' },
    { id: 'tri-life',  kind: 'life',   x: 840, y: 40, w: 360, h: 70, title: 'Livable life', sub: 'who is protected, who can contest', focus: ['A3','D3','E1','E2'], band: 'triad' },
    { id: 'thesis',    kind: 'frame',  x: 40,  y: 130, w: 1160, h: 62, title: '', sub: '', band: 'thesis' },

    /* world */
    { id: 'A1', kind: 'data', x: 40,  y: 250, w: 150, h: 70, title: 'State data services', sub: '65 datasets, 33 services', status: 'evidenced', open: true },
    { id: 'A2', kind: 'data', x: 40,  y: 340, w: 150, h: 70, title: 'Contested sites', sub: '652 sites in England', status: 'evidenced' },
    { id: 'A3', kind: 'life', x: 40,  y: 430, w: 150, h: 70, title: 'Residents', sub: 'a 21-day window', status: 'candidate', open: true },

    /* instrument */
    { id: 'B1', kind: 'data', x: 230, y: 290, w: 170, h: 70, title: 'Federated pipeline', sub: 'enriches each site', status: 'evidenced' },
    { id: 'B2', kind: 'data', x: 230, y: 390, w: 170, h: 70, title: 'Tri-state typing', sub: 'true, false, unknown', status: 'evidenced', open: true },

    /* graph */
    { id: 'C1', kind: 'data', x: 440, y: 290, w: 170, h: 70, title: 'PCG', sub: 'facts with provenance', status: 'evidenced', open: true },
    { id: 'C2', kind: 'data', x: 440, y: 390, w: 170, h: 70, title: 'Evidence path rule', sub: 'no proof, no fact', status: 'evidenced' },

    /* constitutional physics / FBPR */
    { id: 'D1', kind: 'reason', x: 670,  y: 270, w: 150, h: 70, title: 'LLM proposes', sub: 'variation operator', status: 'evidenced' },
    { id: 'D2', kind: 'reason', x: 860,  y: 270, w: 160, h: 70, title: 'Gates decide', sub: 'vetoes, fitness', status: 'evidenced', open: true },
    { id: 'D3', kind: 'life',   x: 1060, y: 270, w: 140, h: 70, title: 'Phenotype', sub: 'governance frame', status: 'candidate' },
    { id: 'D5', kind: 'reason', x: 670,  y: 400, w: 150, h: 70, title: 'PhyOS / IatrOS', sub: 'constitutional halt', status: 'evidenced' },
    { id: 'D4', kind: 'reason', x: 860,  y: 400, w: 160, h: 70, title: 'Genotype', sub: 'principles, vetoes', status: 'evidenced', open: true },

    /* outputs and participation */
    { id: 'E1', kind: 'life', x: 1060, y: 400, w: 140, h: 70, title: 'Objection', sub: 'or legal form', status: 'evidenced' },
    { id: 'E2', kind: 'life', x: 1060, y: 530, w: 140, h: 70, title: 'Participation', sub: 'contest and amend', status: 'candidate', open: true }
  ];

  /* arrows as explicit paths so nothing crosses a box */
  const edges = [
    { from: 'A1', to: 'B1', d: 'M190 285 L210 285 L210 325 L228 325' },
    { from: 'A2', to: 'B1', d: 'M190 375 L210 375 L210 325 L228 325' },
    { from: 'B1', to: 'B2', d: 'M315 360 L315 388' },
    { from: 'B2', to: 'C1', d: 'M400 425 L420 425 L420 325 L438 325' },
    { from: 'C1', to: 'C2', d: 'M525 360 L525 388' },
    { from: 'C1', to: 'D1', d: 'M610 325 L668 325' },
    { from: 'D1', to: 'D2', d: 'M820 305 L858 305' },
    { from: 'D2', to: 'D3', d: 'M1020 305 L1058 305' },
    { from: 'D4', to: 'D2', d: 'M940 398 L940 342' },
    { from: 'D5', to: 'D1', d: 'M745 398 L745 342' },
    { from: 'D3', to: 'E1', d: 'M1130 342 L1130 398' },
    { from: 'E1', to: 'E2', d: 'M1130 472 L1130 528' },
    { from: 'E2', to: 'D4', d: 'M1058 565 L940 565 L940 472', dashed: true }
  ];

  /* the two representability conditions, drawn behind the flow */
  const zones = [
    { id: 'zoneA', x: 30,  y: 200, w: 600, h: 420, color: '#6FB3A8', title: 'Condition A: represent the unknown', foot: 'Failure is recorded as unknown, never as absence.', items: ['A1','A2','A3','B1','B2','C1','C2'] },
    { id: 'zoneB', x: 650, y: 200, w: 560, h: 420, color: '#F3D794', title: 'Condition B: represent the forbidden', foot: 'Rules are written as code that can be read and contested.', items: ['D1','D2','D3','D4','D5','E1','E2'] }
  ];

  /* spine and track chips, drawn under the flow */
  const spine = [
    { id: 'S1', title: '1 Stakes',      sub: 'planning and participation', focus: ['A3','E2','tri-life'] },
    { id: 'S2', title: '2 Diagnosis',   sub: 'epistemic enclosure', focus: ['A1','A2','A3'] },
    { id: 'S3', title: '3 Instrument',  sub: 'tri-state, federated pipeline', focus: ['B1','B2','C1','C2'] },
    { id: 'S4', title: '4 Mechanism',   sub: 'Constitutional Physics, FBPR', focus: ['D1','D2','D3','D4','D5'] },
    { id: 'S5', title: '5 Governance',  sub: 'participation as amendment', focus: ['E1','E2','D4'] }
  ];
  const track = [
    { id: 'T1', title: 'Diagnosis',  sub: 'Thesis, P01, P03 to P06', focus: ['A1','A2','A3'] },
    { id: 'T2', title: 'Instrument', sub: 'P02 and P07', focus: ['B1','B2','C1'] },
    { id: 'T3', title: 'Response',   sub: 'P08 CPSS, constitutional AI', focus: ['D1','D2','D3','D4','D5','E1','E2'] },
    { id: 'T4', title: 'Inspection', sub: 'Atlas, cohort viewer', focus: ['A2','B2'] }
  ];

  const thesisLines = [
    'An algorithmic decision can be held to account only if both of its conditions are representable:',
    'what it does not know (missing data), and what it must not do (its rules).'
  ];

  /* popups. One entry per clickable thing. */
  const items = {
    thesis: {
      kind: 'frame', title: 'Candidate thesis', status: 'candidate',
      summary: 'One sentence that joins the data work and the rules work. It is a candidate for the proposal and the conference, not a finding.',
      sections: [
        { h: 'Condition A: the unknown', body: 'Missing data is recorded as unknown, never as absence. Every spatial test is typed TRUE, FALSE, ERROR or OUT_OF_BOUNDS, and ERROR stays out of denominators.' },
        { h: 'Condition B: the forbidden', body: 'The rules a system must obey are written as executable constraints outside the generator, so they can be read, audited and contested.' },
        { h: 'Naming caution', body: 'The LCAL abstract already uses "two latent spaces" for the model\'s internal representation and the state\'s data infrastructure. Conditions A and B are a different pair. Decide whether norms count as a third space, or whether the abstract\'s term stays as it is.' }
      ],
      open: ['Is "must not do" a latent space, or a separate condition?', 'What observation would show the claim is false?'],
      sources: ['LCAL_2027/LCAL_abstract_and_bio.md', 'LCAL_2027/Narrative_spine_2026-11-26.md'],
      related: ['B2', 'D4', 'S1']
    },

    'tri-data': {
      kind: 'data', title: 'Data', status: 'evidenced',
      summary: 'The evidence base of the PhD, and what is missing from it: 652 contested planning sites checked against 65 live datasets from 33 public data services.',
      sections: [
        { h: 'Why it matters', body: 'A decision rests on a data infrastructure the user cannot see. When a service fails silently, the analysis occupies a space that belongs to the state, not the model.' },
        { h: 'Click to focus', body: 'Selecting this chip dims everything except the data-side boxes.' }
      ],
      sources: ['LCAL_abstract_and_bio.md', 'P02 draft_v3.md'],
      related: ['A1', 'A2', 'B1', 'B2', 'C1']
    },
    'tri-algo': {
      kind: 'reason', title: 'Algorithms', status: 'candidate',
      summary: 'Generate, select, halt. An LLM proposes frames, fixed rules judge them, and a runtime kernel can stop the loop.',
      sections: [
        { h: 'Candidate framing', body: 'Constitutionally constrained evolutionary search. Variation is the LLM; selection is deterministic gates plus a fitness function.' },
        { h: 'Closest prior work', body: 'FunSearch and AlphaEvolve pair an LLM proposer with a deterministic evaluator. Their evaluator checks a computable objective. Here the evaluator encodes institutional and statutory authority whose ground truth is contested.' },
        { h: 'Contrast', body: 'Constitutional AI (Bai et al., 2022) lets the model critique itself against principles, so the generator also judges. Here the constitution is external.' }
      ],
      open: ['Are the soft principle scores LLM-scored? If so the generator leaks into the judge for ranking, though not for vetoes.'],
      sources: ['genotype_v10.ts', 'evolutionaryLoopFlow_v10.ts', 'wffOrchestrator_v11.ts'],
      related: ['D1', 'D2', 'D4', 'D5']
    },
    'tri-life': {
      kind: 'life', title: 'Livable life', status: 'candidate',
      summary: 'Who is protected, and who can contest. The planning audit finds protection uneven by deprivation, which is the stake behind the whole architecture.',
      sections: [
        { h: 'Evidence (associations, not causes)', body: 'An ancient-woodland buffer was 4.88 times more likely at affluent than at deprived sites. Heritage recorded as at risk was 7.54 times more likely at deprived ones.' },
        { h: 'LCAL fit', body: 'Being Human: control, authority, oversight, accountability and judgement in forms of life that are both human and algorithmic.' }
      ],
      sources: ['LCAL_abstract_and_bio.md', 'LCAL Thematic Programmes.md'],
      related: ['A3', 'E1', 'E2']
    },

    A1: {
      kind: 'data', title: 'State data services', status: 'evidenced',
      summary: 'Public datasets that planning decisions depend on, served as machine-readable endpoints. Open in law does not mean retrievable by software.',
      sections: [
        { h: 'Three failure modes, probed 4 October 2026', items: [
          'Coal mining risk: three configured addresses returned an error inside an HTTP 200 response.',
          'HM Land Registry INSPIRE WFS: scripted requests refused at the edge (403); a manual visit reported the service disabled.',
          'Major accident hazard pipelines: no national service found; absence cannot be established by probing.' ] },
        { h: 'Limit', body: 'One workstation, one vantage point. Claims are observations at a point in time.' }
      ],
      open: ['The probes need a second vantage point and a second day.'],
      sources: ['05_Papers/P02_Open_in_Law_State_Data_Fragility/draft_v3.md, section 4'],
      related: ['B1', 'B2']
    },
    A2: {
      kind: 'data', title: 'Contested sites', status: 'evidenced',
      summary: 'The cohort: 652 contested planning sites in England, joined on the row index of the original placemarks.',
      sections: [
        { h: 'Atlas rules', items: ['Universal join key is `index`, never `site_id`.', 'Tests assert N = 652.', 'Never coerce missing or errored values to false or zero.'] }
      ],
      sources: ['aitiopoietic-atlas/README.md'],
      related: ['B1', 'T4']
    },
    A3: {
      kind: 'life', title: 'Residents and the 21-day window', status: 'candidate',
      summary: 'The statutory consultation window is short. If public evidence cannot be assembled inside it, participation is nominal.',
      sections: [
        { h: 'Status of the claim', body: 'In P02 this is H3: an argument, stated as untested. It is not a finding.' },
        { h: 'Theory to anchor (check each)', items: ['Arnstein 1969, ladder of citizen participation', 'Davidoff, advocacy planning', 'Forester and Healey, communicative planning', 'Flyvbjerg, power in planning', 'Scott, legibility (Seeing Like a State)'] }
      ],
      open: ['Citations are from memory and unverified.', 'Is the 21-day window your thesis hinge, or one example of time-limited access?'],
      sources: ['THESIS_AND_PAPERS_MAP.md', 'P02 draft_v3.md, H3'],
      related: ['S1', 'E2']
    },

    B1: {
      kind: 'data', title: 'Federated pipeline', status: 'evidenced',
      summary: 'Research pipeline that enriches each contested site with statutory layers from many independent services, then records what came back.',
      sections: [
        { h: 'Hazard module', body: 'Each spatial test is TRUE, FALSE, ERROR or OUT_OF_BOUNDS. For coal, a benchmark known to be positive must pass before any site is recorded FALSE.' }
      ],
      sources: ['Topic 2.1 The Federated Spatial Pipeline', 'P02 draft_v3.md, section 3.4'],
      related: ['B2', 'S3']
    },
    B2: {
      kind: 'data', title: 'Tri-state typing', status: 'evidenced',
      summary: 'The method that keeps failure visible: unresolved is not the same as absent.',
      sections: [
        { h: 'The counter-example in your own pipeline', body: 'The earlier flood-zone module returned a single value. 574 of 652 sites (88.0%) carry Zone 1, which the pipeline itself labels as assumed.' },
        { h: 'Tension to resolve', body: 'The abstract says record failure as unknown, not absence. genotype_v10.ts (FIX-05) returns 0 when no scores exist, with the rationale that missing data is absence, not mediocrity. The two positions conflict.' }
      ],
      open: ['Which position does the thesis hold: unknown or zero?'],
      sources: ['P02 draft_v3.md, sections 3.4 and 4.5', 'genotype_v10.ts, FIX-05'],
      related: ['C1', 'D2']
    },

    C1: {
      kind: 'data', title: 'Planning Case Graph (PCG)', status: 'evidenced',
      summary: 'Neurosymbolic knowledge graph of append-only facts with provenance. In the DNI system the same pattern is called the RAG Graph.',
      sections: [
        { h: 'Operating rules', items: ['Facts are immutable and carry provenance.', 'An LLM cannot create a verified fact without an evidence path.', 'No graph database: typed in-memory structures, Firestore collections, indexed adjacency.', 'Strict TypeScript and Zod contracts between frontend and functions.', 'Runs in shadow mode beside the legacy pipeline.'] },
        { h: 'Lineage to cite carefully', body: 'Minsky 1974 on frames (slots with defaults) and his 1991 essay on hybrid symbolic and connectionist systems. He did not coin "neurosymbolic"; cite Kautz, Garcez and others for the term.' }
      ],
      open: ['One name for the pattern across PCG and the DNI RAG Graph.', 'Verify the citations.'],
      sources: ['CLAUDE.md, Core Principles', 'packages/case-graph'],
      related: ['C2', 'D1']
    },
    C2: {
      kind: 'data', title: 'Evidence path rule', status: 'evidenced',
      summary: 'A fact is verified only if it has an evidence path. This is the graph-side version of "the generator is never the judge".',
      sections: [{ h: 'Why it matters', body: 'It stops the proposer from certifying its own output, so unknown stays unknown.' }],
      sources: ['CLAUDE.md, principle 2'],
      related: ['C1', 'B2']
    },

    D1: {
      kind: 'reason', title: 'LLM proposes', status: 'evidenced',
      summary: 'The variation operator. The model fills frame slots, mutates frames and repairs them; it never selects.',
      sections: [
        { h: 'In the loop', items: ['Frame scaffolding, slot filling, mutation, repair.', 'Slot filling can run in two waves for speed.', 'Each generation is scored; the elite is cloned forward.'] },
        { h: 'Hypothesis generation', body: 'Read it as conjecture and refutation (Popper) or blind variation and selective retention (Campbell). The LLM conjectures; the gates refute.' }
      ],
      sources: ['evolutionaryLoopFlow_v10.ts', 'slotFillingFlow', 'aiFrameMutationFlow'],
      related: ['D2', 'D5']
    },
    D2: {
      kind: 'reason', title: 'Gates decide', status: 'evidenced',
      summary: 'Selection. Deterministic gates veto a frame; a fitness function ranks the survivors.',
      sections: [
        { h: 'Three jobs of the fitness function', items: ['Defines a viable region: life zone 0.15 to 0.45, viability limits 0.05 to 0.60, extinction threshold 0.70.', 'Ranks frames inside that region.', 'Aggregates without trade-offs: the truth coupling is the geometric mean of the two fields, so excellence in one cannot buy off failure in the other.'] },
        { h: 'Violation weights', body: 'ABSOLUTE is infinite (instant extinction), HIGH counts 3, soft counts 1; six weighted points end viability.' },
        { h: 'Statutory gates', body: 'Planning veto definitions carry a severity (ABSOLUTE, STATUTORY, HIGH) and NPPF references. Legal-form pressure enforces asset locks, CLT designation and a tripartite board where conditions require them.' }
      ],
      open: ['Two tiers: deterministic vetoes, and LLM-rubric scores that only rank. Check this against scoringFlow.'],
      sources: ['genotype_v10.ts', 'planningVetoSelectionPressure.ts', 'legalFormPressure.ts'],
      related: ['D4', 'D3']
    },
    D3: {
      kind: 'life', title: 'Phenotype', status: 'candidate',
      summary: 'The frame that survives selection, expressed on one site: legal structure, power distribution, metabolic balance and the other slots.',
      sections: [
        { h: 'Genotype and phenotype', body: 'Use the pair as an analogy with a defined mapping, not as a claim about biology. Genotype: rules that persist across runs. Phenotype: the frame produced in one site context.' },
        { h: 'Downstream', body: 'Phases 6 to 9 turn it into a solution expression, expert harmonisation, an implementation roadmap and an objection.' }
      ],
      open: ['Where exactly does the genotype end and the phenotype begin in the code?'],
      sources: ['wffOrchestrator_v11.ts, phases 4 to 9'],
      related: ['D4', 'E1']
    },
    D4: {
      kind: 'reason', title: 'Genotype: the constitution', status: 'evidenced',
      summary: 'The heritable rules: eleven principles, a veto matrix and a taxonomy of legal forms.',
      sections: [
        { h: 'The 11 principles', body: 'Wholeness, nestedness, place, reciprocity, nodal interventions, pattern literacy, levels of work, temporal justice, distributed authority, generative conflict, implementation resistance.' },
        { h: 'Taxonomy', body: 'UKCommunityGovernanceTaxonomy: a closed ontology of legal forms with capabilities, optimal and contraindicated conditions and principle scores. CLT was moved from PRIMARY to OVERLAY in the R7 remediation, which changes outcomes. A taxonomy is itself a governance object (Bowker and Star).' },
        { h: 'Power Gini', body: 'Target 0.30; extinction trigger 0.45.' }
      ],
      open: ['Can participation change the genotype? The diagram assumes so; no code header read says it can.'],
      sources: ['genotype_v10.ts', 'legalFormTaxonomy.ts', 'planningVetoSelectionPressure.ts'],
      related: ['E2', 'D2']
    },
    D5: {
      kind: 'reason', title: 'PhyOS / IatrOS', status: 'evidenced',
      summary: 'Runtime oversight. After each generation the kernel observes the last 32 substrate calls and IatrOS decides a bounded action, which is appended to an audit log.',
      sections: [
        { h: 'Constitutional halt', body: 'When IatrOS issues a halt, the loop stops cleanly at the next generation. The older thermodynamic governor is a legacy fast path.' },
        { h: 'LCAL fit', body: 'This is the oversight and accountability layer: a halt that is recorded, not silent.' }
      ],
      sources: ['evolutionaryLoopFlow_v10.ts header', 'PHYOS_WHITEPAPER section 6'],
      related: ['D1']
    },

    E1: {
      kind: 'life', title: 'Objection or legal form', status: 'evidenced',
      summary: 'What residents and groups receive: a selected legal form and, for all groups, a generated objection.',
      sections: [
        { h: 'In the orchestrator', body: 'Phase 5 selects a legal form (also for lightweight groups). Phase 9, objection generation, runs for all groups. Minor applications and non-land groups skip phases 4 to 8.' }
      ],
      sources: ['wffOrchestrator_v11.ts'],
      related: ['E2', 'S5']
    },
    E2: {
      kind: 'life', title: 'Participation as amendment', status: 'candidate',
      summary: 'The proposed governance step: communities contest the output and amend the constitution, so the rules are not fixed by the developer.',
      sections: [
        { h: 'Where theory meets Constitutional AI', body: 'In Constitutional AI the developer writes the principles. Here the principles are code that residents can read and contest. Arnstein\'s ladder asks how much power sits behind that contest.' },
        { h: 'Status', body: 'A design claim for the proposal. This skeleton does not show that it exists in the product.' }
      ],
      open: ['What is the mechanism of amendment, and who has standing?', 'Does it belong to the PhD or to later work?'],
      sources: ['Narrative_spine_2026-11-26.md, step 5'],
      related: ['D4', 'A3']
    },

    S1: { kind: 'frame', title: 'Step 1: Stakes', status: 'unverified', summary: 'Planning and participation theory sets the stakes: participation is nominal when the evidence is out of reach.', sections: [{ h: 'Anchors to check', items: ['Arnstein 1969', 'Davidoff', 'Forester and Healey', 'Flyvbjerg', 'Scott', 'Lefebvre (conceived space, already in the thesis)', 'Harvey (already in the thesis)'] }], open: ['All citations from memory.'], sources: ['Narrative_spine_2026-11-26.md'], related: ['A3', 'E2'] },
    S2: { kind: 'frame', title: 'Step 2: Diagnosis', status: 'evidenced', summary: 'Epistemic enclosure: the condition in which information that is public in law cannot, in practice, be assembled by a given class of user, by their means, within their time.', sections: [{ h: 'Operational definition', body: 'Relative to a user, a means and a time window. It says nothing about intention. Extends Tseng, Becker and Roikonen from platform filtering to statutory evidence.' }], sources: ['P02 draft_v3.md, section 2.3', 'THESIS_AND_PAPERS_MAP.md'], related: ['A1', 'A2', 'A3'] },
    S3: { kind: 'frame', title: 'Step 3: Instrument', status: 'evidenced', summary: 'Tri-state typing and the federated pipeline make the first condition representable.', sections: [], sources: ['P07 README', 'Topic 2.2'], related: ['B1', 'B2', 'C1'] },
    S4: { kind: 'frame', title: 'Step 4: Mechanism', status: 'candidate', summary: 'Constitutional Physics implemented as Frame-based Principled Reasoning: the LLM proposes, the gates decide, the generator is never the judge.', sections: [{ h: 'Open', body: 'What is law-like in "physics"? Invariants, viability regions, conserved quantities, or only a metaphor? Say which.' }], open: ['Define what is law-like.'], sources: ['genotype_v10.ts', 'P08 README'], related: ['D1', 'D2', 'D4'] },
    S5: { kind: 'frame', title: 'Step 5: Governance', status: 'candidate', summary: 'Participation as amendment. Residents contest and amend the genotype.', sections: [], sources: ['Narrative_spine_2026-11-26.md'], related: ['E2', 'D4'] },

    T1: { kind: 'frame', title: 'Track: Diagnosis', status: 'evidenced', summary: 'The thesis, Extended Urbanisation and Epistemic Enclosure, with P01 (two-axis defensibility gap), P03 (registration gap), P04 to P06 (data deserts, whole-stock, affordability).', sections: [], sources: ['THESIS_AND_PAPERS_MAP.md'], related: ['S2'] },
    T2: { kind: 'frame', title: 'Track: Instrument', status: 'evidenced', summary: 'P02 (Open in law, uneven in practice) supplies the infrastructural-absence evidence; P07 is the method paper on tri-state typing.', sections: [{ h: 'Decision pending', body: 'Whether P02 and P07 stay separate: P02 is about the services, P07 about the engineering response.' }], sources: ['THESIS_AND_PAPERS_MAP.md'], related: ['S3'] },
    T3: { kind: 'frame', title: 'Track: Response', status: 'candidate', summary: 'P08, the CPSS architecture: constitutional AI for civic planning. State: not started; a whitepaper exists.', sections: [], sources: ['05_Papers/P08_CPSS_Architecture/README.md'], related: ['S4', 'S5'] },
    T4: { kind: 'frame', title: 'Track: Inspection', status: 'evidenced', summary: 'The atlas: an internal workbench for inspecting the cohort (Python analysis, Kepler.gl, a MapLibre viewer). One-way flow from immutable snapshots.', sections: [], sources: ['aitiopoietic-atlas/README.md'], related: ['A2'] }
  };

  return { kinds, nodes, edges, zones, spine, track, thesisLines, items };
})();
