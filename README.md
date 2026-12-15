# jellyqda Assistant

A small guide to qualitative research for [jellyqda](https://github.com/thedivingshellyfish/jellyqda): choose interview type, openness and analysis logic, get a roadmap as A4 PDF and a step-by-step tour through jellyqda.

- **English:** https://thedivingshellyfish.github.io/jellyqda-assistant/
- **Deutsch:** https://thedivingshellyfish.github.io/jellyqda-assistant/de/

Each page is a single, self-contained HTML file. It runs entirely in the browser – no tracking, no server, no upload. *Kleiner Ratgeber zum qualitativen Forschen – komplett im Browser, ohne Upload.*

## Structure

Small files, one topic each. `build.py` joins them into one self-contained page per language.

```
src/
  shell.html                 page skeleton (head, placeholders @CSS@, @JS@, @LANG@, @TITLE@, @DESC@, @ICON@)
  css/                       styles, joined in file-name order
    01-tokens.css              colours (dark / light), base elements
    02-layout.css              page head, cards, tiles, lists
    03-components.css          chips, compass, decision thread, text, code boxes, screenshots
    04-visuals.css             diagrams of the basics, quizzes
    05-diagrams-analysis.css   newer diagrams (process, words, query, graphics, kappa, criteria)
    05-diagrams-team.css       diagrams of jellyqda 0.10 (cases, team work, pseudonymisation)
    05-sequence.css            uncovering exercise "Sequential analysis & readings"
    05-workshop.css            research workshop: questions, inputs, drafts, print
    06-chrome.css              checklists, settings, tab bar, notices
    07-print.css               print / PDF (A4)
  js/                        app logic, shared by both languages
    01-state.js                saved progress (localStorage only), theme
    02-helpers.js              small HTML helpers
    03-fit.js                  how well the compass choices fit together
    04-diagrams.js             diagrams: logic, interview spectrum, map of methods, Mayring, Kuckartz …
    05-diagrams-analysis.js    diagrams: research process, word frequencies + KWIC, query,
                               graphics, intercoder calculator, quality criteria
    06-compass.js              research compass and roadmap
    07-views.js                home, basics, tour, "More"
    08-diagrams-team.js        diagrams: cases, team work, pseudonymisation (jellyqda 0.10)
    08a-reliability.js         "Reliability as a path": six steps with small games
    08b-transparency.js        "Transparency in your own work": disclosing AI help, game
    08c-workshop.js            research workshop: questions, consent and data protection drafts
    08d-sequence.js            "Sequential analysis & readings": uncovering exercise
    09-router.js               router and click handling
  content/en/  content/de/   all texts of one language – same file names in both
    00-ui.js                   interface texts
    01-interviews.js           interview types, openness
    02-logic-methods.js        analysis logics, methods, research aims
                               (03 is free: there never was a 03, and the files
                               keep their numbers because the code map of
                               jellyqda, dev/depmap/map_tools.py, uses the names)
    04-tour.js                 jellyqda step by step (one entry per step, with id)
    05-checklists.js  06-glossary.js  07-literature.js
    08-diagram-texts.js        texts of the older diagrams
    09-roadmap.js              roadmap steps and the methods-section text
    10-example.js              the made-up example used by the newer diagrams
    11-diagram-texts-analysis.js  texts of the newer diagrams
    12-diagram-texts-team.js   texts of the diagrams on cases, team work, pseudonymisation
    13-reliability.js          texts of "Reliability as a path" (with sources)
    14-transparency.js         texts of "Transparency in your own work"
    15-workshop.js             texts of the research workshop
    16-sequence.js             texts of the uncovering exercise (sequential analysis)
    basics/                    one file per basics module (order = file name)
img/                         screenshots used in the tour (EN), img/de/ (DE)
build.py                     builds index.html (EN) and de/index.html (DE)
index.html, de/index.html    generated – do not edit by hand
jellyqda-logo.svg            logo of the Assistant (violet → coral → yellow), tab icon; also inline in js/02-helpers.js
apple-touch-icon.png, icon-192.png, icon-512.png, manifest.webmanifest   app icon for the home screen
```

Every file starts with a comment on what it contains; the German content files
are commented in German, everything else in English.

**Typical changes**

- *Change a text:* the file in `src/content/en/` **and** the one with the same name in `src/content/de/`.
- *New basics module:* a new file in `src/content/<lang>/basics/` (both languages), fields as described in `basics/00-list.js`.
- *New tour step:* an entry in `src/content/<lang>/04-tour.js` with a new `id`; basics link to it with `tourLink("<id>")`.
- *New diagram:* drawing code and click handling in `src/js/05-diagrams-analysis.js` (`VIS`, `VIS_ACT`), texts in `11-diagram-texts-analysis.js` of both languages, styles in `src/css/05-diagrams-analysis.css`.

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

## AI assistance

The jellyqda Assistant is developed with AI assistance – with **Claude** (Anthropic) and **Mistral Vibe**.
Ideas, requirements and decisions come from the maintainer; changes are read and tested before
they are merged. Commits with AI contributions carry `Co-Authored-By` or the tool as author;
the first version (initial import) and work with Mistral Vibe are not marked one by one – from
now on every AI contribution is named. Why and how: [How jellyqda came about](https://github.com/thedivingshellyfish/jellyqda#how-jellyqda-came-about).

## License

MIT – see [LICENSE](LICENSE).
