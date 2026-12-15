/* jellyqda Assistant :: content/en/00-ui.js
   Interface texts: buttons, headings, compass questions, roadmap, home page, settings.
   IMG is the folder of the screenshots (relative to the page).
   use = headings of the panel "When is it worth it? / What does it give you? / What follows?". */

const IMG = "img/";
const UI = {
  lang: "en", other: { href: "de/", label: "DE", title: "Deutsche Version" },
  title: "jellyqda Assistant", tagline: "Qualitative research – step by step",
  tabs: ["Home", "Compass", "Basics", "jellyqda", "More"],
  fit: ["rather not", "possible", "good fit"], rec: "recommended", toGoal: "matches your aim",
  sup: ["support only", "partly", "well supported"], supPre: "jellyqda: ",
  back: "Back", next: "Next", copy: "Copy", copied: "Copied ✓", themeDive: "Dive: dark theme", themeSurface: "Surface: light theme", textLabel: "Text",
  shotMissing: "Screenshot appears on the project website",
  steps: ["Aim", "Interview", "Openness", "Logic", "Method", "Roadmap"],
  komp: {
    title: "Research compass", sub: "Five steps to a coherent approach", showPlan: "Show roadmap",
    q: {
      zi: ["What do you want to find out?", "Pick what comes closest to your research interest. It’s only a starting point – you can change everything later."],
      iv: ["What kind of interview are you conducting?", "Tap a type to learn more.", 'Marked <span class="fit r">recommended</span>: what fits your aim.'],
      st: ["How open is your interview?", "Rated for: "],
      lg: ["Where do your categories come from?", "The analysis logic. Rated by interview type and openness."],
      pr: ["Which method will you use for analysis?", "Sorted by fit with your choices."]
    }
  },
  det: { ivFor: "Obvious interview types", lgFor: "Obvious logic", after: "after", wissen: "What kind of knowledge?", ablauf: "Procedure", achten: "Watch out for",
    ausw: "What this means for the analysis", next: "Next step", nextSt: "Choose the degree of structure. For this type:", beispiel: "Example question",
    seg: "Segments in jellyqda", wann: "When it makes sense", risiko: "Watch out for", tools: "Matching jellyqda tools", steps: "Steps", grenzen: "Limits", injq: "In jellyqda" },
  plan: {
    notAll: "Please complete all steps first.", title: "Your roadmap", stimmig: "coherent",
    verdict: ["Something grinds here: look at the red parts of the thread and consider whether another combination fits better.", "Coherent overall – justify your choice at the yellow points in your methods section.", "Interview type, openness, logic and method mesh well."],
    pdf: "Save as PDF (A4)", restart: "Start again", pdfHint: "In the print dialog, choose “Save as PDF”. The layout is prepared for A4.",
    faden: "The thread of your decisions", fadenLegend: 'The line between two points shows how well they fit: <span class="fit g">good</span> <span class="fit o">justify</span> <span class="fit b">reconsider</span>',
    nodes: ["Aim", "Interview type", "Openness", "Analysis logic", "Method"], change: "change",
    goalOk: "Fits your aim.", goalNo: "Not the most obvious type for your aim – justify your choice.",
    achten: "⚠️ What to watch out for", sup0: (n) => "jellyqda supports " + n + " only as a tool for marking and note-taking – the sequential interpretation happens outside, ideally in an interpretation group.",
    stepsT: "🪜 Steps: ", jq: "🪼 Your path in jellyqda", allSteps: "All functions step by step with screenshots →",
    method: "✍️ Building block for your methods section", methodNote: "A starting point, not a finished text. Replace placeholders in [square brackets] and back them up with sources.",
    lit: "📚 Further reading", litNote: "Please check editions before citing.",
    wsT: "Continue to the research workshop", ws: "From your roadmap you can now prepare consent, a data protection concept and the ethics review. The workshop already takes over your interview type and analysis method; you can change them there.", wsBtn: "Go to the research workshop",
    printTitle: "Research roadmap", printMade: "Created with the jellyqda Assistant on ", printUrl: "thedivingshellyfish.github.io/jellyqda-assistant/"
  },
  home: {
    progress: "done", heroDone: "Your roadmap is ready 🎉", heroNew: "Where are you right now?",
    heroText: "The compass guides you from your research question via the interview type to a fitting analysis method – and shows what that means in jellyqda.",
    kpi: ["Basics", "jellyqda steps", "Checklists"], start: " Start the compass", cont: " Continue the compass", seePlan: " View roadmap",
    startWith: "Where would you like to start?",
    tiles: [["Research compass", "Interview type, openness, logic, method – with a fit check and a roadmap as A4 PDF."], ["Basics", "Inductive & deductive, Mayring, Kuckartz, cases, queries, graphics, intercoder, team work, quality criteria – to try out, with mini quizzes."], ["jellyqda step by step", "From installation to the A4 report – with screenshots and R code."], ["Checklists", "Before data collection, transcription, analysis, methods section."], ["Research workshop", "Ask once, use three times: drafts for consent, a data protection concept and the ethics review."]],
    faq: "Popular questions",
    faqs: [["#/basics/intercoder", "🤝", "Intercoder agreement – do I need it?", "with a kappa calculator to try out"], ["#/basics/logik", "🔁", "Inductive or deductive – what suits me?", "with an interactive diagram"], ["#/basics/interviews", "🎙️", "Open, semi-open, guide-based – what’s the difference?", "interview types at a glance"], ["#/basics/verfahren", "🧭", "Mayring, Kuckartz or Meuser & Nagel?", "map of methods"], ["#/basics/mayring", "🪜", "How does paraphrase → generalisation → reduction work?", "click through"], ["#/more/glossar", "🔤", "What does … actually mean?", " terms in the glossary"]]
  },
  foot: 'jellyqda is free (MIT) and runs fully offline · <a href="https://github.com/thedivingshellyfish/jellyqda/blob/main/docs/wiki/Home.md">Wiki</a> · <a href="#/more/set">Privacy</a>',
  basics: { title: "Basics", read: (a, b) => a + " of " + b + " read", quiz: "Quiz", quizT: "🎯 Quick check", right: "Correct! ", wrong: "Not quite. ", mark: " Mark as read", isRead: " Read", good: "Well done ✓", crumb: "Basics" },
  tour: { title: "jellyqda step by step", done: (a, b) => a + " of " + b + " done", step: "Step", asR: "The same as R code:", tip: "Tip", isDone: " Done", doneNext: " Done & next",
    more: 'In full detail: <a href="https://github.com/thedivingshellyfish/jellyqda/blob/main/docs/wiki/Home.md">Wiki</a> · <a href="https://thedivingshellyfish.github.io/jellyqda/dev/reference/">R reference</a>',
    tags: { start: ["n", "Basics"], beide: ["mix", "inductive & deductive"], de: ["de", "rather deductive"], in: ["in", "rather inductive"] } },
  more: { title: "More", sub: "Checklists, glossary, literature, privacy & settings", tabs: [["check", "Checklists"], ["glossar", "Glossary"], ["lit", "Literature"], ["set", "Data & settings"]],
    search: "Search a term …", noHit: "No match.", litHint: "A selection to get started. Please check editions before citing.",
    theme: "Appearance", themeSub: "Light, dark or like your system", themes: [["auto", "Auto"], ["light", "Light"], ["dark", "Dark"]],
    wipe: "Delete stored data", wipeSub: "Remove compass choices, quiz answers, checklists and completed steps from this browser", wipeBtn: " Delete",
    wipeQ: "Really delete all data this page has stored in your browser?", wiped: "Deleted",
    privT: "🔒 Where your data is kept",
    priv: "<p>This page <b>sets no cookies</b> and has <b>no tracking</b>. So that your progress is still there next time, it is kept in your <b>browser’s local storage</b> (<code>localStorage</code>) – technically similar to a cookie, but it is never sent to a server.</p><p>Only this is stored: your compass choices, quiz answers, ticked checklists and steps, your answers in the research workshop, and the appearance (light/dark). No research data – and please don’t enter participants’ names in the workshop.</p><p>The data stays on this device and in this browser. In a private window it is discarded when you close it. You can delete it at any time below or in your browser settings (“Clear site data”).</p><p><b>Hosting:</b> this page is served by <a href=\"https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages#data-collection\">GitHub Pages</a> (GitHub, Inc., USA). When you open it, GitHub logs your IP address for security purposes – we have no influence on this and no access to it (<a href=\"https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement\">GitHub’s privacy statement</a>). The page itself loads nothing from other servers. Questions: jellyqda {@} systemli.org</p>",
    noStore: "Your browser currently doesn’t allow local storage (e.g. private window). The page still works, but forgets your progress when you close it."
  },
  notice: { t: "No cookies, no tracking.", d: "Your progress is only stored locally in your browser.", ok: "Got it", more: "Learn more" },
  use: { when: "When is it worth it?", gain: "What does it give you?", next: "What follows?" }, toTour: "In jellyqda",
  check: { tot: "Checklists" }
};
