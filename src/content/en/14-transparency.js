/* jellyqda Assistant :: content/en/14-transparency.js
   Texts for "Transparency in your own work" (roadmap A4); logic in js/08b-transparency.js.
   Based on the "AI, sovereignty and responsibility" page of the jellyqda website (curated by Shelly);
   the two questions are quoted verbatim from there. Sources at the end of each part. */

const ETHIK_URL = "https://thedivingshellyfish.github.io/jellyqda/ethics/";
const ETHIK_SRC = "jellyqda website, page <a href=\"" + ETHIK_URL + "\" target=\"_blank\" rel=\"noopener noreferrer\">“AI, sovereignty and responsibility”</a> (as of December 2026)";

VISTX.transp = {
  title: "Transparency in your own work",
  intro: "If you work with AI yourself – writing, programming or researching – it belongs openly in your work. Positions in the field differ: the journal <i>Qualitative Psychology</i> (APA) advises avoiding AI entirely when writing; the <i>Journal of Open Source Software</i> allows it but requires a disclosure. Four rules of thumb:",
  rules: [
    "<b>Check the local rules first:</b> examination regulations, supervisors, journals. They differ widely.",
    "<b>Cite it as a source</b> when you take over, paraphrase or quote content from an AI chat (APA: company as author, date, title, description, URL).",
    "<b>Disclose rather than cite</b> when AI helped with the work, for example in the methods section or a footnote: what for, with which tool, how it was checked.",
    "<b>No participant data</b> in AI services that store data."
  ],
  rulesSrc: ETHIK_SRC + ", sections “Positions in the field” and “Disclosing AI help in your own work”; linked there: <a href=\"https://apastyle.apa.org/blog/cite-generative-ai-references\" target=\"_blank\" rel=\"noopener noreferrer\">APA Style</a>, <a href=\"https://www.apa.org/pubs/journals/qua/ai-policy\" target=\"_blank\" rel=\"noopener noreferrer\">AI policy of Qualitative Psychology</a>, <a href=\"https://joss.readthedocs.io/en/latest/policies.html\" target=\"_blank\" rel=\"noopener noreferrer\">JOSS policies</a>.",

  gameT: "Game: cite, disclose, or better not?",
  opts: [["cite", "Cite"], ["disc", "Disclose"], ["no", "Better not / check first"]],
  right: "Fits.", wrong: (x) => "Rather: " + x + ".",
  cards: [
    { q: "You take over a phrase from an AI chat for your theory chapter.", a: "cite",
      ex: "Content you take over, paraphrase or quote from an AI chat is cited as a source – in APA with the company as author, date, title, description and URL.",
      src: ETHIK_SRC + "; APA Style (linked there)" },
    { q: "An AI helped you write the R code for your charts. You checked every chart.", a: "disc",
      ex: "If AI helped with the work, you disclose it, for example in the methods section or a footnote: what for, with which tool, how it was checked.",
      src: ETHIK_SRC },
    { q: "You want to upload a transcript to an online AI service and have it summarised.", a: "no",
      ex: "No participant data in AI services that store data. <i>Qualitative Psychology</i>, too, advises against putting confidential data into AI programs that store data.",
      src: ETHIK_SRC + ", sections “Positions in the field” and “Disclosing AI help in your own work”" },
    { q: "An AI names a study that fits your argument perfectly.", a: "no",
      ex: "Check first: read the original and cite the original. Fabricated content and sources are among the concerns <i>Qualitative Psychology</i> names; no source is cited unchecked.",
      src: ETHIK_SRC + ", sections “Positions in the field” and “My position”" },
    { q: "An AI smoothed the wording of your interview questions. You checked every question and decided yourself.", a: "disc",
      ex: "That is help with the work, too: disclose what for, with which tool, how it was checked. Whether it is allowed is up to examination regulations, supervisors or journals.",
      src: ETHIK_SRC }
  ],

  citeT: "Citing software",
  cite: "Software you worked with is a source, too. Every version of jellyqda has a permanent DOI on Zenodo. In APA style, for example (put in the version you worked with):",
  citeRef: "Pröhl, S. (2026). jellyqda (Version 0.11.0) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.24657122",
  citeR: 'citation("jellyqda")           # how to cite jellyqda\npackageVersion("jellyqda")     # which version you work with\ncitation()                     # how to cite R itself',
  citeMore: "On GitHub, the “Cite this repository” button shows the same details as <code>citation(\"jellyqda\")</code>.",
  citeSrc: ETHIK_SRC + ", section “Citing jellyqda”; CITATION.cff in the jellyqda repository; R help <code>?citation</code>.",

  reflT: "Food for thought: two questions",
  reflIntro: "These two questions are up for discussion on the jellyqda ethics page. There is no finished answer – take them as a prompt for your own project.",
  discuss: "Join the discussion",
  questions: [
    { t: "Question 1 · Sovereignty", nr: "#36", url: "https://github.com/thedivingshellyfish/jellyqda/discussions/36",
      ctx: "With AI, a specialist can build a tool based on the logic of their own profession, and each person can build one based on their own life context. However, this development (often) relies on AI services provided by large vendors. Initiatives such as Codeberg, in turn, largely exclude AI-programmed projects.",
      q: "What kind of sovereignty matters for research: sovereignty over data, infrastructure, or the design of one's own tools?",
      hint: "Food for thought: the three levels of digital sovereignty on the ethics page (data, infrastructure, design)." },
    { t: "Question 2 · Responsibility and trust", nr: "#38", url: "https://github.com/thedivingshellyfish/jellyqda/discussions/38",
      ctx: "A person, like me, is using AI to build a tool for sensitive interview data. Interviews often contain very personal things, and whoever processes them is responsible to the people who gave them. With commercial QDA software, we usually trust code that nobody outside can inspect. With jellyqda the code is open and tested, and it is disclosed that parts of it were written with AI.",
      q: "What conditions must be met for you before sensitive data may be processed by a program co-written with AI? Are disclosure, testing and open source code enough?",
      hint: "" }
  ],
  reflNote: "To join the discussion you need a free GitHub account; without one: jellyqda {@} systemli.org. More on AI, sovereignty and responsibility on the " + "<a href=\"" + ETHIK_URL + "\" target=\"_blank\" rel=\"noopener noreferrer\">ethics page</a>.",
  reflSrc: ETHIK_SRC + ", section “Up for discussion” (questions quoted verbatim)."
};
