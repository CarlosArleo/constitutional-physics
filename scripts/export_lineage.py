#!/usr/bin/env python3
"""Run RegenerativeSystem/scan_lineage.py (unchanged) and convert its Sankey into this site's schema.

    python scripts/export_lineage.py
    python scripts/export_lineage.py --root E:/Github/Aitiopoietic-Systems/RegenerativeSystem

Writes data/lineage.json (Stage 4 collapsed to one node, readable) and
data/lineage-full.json (Stage 4 split into phases 0-10). Each scan takes about 35 s.
Read-only on the source repo: the scan writes its own HTML/JSON to a temp folder.
"""
import argparse, json, re, subprocess, sys, tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
DEFAULT_ROOT = Path("E:/Github/Aitiopoietic-Systems/RegenerativeSystem")

# stage id (from scan_lineage.py STAGES) -> site colour group
GROUP = {"enrich": "data", "know": "data", "pcg": "data", "s1": "data", "s2": "data", "s3": "data",
         "sense": "reason", "s4": "reason", "s5": "life", "ui": "life", "ui_out": "life"}
# stage id -> box in the main diagram (js/content.js) so a click opens the same popup
ITEM = {"pcg": "C1", "enrich": "B1", "sense": "D5", "s4": "D2", "s4p4": "D1", "s4p5": "E1", "s4p9": "E1", "s5": "E1", "ui": "A3"}


def group_of(sid):
    if sid.startswith("s4"):
        return "reason"
    return GROUP.get(sid, "frame")


def run_scan(root, collapse, tmp):
    html, js = tmp / "l.html", tmp / "l.json"
    cmd = [sys.executable, str(root / "scan_lineage.py"), "--root", ".", "--out", str(html), "--json", str(js)]
    if collapse:
        cmd.append("--collapse-s4")
    subprocess.run(cmd, cwd=root, check=True, stdout=subprocess.DEVNULL)
    return json.loads(js.read_text(encoding="utf-8"))


def convert(d, tab, title):
    ids = [s["id"] for s in d["stages"]]
    labels = d["sankey"]["labels"]
    # sankey nodes are the stages that carry at least one forward flow, in rank order
    by_label = {s["label"]: s["id"] for s in d["stages"]}
    sid = [by_label[l] for l in labels]
    nodes = []
    for i, l in zip(sid, labels):
        n = {"id": i, "label": l, "group": group_of(i)}
        if i in ITEM:
            n["item"] = ITEM[i]
        nodes.append(n)
    links = [{"source": sid[a], "target": sid[b], "value": v}
             for a, b, v in zip(d["sankey"]["src"], d["sankey"]["tgt"], d["sankey"]["val"])]
    m = d["meta"]
    note = (f"Real scan of {m['project']} on {m['scanned']}: {m['files']} files read. A link's width is the number of "
            f"cross-stage fields one stage writes and another reads, found by reading the code. Fields that only touch one "
            f"stage ({m['local']}) and ambiguous names are left out; {m['loops']} back-flow edges are not drawn. "
            f"Field names are matched by text, so treat counts as a map of coupling, not a proof of data flow.")
    return {"id": tab.lower().replace(" ", "-"), "tab": tab, "title": title, "illustrative": False,
            "height": 720 if len(nodes) > 14 else 560, "note": note, "nodes": nodes, "links": links}


# ── architecture scan (scan_architecturev5.py): module-to-module imports ─────
CIRCUIT_SITE_GROUP = {"constitutional": "reason", "orchestration": "reason", "immune": "reason", "phyos": "reason",
                      "iatros": "reason", "pcg": "data", "vdk": "data", "substrate": "frame"}
ARCH_ITEM = {"Genotype / Pressures": "D4", "Constitutional Scoring": "D2", "Evolutionary Loop": "D1", "Mutation / Variation": "D1",
             "PCG Shadow Phases": "C1", "PCG Frames": "C1", "PCG Compiler": "C1", "Case Graph Package": "C1", "PCG Contract": "C2",
             "PCG Gates": "D2", "PCG Registries": "D4", "PhyOS Kernel": "D5", "Iatros Actions": "D5", "WFF Phases 0-10": "D3",
             "Objection Generator": "E1", "Data Integrations": "B1", "Planning Scrapers": "B1", "Planning APIs": "A1"}
UI_WORDS = re.compile(r"UI|Components|Pages|Walkthrough|Forum|Hooks|Frontend|Objection|Stage 5", re.I)


