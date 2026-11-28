# Page audit and implementation plan

Written 2026-11-26. Nothing was implemented as part of this audit. Code facts come from the file headers plus targeted searches of `genotype_v10.ts` and `evolutionaryLoopFlow_v10.ts` (read-only); anything not read is marked unknown. Planning-theory and neurosymbolic citations are from memory and unverified.

## 1. Conceptual questions, answered from the code

### The fitness function

1. Each of the 11 selection pressures scores a frame as the mean of its dimension scores minus the sum of its soft penalties, clamped to 0-1 (`calculateOverallFitness`).
2. Each pressure contributes one averaged score to a field, phiNL or phiSL. **Corrected 2026-11-28:** the live code combines the fields by arithmetic mean, `(phiNL + phiSL) / 2`. The geometric mean `sqrt(phiNL x phiSL)` was replaced in Phase 21 (May 2026); it survives only in the v11 scorer, which phase 4 does not call. The earlier text here repeated a stale comment in the `genotype_v10.ts` header.
3. Viability: no ABSOLUTE violation, and severity-weighted violations below 6 (ABSOLUTE = infinite, HIGH = 3, soft = 1).
4. Frames outside the viability bounds go extinct (bounds and extinction threshold are constants in `genotype_v10.ts`).

**Resolved 2026-11-28:** phiNL is the natural-law field (ecological and metabolic principles) and phiSL is the social-law field (governance and social principles), per `scoringTypes.ts` and `genotype_v10.ts`. The two files partition the principles differently (for example Levels_of_Work versus level_coherence); confirm which is intended.

### What a hypothesis is in this architecture

A candidate frame plus the claims it rests on, each tagged verified, unknown or asserted. That makes it refutable, by a gate or an evidence check. This is conjecture and refutation (Popper): the LLM conjectures, the gates refute. Keep separate from the empirical hypotheses H1 to H3 in P02, which are claims about the world.

### How the LLM is constrained (the constraint stack)

| Constraint | What it does | Evidence in code |
|---|---|---|
| Genotype | Defines what is admissible: 11 principles, veto matrix, legal-form taxonomy | `genotype_v10.ts`, `planningVetoSelectionPressure.ts`, `legalFormTaxonomy.ts` |
| Fitness | Decides what survives and ranks the survivors | `genotype_v10.ts` |
| PCG | Limits what may be treated as fact: a verified fact needs an evidence path | `CLAUDE.md` principle 2, `packages/case-graph` |
| Mutation | Governs exploration. Defaults found: mutation rate 0.7, AI mutation on, initial population 5 | `evolutionaryLoopFlow_v10.ts` |

### Why Gini, and is it needed

Gini turns the qualitative principle "distributed authority" into a number a gate can bound. It is computed for wealth and power, and the legal-form taxonomy carries typical power-Gini ranges. The thesis does not depend on it. Present it as one worked example of principle -> measurable proxy -> gate.

Cautions found in the code:
- The pressure prefers an **LLM-evaluated** Gini for a proposed structure (`physical_wealth_gini`, `physical_power_gini`), not a value measured from data.
- A missing or zero value is replaced by a silent default of **0.25** (FIX-02). This conflicts with "record unknown, never absence".
- Targets are inconsistent: wealth target 0.25; power target 0.20 in config, 0.30 in a constant, and 0.30 as a threshold in the loop file.
- A deterministic structural check (for example board composition, the tripartite rule) may be a safer worked example for the thesis.

### Generalisation

Show an invariant core and a swappable domain pack.

- Core: facts with provenance, the proposer, the gates, oversight, participation.
- Domain pack: evidence sources, constitution, frame slots, outputs.
- Planning is one instance. The DNI RAG Graph may be a second instance of the same pattern: verify before claiming it.

## 2. Audit of the page

### Content gaps
No fitness function, hypothesis, mutation, Gini, constraint stack, generalisation or P02 results on the page. Most cards are skeletons (a summary and one or two Details sections). One code snippet (Gates decide), no figures.

