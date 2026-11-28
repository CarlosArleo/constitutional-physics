/* Full version only: named works, links and tools. Not shipped in the anonymous build.
   scripts/build_public.py --mode anon leaves this file out and removes its script tag. */
(function () {
  const C = window.CP;
  const DATA = {
    "links": [
      {
        "title": "Constitutional Physics: Empirical Validation of Aitiopoietic Cognition in Artificial Governance Systems",
        "venue": "Zenodo preprint",
        "date": "2025-11-23",
        "url": "https://doi.org/10.5281/zenodo.17692900",
        "attach": [
          "rh",
          "facade",
          "fbpr",
          "D4",
          "T3"
        ]
      },
      {
        "title": "Constitutional Physics: Empirical Validation of Aitiopoietic Cognition in Artificial Substrates",
        "venue": "Zenodo preprint",
        "date": "2026-06-16",
        "url": "https://doi.org/10.5281/zenodo.19616290",
        "attach": [
          "rh",
          "D5",
          "mut",
          "T3"
        ]
      },
      {
        "title": "Epistemic Enclosure: the thesis, in the open",
        "venue": "Your Planning Voice blog, thirteen short entries",
        "date": "",
        "url": "https://yourplanningvoice.com/blog",
        "attach": [
          "T1",
          "S2",
          "A3"
        ]
      },
      {
        "title": "Contested sites",
        "venue": "Your Planning Voice blog, entry 1",
        "date": "",
        "url": "https://yourplanningvoice.com/blog/01-contested-sites",
        "attach": [
          "A2"
        ]
      },
      {
        "title": "Protection rises with affluence",
        "venue": "Your Planning Voice blog, entry 3",
        "date": "",
        "url": "https://yourplanningvoice.com/blog/03-protection-rises-with-affluence",
        "attach": [
          "tri-life"
        ]
      },
      {
        "title": "Open in law, closed in operation",
        "venue": "Your Planning Voice blog, entry 6",
        "date": "",
        "url": "https://yourplanningvoice.com/blog/06-open-in-law-closed-in-operation",
        "attach": [
          "A1",
          "T2"
        ]
      },
      {
        "title": "Where ecological data goes missing",
        "venue": "Your Planning Voice blog, entry 7",
        "date": "",
        "url": "https://yourplanningvoice.com/blog/07-where-ecological-data-goes-missing",
        "attach": [
          "A1"
        ]
      },
      {
        "title": "Epistemic Enclosure Atlas",
        "venue": "Interactive research map",
        "date": "",
        "url": "https://epistemic-atlas-private.vercel.app/",
        "attach": [
          "T4",
          "A2"
        ]
      },
      {
        "title": "Epistemic Enclosure presentation",
        "venue": "PDF",
        "date": "",
        "url": "https://carlosarleo.github.io/docs/carlos-arleo-epistemic-enclousure.pdf",
        "attach": [
          "T1",
          "S2"
        ]
      },
      {
        "title": "Can AI tell if your research is actually new?",
        "venue": "Research on Research Institute, Substack",
        "date": "",
        "url": "https://researchonresearchinstitute.substack.com/p/can-ai-tell-if-your-research-is-actually",
        "attach": [
          "gen",
          "hyp"
        ]
      },
      {
        "title": "Reading the Paper, Not the Vector: a retrieval-grounded, multi-judge instrument for scientific novelty assessment (technical companion)",
        "venue": "Zenodo technical note",
        "date": "2026-07-23",
        "url": "https://doi.org/10.5281/zenodo.21508045",
        "attach": [
          "gen",
          "hyp"
        ]
      },
      {
        "title": "Atelier Terre: interactive framework",
        "venue": "Earth-construction platform",
        "date": "",
        "url": "https://atelier-terre.vercel.app/src/index.html",
        "attach": [
          "gen"
        ]
      },
      {
        "title": "Ariadne: interactive atlas",
        "venue": "Drug-repurposing hypotheses",
        "date": "",
        "url": "https://ariadne-atlas.vercel.app/",
        "attach": [
          "gen",
          "hyp"
        ]
      },
      {
        "title": "PhyOS gateway: live demo",
        "venue": "Agent tool-call gateway",
        "date": "",
        "url": "https://localis-gateway-demo.vercel.app/",
        "attach": [
          "gen"
        ]
      }
    ],
    "sections": {
      "gen": [
        {
          "h": "The same split in other domains (the author's tools)",
          "full": true,
          "before": "What this does and does not show",
          "items": [
            "Your Planning Voice: drafts planning objections; rule-based checks stop anything the evidence does not support. In use on three live cases (Carrington Moss, Lapwing Green Spaces, Mowbray BESS), developed with the Community Planning Alliance.",
            "Atelier Terre: a circular-economy framework for compressed-earth construction. One catalogue of 41 materials and 9 block products generates the platform and checks every block. In development.",
            "DNI: assesses how novel a piece of research is by comparing it with retrieved prior work. In testing. An earlier version received a Special Mention in the UKRI Metascience Novelty Indicators Challenge.",
            "Ariadne: generates and screens drug-repurposing hypotheses for rare diseases, with human review before any lead is used. Research stage. One prediction is to be tested experimentally under a collaboration agreement.",
            "Aeolus: links AI-generated decarbonisation proposals to established energy and carbon models. Tested on three public-sector estates.",
            "PhyOS gateway: sits between an AI agent and its tools and checks every call against a written policy. Draft paper. In a paired experiment on a publicly reported attack, 0 of 140 live runs leaked with the gateway and 45 of 60 without it.",
            "Statuses and figures are as described in the author's CV."
          ]
        }
      ],
      "hyp": [
        {
          "h": "Hypotheses tested outside the model",
          "full": true,
          "before": "Limit",
          "body": "In Ariadne, drug-repurposing hypotheses are generated and screened, then reviewed by a person before any lead is used. One prediction is to be tested experimentally under a collaboration agreement with a university laboratory. That is the clearest test of the line between generating a hypothesis and verifying it: verification happens in the laboratory, not in the model or the rules."
        }
      ],
      "facade": [
        {
          "h": "The case",
          "full": true,
          "before": "What it implies here",
          "body": "The governance-design case study in the 2025 report concerned the Carrington Moss community. The same community was the first live case for the planning-objection tool, so one community has seen both applications of the framework."
        }
      ]
    }
  };
  C.links = DATA.links;
  Object.keys(DATA.sections).forEach((id) => {
    const it = C.items[id]; if (!it) return;
    it.sections = it.sections.filter((s) => !s.anon);
    DATA.sections[id].forEach((add) => {
      const sec = Object.assign({}, add); delete sec.before;
      const i = add.before ? it.sections.findIndex((s) => s.h === add.before) : -1;
      if (i >= 0) it.sections.splice(i, 0, sec); else it.sections.push(sec);
    });
  });
})();
