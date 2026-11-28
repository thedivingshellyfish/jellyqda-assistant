/* jellyqda Assistant :: content/en/08-diagram-texts.js
   Texts of the interactive diagrams in the basics (VISTX.<diagram>).
   The drawing code is in js/04-diagrams.js and js/05-diagrams-analysis.js. */

const VISTX = {
  quali: { head: ["", "qualitative", "quantitative"], rows: [["Aim", "understand, reconstruct", "measure, explain, test"], ["Data", "texts, images, observations", "numbers, standardised answers"], ["Sample", "small, purposively chosen", "large, ideally random"], ["Procedure", "open, circular", "standardised, linear"], ["Generalisation", "to theory / types", "to a population"]] },
  logik: { layers: [["Theory & prior knowledge", "literature, interview guide"], ["Categories", "codes & subcodes"], ["Material", "transcripts, notes"]],
    l: { ableiten: "derive", anwenden: "apply", buendeln: "bundle", verall: "generalise", haupt: ["main", "categories"], sub: ["sub-", "categories"], schaerfen: "sharpen", ab1: "surprise → hypothesis", ab2: "check against material" },
    aria: "Diagram ",
    txt: { de: "<b>Deductive:</b> theory provides the categories, you apply them to the material with a coding guideline.", in: "<b>Inductive:</b> passages become codes, codes become categories, categories become concepts.", mix: "<b>Deductive-inductive:</b> main categories come from theory or the guide (blue), subcategories emerge from the material (violet).", ab: "<b>Abductive:</b> a surprising finding calls for a new explanation, which you check against the material – a cycle." } },
  spek: { axis: ["open", "semi-open", "structured"], cap: "Dot = typical degree of structure, dashed = usual range.", wissen: "Knowledge:", take: " Use in the compass" },
  karte: { aria: "Map of analysis methods", x: ["◀ deductive", "inductive ▶"], y: ["descriptive ▶", "◀ reconstructive"], cap: "Tap a dot to see the method." },
  prozess: { P: [["Research question & prior knowledge", "sharpen the question, disclose prior knowledge", "Project memo"], ["Sampling & access", "who, how many, why?", ""], ["Guide & pilot", "SPSS principle, test interview", ""], ["Data collection", "interview + postscript", "Document memo"],
      ["Transcription", "rules, pseudonymisation, timestamps", ""], ["Import & segments", "freeze text, variables", "Import"], ["Coding & categories", "deductive / inductive", "Code tree, coding guideline"], ["Interpreting", "memos, summaries", "Memos, Mayring, summary grid"],
      ["Cross-case analysis", "comparisons, patterns, types", "Matrix, query, graphics"], ["Report & methods section", "evidence, documentation", "Report, audit trail, REFI-QDA"]],
    loop: "↻ In grounded theory, data collection and analysis alternate (theoretical sampling)." },
  baum: { T: [["#E69F00", "Career path", 12, [["SME", 7], ["Corporation", 4]]], ["#009E73", "Team climate", 18, [["Support", 11], ["Conflicts", 5]]], ["#CC79A7", "Motivation", 9, [["intrinsic", 6], ["extrinsic", 3]]]],
    cap: "This is how the code tree looks in jellyqda: main code fully coloured, subcodes framed on the coloured thread. Σ counts codings including subcodes." },
  mayring: { D: [["“Well, I spent five years in this small firm, you just had to do everything, from bookkeeping to talking to clients.”", "Five years in a small firm, had to take on every task", "Broad range of tasks in an SME", 0],
      ["“What I really missed was someone you could just ask, like a mentor or something.”", "Missed a contact person/mentor", "Lack of support through mentoring", 1],
      ["“In our team everyone helps everyone, that’s really what keeps me here.”", "Mutual help in the team keeps her in the job", "Team as a reason to stay", 2],
      ["“Honestly, without my colleagues I’d have left long ago.”", "Would quit without her colleagues", "Team as a reason to stay", 2]],
    K: [["Variety of tasks in SMEs", "#E69F00"], ["Need for support", "#56B4E9"], ["Team as a reason to stay", "#009E73"]],
    L: ["Original", "Paraphrase", "Generalisation", "Reduction"], th: ["Passage", "Paraphrase", "Generalisation", "Category"],
    cap: ["Four passages from a (fictitious) interview.", "Z1 paraphrase: content briefly in your own words, without embellishment.", "Z2 generalisation: lift to a consistent level of abstraction. The last two passages become identical!", "Z3/Z4 reduction: delete what means the same, bundle what is similar – four passages become three categories. In jellyqda: these are your codes."] },
  kreis: { P: [["Initial work with the text", "Read, highlight important passages, write memos and first case summaries.", "Memos, document memos"], ["Develop main categories", "Usually from research question, theory and guide.", "+ Code, coding guideline"], ["First coding cycle", "Code all material with the main categories.", "Coding bar, Ctrl+1…9"],
      ["Build subcategories inductively", "Compile all passages of a main category and build subcategories from the material.", "Codings of a code, + Subcode, in vivo"], ["Second coding cycle", "Code the material again with the refined system.", "Recode in the coding bar"],
      ["Simple & complex analyses", "Category-based, case-based, relations, case comparisons.", "Matrix, query, graphics"], ["Write up & document", "Present results, make the procedure transparent.", "Report, codebook, audit trail"]],
    center: ["Research", "question(s)"], phase: "Phase ", aria: "Seven phases after Kuckartz" },
  transkript: '<div class="transcript">' +
    '<div><span class="ts">[00:01:12]</span> <span class="sp">I:</span> Could you tell me how you came to <span class="ps">[Company A]</span>?</div>' +
    '<div><span class="ts">[00:01:20]</span> <span class="sp">R3:</span> Yes, well (.) it was pure chance really. <span class="pa">(laughs)</span> I studied in <span class="ps">[City B]</span> and …</div>' +
    '<div><span class="ts">[00:02:47]</span> <span class="sp">I:</span> And how was it in the team at the beginning?</div></div>' +
    '<div class="cap"><span style="color:var(--accent2)">■</span> timestamp &nbsp; <span style="color:var(--accent)">■</span> speaker label – from these jellyqda builds one segment per turn with <code>segments = "speaker"</code>. &nbsp; <span style="color:var(--warn)">■</span> pseudonym in square brackets.</div>'
};