### Accuracy and consistency
- Muted text (`#92928b` on `#f5f5f0`) is 2.86:1, below the AA 4.5:1 minimum, and it is used for 10px labels. On the surface card it is 3.13:1. Dark mode passes (5.39:1 and 4.91:1).
- "Diagnosis" and "Instrument" each name two nodes (spine and track).
- The page says "livable"; LCAL's text uses "liveable".
- "Condition A/B" versus the abstract's "two latent spaces" is unresolved.
- Citations are labelled unverified; keep it that way until checked.

### Usability
- Accordions start closed (only Connections is open) and nothing hints that they exist.
- No search, no node-to-node history, no per-node "copy link" button (deep links do work).
- Mobile is a horizontal scroll with a minimum width, not a designed layout.
- No social preview image or favicon, which matters for a link shared in an email.

### Technical and process
- d3 and d3-sankey load from CDNs without integrity hashes; the page fails offline.
- The dev and public builds diverge (scan tabs); producing the public copy is a manual staging step.
- Most changes are uncommitted; the last commit predates the redesign. The GitHub repo is unpushed.
- Web Analytics snippet is in place but analytics must be switched on in the Vercel dashboard.
- No automated checks on `content.js` (broken ids, missing sources, missing status).
- The shared-link token sent to Fenna can still be revoked in the Vercel dashboard.
- The public page shows a code snippet and three internal file names (`genotype_v10.ts`, `evolutionaryLoopFlow_v10.ts`, `wffOrchestrator_v11.ts`).

### Code findings that limit what the page can claim
- Life zone: 0.15 to 0.45 in the v11 scorer and `genotype_v10.ts`, 0.10 to 0.50 in `evolutionaryLoopFlow_v10.ts`. **Update 2026-11-28:** these look like deliberately nested bands (soft score 0.15 to 0.45, hard cull 0.10 to 0.50, extinction 0.05 to 0.60), not a conflict. Confirm the intent. The 0.15 to 0.45 zone is calibrated on a validation paper (communities, mean Gini 0.2013) that still needs a citation.
- Gini default and targets inconsistent (above).
- **Confirmed 2026-11-28:** the generator leaks into the judge for ranking. `scoringFlow` reads principle scores from the model (JSON schema, temperature 0.10, optionally an ensemble). Vetoes, the statutory floor (0.90) and the Gini guard are fixed rules. A deterministic v11 scorer exists but phase 4 imports the v10 loop. Missing values are handled four different ways (0, 0.5, 0.25, 0.1).

## 3. Implementation plan

| Phase | What | Size | Depends on |
|---|---|---|---|
| **0. Before 30 Nov** | Fix muted-text contrast; "liveable"; rename duplicate spine and track nodes; favicon and social preview image; open Details by default; commit; switch analytics on | S | none |
| **1. Core explanations** | New nodes for the constraint stack, fitness function, hypothesis and mutation; Gini worked example; list the 11 principles, the vetoes and the taxonomy under Genotype | M | Decision 1 and 2 below |
| **2. Interactive fitness panel** | Sliders for dimension scores and penalties showing per-pressure score, truth coupling and viability. Verified formulas only; show phiNL and phiSL as undefined until defined | M | Phase 1, Decision 2 |
| **3. Generalisation view** | A "domain pack" layer with a core-versus-swappable table and a "what would have to be true" list | M | Verify the second instance |
| **4. Evidence and code** | P02 failure-mode table, the 4.88x and 7.54x results, coal and flood counts, snippets for tri-state typing, the evidence path rule and a veto, each with source and date | M | Per-snippet public/private decision |
| **5. Process** | Repeatable public build script; per-snippet public flag; vendored d3 with hashes; content validator; auto-deploy from GitHub; SVG and PDF export for the abstract and proposal | M | Repo pushed |

## 4. Decisions

1. ~~Which Gini targets and life-zone values are the real ones?~~ **Largely resolved 2026-11-28.** The v10 values look like nested bands (soft 0.15 to 0.45, cull 0.10 to 0.50, extinction 0.05 to 0.60). Still to do: confirm intent, and cite the validation paper behind 0.2013 / 0.0732 / 0.15 to 0.45.
2. ~~What do phiNL and phiSL mean?~~ **Resolved:** natural-law and social-law fields (v10 only).
3. Which snippets and file names may be public? **Open.**
4. Is the DNI RAG Graph a comparable second instance of the pattern? **Open.**
5. **Decided 2026-11-28: the thesis evaluator is the v11 deterministic judge** (`ConstitutionalScorerV11`: five pillars, geometric mean, no model call). The map now shows a thesis path (v11) and a live path (v10) and labels which is which.

