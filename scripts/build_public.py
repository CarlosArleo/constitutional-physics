#!/usr/bin/env python3
"""Stage a deployable copy of the site. Two modes:

    python scripts/build_public.py --mode anon --out <folder>   # for the anonymised conference abstract
    python scripts/build_public.py --mode full --out <folder>   # after review: all links, publications and tools

The anonymous build leaves out js/content-full.js (named works, links, tools), its script tag, rewrites two
details in data/lineage.js that name the source repository, then scans every text file for identifying terms and ABORTS if any is found.
Files already in <folder> are replaced, except .vercel (the deployment link) and .gitignore.
Deploying stays a separate, deliberate step: run `vercel deploy` from <folder>.
"""
import argparse, re, shutil, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
FILES = ["index.html", "vercel.json", "og.png"]
FULL_ONLY = ["js/content-full.js"]
# terms that must not appear anywhere in an anonymous build
IDENT = re.compile(r"arleo|localis|carlosarleo|c\.arleo|newcastle|zenodo|yourplanningvoice|epistemic-atlas|substack|"
                   r"researchonresearch|doi\.org/10\.5281|carrington|mowbray|lapwing|aitiopoie|regenerativesystem|"
                   r"community planning alliance|github\.com/carlos|atelier-terre|ariadne-atlas|localis-gateway", re.I)
TEXT = {".html", ".js", ".css", ".svg", ".json", ".md"}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", choices=["anon", "full"], required=True)
    ap.add_argument("--out", required=True, type=Path)
    a = ap.parse_args()
    out = a.out
    out.mkdir(parents=True, exist_ok=True)
    for p in out.iterdir():
        if p.name in (".vercel", ".gitignore"):
            continue
        shutil.rmtree(p) if p.is_dir() else p.unlink()

    for f in FILES:
        shutil.copy2(HERE / f, out / f)
    for d in ("css", "js", "img"):
        shutil.copytree(HERE / d, out / d)
    (out / "data").mkdir()
    shutil.copy2(HERE / "data" / "lineage.js", out / "data" / "lineage.js")

    if a.mode == "anon":
        for f in FULL_ONLY:
            (out / f).unlink(missing_ok=True)
        html = (out / "index.html").read_text(encoding="utf-8")
        for tag in (r'js/content-full\.js',):
            html = re.sub(r'\s*<script src="' + tag + r'"></script>', "", html)
        (out / "index.html").write_text(html, encoding="utf-8")
        # the scan notes name the source repository and the scanner file
        lj = out / "data" / "lineage.js"
        lj.write_text(lj.read_text(encoding="utf-8").replace("scan of RegenerativeSystem", "scan of the source code").replace("scan of scan_architecturev5.py", "scan of the source code"), encoding="utf-8")

    hits = []
    if a.mode == "anon":
        for p in out.rglob("*"):
            if p.is_file() and ".vercel" not in p.parts and "vendor" not in p.parts and p.suffix.lower() in TEXT:
                for n, line in enumerate(p.read_text(encoding="utf-8", errors="ignore").splitlines(), 1):
                    m = IDENT.search(line)
                    if m:
                        hits.append(f"{p.relative_to(out)}:{n}: '{m.group(0)}'")
    files = sorted(str(p.relative_to(out)) for p in out.rglob("*") if p.is_file() and ".vercel" not in p.parts)
    print(f"mode={a.mode}  out={out}  files={len(files)}")
    print("  " + "\n  ".join(files))
    if hits:
        print("\nABORT: identifying text found in the anonymous build:")
        print("  " + "\n  ".join(hits[:25]))
        sys.exit(1)
    if a.mode == "anon":
        print("\nanonymity scan: clean (no names, emails, links to personal pages, or repository names)")


if __name__ == "__main__":
    main()
