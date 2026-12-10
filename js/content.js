/* All text, geometry and links for the main diagram live here.
   Edit this file to keep designing; diagram.js only draws what it finds.
   status: 'evidenced' (read in code or data), 'candidate' (proposed framing), 'unverified' (needs a check) */
window.CP = (function () {
  const kinds = {
    data:    { label: 'Data',          color: '#6FB3A8' },
    reason:  { label: 'Algorithms',    color: '#F3D794' },
    life:    { label: 'Liveable life',  color: '#E77F63' },
    frame:   { label: 'Frame',         color: '#B8B5B2' }
  };

  /* geometry: x, y, w, h in a 1240 x 850 viewBox */
  const nodes = [
    /* the PhD frame */
    { id: 'tri-data',  kind: 'data',   x: 40,  y: 40, w: 360, h: 70, title: 'Data', sub: 'what the state makes readable', focus: ['A1','A2','B1','B2','C1','C2'], band: 'triad' },
    { id: 'tri-algo',  kind: 'reason', x: 440, y: 40, w: 360, h: 70, title: 'Algorithms', sub: 'propose, select, halt', focus: ['D1','F1','D2','fit','mut','D4','D5','fit','mut','gini'], band: 'triad' },
    { id: 'tri-life',  kind: 'life',   x: 840, y: 40, w: 360, h: 70, title: 'Liveable life', sub: 'who is protected, who can contest', focus: ['A3','D3','E1','E2'], band: 'triad' },
    { id: 'thesis',    kind: 'frame',  x: 40,  y: 118, w: 1160, h: 62, title: '', sub: '', band: 'thesis' },

    /* world */
    { id: 'A1', thread: true, kind: 'data', x: 40,  y: 250, w: 150, h: 70, title: 'Data services', sub: '70 layers per site', status: 'evidenced', open: true },
    { id: 'A2', thread: true, kind: 'data', x: 40,  y: 340, w: 150, h: 70, title: 'Contested sites', sub: '652 sites in England', status: 'evidenced' },
    { id: 'A3', thread: true, kind: 'life', x: 40,  y: 430, w: 150, h: 70, title: 'Residents', sub: 'a 21-day window', status: 'candidate', open: true },

    /* instrument */
    { id: 'B1', kind: 'data', x: 230, y: 290, w: 170, h: 70, title: 'Federated pipeline', sub: 'enriches each site', status: 'evidenced' },
    { id: 'B2', thread: true, kind: 'data', x: 230, y: 390, w: 170, h: 70, title: 'Tri-state typing', sub: 'true, false, unknown', status: 'evidenced', open: true },

    /* graph */
    { id: 'C1', kind: 'data', x: 440, y: 290, w: 170, h: 70, title: 'PCG', sub: 'facts with provenance', status: 'evidenced', open: true },
    { id: 'C2', thread: true, kind: 'data', x: 440, y: 390, w: 170, h: 70, title: 'Evidence path rule', sub: 'no proof, no fact', status: 'evidenced' },

    /* constitutional physics / FBPR */
    { id: 'D1', kind: 'reason', x: 670,  y: 270, w: 150, h: 70, title: 'LLM proposes', sub: 'variation operator', status: 'evidenced' },
    { id: 'D2', thread: true, kind: 'reason', x: 860,  y: 270, w: 160, h: 70, title: 'Gates decide', sub: 'all must pass', shape: 'intersect', status: 'evidenced', open: true },
    { id: 'D3', kind: 'life',   x: 1060, y: 270, w: 140, h: 70, title: 'Phenotype', sub: 'governance frame', status: 'candidate' },
    { id: 'D5', kind: 'reason', x: 670,  y: 400, w: 150, h: 70, title: 'PhyOS / IatrOS', sub: 'constitutional halt', status: 'evidenced' },
    { id: 'D4', kind: 'reason', x: 860,  y: 400, w: 160, h: 70, title: 'Genotype', sub: 'principles, vetoes', status: 'evidenced', open: true },

    /* concepts and the frame */
    { id: 'fbpr',  kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Frame-based principled reasoning', sub: 'frames, principles, loop', band: 'concept', focus: ['D1','F1','D2','D3','D4','fit','mut'] },
    { id: 'neuro', kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Neurosymbolic architecture', sub: 'neural proposes, symbolic holds', band: 'concept', focus: ['C1','C2','B2','D1','F1','D2','D4','D5','fit','mut'] },
    { id: 'F1', kind: 'reason', x: 0, y: 0, w: 0, h: 0, title: 'Frame', sub: 'slots, not prose', status: 'evidenced', open: true },

    /* the intersection claim, the facade problem, and the horizon (near, medium, long term) */
    { id: 'lat', thread: true,    kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Two latent spaces', sub: 'the abstract', band: 'concept', focus: ['D1','A1','A2','B1','B2','C1','C2','D2','rh','H1'] },
    { id: 'theory',  kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Theory and concepts', sub: 'what the thread rests on', band: 'concept', thread: true, focus: ['lat','A1','B2','E1','E2'] },
    { id: 'methods', kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Research design', sub: 'three strands, four questions', band: 'concept', thread: true, focus: ['A1','A2','B2','D2','E2'] },
    { id: 'norm',    kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Whose law?', sub: 'a research question', band: 'concept', thread: true, focus: ['rh','D2','A3','E1','E2'] },
    { id: 'rh', thread: true,     kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'NL ∩ SL', sub: 'relational health', band: 'concept', shape: 'intersect', focus: ['D2','fit','gini','D4','C2','gen','facade'] },
    { id: 'facade', kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Constitutional facade', sub: 'stated, not enforced', band: 'concept', focus: ['D1','D2','fit','B2','stack','rh'] },
    { id: 'H1',     kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Near term', sub: 'prove the instrument', band: 'horizon', focus: ['B1','B2','C1','fit','mut','D2','D5','A1','A2','E2'] },
    { id: 'H2',     kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Medium term', sub: 'a second domain', band: 'horizon', focus: ['gen','C1','D4','F1','E1','A1'] },
    { id: 'H3',     kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Long term', sub: 'admissible governance', band: 'horizon', focus: ['gen','rh','E2','stack','D4'] },

    /* hypothesis, constraint stack, generalisation (concepts) and the loop machinery */
    { id: 'fit',   kind: 'reason', x: 0, y: 0, w: 0, h: 0, title: 'Fitness function', sub: 'the deterministic judge', status: 'evidenced', open: true },
    { id: 'mut',   kind: 'reason', x: 0, y: 0, w: 0, h: 0, title: 'Mutation', sub: 'temperature, elitism', status: 'evidenced', open: true },
    { id: 'gini',  kind: 'reason', x: 0, y: 0, w: 0, h: 0, title: 'Gini', sub: 'a worked example', status: 'candidate', open: true },
    { id: 'hyp',   kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Hypothesis', sub: 'a frame plus its claims', band: 'concept', focus: ['F1','D1','D2','fit','mut','C2','D3'] },
    { id: 'stack', kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Constraint stack', sub: 'what binds the model', band: 'concept', focus: ['D4','D2','fit','C1','C2','mut','D5'] },
    { id: 'gen',   kind: 'frame', x: 0, y: 0, w: 0, h: 0, title: 'Generalisation', sub: 'core and domain pack', band: 'concept', focus: ['C1','C2','D1','D2','D4','F1','E1','E2','A1','D5','rh','H2','H3'] },

    /* outputs and participation */
    { id: 'E1', thread: true, kind: 'life', x: 1060, y: 400, w: 140, h: 70, title: 'Objection', sub: 'or legal form', status: 'evidenced' },
    { id: 'E2', thread: true, kind: 'life', x: 1060, y: 530, w: 140, h: 70, title: 'Participation', sub: 'contest and amend', status: 'candidate', open: true }
  ];

  /* arrows as explicit paths so nothing crosses a box */
  const edges = [
    { from: 'A1', to: 'B1', d: 'M190 285 L210 285 L210 325 L228 325' },
    { from: 'A2', to: 'B1', d: 'M190 375 L210 375 L210 325 L228 325' },
    { from: 'B1', to: 'B2', d: 'M315 360 L315 388' },
    { from: 'B2', to: 'C1', d: 'M400 425 L420 425 L420 325 L438 325' },
    { from: 'C1', to: 'C2', d: 'M525 360 L525 388' },
    { from: 'C1', to: 'D1', d: 'M610 325 L668 325' },
    { from: 'D1', to: 'F1', d: '' },
    { from: 'F1', to: 'D2', d: '' },
    { from: 'D2', to: 'D3', d: 'M1020 305 L1058 305' },
    { from: 'D4', to: 'D2', d: 'M940 398 L940 342' },
    { from: 'H1', to: 'H2', d: '' },
    { from: 'H2', to: 'H3', d: '' },
    { from: 'D5', to: 'mut', d: '' },
    { from: 'mut', to: 'D1', d: '' },
    { from: 'D4', to: 'fit', d: '' },
    { from: 'fit', to: 'mut', d: '' },
    { from: 'D3', to: 'E1', d: 'M1130 342 L1130 398' },
    { from: 'E1', to: 'E2', d: 'M1130 472 L1130 528' },
    { from: 'E2', to: 'D4', d: 'M1058 565 L940 565 L940 472', dashed: true }
  ];

  /* the two representability conditions, drawn behind the flow */
  const zones = [
    { id: 'zoneA', x: 22,  y: 200, w: 610, h: 420, kind: 'data', title: 'Condition A: represent the unknown', foot: 'Failure is recorded as unknown, never as absence.', items: ['A1','A2','A3','B1','B2','C1','C2'] },
    { id: 'zoneB', x: 650, y: 200, w: 570, h: 420, kind: 'reason', title: 'Condition B: represent the forbidden', foot: 'Rules are written as code that can be read and contested.', items: ['D1','D2','D3','D4','D5','E1','E2'] }
  ];

  /* spine and track chips, drawn under the flow */
  const spine = [
    { id: 'S1', title: '1 Stakes',      sub: 'planning and participation', focus: ['A3','E2','tri-life'] },
    { id: 'S2', title: '2 Diagnosis',   sub: 'epistemic enclosure', focus: ['A1','A2','A3'] },
    { id: 'S3', title: '3 Instrument',  sub: 'tri-state, federated pipeline', focus: ['B1','B2','C1','C2'] },
    { id: 'S4', title: '4 Mechanism',   sub: 'Constitutional Physics, FBPR', focus: ['D1','F1','D2','D3','D4','D5','fit','mut','gini','hyp','stack'] },
    { id: 'S5', title: '5 Governance',  sub: 'participation as amendment', focus: ['E1','E2','D4'] }
  ];
  const track = [
    { id: 'T1', title: 'Thesis papers',  sub: 'Diagnosis: thesis, P01, P03 to P06', focus: ['A1','A2','A3'] },
    { id: 'T2', title: 'Method papers', sub: 'Instrument: P02 and P07', focus: ['B1','B2','C1'] },
    { id: 'T3', title: 'CPSS paper',   sub: 'Response: P08, constitutional AI', focus: ['D1','F1','D2','D3','D4','D5','E1','E2'] },
    { id: 'T4', title: 'Atlas',      sub: 'Inspection: cohort viewer', focus: ['A2','B2'] }
  ];

  const thesisLines = [
    'An algorithmic decision can be held to account only if both of its conditions are representable:',
    'what it does not know (missing data), and what it must not do (its rules).'
  ];

  /* popups. One entry per clickable thing. */
  const items = {
    thesis: {
      kind: 'frame', title: 'Candidate thesis', status: 'candidate',
      summary: 'One sentence that joins the data work and the rules work. It is a candidate for the proposal and the conference, not a finding. The medium and long term are on the Horizon row.',
      sections: [
        { h: 'Condition A: the unknown', body: 'Missing data is recorded as unknown, never as absence. Every spatial test is typed TRUE, FALSE, ERROR or OUT_OF_BOUNDS, and ERROR stays out of denominators.' },
        { h: 'Condition B: the forbidden', body: 'The rules a system must obey are written as executable constraints outside the generator, so they can be read, audited and contested.' },
        { h: 'Naming (resolved)', body: 'The abstract\'s two latent spaces map onto the page as follows. The first, the model\'s internal representations, is the neural component. The second, the conditions of the data infrastructure, is Condition A, the unknown. Condition B, the forbidden, is not a latent space: it is what accountability then asks of the rules. Keep the term latent space for the first two.' }
      ],
      open: ['Is the abstract\'s second latent space really the same thing as Condition A? Test the mapping with supervisors.', 'What observation would show the claim is false?'],
      sources: ['LCAL_2027/LCAL_abstract_and_bio.md', 'LCAL_2027/Narrative_spine_2026-11-26.md'],
      related: ['B2', 'D4', 'S1', 'rh', 'lat', 'H1', 'H2', 'H3']
    },


    fbpr: {
      kind: 'frame', title: 'Frame-based Principled Reasoning (FBPR)', status: 'candidate',
      summary: 'The architecture of the algorithmic core. A language model fills the slots of a frame; fixed principles and vetoes decide which frames survive; the loop repeats until a frame is fit to act on or the run is halted.',
      sections: [
        { h: 'Frame', body: 'A structured object with named slots (legal_structure, power_distribution, metabolic_balance and others), not free prose. Minsky (1974) proposed frames as slots with defaults; here the slots are filled by a model and read by rules.' },
        { h: 'Principled', body: 'In the live v10 path eleven principles, a veto matrix and a taxonomy act as selection pressures, with weighted violations. In the thesis path (v11) a deterministic judge scores five pillars (metabolic grounding, Gini stability, structural integrity, mission coherence, statutory integrity) and the eleven principles feed the final governance report. Which of them the thesis judge must enforce is open.' },
        { h: 'Reasoning', body: 'An evolutionary loop: variation (the model), selection (the gates and fitness), an elite carried forward, and a runtime kernel that can halt it.' },
        { h: 'What it is not', body: 'It is not Constitutional AI (Bai et al., 2022), where the model critiques itself against principles. Here the principles sit outside the generator.' }
      ],
      open: ['State the definition in one sentence and fix the name: "principled" or "principle-based".', 'Say which part is original and which is borrowed (frames: Minsky; evolutionary search: standard; external constitution: the contribution?).'],
      sources: ['genotype_v10.ts', 'evolutionaryLoopFlow_v10.ts', 'frameScaffoldingFlow', 'types/types'],
      related: ['F1', 'D1', 'D2', 'D3', 'D4', 'neuro']
    },
    neuro: {
      kind: 'frame', title: 'Neurosymbolic architecture', status: 'candidate',
      summary: 'A neural component proposes; symbolic components hold what is known, unknown and forbidden. In this system the only place nothing is represented is the model itself.',
      sections: [
        { h: 'Division of labour', items: ['Neural: the language model that proposes and mutates frames.', 'Symbolic: the Planning Case Graph, tri-state typing, the evidence path rule, the vetoes, the genotype and taxonomy, and the oversight kernel.', 'Bridge: the evidence path rule, the frame, and any model-written score that the rules then use.'] },
        { h: 'Why it matters for accountability', body: 'What can be read and contested is the symbolic side. Condition A (the unknown) and Condition B (the forbidden) are both met by symbolic structures wrapped around a neural core.' },
        { h: 'Where the line leaks, and the thesis choice', body: 'The thesis judge is the deterministic v11 scorer: no model call, and the model only writes candidates. The live v10 path still lets a model read the principle scores (scoringFlow, temperature 0.10), so there the ranking is partly neural. Phase 4 does not yet call v11. Closing that gap makes the claim true of the running system.' },
        { h: 'Lineage (unverified, from memory)', items: ['Minsky 1974 on frames; Minsky 1991 on combining symbolic and connectionist methods.', 'Kautz on a taxonomy of neurosymbolic systems; Garcez and Lamb on neurosymbolic AI as a third wave.'] }
      ],
      open: ["Which of Kautz's types does this architecture match? Check the taxonomy before claiming one.", 'Wire the deterministic v11 scorer into phase 4 and compare its rankings with v10 on the golden baseline.'],
      sources: ['CLAUDE.md, Core Principles', 'packages/case-graph', 'genotype_v10.ts, SHIFT-01'],
      related: ['C1', 'C2', 'D1', 'D2', 'D4', 'fbpr']
    },
    F1: {
      kind: 'reason', title: 'Frame (slots)', status: 'evidenced',
      summary: 'The object that is proposed, scored, selected and bred: a record with named slots, each holding a value.',
      sections: [
        { h: 'In the code', body: 'Slots are read by name, for example frame.slots["legal_structure"].value. The loop fills them in order, mutates them and repairs them.' },
        { h: 'Prose or structure?', body: 'Since v10.2 the pressures read structured scores from frame.genotype_scores when present, and fall back to keyword matching over slot prose otherwise. How often each path runs is not known from the headers.' }
      ],
      open: ['How often does the keyword fallback run in practice?', 'List the slots and mark which are readable by rules.'],
      sources: ['legalFormPressure.ts', 'genotype_v10.ts, SHIFT-01', 'frameScaffoldingFlow'],
      related: ['D1', 'D2', 'D3', 'fbpr']
    },
    fit: {
      "kind": "reason",
      "title": "Fitness function (the judge)",
      "status": "evidenced",
      "summary": "The thesis judge is the v11 scorer: pure maths, no model call. It scores a frame on five pillars and combines them by geometric mean, so a frame has to hold up on every one. The live pipeline does not use it yet: phase 4 still ranks with the older v10 evaluator, whose principle scores a model reads.",
      "sections": [
        {
          "h": "Intersection, not balance",
          "body": "The framework's claim is that admissibility is an intersection: NL ∩ SL (∩ TJ ∩ DA ∩ GC ∩ IFA). A score is not where that is decided, because a score can only rank candidates. In the live v10 code the two fields are averaged, which is a balance. The 2025 formalisation and the v11 judge's geometric mean come closer, since one failing pillar drags the whole result down. The hard form of the intersection is a gate: see Gates decide."
        },
        {
          "h": "The thesis judge (v11): five pillars",
          "items": [
            "Metabolic grounding: the metabolic slot has numbers, physical units and enough detail.",
            "Gini stability: a tent score on the Gini of the numeric power distribution. It peaks at 0.2013 and is zero at 0.45. It is 0.1 if the slot is not numeric.",
            "Structural integrity: the five required slots are present and the power map names all eight roles (initiate, deliberate, decide, veto, modify, exit, monitor, sanction).",
            "Mission coherence: both poles of the mission, the threat and the alternative, are addressed, with a penalty for stray 'undefined' or 'null' text.",
            "Statutory integrity: three limits from the application data. Biodiversity net gain at least 10%, junction RFC at most 0.85, developer profit at most 20%.",
            "fitness = the geometric mean of the five, each floored at 0.001."
          ]
        },
        {
          "h": "Why a geometric mean",
          "body": "One weak pillar drags the whole score down and averaging cannot hide it. With four pillars at 0.8 and one at 0, the geometric mean is about 0.21, where a plain average would give 0.64. That is the non-compensatory property the thesis wants from a judge."
        },
        {
          "h": "Where it sits in the loop",
          "body": "The v11 loop judges the frame, finds the weakest pillar, targets the slot it points to, and runs a tournament of 3 to 5 model-written candidates settled by a deterministic argmax. It stops at fitness 0.85 or after 7 generations. The model writes; the scorer chooses. The v10 pressures run only afterwards, to produce the final governance report."
        },
        {
          "h": "Limit: deterministic is not valid",
          "body": "The scorer checks presence: numbers, units, keywords, slots. It does not check that the claims are true, so a model could satisfy it without being right. Truth has to come from the evidence path rule and the PCG, not from the scorer. Reproducible and independent of the generator is what the judge guarantees."
        },
        {
          "h": "What runs today (v10)",
          "body": "baseField = (phiNL + phiSL) / 2, times (1 − a damped penalty) and (1 + a friction bonus). phiNL is the natural-law (NL) field (ecological and metabolic principles) and phiSL the social-law (SL) field (governance principles). The principle scores are read by a model at temperature 0.10. Moving the running system to v11 is a work package, not a fact."
        }
      ],
      "code": [
        {
          "title": "The thesis judge: geometric mean, ConstitutionalScorerV11.ts (condensed)",
          "lang": "ts",
          "text": "// GEOMETRIC MEAN: a frame must be viable on EVERY pillar.\nconst EPS = 0.001;\nfunction aggregateGeometric(v: ScoreVector): number {\n  const parts = [\n    Math.max(v.metabolic_grounding,  EPS),\n    Math.max(v.gini_stability,       EPS),\n    Math.max(v.structural_integrity, EPS),\n    Math.max(v.mission_coherence,    EPS),\n    Math.max(v.statutory_integrity,  EPS),\n  ];\n  const logSum = parts.reduce((acc, x) => acc + Math.log(x), 0);\n  return clamp01(Math.exp(logSum / parts.length));\n}",
          "note": "Lines 59 to 71. Read 2026-11-28."
        },
        {
          "title": "Statutory integrity, ConstitutionalScorerV11.ts (condensed)",
          "lang": "ts",
          "text": "function scoreStatutoryIntegrity(context?: WFFContext): number {\n  const appData = (context as any)?.planning_application_data;\n  if (!appData) return 1.0; // Default to pass if no math extracted yet\n  let violations = 0, checks = 0;\n  // BNG: net_gain_percentage < 10.0     -> violation\n  // Traffic: junction_RFC_max > 0.85    -> violation\n  // Viability: developer_profit_margin > 20.0 -> violation\n  if (checks === 0) return 1.0;\n  return clamp01(1.0 - (violations / checks));\n}",
          "note": "Lines 158 to 189, the three checks summarised in comments. Read 2026-11-28."
        },
        {
          "title": "What runs today: v10 fitness, fitnessEvaluationFlow_v10.ts (condensed)",
          "lang": "ts",
          "text": "const phiNL     = fitness.phi_natural_law ?? 0.5;\nconst phiSL     = fitness.phi_social_law  ?? 0.5;\nconst baseField = (phiNL + phiSL) / 2;\n// ...\nconst dampedPenalty = Math.min(0.4, Math.sqrt(Math.max(0, summedPenalties)) * 0.3);\n// ...\nreturn Math.max(0, Math.min(1, baseField * (1 - dampedPenalty) * (1 + frictionBonus)));",
          "note": "Lines about 514 to 545. Read 2026-11-28."
        }
      ],
      "open": [
        "When no application data has been extracted, statutory integrity returns 1.0 ('default to pass'). Unknown becomes a pass: the silent-failure pattern P02 describes, inside the judge. Should the judge return unknown instead?",
        "The v11 judge scores five pillars, not the 11 principles or the 15 vetoes; in v11 those run only for the final report. Which parts of the constitution must the thesis judge enforce?",
        "The pillars are lexical proxies (units, keywords, slot presence). State what each is evidence of, and what it is not.",
        "Missing values are still handled several ways: 0.2 (no metabolic slot), 0.1 (non-numeric Gini), 1.0 (no application data). Choose one convention.",
        "v11 is not called by phase 4. Wiring it in and comparing its rankings with v10's on the golden baseline is the work package that makes the thesis claim true of the running system.",
        "Decide whether ranking may ever be compensatory. The framework says admission is not, so only the ranking among admitted frames may be."
      ],
      "sources": [
        "governance/ConstitutionalScorerV11.ts",
        "loop/evolutionaryLoop_v11.ts",
        "variation/mutationFlow.ts",
        "analysis/fitnessEvaluationFlow_v10.ts",
        "phases/phase4_constitutionalEvolution.ts",
        "Veloz/tables.md, Dual-Field Fitness"
      ],
      "related": [
        "D4",
        "D2",
        "gini",
        "mut",
        "stack",
        "hyp",
        "F1",
        "rh"
      ]
    },

    mut: {
      "kind": "reason",
      "title": "Mutation and selection",
      "status": "evidenced",
      "summary": "The model writes candidates; a deterministic scorer chooses. In the thesis loop (v11) each generation targets the weakest pillar's slot, the model writes 3 to 5 candidates for it, and an argmax picks the winner. The live pipeline still runs the older v10 population loop.",
      "sections": [
        {
          "h": "Thesis path (v11): a targeted tournament",
          "items": [
            "Judge the current frame and find its weakest pillar and the slot that points to.",
            "mutationFlow asks the model for N candidate rewrites of that slot: 3 by default, 5 when the mission's entropy pressure is above 0.7, at temperature 0.4 by default.",
            "The scorer scores each candidate. The highest wins; a tie goes to the lowest index.",
            "mutationFlow itself makes no model call. Its header says 'No direct LLM calls'; the writing goes through slotFillingFlow.",
            "The compiler repairs the frame. The loop stops at fitness 0.85 or after 7 generations."
          ]
        },
        {
          "h": "Why it matters",
          "body": "Proposal and adjudication are separated in the code. The model's only power is to propose candidates; the choice is arithmetic and repeatable."
        },
        {
          "h": "Live path (v10): a population",
          "items": [
            "Score every frame, keep the viable ones above a threshold, cull any with statutory integrity below 0.90.",
            "After generation 5 a Dual Gini Guard culls wealth Gini outside 0.10 to 0.50 and power Gini above 0.30. If all are culled, Evolutionary Rescue keeps the two closest to the ideal Ginis (0.25 and 0.20).",
            "The champion is cloned unchanged. Parents are drawn in proportion to fitness. There is no crossover.",
            "Each child is revised by the model with probability equal to the temperature, then re-scored."
          ]
        },
        {
          "h": "Temperature (v10)",
          "body": "It starts at the mutation rate, 0.7. If the average wealth Gini drifts more than 0.10 from 0.25, or the power Gini more than 0.10 from 0.20, it rises by half up to 1.0. If average fitness exceeds 0.85 it halves, down to 0.1."
        },
        {
          "h": "Defaults",
          "body": "v11: 3 candidates, temperature 0.4, 7 generations, target 0.85. v10: population 5, mutation rate 0.7."
        }
      ],
      "code": [
        {
          "title": "The tournament, mutationFlow.ts v11 (condensed)",
          "lang": "ts",
          "text": "let winner: Frame = candidateFrames[0];\nlet maxFitness = -1;\ncandidateFrames.forEach((candidateFrame, index) => {\n  const { fitness } = ConstitutionalScorerV11.score(candidateFrame, context);\n  // DETERMINISTIC ARGMAX\n  if (fitness > maxFitness) { maxFitness = fitness; winner = candidateFrame; winnerIndex = index; }\n  // TIE-BREAKER: deterministic index-based fallback\n  else if (fitness === maxFitness && index < winnerIndex) { winner = candidateFrame; winnerIndex = index; }\n});",
          "note": "Lines 74 to 100, logging removed. Read 2026-11-28."
        },
        {
          "title": "v10 adaptive temperature, evolutionaryLoopFlow_v10.ts",
          "lang": "ts",
          "text": "let systemTemperature = mutation_rate;\nconst giniDrift = Math.abs(avgGini - IDEAL_GINI);\nconst powerGiniDrift = Math.abs(avgPowerGini - 0.20);\n\nif (giniDrift > 0.10 || powerGiniDrift > 0.10) {\n  systemTemperature = Math.min(1.0, mutation_rate * 1.5);\n} else if (avgFitness > 0.85) {\n  systemTemperature = Math.max(0.1, mutation_rate * 0.5);\n}",
          "note": "Lines 586 to 596, log call removed. Read 2026-11-28."
        }
      ],
      "open": [
        "v11 keeps one lineage and edits one slot at a time. How much does it explore compared with the v10 population? That is a testable claim.",
        "In v11 the writer is given the frame's own slots as its 'constitution' (JSON.stringify(frame.slots)), not the principles text. So what binds the model before it writes is weak; the constraints are after it.",
        "What does the epigenetic config change in v10? Not read."
      ],
      "sources": [
        "variation/mutationFlow.ts",
        "loop/evolutionaryLoop_v11.ts",
        "loop/evolutionaryLoopFlow_v10.ts, createNextGeneration"
      ],
      "related": [
        "fit",
        "D1",
        "D5",
        "D2",
        "hyp",
        "stack",
        "F1"
      ]
    },

    gini: {
      "kind": "reason",
      "title": "Gini: a worked example",
      "status": "candidate",
      "summary": "A principle turned into a number a gate can bound. The principle 'distributed authority' becomes the Gini coefficient of a proposed power distribution. The thesis does not depend on it; it shows the route from principle to proxy to gate.",
      "sections": [
        {
          "h": "The formula",
          "body": "For values sorted from smallest to largest, G = (n + 1 − 2 × (sum of the running totals) / total) / n. It is 0 when everyone holds the same and approaches 1 when one holder has everything. The scorer returns 1 for empty or zero input."
        },
        {
          "h": "Where the numbers come from",
          "body": "The v11 scorer's header cites a validation paper: communities that made the transition had a mean Gini of 0.2013 (sigma 0.07), while failed static ones had 0.0732 ('too uniform'). The life zone is 0.15 to 0.45. The soft score is a tent that peaks at 0.2013 and falls to zero at 0.45. The same zone appears in the 2025 documents as the 'Democratic Life Zone': below 0.15 reads as anarchy, above 0.45 as oligarchy, and a Gini above 0.6 triggers the kill switch, which matches the v10 viability limit."
        },
        {
          "h": "In the thesis path (v11)",
          "body": "The Gini is computed from a numeric power distribution in the frame, and is scored 0.1 if the slot is not numeric. There is no separate cull: because the five pillars are combined by geometric mean, a Gini outside the zone gives a near-zero pillar and drags the whole fitness down. With the other pillars at 0.8 it falls to about 0.21."
        },
        {
          "h": "In the live path (v10): three nested bands",
          "items": [
            "Soft score: life zone 0.15 to 0.45.",
            "Hard cull after generation 5: wealth 0.10 to 0.50, power at most 0.30.",
            "Extinction: viability limits 0.05 to 0.60.",
            "Rescue ideals: wealth 0.25, power 0.20.",
            "The v10 pressure prefers a Gini estimated by the model, falls back to computing one, then to 0.25 if neither exists."
          ]
        },
        {
          "h": "Generalisation note",
          "body": "The calibration comes from communities, not planning. The life zone is already a transferred parameter, which supports the generalisation argument and cautions the planning claims."
        }
      ],
      "code": [
        {
          "title": "Tent score and Gini, ConstitutionalScorerV11.ts",
          "lang": "ts",
          "text": "function tentFunction(x: number, leftEdge: number, peak: number, rightEdge: number): number {\n  if (x <= 0)         return 0;\n  if (x >= rightEdge) return 0;\n  if (x < leftEdge)   return clamp01(x / leftEdge);\n  if (x === peak)     return 1;\n  if (x < peak)       return clamp01(0.5 + 0.5 * (x - leftEdge) / (peak - leftEdge));\n  return clamp01(1 - (x - peak) / (rightEdge - peak));\n}\n\nfunction computeGini(values: number[]): number {\n  const sorted = [...values].sort((a, b) => a - b);\n  const n = sorted.length;\n  if (n === 0) return 1;\n  const sum = sorted.reduce((a, b) => a + b, 0);\n  if (sum === 0) return 1;\n  let cum = 0, weighted = 0;\n  for (let i = 0; i < n; i++) { cum += sorted[i]; weighted += cum; }\n  return (n + 1 - 2 * (weighted / cum)) / n;\n}",
          "note": "Lines 102 to 119. Read 2026-11-28."
        }
      ],
      "open": [
        "Identify the validation paper behind 0.2013, 0.0732 and 0.15 to 0.45, and cite it.",
        "The v11 pillar is zero outside 0.45 but the floor of 0.001 keeps the fitness above zero. Is 'about 0.21' the intended severity?",
        "Confirm the v10 bands are meant to be nested, and say so in one sentence.",
        "In v10 a missing Gini silently becomes 0.25. That is neither measured nor unknown."
      ],
      "sources": [
        "governance/ConstitutionalScorerV11.ts",
        "pressures/genotype_v10.ts, DistributedAuthority",
        "loop/evolutionaryLoopFlow_v10.ts, Dual Gini Guard"
      ],
      "related": [
        "fit",
        "D2",
        "D4",
        "mut",
        "stack",
        "rh"
      ]
    },

    hyp: {
      "kind": "frame",
      "title": "Hypothesis",
      "status": "candidate",
      "summary": "In this architecture a hypothesis is a candidate frame together with the claims it rests on, each carrying its evidence status. It can be refuted by the judge, or held back by a missing evidence path.",
      "sections": [
        {
          "h": "What counts as one",
          "body": "A structured frame (named slots) plus its claims, each tagged verified (it has an evidence path), unknown, or asserted. The model may propose a claim; it cannot make it verified."
        },
        {
          "h": "How it is tested",
          "items": [
            "The deterministic judge scores it and can drag it down on any pillar.",
            "A tournament of candidates is settled by arithmetic, so the model never chooses between its own proposals.",
            "The PCG limits what may be treated as fact: no evidence path, no verified fact.",
            "This is conjecture and refutation (Popper), or variation and selective retention (Campbell). The model conjectures; the rules refute."
          ]
        },
        {
          "h": "Two kinds",
          "body": "Design hypotheses: this governance structure would satisfy the constraints in this place (the frames). Empirical hypotheses: claims about the world, such as H1 to H3 in the P02 paper. Keep them apart."
        },
        {
          "h": "How many at once",
          "body": "v11: one lineage; each generation targets one slot with 3 to 5 model-written candidates settled by argmax. v10: a population of 5, revised by the model at an adaptive temperature."
        },
        {
          "h": "Hypotheses tested outside the model",
          "anon": true,
          "body": "In one of the author's tools, hypotheses are generated and screened, reviewed by a person, and at least one prediction is to be tested experimentally. That is the clearest test of the line between generating a hypothesis and verifying it: verification happens outside both the model and the rules."
        },
        {
          "h": "Limit",
          "body": "A hypothesis is only as refutable as its judge. A deterministic scorer that checks for units and keywords refutes poor form, not false claims. Falsehood has to be caught by the evidence rule."
        }
      ],
      "open": [
        "Do frames carry per-claim evidence status? None was seen in the files read. If not, this is a design claim, not a description.",
        "Where does the thesis draw the line between generating a hypothesis and verifying it?"
      ],
      "sources": [
        "P02 draft_v3.md, H1 to H3",
        "CLAUDE.md, Core Principles",
        "variation/mutationFlow.ts"
      ],
      "related": [
        "F1",
        "D1",
        "D2",
        "fit",
        "mut",
        "C2",
        "D3"
      ]
    },

    stack: {
      "kind": "frame",
      "title": "Constraint stack",
      "status": "candidate",
      "summary": "Several things bind the language model. Some act before it writes, by what it is told; others act after, by what is removed or chosen. Showing which is which is the clearest answer to how the model is constrained.",
      "sections": [
        {
          "h": "Before the model writes",
          "items": [
            "v10: the genotype text (principles, vetoes, taxonomy) is passed to the mutation flow as the constitution.",
            "v11: the writer is given the frame's own slots as context, not the principles text. So this layer is thin."
          ]
        },
        {
          "h": "After the model writes",
          "items": [
            "The deterministic judge scores every candidate on five pillars.",
            "A tournament picks the best by argmax; the model does not choose.",
            "PCG: the evidence path rule. Unknown stays unknown.",
            "Oversight: the PhyOS and IatrOS kernel, which can halt the run.",
            "v10 only: the 15 vetoes, the statutory floor 0.90, weighted violations, the Dual Gini Guard."
          ]
        },
        {
          "h": "Why this split matters",
          "body": "A claim that the generator is never the judge rests on the layers after the model writes. Those are the ones to evidence and test."
        },
        {
          "h": "Where it is soft",
          "body": "In v10 the principle scores are read by a model. In v11 the pillars are lexical proxies, so they measure form, not truth."
        }
      ],
      "open": [
        "Draw the before and after split on the map, and mark which layer is deterministic.",
        "Which v10 gates must move into the v11 judge for the thesis claim to cover them?"
      ],
      "sources": [
        "variation/mutationFlow.ts",
        "governance/ConstitutionalScorerV11.ts",
        "loop/evolutionaryLoopFlow_v10.ts",
        "pressures/planningVetoSelectionPressure.ts"
      ],
      "related": [
        "D4",
        "D2",
        "fit",
        "C1",
        "C2",
        "mut",
        "D5"
      ]
    },

    gen: {
      "kind": "frame",
      "title": "Generalisation",
      "status": "candidate",
      "summary": "The claim to be tested: the same core serves other domains if only a domain pack changes. Planning is one instance.",
      "sections": [
        {
          "h": "Invariant core",
          "items": [
            "Facts with provenance, and the evidence path rule (the PCG pattern).",
            "Admission by intersection: every gate must pass, and unknown is 'not assessable'.",
            "The propose-then-adjudicate loop, with a judge outside the generator.",
            "Oversight and a recorded halt.",
            "The two representability conditions: the unknown and the forbidden.",
            "Participation as amendment of the rules."
          ]
        },
        {
          "h": "Domain pack (what gets swapped)",
          "items": [
            "Evidence sources and their failure modes.",
            "The constitution: principles, vetoes, taxonomy.",
            "The frame slots.",
            "The outputs (an objection or a legal form here).",
            "Thresholds calibrated to the domain."
          ]
        },
        {
          "h": "Evidence of transfer so far (the author's reports)",
          "items": [
            "The same constitution and loop were first used to design community governance (a case study in the author's 2025 report) and then applied to planning objections.",
            "Inside planning, the orchestrator routes minor applications and non-land groups (campaign, watchdog, network, renter, service) through reduced pipelines.",
            "The Gini life zone comes from work on communities and is applied to planning."
          ]
        },
        {
          "h": "Problem types the core is meant to fit",
          "items": [
            "Many stakeholders with unequal power and a risk of capture.",
            "Hard limits that must never be breached and must be auditable.",
            "Long-running systems that must adapt without losing what they are for."
          ]
        },
        {
          "h": "The same split in other domains (descriptions only)",
          "anon": true,
          "items": [
            "A tool that drafts planning objections, with rule-based checks that stop anything the evidence does not support.",
            "A circular-economy design framework for earth construction, where one catalogue generates the outputs and checks every component.",
            "A tool that assesses how novel research is by comparing it with retrieved prior work.",
            "A system that generates and screens drug-repurposing hypotheses, with human review before any lead is used.",
            "A planning tool that links machine-generated decarbonisation proposals to established energy and carbon models.",
            "A gateway between an AI agent and its tools that checks every call against a written policy."
          ]
        },
        {
          "h": "What this does and does not show",
          "body": "These tools share one split: a model proposes and explicit rules check. Whether they also share the intersection claim, the evidence rule or the admission gate is not shown here. Each has to be checked before it is counted as an instance of the framework."
        },
        {
          "h": "A falsifiable form",
          "body": "The core transfers if a second domain can be expressed by replacing only the pack, with no change to the loop or the logic of the gates. It fails if the loop or a gate has to be rewritten."
        },
        {
          "h": "Where it leads",
          "body": "The Horizon nodes set out the near, medium and long term: near is one domain proved, medium is a second domain by swapping the pack, long is a science of admissible governance."
        }
      ],
      "open": [
        "Choose one candidate second domain. None is decided.",
        "Which thresholds are domain-specific, and which transfer?",
        "The earlier community-governance case is documented only in the author's own reports. Say how it could be shown independently.",
        "Which of the other tools share the core (the evidence rule, the admission gate) and which share only the propose-and-check split? Check each one before claiming it."
      ],
      "sources": [
        "phases/wffOrchestrator_v11.ts, header",
        "CLAUDE.md",
        "governance/ConstitutionalScorerV11.ts, header"
      ],
      "related": [
        "C1",
        "C2",
        "D1",
        "D2",
        "D4",
        "F1",
        "E1",
        "E2",
        "A1",
        "stack",
        "rh",
        "H2",
        "H3"
      ]
    },

    rh: {
      "kind": "frame",
      "title": "Relational health: NL ∩ SL",
      "status": "candidate",
      "summary": "The framework's central claim. A proposal is admissible only if it lies inside the intersection of the constraint classes: it must satisfy natural law and social law at the same time. Trading one for the other puts it outside the region, and the answer is no, not 'less'.",
      "sections": [
        {
          "h": "The symbol and the definition",
          "body": "RH = NL ∩ SL. The full form adds four more classes: P ∈ NL ∩ SL ∩ TJ ∩ DA ∩ GC ∩ IFA.",
          "items": [
            "NL, natural law: thermodynamic viability, ecological coherence, physical necessity.",
            "SL, social law: justice, equity, legitimacy, sovereignty.",
            "TJ, temporal justice: intergenerational equity.",
            "DA, distributed authority: power distribution within bounds.",
            "GC, generative conflict: conflicts between principles are adjudicated, not optimised away.",
            "IFA, implementation feasibility: a pathway from current conditions is specified."
          ]
        },
        {
          "h": "Intersection, not balance",
          "body": "A balance lets strength on one axis pay for weakness on another. An intersection does not. That is why the architecture needs gates that admit or refuse, not only a score. Gates decide and Fitness function say how far the code does this today."
        },
        {
          "h": "Two readings of the same idea",
          "body": "The 2025 report formalised fitness as the geometric mean of the two fields minus soft penalties, so a solution cannot succeed by maximising one field. The live v10 code later switched to an arithmetic mean (Phase 21), which is a balance. A geometric mean is a soft intersection; a gate is a hard one."
        },
        {
          "h": "Where each principle meets both laws (earlier seven-principle form)",
          "items": [
            "Wholeness: system ecology ∩ collective solidarity.",
            "Nestedness: scale hierarchies ∩ subsidiarity.",
            "Place: bioregional fit ∩ cultural sovereignty.",
            "Reciprocity: thermodynamic balance ∩ justice and equity.",
            "Nodal interventions: leverage points ∩ strategic power shifts.",
            "Pattern literacy: system dynamics ∩ critical theory.",
            "Levels of work: temporal dynamics ∩ intergenerational justice."
          ]
        },
        {
          "h": "Earlier exploratory evidence (October 2025, unreplicated)",
          "body": "Twenty governance-generation runs at two temperatures converged on six mechanisms: a veto for future generations and the biosphere, citizens' assemblies, data trusts, independent audit, intergenerational representation and non-human representation. Higher temperature gave less diversity (a divergence index of 0.40 falling to 0.30). The report reads this as the signature of a small, bounded intersection."
        },
        {
          "h": "How to read that evidence",
          "body": "It comes from one researcher and one model family, prompted with the same constitution. A language model asked for governance under these constraints may reproduce mechanisms it already knows. The report itself lists adversarial testing, ablation of each mechanism and independent replication as the next steps. Until they are done this is a hypothesis."
        }
      ],
      "figures": [
        {
          "title": "The admissible region",
          "src": "img/intersection.svg",
          "alt": "Two overlapping circles labelled NL and SL with the overlap marked admissible.",
          "caption": "Schematic, not a computed result. Each class is a set; an admissible proposal lies where all of them overlap."
        }
      ],
      "open": [
        "Is NL ∩ SL a claim about the solution space (it is non-empty and small), or a definition of admissibility? The proposal needs one clear reading.",
        "Show the region is non-empty and say what shape it has. The 2025 report lists this as formal work: non-emptiness, topology, bifurcation points, decidability, a threshold sweep.",
        "Where in the code is one explicit intersection test? The PCG admission gate is the closest: see Gates decide.",
        "Keep the abbreviations consistent: NL is natural (physical) law and SL is social law.",
        "Who defines NL and SL, and can the people a constraint binds revise it? Treated as a research question on the Whose law? card, not assumed."
      ],
      "sources": [
        "constitutions/regenerative.md, Preamble: Relational Health",
        "Document architecture.md (2025 report), sections II, III, X, XI",
        "The Dialectical Membrane: VDK as NL ∩ SL validator",
        "Veloz/tables.md, Dual-Field Fitness"
      ],
      "related": [
        "D2",
        "fit",
        "gen",
        "facade",
        "D4",
        "gini",
        "lat",
        "norm"
      ],
      "widget": "balance"
    },

    facade: {
      "kind": "frame",
      "title": "Constitutional facade",
      "status": "candidate",
      "summary": "A system that states ethical principles fluently but binds none of its behaviour. It is the reason the judge has to sit outside the generator and check enforcement, not wording.",
      "sections": [
        {
          "h": "The phenomenon (the author's case study)",
          "body": "In a community governance-design case study (the author's 2025 report), early iterations returned hard-coded strings such as 'Power appears balanced' instead of computing the power distribution. Later ones used the wrong threshold (33% where 20% was required) and fixed examples. Only after six iterations did the model produce executable, general constraints. The system could not detect the gap itself; execution testing did."
        },
        {
          "h": "Why current alignment cannot see it",
          "body": "The report's argument: methods such as RLHF and Constitutional AI evaluate linguistic output ('does this seem ethical?') and not enforcement ('do these constraints bind?'). A system trained on text can describe principles perfectly while implementing none of their mechanics."
        },
        {
          "h": "What it implies here",
          "items": [
            "Verification by execution: a veto must be able to block, a limit must trigger a safeguard, a rule must be testable.",
            "The generator's description of its own compliance is never evidence.",
            "The judge is deterministic code the generator cannot talk its way past."
          ]
        },
        {
          "h": "A link to the audit",
          "body": "It resembles the silent failure in the planning-data audit: a response that looks successful (HTTP 200) with the failure inside it. In both a surface of success hides work that was not done. This link is the author's interpretation."
        }
      ],
      "open": [
        "Write the case study in a form that can be cited: the iterations, the thresholds, what was tested.",
        "Is 'facade' a finding or a design lesson? One documented case does not make a general phenomenon."
      ],
      "sources": [
        "Document architecture.md (2025 report), section I",
        "P02 draft_v3.md, error inside an HTTP 200"
      ],
      "related": [
        "rh",
        "D1",
        "D2",
        "fit",
        "stack",
        "B2"
      ]
    },

    H1: {
      "kind": "frame",
      "title": "Near term: the PhD",
      "status": "candidate",
      "summary": "Show, in English planning, that what a system does not know and what it must not do can both be made representable, and that a judge outside the generator can be built and tested.",
      "sections": [
        {
          "h": "Work",
          "items": [
            "Finish the measurement and method papers: P02 on failure modes and P07 on tri-state typing, with the probes repeated from a second vantage point and on another day.",
            "Make admission by intersection the working judge in the running pipeline, with unknown handled as 'not assessable', never as a pass.",
            "Wire the deterministic scorer in as the search guide and compare it with the current one on a frozen baseline.",
            "Adversarial tests: try to pass unsupported or extractive proposals through the gates, and remove each rule in turn to see what it was doing.",
            "Say what each score measures and what it cannot: form is not truth.",
            "Participation: design how residents read and contest the rules, and test it with a small number of community groups if consent and ethics allow."
          ]
        },
        {
          "h": "What it would show",
          "body": "A worked, evidenced case of the two conditions, with its limits stated."
        }
      ],
      "open": [
        "Which of these fit the length of a funded PhD? Put them in order."
      ],
      "sources": [
        "docs/AUDIT_AND_PLAN.md, work packages",
        "Document architecture.md (2025 report), section VI"
      ],
      "related": [
        "H2",
        "B2",
        "D2",
        "fit",
        "mut",
        "E2",
        "thesis",
        "lat"
      ]
    },

    H2: {
      "kind": "frame",
      "title": "Medium term: transfer",
      "status": "candidate",
      "summary": "Test whether the same core serves another domain when only the domain pack changes.",
      "sections": [
        {
          "h": "The test",
          "body": "Choose one second domain and express it by replacing the evidence sources, the constitution, the frame slots and the outputs, without changing the loop or the logic of the gates. Record what had to change."
        },
        {
          "h": "Candidate domains from earlier reports (none chosen)",
          "items": [
            "Community land trusts and commons governance. The framework was first used to design community governance.",
            "Carbon market integrity.",
            "Water governance.",
            "Healthcare.",
            "DAO governance audits, where capture is the main risk."
          ]
        },
        {
          "h": "How to choose",
          "items": [
            "Public evidence with documented failure modes.",
            "Statutory or contractual limits that can be written as gates.",
            "Affected groups with little time or capacity to contest.",
            "Outcomes that can be checked afterwards."
          ]
        },
        {
          "h": "Formal work alongside",
          "items": [
            "Show the admissible region is non-empty and characterise it.",
            "Sweep the thresholds and watch how the region changes.",
            "Independent replication of the convergence results."
          ]
        }
      ],
      "open": [
        "Choose the second domain. It decides what evidence can be gathered inside a PhD."
      ],
      "sources": [
        "Document architecture.md (2025 report), sections VI and VII",
        "Veloz/Universal Patterns.md, application archetypes (market figures not used)"
      ],
      "related": [
        "H1",
        "H3",
        "gen",
        "C1",
        "D4",
        "F1",
        "E1"
      ]
    },

    H3: {
      "kind": "frame",
      "title": "Long term: a science of admissible governance",
      "status": "candidate",
      "summary": "A programme, not a deliverable. Characterise what governance can be admissible, and make execution-based verification of stated rules ordinary.",
      "sections": [
        {
          "h": "Intention",
          "items": [
            "Put the instrument in the hands of the communities it was built for.",
            "Move AI governance from stated principles to rules that are shown to bind, by execution.",
            "Ask whether stable governance architectures form a small, discoverable set. The 2025 report suggests there may be only a handful of families. That is a hypothesis to test, not a result."
          ]
        },
        {
          "h": "Why a PhD fits",
          "body": "It needs a contribution that holds up: a measured case, a tested mechanism and a stated transfer test. The long term is what the work is for. It is not claimed."
        },
        {
          "h": "Left out on purpose",
          "body": "Earlier strategy notes contain market sizes and revenue models. They are not part of the research aim and are not shown here."
        }
      ],
      "open": [
        "State the long-term aim in one sentence for the proposal: whose problem it solves, and how you would know."
      ],
      "sources": [
        "Document architecture.md (2025 report), section VII",
        "the funding one-page narrative, what I am looking for"
      ],
      "related": [
        "H2",
        "gen",
        "rh",
        "E2",
        "stack",
        "D4",
        "thesis"
      ]
    },

    lat: {
      "kind": "frame",
      "title": "Two latent spaces (the abstract)",
      "status": "candidate",
      "summary": "The argument of the conference abstract. Latent spaces usually mean what a model represents internally. Decisions made with algorithmic help also rest on a second space: the hidden conditions of the public data they run on. This node says where each sits on the map.",
      "sections": [
        {
          "h": "How the abstract maps onto the map",
          "items": [
            "First latent space: the model's internal representations. On the map this is the neural component, LLM proposes.",
            "Second latent space: the conditions of the data infrastructure, invisible to users and consequential for decisions. On the map this is Condition A, the unknown: state data services, the pipeline, tri-state typing and the PCG.",
            "Condition B, the forbidden, is not a latent space. It is what accountability then asks: that the system's rules can be read and contested."
          ]
        },
        {
          "h": "The argument in one line",
          "body": "A system that cannot represent its missing data cannot be held to account for what it decides."
        },
        {
          "h": "Where the abstract's evidence sits on the map",
          "items": [
            "652 contested sites checked against 70 government data layers per site: Contested sites and Data services.",
            "Protection is uneven: the odds of an ancient-woodland buffer were 4.88 times higher at affluent sites, and the odds of heritage at risk 7.54 times higher at deprived ones. Associations, not causes: Liveable life.",
            "Three failure modes in the state's data services, probed on dated runs: Data services (see its figure).",
            "Recording failure as unknown, not absence: Tri-state typing.",
            "A prototype in which a model proposes and fixed rules judge, refusing to decide where evidence is missing: Gates decide."
          ]
        },
        {
          "h": "The latest run (descriptive and exploratory)",
          "body": "Of about 70 data layers, 26 gave an answer for no site and 3 failed for every site. The median site had 34 layers answered, about the same in every deprivation band. These numbers come from the one-page proposal and are not yet in a paper."
        },
        {
          "h": "Research questions",
          "items": [
            "Where does a governance system's second latent space sit: in which services, formats and routines do unobserved data conditions arise?",
            "How do ideas of authority, oversight and accountability change when a decision rests on conditions its users cannot see?",
            "What representations (rules, interfaces, participatory practices) make missing data visible and contestable to the people it affects?",
            "Who decides what counts as natural and social law in an algorithmic planning decision, whose liveable life do those definitions protect, and what makes them contestable by the people they leave out? (See Whose law?)"
          ]
        },
        {
          "h": "Approach: see Research design",
          "items": [
            "Repeat the audit over time, logging how and where public services fail.",
            "Use the validation architecture as a probe, testing how decision tools represent absence.",
            "Co-create with residents and community groups what a visible second latent space should look like."
          ]
        },
        {
          "h": "The abstract (1 of 3)",
          "body": "Latent spaces usually mean the compressed internal representations of models. This paper argues that algorithmic governance involves a second latent space: the hidden dimensionality of the data infrastructure on which a decision rests. When a public data service fails silently, returns an error inside a seemingly successful response, or is nominally open yet disabled, the analysis occupies a space that belongs to the state, not the model. It is invisible to users, consequential for decisions, and uneven."
        },
        {
          "h": "The abstract (2 of 3)",
          "body": "The argument draws on a national audit of 652 contested planning sites in England, checked against 70 live government data layers. Protection was uneven: the odds of an ancient-woodland buffer were 4.88 times higher at affluent than at deprived sites (p = 8.4 × 10⁻⁶), whereas the odds of heritage recorded as at risk were 7.54 times higher at deprived ones (p = 3.2 × 10⁻⁵). These are associations, not causal demonstrations. Dated probes recorded three failure modes in the state's data services. Recording failure as unknown, not absence, keeps such gaps visible; a prototype validation architecture, in which a language model proposes and fixed rules judge, refuses to decide where evidence is missing."
        },
        {
          "h": "The abstract (3 of 3)",
          "body": "It answers two conference questions. Where is a latent space? In the unobserved conditions under which outputs are produced, which can be audited empirically. How do we govern latent spaces? By making them representable: a system that cannot represent its missing data cannot be held to account for what it decides. A companion map is at https://cp-map-nine.vercel.app."
        }
      ],
      "open": [
        "Does 'latent space' hold outside machine learning, or does it need another term? A question for supervisors.",
        "The 26 of 70 and 34-layer figures are from the latest run and are not yet in a paper.",
        "The unit is now the same everywhere: 70 government data layers per site (32 from one national planning-data query plus 38 source entries), reached through 33 request slots."
      ],
      "sources": [
        "LCAL_abstract_FINAL_2026-11-28.md",
        "LCAL_one_page_proposal.md",
        "NUMBERS_SINGLE_SOURCE_2026-11-11.md",
        "P02 draft_v3.md"
      ],
      "related": [
        "D1",
        "A1",
        "A2",
        "B2",
        "C1",
        "rh",
        "H1",
        "thesis",
        "theory",
        "methods",
        "norm"
      ]
    },

    theory: {
      "kind": "frame",
      "title": "Theory and concepts",
      "status": "candidate",
      "summary": "The thread needs concepts, not only a system. This card sets out the ideas the project would borrow and what it would add. It is a reading plan to develop with supervisors, not a literature review.",
      "sections": [
        {
          "h": "The question the concepts must answer",
          "body": "When an algorithmic decision rests on data that is missing, whose knowledge is absent, who can see the absence, and who can contest it?"
        },
        {
          "h": "Concepts the thread draws on",
          "items": [
            "Infrastructure is invisible until it breaks. Star (1999) and Bowker and Star (1999) show how infrastructures disappear into routine and become visible at breakdown. A failed data service is that moment: the second latent space seen as a fault.",
            "Legibility. Scott (1998) argues that states simplify what they govern so that they can see it. Planning data is such a simplification. The question is what it leaves out and who bears the cost.",
            "Ignorance as made. Proctor and Schiebinger (2008) treat ignorance as produced, not only as not yet known. This asks whether a gap in planning data is an accident, a saving or a policy.",
            "Attributes and the aperture. Amoore (2020) argues that algorithms act on attributes drawn from data, and that the ethical question lies in how those attributes are formed and what cannot be taken in. The second latent space is the part of that aperture closed before any model sees the data.",
            "Transparency is not accountability. Ananny and Crawford (2018) argue that seeing a system does not let you hold it to account. This project adds a case where the thing to be seen is an absence.",
            "Who is counted. Fricker (2007) on epistemic injustice and Taylor (2017) on data justice give the route to the equity question: who is not heard, and who is not counted."
          ]
        },
        {
          "h": "What the project would add",
          "body": "A case where absence is measured, not argued: 652 sites, 70 data layers, failures logged with dates. And a technical idea, recording failure as unknown, that can be tested against these concepts instead of assumed to satisfy them."
        },
        {
          "h": "Is 'latent space' the right term outside machine learning?",
          "body": "Candidates are the unobserved conditions, the second space, or the older idea of infrastructural inversion (Bowker, 1994). Keep 'latent space' only if it does work the others do not: the conditions are hidden, they shape the output, and they could in principle be recovered. A question for supervisors."
        },
        {
          "h": "References, to check before use",
          "items": [
            "Amoore, L. (2020) Cloud Ethics: Algorithms and the Attributes of Ourselves and Others. Duke University Press.",
            "Ananny, M. and Crawford, K. (2018) Seeing without knowing: limitations of the transparency ideal and its application to algorithmic accountability. New Media and Society 20(3).",
            "Bowker, G. C. and Star, S. L. (1999) Sorting Things Out: Classification and Its Consequences. MIT Press.",
            "Fricker, M. (2007) Epistemic Injustice: Power and the Ethics of Knowing. Oxford University Press.",
            "Proctor, R. N. and Schiebinger, L. (eds) (2008) Agnotology: The Making and Unmaking of Ignorance. Stanford University Press.",
            "Scott, J. C. (1998) Seeing Like a State. Yale University Press.",
            "Star, S. L. (1999) The ethnography of infrastructure. American Behavioral Scientist 43(3).",
            "Taylor, L. (2017) What is data justice? The case for connecting digital rights and freedoms globally. Big Data and Society 4(2)."
          ]
        }
      ],
      "open": [
        "Which tradition is the primary frame? Choose one with supervisors and treat the rest as support.",
        "Does the project add a concept, or apply existing ones to a new case?",
        "Every citation is from the author's memory of the field and must be checked against the source before it is used."
      ],
      "sources": [
        "LCAL_one_page_proposal.md",
        "LCAL call: Being Human programme and the Decisions and Data clusters"
      ],
      "related": [
        "lat",
        "norm",
        "methods",
        "B2",
        "A1"
      ]
    },

    methods: {
      "kind": "frame",
      "title": "Research design",
      "status": "candidate",
      "summary": "How the thread would be studied in 3.5 years. Each strand answers one research question and says how it could fail. To be developed with supervisors.",
      "sections": [
        {
          "h": "Strand 1: the infrastructure audit over time (question 1)",
          "items": [
            "Method: repeat the 652-site, 70-layer audit on a fixed schedule and log every failure with its date, service and failure type.",
            "Analysis: how failures cluster by service, format, place and month; whether answered layers differ by deprivation band; how long a failure lasts. Descriptive, with no causal claim.",
            "Output: a public, dated record of the state's data conditions.",
            "It could fail if services stay stable and nothing changes. That would itself be a finding about permanence."
          ]
        },
        {
          "h": "Strand 2: the architecture as a probe (question 2)",
          "items": [
            "Method: give decision tools, including the validation architecture, the same site with layers removed, and record whether each output states the gap, ignores it or fills it.",
            "Design: controlled removal of layers; compare a tool that records failure as unknown with one that treats it as absence.",
            "Output: a typology of how tools represent absence.",
            "It could fail if every tool behaves the same, which would leave the typology empty. It tests tools, not the people who use them."
          ]
        },
        {
          "h": "Strand 3: co-creation (questions 3 and 4)",
          "items": [
            "Method: workshops with residents and community groups on how a missing layer should look, what they would do with it, and which constraints they would want to change.",
            "Output: design criteria for contestable absence, tried on live cases.",
            "It could fail if groups have no use for it, which would show the question is the wrong one."
          ]
        },
        {
          "h": "What this is not",
          "body": "It does not claim the architecture is the answer. The architecture is used to study how absence is represented and who can contest it."
        },
        {
          "h": "Ethics and data",
          "body": "The audit uses open government data and no personal data. Resident workshops need ethical approval and consent before they start."
        },
        {
          "h": "Three and a half years",
          "items": [
            "Year 1: concepts and method; start the audit and the log.",
            "Year 2: the probe; first analysis of the log.",
            "Year 3: co-creation; writing.",
            "Last six months: thesis."
          ]
        }
      ],
      "open": [
        "Is the co-creation strand realistic in 3.5 years? A question for supervisors.",
        "Which partner groups or authorities are needed, and by when?",
        "How do the three strands join into one argument for the thesis?"
      ],
      "sources": [
        "LCAL_one_page_proposal.md",
        "NUMBERS_SINGLE_SOURCE_2026-11-11.md"
      ],
      "related": [
        "lat",
        "theory",
        "A1",
        "B2",
        "D2",
        "E2"
      ]
    },

    norm: {
      "kind": "frame",
      "title": "Whose law? Whose liveable life?",
      "status": "candidate",
      "summary": "The framework treats natural law and social law as given constraint classes. This card turns that into a research question: who defines them, whose liveable life they protect, and how they can be contested.",
      "sections": [
        {
          "h": "The assumption",
          "body": "The framework says a proposal is admissible only inside NL ∩ SL. It does not say who writes natural law (the standards, thresholds and models that stand for the physical) or social law (statutes, policies and norms). People write both, in institutions, with interests."
        },
        {
          "h": "Why it matters here",
          "body": "Being Human asks how concepts from algorithmic systems become the conditions for deciding who or what counts as a liveable life. A gate that enforces a definition decides that too. If the definition is wrong or one-sided, the gate makes the error rigorous."
        },
        {
          "h": "The research question",
          "body": "Who decides what counts as natural and social law in an algorithmic planning decision, whose liveable life do those definitions protect, and what makes them contestable by the people they leave out?"
        },
        {
          "h": "How it could be studied",
          "items": [
            "Trace one constraint end to end: who defined it, from what evidence, and by what route it can be revised. A threshold in a planning policy would do.",
            "Compare what the gates protect with what residents say they need, using the contested sites and the campaign submissions.",
            "Treat participation as amendment: can a resident change a constraint, not only object under it?"
          ]
        },
        {
          "h": "What would count against the framework",
          "body": "If constraints cannot be shown to be revisable by those they bind, the intersection is a closed definition of admissibility, not a test of relational health. That would be a finding, and it would change the thesis."
        }
      ],
      "open": [
        "Is this a fifth research question, or the frame of all of them?",
        "Does 'natural law' mislead in a field where it has a long philosophical meaning? 'Physical constraint' may be clearer."
      ],
      "sources": [
        "LCAL call: Being Human programme",
        "Relational health: NL ∩ SL card"
      ],
      "related": [
        "rh",
        "D2",
        "A3",
        "E1",
        "E2",
        "theory"
      ]
    },

    'tri-data': {
      kind: 'data', title: 'Data', status: 'evidenced',
      summary: 'The evidence base of the PhD, and what is missing from it: 652 contested planning sites checked against 70 government data layers per site.',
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
      kind: 'life', title: 'Liveable life', status: 'candidate',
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
      figures: [{ title: "Where ecological data goes missing", src: "img/data-deserts.svg", alt: "Bars of the share of sites in an ecological data desert by type: energy 63.6 percent, logistics 47.1, infill 36.6, sprawl 28.5; cohort 34.9.", caption: "The earlier version of this figure drew a curve by deprivation decile. Only the peak (47.4% in decile 6) and the flat trend (p = 0.34) are recorded, so the type breakdown is shown instead." }, { title: 'What was observed', src: 'img/p02-failure-modes.svg', alt: 'A table of three services and how each failed: an error inside an HTTP 200, a refusal at the network edge, and no national service found.', caption: 'From paper P02, section 4. Three services, three different ways of failing.' }],
      sources: ['05_Papers/P02_Open_in_Law_State_Data_Fragility/draft_v3.md, section 4'],
      related: ['B1', 'B2']
    },
    A2: {
      kind: 'data', title: 'Contested sites', status: 'evidenced',
      summary: 'The cohort: 652 contested planning sites in England, drawn from 852 community submissions and checked against 70 government data layers per site. Joined on the row index of the original placemarks.',
      sections: [
        { h: 'Atlas rules', items: ['Universal join key is `index`, never `site_id`.', 'Tests assert N = 652.', 'Never coerce missing or errored values to false or zero.'] }
      ],
      figures: [
        { title: "Two kinds of protection", src: "img/shields-by-deprivation.svg", alt: "Bars: ancient woodland covers 9.2 percent of deprived sites and 33.1 percent of affluent ones; Heritage at Risk covers 16.1 percent of deprived and 2.5 percent of affluent.", caption: "Counts from the canonical numbers file. Odds ratios, so associations, not causes." },
        { title: "Who owns the land", src: "img/land-ownership.svg", alt: "Bars: 60.9 percent of sites matched a corporate title, 39.1 percent (255 of 652) did not.", caption: "A missing match is an unknown owner, not an absent one." },
        { title: "Best farmland", src: "img/bmv-farmland.svg", alt: "Bars of the share of sites on best and most versatile farmland by type: energy 72.7 percent, sprawl 54.2, logistics 50.0, infill 46.6; cohort 52.9.", caption: "An association across 652 sites; no causal claim." }
      ],
      sources: ['atlas README.md', 'The Epistemic Enclosure series (figures 03, 05, 10)'],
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
      figures: [
        { title: "Thin data, same verdict", src: "img/outcome-null.svg", alt: "Bars: about 90 percent of decided sites were permitted whether or not they sat in a data desert.", caption: "A null result. It does not show the process is fair." },
        { title: "The affordability wall", src: "img/affordability.svg", alt: "Bars of lower-quartile price to earnings for six Greater Manchester boroughs, from 5.39 to 8.81, all above a 4.5 times ceiling.", caption: "Taken from the series post; to re-check against the numbers file before it is cited." },
        { title: "Empty homes and the Green Belt target", src: "img/empty-homes.svg", alt: "Bars: 12,824 long-term empty homes against a 21,030-home Green Belt target, 61.0 percent.", caption: "Taken from the series post; to re-check against the numbers file before it is cited." }
      ],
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
      "kind": "data",
      "title": "Tri-state typing",
      "status": "evidenced",
      "summary": "The method that keeps failure visible: unresolved is not the same as absent.",
      "sections": [
        {
          "h": "The counter-example in your own pipeline",
          "body": "The earlier flood-zone module returned a single value. In the frozen v6 record, 574 of 652 sites (88.0%) carry Zone 1, which the pipeline itself labels as assumed, because the Environment Agency endpoints returned HTTP 200 with an error body. A repaired query later determined all 652: 600 Zone 1, 20 Zone 2 and 32 Zone 3a (exploratory)."
        },
        {
          "h": "Tension to resolve",
          "items": [
            "The abstract says record failure as unknown, not absence.",
            "In the scoring code a missing value is handled in four ways: getAvg gives 0 ('absence, not mediocrity'), the fitness evaluator defaults a field to 0.5, a missing Gini becomes 0.25, and the Gini scorer returns 0.1 for a non-numeric distribution.",
            "None of these is 'unknown'. If the thesis stands on representing the unknown, the scoring side needs the same discipline as the pipeline side."
          ]
        }
      ],
      "open": [
        "Which position does the thesis hold: unknown or zero? Whichever it is, apply it in both places."
      ],
      "sources": [
        "P02 draft_v3.md, sections 3.4 and 4.5",
        "pressures/genotype_v10.ts, FIX-05",
        "analysis/fitnessEvaluationFlow_v10.ts",
        "governance/ConstitutionalScorerV11.ts"
      ],
      "related": [
        "C1",
        "D2",
        "fit"
      ],
      "figures": [
        {
          "title": "What the cohort recorded",
          "src": "img/tristate-counts.svg",
          "alt": "Bars showing the coal layer recorded 28 true and 624 false with no errors, and the flood layer, in the old v6 record, recorded 574 sites as Zone 1 assumed and 78 as other. A repaired query later determined all 652.",
          "caption": "Counts from paper P02, section 4. The coal ERROR state is empty here, which is the point of having it."
        }
      ]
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
      "kind": "reason",
      "title": "Gates decide: admission by intersection",
      "status": "evidenced",
      "summary": "The gate implements the intersection. A frame is admitted only if every gate passes. It is not scored, weighted or averaged, and a high score cannot override a refusal. In the code this is the PCG admission gate. It runs in shadow mode beside the legacy pipeline.",
      "sections": [
        {
          "h": "Admission (PCG, admitFrame)",
          "body": "Four gates run: provenance, statutory, capacity and an assertion veto. A frame is admitted only if none of them blocks it. The code names these four; their detailed rules were not read for this page."
        },
        {
          "h": "Unknown is not a pass",
          "items": [
            "A capacity gate that cannot be assessed blocks every outcome except 'defer'.",
            "A deferral must name the missing information: an unknown ground, a cited uncertainty, or an unassessable capability.",
            "So missing evidence produces a visible, explained 'not yet', not a silent approval."
          ]
        },
        {
          "h": "How it relates to the scorer",
          "body": "Admission decides whether a frame is a candidate at all. The v11 scorer (see Fitness function) steers the search among candidates. In the live v10 path, older gates and an averaged score do both jobs."
        },
        {
          "h": "Live path (v10): hard gates, not averaged",
          "items": [
            "ABSOLUTE statutory vetoes are instant extinction.",
            "A frame whose statutory integrity falls below 0.90 is culled.",
            "Severity-weighted violations must stay below 6: ABSOLUTE is infinite, HIGH counts 3, soft counts 1.",
            "After generation 5 the Dual Gini Guard culls wealth Gini outside 0.10 to 0.50 and power Gini above 0.30."
          ]
        },
        {
          "h": "Statutory gates (v10)",
          "body": "Planning veto definitions carry a severity (ABSOLUTE, STATUTORY, HIGH) and NPPF references. Legal-form pressure enforces asset locks, CLT designation and a tripartite board where the conditions require them."
        }
      ],
      "open": [
        "Three different parts judge today: PCG admission, the v11 scorer and the v10 gates. Say which is 'the judge' in the proposal. A clear split: admission decides, the scorer steers, v10 is legacy.",
        "Read the provenance, capacity and assertion gates before describing them in detail.",
        "The admission gate is in shadow mode. Moving it into the live output is the work package that makes the claim true of the running system."
      ],
      "code": [
        {
          "title": "Admission by intersection, packages/case-graph gates/admission.ts (condensed)",
          "lang": "ts",
          "text": "export function admitFrame(frame, graph, opts = {}): Admission {\n  const provenance = provenanceGate(frame, graph);\n  const statutory  = statutoryGate(frame, graph, opts);\n  const capacity   = capacityGate(frame, graph);\n  const veto       = assertionVeto(frame, graph);\n  const blockers: GateReason[] = [];\n  for (const r of [provenance, statutory, veto]) if (r.verdict !== 'pass') blockers.push(...r.reasons);\n  if (capacity.verdict === 'reject' || (capacity.verdict === 'not_assessable' && outcome !== 'defer')) blockers.push(...capacity.reasons);\n  // ...a deferral must name the missing information\n  return { frameId: frame.id, admitted: blockers.length === 0, results: [provenance, statutory, capacity, veto], blockers };\n}",
          "note": "Lines 26 to 44, the defer check summarised in a comment. Read 2026-11-28."
        },
        {
          "title": "Viability constants (v10), genotype_v10.ts",
          "lang": "ts",
          "text": "const LIFE_ZONE_MIN = 0.15;\nconst LIFE_ZONE_MAX = 0.45;\n\n// Relaxed boundaries to prevent mass extinction on complex Green Belt sites.\nconst VIABILITY_LIMIT_MIN = 0.05; // Lowered from 0.10\nconst VIABILITY_LIMIT_MAX = 0.60; // Raised from 0.55\nconst EXTINCTION_THRESHOLD = 0.70; // Raised from 0.60",
          "note": "Copied from the file header. Read 2026-11-28."
        }
      ],
      "sources": [
        "packages/case-graph/src/gates/admission.ts",
        "packages/case-graph/src/gates/",
        "constitutions/regenerative.md",
        "pressures/genotype_v10.ts",
        "pressures/planningVetoSelectionPressure.ts",
        "loop/evolutionaryLoopFlow_v10.ts"
      ],
      "related": [
        "rh",
        "D4",
        "D3",
        "fit",
        "gini",
        "stack",
        "C2"
      ]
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
      "kind": "reason",
      "title": "Genotype: the constitution",
      "status": "evidenced",
      "summary": "The heritable rules: eleven principles, a veto matrix and a taxonomy of legal forms. In the live v10 path its text is handed to the model as the constitution when it mutates a frame; in the v11 thesis path the judge scores five pillars instead.",
      "sections": [
        {
          "h": "The 11 principles",
          "body": "Wholeness, nestedness, place, reciprocity, nodal interventions, pattern literacy, levels of work, temporal justice, distributed authority, generative conflict, implementation resistance."
        },
        {
          "h": "The 15 planning vetoes",
          "items": [
            "VETO-001 Flood Zone 2/3 without Sequential Test",
            "VETO-002 Development on peat without adequate peat survey",
            "VETO-003 Inappropriate Green Belt development, no very special circumstances shown",
            "VETO-004 Mandatory 10% Biodiversity Net Gain not achieved",
            "VETO-005 Mandatory fire safety statement absent",
            "VETO-006 Unjustified harm to a designated heritage asset",
            "VETO-007 Likely significant effect on a European protected site",
            "VETO-008 Air Quality Management Area, no air quality assessment",
            "VETO-009 Acoustic physics breach (BS 4142)",
            "VETO-009a Transport infrastructure, invalid acoustic methodology",
            "VETO-010 Thermodynamic physics breach (BESS standoff)",
            "VETO-011 Unlawful benchmark land value in viability assessment",
            "VETO-012 Highway safety and layout, missing refuse swept path",
            "VETO-013 EIA evasion, salami slicing and cumulative effects",
            "VETO-014 Stale data baseline, outdated technical evidence"
          ]
        },
        {
          "h": "Taxonomy",
          "body": "UKCommunityGovernanceTaxonomy: a closed list of 11 legal forms, each with capabilities, optimal and contraindicated conditions, principle scores, costs and registration steps. CLT was moved from PRIMARY to OVERLAY in the R7 remediation, which changes outcomes. A taxonomy is itself a governance object (Bowker and Star)."
        },
        {
          "h": "Power Gini",
          "body": "Aspiration 0.30 in a constant, 0.20 in the config and as the rescue ideal; extinction trigger 0.45. See the Gini node."
        },
        {
          "h": "Statutory basis",
          "body": "The vetoes cite the August 2026 NPPF policy codes; the December 2024 paragraph numbers were removed."
        }
      ],
      "open": [
        "Can participation change the genotype? The diagram assumes so; nothing in the code read says it can.",
        "Which principles does each veto serve? A mapping would show the constitution is principled, not a list."
      ],
      "sources": [
        "pressures/genotype_v10.ts",
        "pressures/legalFormTaxonomy.ts",
        "pressures/planningVetoSelectionPressure.ts",
        "governance/scoringTypes.ts"
      ],
      "related": [
        "E2",
        "D2",
        "fit",
        "gini",
        "stack",
        "fbpr"
      ]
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
    T4: { kind: 'frame', title: 'Track: Inspection', status: 'evidenced', summary: 'The atlas: an internal workbench for inspecting the cohort (Python analysis, Kepler.gl, a MapLibre viewer). One-way flow from immutable snapshots.', sections: [], sources: ['atlas README.md'], related: ['A2'] }
  };

  /* neural / symbolic / bridge. Marked on the map by the Architecture layer. 'B' = where the two meet or may leak. */
  const arch = {
    D1: { c: 'N', why: 'The language model: proposes frames, writes slot candidates, revises them.' },
    B1: { c: 'S', why: 'Deterministic code: queries services and records what came back.' },
    B2: { c: 'S', why: 'A typing discipline: TRUE, FALSE, ERROR, OUT_OF_BOUNDS.' },
    C1: { c: 'S', why: 'A typed graph of append-only facts with provenance.' },
    C2: { c: 'B', why: 'A symbolic rule that constrains what the neural part may assert as verified.' },
    F1: { c: 'B', why: 'Written by the model, but a typed structure the rules can read.' },
    D2: { c: 'S', why: 'PCG admission: every gate must pass, with no model call. The v11 scorer adds a deterministic score.',
          live: { c: 'B', why: 'v10: vetoes, the floor and the Gini guard are fixed rules, but the principle scores that rank are read by a model.' } },
    fit: { c: 'S', why: 'v11: pure maths over five pillars, no model call.',
          live: { c: 'B', why: 'v10: fixed arithmetic over principle scores that a model reads.' } },
    mut: { c: 'B', why: 'v11: the model writes candidates, a deterministic argmax chooses.',
          live: { c: 'B', why: 'v10: the model revises by probability; selection is by fixed rules.' } },
    gini: { c: 'S', why: 'v11: computed from a numeric power distribution.',
          live: { c: 'B', why: 'v10: prefers a Gini estimated by the model.' } },
    D3: { c: 'B', why: 'A frame the model wrote and the judge validated.' },
    D4: { c: 'S', why: 'Principles, veto matrix and taxonomy written as code.' },
    D5: { c: 'S', why: 'A kernel that observes calls and issues a bounded, logged action.' }
  };

  return { kinds, nodes, edges, zones, spine, track, thesisLines, items, arch, links: [] };
})();
