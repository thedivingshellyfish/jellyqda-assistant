/* jellyqda Assistant :: content/en/basics/110-grafiken.js
   Basics module "Graphics: co-occurrence, network, portraits". Fields: see basics/00-list.js.
   Diagram: vis("grafiken") – three tabs on the example in content/en/10-example.js. */

MOD.push(
  { id: "grafiken", icon: "📊", color: "#38bdf8", title: "Graphics: co-occurrence, network, portraits", blurb: "Three pictures of your codings – what they show, when they help and what follows.",
    body: () => `
<div class="md"><p>Graphics make visible what gets lost in tables. jellyqda draws three of them – all from your codings, all with one click back to the passages:</p>
<ul><li><b>Heatmap</b> – which codes occur together how often</li><li><b>Code network</b> – the same numbers as dots and lines: which codes form groups?</li><li><b>Document portraits</b> – every interview as a coloured strip: where does a topic come up?</li></ul>
<p>Look at the three on the example of two short interviews and tap a cell in the heatmap.</p></div>
${vis("grafiken")}
${usePanel({
  when: ["When a large part of the material is coded – before that, the pictures mostly show gaps", "When moving from single-case analysis to cross-case analysis", "To check your category system: two codes that almost always occur together may not be distinct"],
  gain: ["An overview of relations that you don’t see in the text like this", "Heatmap and network: ideas for relations between categories (e.g. for axial coding or a thematic map)", "Portraits: typical and atypical cases, the course of a conversation, comparing groups"],
  next: ["From every striking cell or line back to the passages: what does the connection mean?", "Record a hunch (“workload as a cross-cutting theme”) as a memo and check it with a query", "For your thesis: save graphics as SVG and explain in the text what “together” means"]
})}
${box("warn", "⚠️", "Pictures convince quickly", "A thick line looks like a result. But it only counts how often two codes sit side by side – it says nothing about cause, effect or importance. Only the passages show how the topics are connected.")}
${box("jq", "🪼", "In jellyqda", "<b>Graphics</b> in the toolbar: heatmap, code network and document portraits, with a choice of what “together” means (segment, document, overlapping). Clicks lead to the passages, every graphic can be saved as SVG and appears in the report.<br>" + tourLink("graphics"))}`,
    quiz: [
      { q: "Two codes almost always occur together in the heatmap. What do you check?", o: ["Nothing, that is a clear result", "Whether the two codes are distinct – or actually mean the same", "Whether the colour is right", "Whether the interviews are too long"], a: 1, ex: "Very high co-occurrence can point to a real connection – or to two codes that aren’t cleanly separated. The passages tell you which." },
      { q: "What are document portraits particularly good for?", o: ["Significance tests", "Seeing where in a conversation a topic comes up, and comparing cases", "Correcting transcripts", "Renaming codes"], a: 1, ex: "A portrait shows the course of an interview in the colours of its codes – so typical and atypical cases stand out." }
    ] }
);