## 5. Consequences of decision 5: new work packages

| Work package | What | Why |
|---|---|---|
| **WP-A. Wire v11 into phase 4** | Make phase 4 call `evolutionaryLoop_v11` instead of the v10 loop, behind a flag. Run both on the golden baseline and compare rankings. | Phase 4 imports the v10 loop today, so the thesis claim is not yet true of the running system. |
| **WP-B. Decide which gates live in the judge** | v11 enforces three statutory limits (BNG at least 10%, junction RFC at most 0.85, developer profit at most 20%). The 15 vetoes, the statutory floor and the Gini guard are v10 pressures that v11 runs only for the final report. | Otherwise the thesis judge enforces far less of the constitution than the page implies. |
| **WP-C. Make the judge return unknown** | `scoreStatutoryIntegrity` returns 1.0 when no application data was extracted. Replace it with an explicit unknown state (and say how unknown affects the geometric mean). | Unknown becoming a pass is the silent-failure pattern P02 documents, inside the judge. |
| **WP-D. State what each pillar is evidence of** | The pillars are lexical proxies (units, keywords, slot presence). Write what each measures and what it cannot, and keep truth in the PCG evidence path. | Deterministic is reproducible; it is not the same as valid. |
| **WP-E. One convention for missing values** | The code uses 0, 0.5, 0.25, 0.2, 0.1 and 1.0 in different places. | Consistency with the abstract's "unknown, not absence". |
| **WP-F. Test the exploration claim** | v11 keeps one lineage and edits one slot per generation; v10 keeps a population. Compare how much each explores. | A claim the thesis should not assume. |

Facts behind these (read 2026-11-28): `phase4_constitutionalEvolution.ts` imports `evolutionaryLoopFlow_v10`; `mutationFlow.ts` (v11.7.0) says "No direct LLM calls", generates N candidates through `slotFillingFlow` and selects by deterministic argmax; the v11 loop stops at fitness 0.85 or 7 generations; in v11 the writer's "constitution" argument is `JSON.stringify(frame.slots)`, not the principles text.

## 6. Decisions taken 2026-11-28 (delegated by the author) and what the older documents added

The six older documents read: `regenerative.md`, `One-Page.md`, `Document architecture.md`, `The Dialectical Membrane`, `Veloz/tables.md`, `Veloz/Universal Patterns.md`.

**What they added**
- The formal claim **RH = NL ∩ SL** (full form NL ∩ SL ∩ TJ ∩ DA ∩ GC ∩ IFA): NL is natural law, SL is social law. Admissibility is an intersection, not a balance. The symbol is now a glyph on the map (NL ∩ SL and Gates decide) and in the INDEX card.
- **The judge is better described as three parts.** (1) The PCG admission gate (`packages/case-graph/src/gates/admission.ts`): admitted only if every gate passes, nothing scored or averaged, and an unassessable capacity blocks everything except an explicit 'defer' that must name the missing information. It runs in shadow mode. (2) The v11 scorer steers the search. (3) The v10 gates and averaged score are the live legacy path. Suggested proposal wording: admission decides, the scorer steers, v10 is legacy.
- The **constitutional facade** problem (a system that states ethics but enforces none) as the motivation for an external, executing judge. One documented case study (Carrington Moss); not yet written up for citation.
- A research agenda that answers "medium and long term": adversarial testing, ablation, cross-domain validation, independent replication, deployment trials, and formal work on the admissible region (non-empty? topology? decidable? threshold sweep). On the map as the Horizon row.
- Old results (N=20 convergence on six mechanisms) are shown as exploratory and unreplicated, with the report's own next steps.

**Left out on purpose:** market sizes, revenue models, the 641-site cohort (the atlas rules forbid it; the locked cohort is 652), the 88/100 prototype score, and phrases such as "architectural guarantee" and "cannot exist in captured states".

