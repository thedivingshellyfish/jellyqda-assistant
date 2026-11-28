/* jellyqda Assistant :: content/en/basics/080-kuckartz.js
   Basics module 'Kuckartz: 7 phases'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "kuckartz", icon: "⭕", color: "#22d3ee", title: "Kuckartz: 7 phases", blurb: "Content-structuring QCA – around the research question.",
    body: () => `
<div class="md"><p>Content-structuring QCA after Kuckartz & Rädiker is the standard in many theses. The phases circle around the research question – you don’t go round in a rigid loop, you keep coming back to it. Tap a phase.</p></div>
${vis("kreis")}
${box("jq", "🪼", "Case-based summaries", "Kuckartz recommends thematic case summaries per category and case. That is exactly what the <b>summary grid</b> (code × document) in jellyqda is for.")}
${box("jq", "🪼", "Complex analyses", "Phase 6 asks for relations between categories and comparisons of groups. In jellyqda: the <b>query</b> (codes with AND / OR / NOT, by variables) and the <b>graphics</b> (co-occurrence, code network, document portraits).")}`,
    quiz: [
      { q: "Where do subcategories typically emerge in Kuckartz’s approach?", o: ["In advance from theory", "Inductively from the material after the first coding cycle", "From word frequencies", "Only when writing up"], a: 1, ex: "Phase 4: subcategories are built inductively from the already roughly coded material." }
    ] }
);