def run_arch(root, tmp):
    html = tmp / "a.html"
    subprocess.run([sys.executable, str(root / "scan_architecturev5.py"), "--root", ".", "--out", str(html)],
                   cwd=root, check=True, stdout=subprocess.DEVNULL)
    text = html.read_text(encoding="utf-8")
    def const(name):
        m = re.search(r"const " + name + r" = (.*?);\r?\n", text)
        return json.loads(m.group(1))
    return {k: const(n) for k, n in [("labels", "SANKEY_LABELS"), ("src", "SANKEY_SRC"), ("tgt", "SANKEY_TGT"),
                                     ("val", "SANKEY_VAL"), ("cg", "SANKEY_CG"), ("cg_labels", "CIRCUIT_GL")]}


def group_arch(label, cg):
    if cg:
        return CIRCUIT_SITE_GROUP.get(cg, "frame")
    return "life" if UI_WORDS.search(label) else "frame"


def convert_arch(d, circuit_only, tab, title):
    labels, cg = d["labels"], d["cg"]
    keep = {i for i in range(len(labels)) if (cg[i] or not circuit_only)}
    links, dropped, dropped_val = [], 0, 0
    for a, b, v in zip(d["src"], d["tgt"], d["val"]):
        if a not in keep or b not in keep:
            continue
        if a < b:  # the script orders submodules by layer; keep forward edges only so the graph is acyclic
            links.append({"source": f"m{a}", "target": f"m{b}", "value": v})
        else:
            dropped += 1; dropped_val += v
    used = {l["source"] for l in links} | {l["target"] for l in links}
    nodes = []
    for i in sorted(keep):
        if f"m{i}" not in used:
            continue
        n = {"id": f"m{i}", "label": labels[i], "group": group_arch(labels[i], cg[i])}
        if labels[i] in ARCH_ITEM:
            n["item"] = ARCH_ITEM[labels[i]]
        nodes.append(n)
    scope = ("only the eight circuit groups the scanner itself defines (" + ", ".join(d["cg_labels"].values()) + ")"
             if circuit_only else "every submodule with at least two imports between them")
    note = (f"Real scan of scan_architecturev5.py. Shows {scope}. A link's width is the number of file-to-file imports "
            f"from one submodule into another (pairs with fewer than 2 are left out). Imports form cycles, which a Sankey "
            f"cannot draw, so only edges running forward in the scanner's layer order are kept: {dropped} edges "
            f"({dropped_val} imports) running backwards are not drawn. This is code coupling, not runtime data flow.")
    return {"id": tab.lower().replace(" ", "-").replace(":", ""), "tab": tab, "title": title, "illustrative": False,
            "height": 760 if len(nodes) > 30 else 600, "note": note, "nodes": nodes, "links": links}


def bundle(out):
    """data/lineage.js lets the page load the datasets without fetch(), so it also works from file://."""
    sets = [json.loads((out / n).read_text(encoding="utf-8")) for n in ("lineage.json", "lineage-full.json", "architecture-circuit.json", "architecture-full.json")]
    (out / "lineage.js").write_text("/* generated by scripts/export_lineage.py: do not edit */\n"
                                    "window.SANKEY_DATASETS = (window.SANKEY_DATASETS || []).concat("
                                    + json.dumps(sets, ensure_ascii=False) + ");\n", encoding="utf-8")
    print(f"wrote {out / 'lineage.js'}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", type=Path, default=DEFAULT_ROOT)
    ap.add_argument("--bundle-only", action="store_true", help="rebuild lineage.js from the existing JSON, no scan")
    ap.add_argument("--arch-only", action="store_true", help="re-run only the architecture scan (about 10 s)")
    a = ap.parse_args()
    out = HERE / "data"
    out.mkdir(exist_ok=True)
    if a.bundle_only:
        return bundle(out)
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        if not a.arch_only:
            for collapse, name, tab, title in [
                (True, "lineage.json", "Data lineage", "Which fields cross between pipeline stages"),
                (False, "lineage-full.json", "Lineage, Stage 4 by phase", "The same, with Stage 4 split into its phases"),
            ]:
                ds = convert(run_scan(a.root, collapse, tmp), tab, title)
                (out / name).write_text(json.dumps(ds, indent=1, ensure_ascii=False), encoding="utf-8")
                print(f"wrote {out / name}: {len(ds['nodes'])} nodes, {len(ds['links'])} links")
        arch = run_arch(a.root, tmp)
        for circuit, name, tab, title in [
            (True, "architecture-circuit.json", "Architecture: circuit", "How the constitutional circuit imports across the code"),
            (False, "architecture-full.json", "Architecture: all modules", "Imports between every code submodule"),
        ]:
            ds = convert_arch(arch, circuit, tab, title)
            (out / name).write_text(json.dumps(ds, indent=1, ensure_ascii=False), encoding="utf-8")
            print(f"wrote {out / name}: {len(ds['nodes'])} nodes, {len(ds['links'])} links")
    bundle(out)


if __name__ == "__main__":
    main()