**Decisions**
1. **Public release: yes.** Scan tabs, code snippets and file names are included. The page contains no names, emails or local paths (checked). `noindex` stays until the conference review ends, so the page is not listed by search engines but anyone with the link can open it. The repo URL contains the author's name; do not cite the repo in the anonymised abstract.
2. **Securing the position:** the public URL gives a visible record, but a stronger one is a timestamped, citable snapshot (for example a Zenodo or OSF deposit, with a DOI) and a signed git tag. Not done in this session.
3. **Second instance:** the DNI RAG Graph is not claimed. The earlier community-governance design (Carrington Moss) is cited as the author's own prior application of the same framework, status candidate.
4. **Gini paper:** still to be cited. The same 0.15 to 0.45 life zone appears in the 2025 documents as the 'Democratic Life Zone'.

**New work packages**

| Work package | What |
|---|---|
| WP-G. Make admission the live judge | Move the PCG admission gate from shadow mode into the live output, and compare with the legacy result on the frozen baseline. |
| WP-H. Write the facade case study | The Carrington Moss iterations: what the model returned, the thresholds, the execution test that exposed it. |
| WP-I. Choose the second domain | Using the criteria on the H2 node. |
| WP-J. Formal work on the region | Non-emptiness, shape, threshold sweep. |
| WP-K. Adversarial and ablation tests | Try to pass unsupported proposals through admission; remove each rule in turn. |

## 7. Prior work and the two builds (2026-11-28)

**What the CV added.** Two preprints titled *Constitutional Physics* already exist on Zenodo (17692900, 23 Nov 2025, governance systems; 19616290, 16 Jun 2026, artificial substrates), which is the citable priority record. The CV also lists six tools built on one split, a model that proposes and explicit rules that check: planning objections, earth construction, research novelty (DNI), drug-repurposing hypotheses (Ariadne), estate decarbonisation (Aeolus) and an agent tool-call gateway. The gateway reports a paired experiment (0 of 140 live runs leaked with it, 45 of 60 without). These are generalisation evidence for the propose-and-check split, not yet for the NL ∩ SL claim: each tool has to be checked before it is counted.

**Anonymity.** Links to the preprints, blog, atlas and Substack identify the author, so they are in `js/content-full.js`, which the anonymous build does not ship. The anonymous page shows generic descriptions of the tools. After review, build `--mode full`.

**Risk to decide.** The framework's name, *Constitutional Physics*, is also the title of the public preprints. A reviewer who searches the name will find the author. Options: keep the name (credit, but not blind), or give the anonymous build a neutral title until review ends.

**Links added (full build).** Preprints 1 and 2; the Epistemic Enclosure blog (entries 1, 3, 6, 7 linked to the cards they support); the Epistemic Enclosure Atlas; the presentation PDF; the RoRI Substack piece; the DNI technical companion; Atelier Terre, Ariadne and the gateway demo.

**Update 2026-11-28 (later): abstract, latent spaces, explorer, checks.**
- Abstract v2 is `LCAL_2027/LCAL_abstract_v2_2026-11-28.md`: 250 words, adds the companion-map link and the word "prototype" (the admission gate runs in shadow mode). The original `LCAL_abstract_and_bio.md` is unchanged.
- A new node, **Two latent spaces**, carries the abstract, its mapping onto the map, and the research questions and approach from the one-page proposal. Mapping: first latent space = the model's internal representations (the neural part); second = the conditions of the data infrastructure (Condition A); Condition B, the forbidden, is not a latent space. This resolves the naming question raised earlier.
- A new interactive **balance or intersection** explorer on the NL ∩ SL card: average (live v10), geometric mean (v11) and an intersection gate side by side. The gate threshold is labelled as illustrative.
- d3 and d3-sankey are now served from the site, so the page makes no third-party requests.
- `scripts/check_content.js` checks that every node has a card and a position, every reference resolves, and every figure exists (`--anon` for the anonymous version).
- Still not done: Web Analytics must be switched on in the Vercel dashboard; nothing is committed to git; the repository is unpushed.

**Figures added.** The admissible region (NL ∩ SL); the three failure modes of state data services; the tri-state counts (coal 28 TRUE, 624 FALSE, no ERROR; flood 574 of 652 assumed). The failure-modes figure marks the edge refusal as inferred, as P02 does.
