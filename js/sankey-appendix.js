/* Technical appendix, FULL BUILD ONLY. An illustration of the flow; the scanned views load from data/lineage.js.
   scripts/build_public.py --mode anon leaves this file out. */
(window.SANKEY_DATASETS = window.SANKEY_DATASETS || []).push({
  "id": "concept",
  "tab": "Illustrative flow",
  "title": "How evidence becomes a decision",
  "illustrative": true,
  "note": "Illustrative values. Only the shape is meaningful: what enters, what is kept as unknown, what the gates remove, what reaches residents. Replace with scan output once the script export exists.",
  "nodes": [
    {
      "id": "svc",
      "label": "Services",
      "group": "data"
    },
    {
      "id": "sites",
      "label": "Contested sites",
      "group": "data"
    },
    {
      "id": "pipe",
      "label": "Pipeline",
      "group": "data"
    },
    {
      "id": "known",
      "label": "True / false",
      "group": "data"
    },
    {
      "id": "unk",
      "label": "Unknown (kept)",
      "group": "data"
    },
    {
      "id": "pcg",
      "label": "PCG",
      "group": "data"
    },
    {
      "id": "llm",
      "label": "Proposals",
      "group": "reason"
    },
    {
      "id": "gates",
      "label": "Gates",
      "group": "reason"
    },
    {
      "id": "veto",
      "label": "Vetoed",
      "group": "frame"
    },
    {
      "id": "surv",
      "label": "Survivors",
      "group": "reason"
    },
    {
      "id": "obj",
      "label": "Objection",
      "group": "life"
    },
    {
      "id": "part",
      "label": "Participation",
      "group": "life"
    },
    {
      "id": "amend",
      "label": "Amended genotype",
      "group": "reason"
    }
  ],
  "links": [
    {
      "source": "svc",
      "target": "pipe",
      "value": 10
    },
    {
      "source": "sites",
      "target": "pipe",
      "value": 6
    },
    {
      "source": "pipe",
      "target": "known",
      "value": 12
    },
    {
      "source": "pipe",
      "target": "unk",
      "value": 4
    },
    {
      "source": "known",
      "target": "pcg",
      "value": 12
    },
    {
      "source": "unk",
      "target": "pcg",
      "value": 4
    },
    {
      "source": "pcg",
      "target": "llm",
      "value": 16
    },
    {
      "source": "llm",
      "target": "gates",
      "value": 16
    },
    {
      "source": "gates",
      "target": "veto",
      "value": 10
    },
    {
      "source": "gates",
      "target": "surv",
      "value": 6
    },
    {
      "source": "surv",
      "target": "obj",
      "value": 6
    },
    {
      "source": "obj",
      "target": "part",
      "value": 6
    },
    {
      "source": "part",
      "target": "amend",
      "value": 3
    }
  ],
  "appendix": true
});
