/* jellyqda Assistant :: content/en/11-diagram-texts-analysis.js
   Texts of the newer diagrams (drawing: js/05-diagrams-analysis.js):
     prozess   research process: P = phases { t title, s short text, what, tip, jq },
               loop = first and last phase of the loop in the circular mode
     woerter   word frequencies + keyword in context; stop = filler words
     abfrage   query with AND / OR / NOT; say() builds the sentence for the query
     grafiken  heatmap, network, portraits; read = "how to read this" per tab
     kappa     intercoder calculator; rate = levels after Landis & Koch (1977)
     guete     quality criteria after Steinke: C = { em, t, what, how, jq }
   Functions (e.g. hits, say) get numbers or names and return text. */

Object.assign(VISTX, {
  prozess: {
    modes: ["Planned as a line", "Circular (e.g. grounded theory)"], tipL: "Tip", loop: [1, 8],
    loopTxt: "In grounded theory – and often elsewhere too – you go through these steps several times: collect, analyse, then choose new cases on purpose (theoretical sampling), until new interviews bring nothing new (saturation).",
    P: [
      { t: "Question & prior knowledge", s: "What do you want to know – and what do you know already?",
        what: "Phrase your research question so precisely that at the end you can tell whether you have answered it. Write down what you already suspect – not to confirm it, but to keep an eye on it.",
        tip: "How-questions suit qualitative research well: “How do … experience …?”, “How do … deal with …?”", jq: "Project memo “My prior knowledge”" },
      { t: "Sampling & access", s: "Whom do you ask, how many, why?",
        what: "Think about which people give you different angles on your question. In qualitative research it is not the number that counts but the variety of cases.",
        tip: "Plan time for access – requests, replies and appointments often take longer than the interviews themselves.", jq: "Document variables (e.g. role) for comparing cases later" },
      { t: "Guide & pilot", s: "Collect questions, sort them, try them out",
        what: "Collect every question that comes to mind, check and sort them (SPSS principle after Helfferich). Then try the guide in a pilot interview.",
        tip: "Listen to the pilot: where do you talk too much, where do you only get short answers?", jq: "" },
      { t: "Data collection", s: "Conduct interviews, write a postscript",
        what: "Conduct the interviews, record them and write a postscript right afterwards: atmosphere, anything striking, everything that is not on the recording.",
        tip: "Start analysing after the first interviews – you will notice early whether your guide works.", jq: "Postscript as a document memo" },
      { t: "Transcription", s: "Speech becomes text",
        what: "Fix transcription rules, transcribe the recordings and pseudonymise names, places and organisations.",
        tip: "Expect several times the length of the interview. Speech recognition on your own computer can help, but it doesn’t replace proofreading against the audio.", jq: "Timestamps and speaker labels → one segment per speaker turn" },
      { t: "Import & segments", s: "The transcripts go into jellyqda",
        what: "Import the transcripts. jellyqda freezes the text so that markings never drift, and splits it into segments – by paragraphs or speaker turns.",
        tip: "Pseudonymise before importing – afterwards the text is deliberately unchangeable.", jq: "Import, variables, segments" },
      { t: "Coding & categories", s: "Passages get codes",
        what: "Assign codes to passages – deductively from theory or the guide, inductively from the material, or both. Record in a coding guideline what each category means.",
        tip: "Do a trial run with 10–50 % of the material, then revise the categories.", jq: "Code tree, coding guideline, intercoder" },
      { t: "Interpreting", s: "What does it mean for your question?",
        what: "Summarise, paraphrase, write memos: what does a passage say about your question? This is where the actual insight emerges.",
        tip: "Write a memo as soon as something strikes you – later the idea is gone.", jq: "Memos, Mayring table, summary grid" },
      { t: "Cross-case analysis", s: "Patterns across all cases",
        what: "Compare cases and groups, look for patterns and relations between categories. Numbers and graphics show you where to read more closely.",
        tip: "Go back from every pattern to the passages – a finding needs evidence.", jq: "Code matrix, query, graphics, word frequencies" },
      { t: "Report & methods section", s: "Show results, disclose the procedure",
        what: "Present your results with quotes and describe step by step how you proceeded – so others can follow your analysis.",
        tip: "Codebook, coding guideline and audit trail belong in the appendix – that ticks several quality criteria at once.", jq: "Report, codebook, audit trail, REFI-QDA" }
    ]
  },

  woerter: {
    stopLbl: "Hide filler words", top: "Most frequent words in the example", kwic: "Keyword in context", pick: "Tap a word to see all its passages.",
    capOn: "Without filler words, the words that say something about the content remain.",
    capOff: "With filler words, “the”, “i” and “am” come first – that says little about the content.",
    kwicCap: "Every occurrence with its surroundings. Watch out for word forms: “talk” and “talking” count separately, and “rota” means much the same as “shifts”.",
    stop: ["the", "a", "an", "i", "am", "is", "in", "of", "to", "my", "me", "we", "us", "it", "at", "for", "with", "without", "after", "about", "when", "what", "all", "too", "just",
      "can", "says", "during", "sees", "hardly", "lot", "actually", "row", "three", "whole", "anything", "that", "and", "on", "are", "you"]
  },

  abfrage: {
    short: ["any", "AND", "OR", "NOT"],
    how: "Tap a code several times: any → <b>AND</b> (must occur) → <b>OR</b> (at least one of these) → <b>NOT</b> (must not occur).",
    unit: ["in the same segment", "in the same interview"], allRoles: "all roles",
    empty: "Choose at least one code with AND or OR.",
    say: (all, any, none, unit, role) => "Passages " + (unit === "doc" ? "(whole interviews) " : "") + "with " +
      [all.length ? all.join(" AND ") : "", any.length ? (all.length ? "and at least one of " : "at least one of ") + any.join(" / ") : ""].filter(Boolean).join(" ") +
      (none.length ? ", but WITHOUT " + none.join(" / ") : "") + (role ? " – only " + role + "s" : "") + ".",
    hits: (n, of, unit) => n + " of " + of + (unit === "doc" ? " interviews" : " segments") + " match"
  },

  grafiken: {
    tabs: ["Heatmap", "Network", "Portraits"],
    heatCap: "Each cell counts the segments in which both codes occur. The darker, the more often. Tap a cell.",
    cellTwo: (a, b, n) => a + " + " + b + ": " + n + (n === 1 ? " segment" : " segments"),
    cellOne: (a, n) => a + " occurs in " + n + (n === 1 ? " segment" : " segments"),
    netCap: "Dots = codes (bigger = more frequent), lines = codes that occur in the same segment (thicker = more often).",
    min: (m) => m === 1 ? "all lines" : "only from " + m + " times",
    portCap: "Each interview as a strip, one field per segment in the colours of its codes – from start to end.",
    readT: "How to read this",
    read: {
      heat: "Workload and Family share a segment twice: in A the family hardly sees the person, in B the person is too tired for the family after a shift. Only the passages show this meaning – the number tells you where to read, not what it means.",
      net: "Workload sits in the middle of many connections. That is a pointer for your interpretation (“workload as a cross-cutting theme?”) which you check against the passages – not a result in itself.",
      port: "In A, workload runs through the first half and team topics only come at the end. B is more mixed. Portraits help you find typical and atypical cases and see how a conversation unfolds."
    }
  },

  kappa: {
    rows: ["Person A", "Person B"], dec: ".",
    presets: [["good", "Good agreement"], ["chance", "Like guessing"], ["rare", "Rare code"]],
    how: "Both coded the same 12 segments with the code “Support in the team” (✓) or not. Tap fields and watch the values change. Red outline = disagreement.",
    m: { p: "Percent agreement", k: "Cohen’s kappa", bp: "Brennan & Prediger", a: "Krippendorff’s alpha" },
    rating: "Kappa rated after Landis & Koch:",
    legend: "Bar colours, on the value as shown: kappa and Brennan & Prediger after Landis & Koch (1977) – green from 0.61 (substantial), yellow from 0.41 (moderate); alpha after Krippendorff (2004a, p. 241) – green from 0.80, yellow from 0.67 (.667, tentative conclusions). Percent agreement stays neutral: it ignores chance and has no limit of its own. The same limits as in jellyqda.",
    rate: ["poor", "slight", "fair", "moderate", "substantial", "almost perfect"],
    diffs: (d) => d + (d === 1 ? " disagreement" : " disagreements"),
    nextT: "What follows?",
    next: {
      hi: "You both understand the category the same way. You can go on with the main run – and report the value in your methods section.",
      mid: "Usable, but not yet solid. Go through the disagreements together: where is the coding rule unclear? Add an anchor example for the borderline cases.",
      lo: "You understand the category differently. Revise definition and coding rule, discuss examples and do a new trial run before you code on.",
      rare: "Almost always the same – and still a low kappa? With rare codes, kappa expects a lot of agreement by chance alone. Look at percent agreement and Brennan & Prediger, report all values and discuss the few disagreements.",
      none: "Kappa can’t be computed when both never (or always) code – then there is nothing to compare."
    }
  },

  guete: {
    howL: "How you show it",
    C: [
      { em: "🔍", t: "Intersubjective comprehensibility", what: "Others should be able to understand how you got from the interviews to your results.",
        how: "Describe your procedure step by step, disclose coding guideline and codebook, and interpret key passages in a group.", jq: "Audit trail, codebook, report" },
      { em: "🧩", t: "Indication", what: "Do question, interview type and analysis method fit together?",
        how: "Justify every decision in the methods section – exactly what the compass of this assistant checks.", jq: "Roadmap from the compass" },
      { em: "📌", t: "Empirical grounding", what: "Your claims rest on the material, not on assumptions.",
        how: "Back up every claim with quotes and their location; check patterns from numbers and graphics against the passages.", jq: "Codings, query, report with locations" },
      { em: "📏", t: "Limitation", what: "For whom and under which conditions do your results hold?",
        how: "Name the limits: whom didn’t you interview? What might be different in another field?", jq: "Document variables show who is in the sample" },
      { em: "🧵", t: "Coherence", what: "Your results form a consistent picture – contradictions are not smoothed over.",
        how: "Show contradictions openly and work with them: that is often where something interesting lies.", jq: "Memos, case comparison, portraits" },
      { em: "💡", t: "Relevance", what: "What does your work contribute – to research or practice?",
        how: "Say clearly at the end what is now better understood and who can use it.", jq: "Project memo on your contribution" },
      { em: "🪞", t: "Reflected subjectivity", what: "You are part of the research process – your prior knowledge and your role shape what you see.",
        how: "Record your prior knowledge, note irritations and think about how your role influenced the conversation.", jq: "Project memo “My prior knowledge”, postscripts" }
    ]
  }
});
