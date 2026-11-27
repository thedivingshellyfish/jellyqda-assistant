# jellyqda Assistant

A small guide to qualitative research for [jellyqda](https://github.com/thedivingshellyfish/jellyqda): choose interview type, openness and analysis logic, get a roadmap as A4 PDF and a step-by-step tour through jellyqda.

- **English:** https://thedivingshellyfish.github.io/jellyqda-assistant/
- **Deutsch:** https://thedivingshellyfish.github.io/jellyqda-assistant/de/

Each page is a single, self-contained HTML file. It runs entirely in the browser – no tracking, no server, no upload. *Kleiner Ratgeber zum qualitativen Forschen – komplett im Browser, ohne Upload.*

## Structure

```
src/
  shell-head.html   HTML head + CSS (placeholders @LANG@, @TITLE@, @DESC@, @ICON@)
  content.en.js     all English texts and content
  content.de.js     all German texts and content
  app.js            app logic (router, wizard, PDF roadmap, tour)
img/                screenshots used in the tour (EN), img/de/ (DE)
build.py            builds index.html (EN) and de/index.html (DE)
index.html          generated – do not edit by hand
de/index.html       generated – do not edit by hand
```

## Develop

```bash
python3 build.py              # rebuild index.html and de/index.html
python3 -m http.server 8000   # then open http://localhost:8000/
```

Edit only the files in `src/`, then run `build.py` and commit the generated pages as well.

## Deploy

`.github/workflows/pages.yml` builds and publishes the site to GitHub Pages on every push to `main`.
One-time setup: **Settings → Pages → Source: GitHub Actions**.

## Screenshots

The images in `img/` are copied from `docs/screenshots/` of the main repository. When the app changes, copy the updated files again.

## License

MIT – see [LICENSE](LICENSE).
