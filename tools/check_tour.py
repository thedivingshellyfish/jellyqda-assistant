#!/usr/bin/env python3
"""Check "jellyqda step by step" (src/content/<lang>/04-tour.js) against jellyqda.

    python3 tools/check_tour.py JELLYQDA_DIR

JELLYQDA_DIR is a checkout of the jellyqda repository (e.g. ../jellyqda).
The check reports, for German and English:
  - every qda_*() call in the R code of a step that jellyqda does not export,
  - every named argument such a function does not have,
  - every screenshot that is missing or differs from jellyqda
    (img/ vs docs/screenshots/, img/de/ vs docs/screenshots/de/),
  - an install line that differs from the one on the jellyqda website
    (website/data/install.yaml, key r_universe, since the website is built
    with Hugo; before: website/index.html and website/de/index.html,
    <pre id="installline">).
The texts of the steps are not changed: wording and sources stay a human decision.
Exit code 1 if something was found. Standard library only.
"""
import hashlib
import html
import re
import sys
from pathlib import Path

ASSIST = Path(__file__).resolve().parent.parent


def r_formals(jq):
    """Function name -> set of argument names, from the R/ files of jellyqda."""
    out = {}
    for f in sorted((jq / "R").glob("*.R")):
        src = f.read_text(encoding="utf-8")
        for m in re.finditer(r"^([A-Za-z_.][\w.]*)\s*<-\s*function\s*\(", src, re.M):
            i, depth = m.end(), 1
            while depth:
                depth += {"(": 1, ")": -1}.get(src[i], 0)
                i += 1
            names, depth, cur = [], 0, ""
            for ch in src[m.end():i - 1] + ",":
                if ch in "([{":
                    depth += 1
                if ch in ")]}":
                    depth -= 1
                if ch == "," and depth == 0:
                    names.append(cur.split("=")[0].strip())
                    cur = ""
                else:
                    cur += ch
            out[m.group(1)] = {n for n in names if n}
    return out


def calls(code):
    """(function, [named arguments at top level]) for every qda_*() call."""
    for m in re.finditer(r"\b(qda_\w+)\(", code):
        i, depth = m.end(), 1
        while i < len(code) and depth:
            depth += {"(": 1, ")": -1}.get(code[i], 0)
            i += 1
        flat, depth = "", 0
        for ch in code[m.end():i - 1]:
            if ch in "([{":
                depth += 1
            if depth == 0:
                flat += ch
            if ch in ")]}":
                depth -= 1
        yield m.group(1), re.findall(r"(?:^|,)\s*([A-Za-z_.][\w.]*)\s*=(?!=)", flat)


def js_string(s):
    """Content of a JS string literal ('…' or "…") with \\n and escaped quotes resolved."""
    body = s[1:-1]
    return re.sub(r"\\(.)", lambda m: "\n" if m.group(1) == "n" else m.group(1), body)


def norm(code):
    return re.sub(r"\s+", " ", code).replace("( ", "(").replace(" )", ")").strip()


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    jq = Path(sys.argv[1])
    exports = set(re.findall(r"^export\(([^)]+)\)", (jq / "NAMESPACE").read_text(encoding="utf-8"), re.M))
    formals = r_formals(jq)
    found = []
    for lang, img_dir, shot_dir, site in (("de", "img/de", "docs/screenshots/de", "website/de/index.html"),
                                          ("en", "img", "docs/screenshots", "website/index.html")):
        js = (ASSIST / "src/content" / lang / "04-tour.js").read_text(encoding="utf-8")
        steps = {m.group(1): js_string(m.group(2)) for m in re.finditer(
            r'\{ id: "(\w+)".*?r: (\'(?:[^\'\\]|\\.)*\'|"(?:[^"\\]|\\.)*")', js, re.S)}
        for sid, code in steps.items():
            for fn, named in calls(re.sub(r"#[^\n]*", "", code)):
                if fn not in exports:
                    found.append(f"{lang}/{sid}: {fn}() is not exported by jellyqda")
                    continue
                fs = formals.get(fn, set())
                found += [f"{lang}/{sid}: {fn}() has no argument '{a}'" for a in named
                          if a not in fs and "..." not in fs]
        for img in sorted(set(re.findall(r'\["([\w-]+\.png)"', js))):
            a, b = ASSIST / img_dir / img, jq / shot_dir / img
            if not b.exists():
                found.append(f"{lang}: {img} is not in jellyqda {shot_dir}/")
            elif not a.exists():
                found.append(f"{lang}: {img} is missing in {img_dir}/ (copy it from jellyqda {shot_dir}/)")
            elif hashlib.sha256(a.read_bytes()).digest() != hashlib.sha256(b.read_bytes()).digest():
                found.append(f"{lang}: {img} differs from jellyqda {shot_dir}/ (newer screenshot?)")
        line = None
        if (jq / site).exists():                   # the website before Hugo (until 0.11.0)
            page = (jq / site).read_text(encoding="utf-8")
            m = re.search(r'<pre id="installline">(.*?)</pre>', page, re.S)
            if m:
                line = html.unescape(re.sub(r"<[^>]+>", "", m.group(1))).lstrip("> ").strip()
        else:                                      # Hugo: the line comes from website/data/install.yaml
            site = "website/data/install.yaml"
            m = re.search(r"^r_universe:[ \t]*(.+)$", (jq / site).read_text(encoding="utf-8"), re.M)
            if m:
                line = m.group(1).strip()
        if line is None:
            found.append(f"{lang}: no install line in jellyqda {site}")
        else:
            if norm(steps.get("install", "")) != norm(line):
                found.append(f"{lang}/install: install line differs from jellyqda {site}:\n    {line}")
    for f in found:
        print(f)
    print(f"check_tour: {len(found)} finding(s)")
    sys.exit(1 if found else 0)


if __name__ == "__main__":
    main()
