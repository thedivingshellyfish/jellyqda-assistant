#!/usr/bin/env python3
"""Baut die jellyqda-Assistenz aus src/ – je Sprache eine eigenständige HTML-Datei.

    python3 build.py

    index.html     (EN)  = src/shell-head.html + src/content.en.js + src/app.js
    de/index.html  (DE)  = src/shell-head.html + src/content.de.js + src/app.js
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"
read = lambda name: (SRC / name).read_text(encoding="utf-8")

head, app = read("shell-head.html"), read("app.js")

PAGES = [
    # (Ausgabe, Sprache, Titel, Beschreibung, Pfad zum Logo)
    ("index.html", "en", "jellyqda Assistant",
     "jellyqda assistant: from interview type and analysis logic to a finished analysis in jellyqda, step by step.",
     "jellyqda-logo.svg"),
    ("de/index.html", "de", "jellyqda Assistenz",
     "jellyqda-Assistenz: von der Interviewform über die Auswertungslogik bis zur fertigen Analyse in jellyqda – Schritt für Schritt.",
     "../jellyqda-logo.svg"),
]
for out, lang, title, desc, icon in PAGES:
    html = head + read(f"content.{lang}.js") + app
    for key, val in (("@LANG@", lang), ("@TITLE@", title), ("@DESC@", desc), ("@ICON@", icon)):
        html = html.replace(key, val)
    target = ROOT / out
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(html, encoding="utf-8")
    print(f"{out}: {len(html.encode()) // 1024} KB")
