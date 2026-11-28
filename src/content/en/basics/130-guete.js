/* jellyqda Assistant :: content/en/basics/130-guete.js
   Basics module "Quality criteria & reflexivity". Fields: see basics/00-list.js.
   Diagram: vis("guete") – Steinke's seven core criteria to tap. */

MOD.push(
  { id: "guete", icon: "✅", color: "#4ade80", title: "Quality criteria & reflexivity", blurb: "How to recognise good qualitative research – and how you show it in your work.",
    body: () => `
<div class="md"><p>Qualitative research isn’t checked with significance tests but with its own <b>quality criteria</b>. Most often cited are the seven core criteria after <b>Steinke</b>. At heart they all ask the same thing: <i>can someone else follow and trust what you found out?</i></p>
<p>Tap a criterion – you’ll see what it means, how you show it in your work and what jellyqda brings for it.</p></div>
${vis("guete")}
${usePanel({
  when: ["Already when planning – several criteria are decided before the first interview (indication, sampling)", "During the analysis – memos and the audit trail grow along the way", "When writing the methods section and the discussion"],
  gain: ["An outline for your methods section", "Answers to the typical questions in assessments and the defence", "More confidence in your own results"],
  next: ["Start a project memo “My prior knowledge” early – it is the basis for reflected subjectivity", "Put codebook, coding guideline and audit trail in the appendix", "Say in the discussion for whom your results hold – and for whom not"]
})}
${box("tip", "💡", "Two are better than one", "Whether as an intercoder check with kappa or as consensual coding with a conversation: a second perspective is the quickest way to more comprehensibility. The module “Intercoder agreement” shows how.")}
${box("jq", "🪼", "Documentation for free", "Every action is in the audit trail with a timestamp (<code>qda_export(\"audit\")</code>). Codebook, coding guideline, memos and intercoder results go into the report – ideal for the appendix and the methods section.<br>" + tourLink("report"))}`,
    quiz: [
      { q: "Which criterion checks whether research question, method and analysis fit together?", o: ["Relevance", "Indication", "Limitation", "Coherence"], a: 1, ex: "Indication of the research process: is the approach appropriate to the subject? Exactly what the compass checks." },
      { q: "Two groups in your interviews clearly contradict each other. What is right in terms of coherence?", o: ["Leave out the smaller group", "Show the contradiction and interpret it – it is often the most interesting finding", "Take an average", "Do more interviews until the contradiction disappears"], a: 1, ex: "Coherence doesn’t mean harmony: contradictions are disclosed and explained, not smoothed over." }
    ] }
);
