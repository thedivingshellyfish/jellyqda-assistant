/* jellyqda Assistant :: content/en/basics/050-verfahren.js
   Basics module 'Map of methods'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "verfahren", icon: "🧭", color: "#fbbf24", title: "Map of methods", blurb: "Mayring, Kuckartz, Meuser & Nagel, grounded theory … where does each one sit?",
    body: () => `
<div class="md"><p>The map orders methods along two axes: <b>where the categories come from</b> (deductive ↔ inductive) and <b>how deeply you interpret</b> (descriptive content analysis ↔ reconstructive). The colour shows how well jellyqda supports the method. Tap a dot.</p></div>
${vis("karte")}
${box("tip", "💡", "A simplification", "The positions are rough – many methods can be applied more deductively or more inductively. What matters is that you justify your approach and document the steps of the chosen method transparently.")}`,
    quiz: [
      { q: "Which method was developed specifically for expert interviews?", o: ["Narrative analysis", "Analysis after Meuser & Nagel", "Documentary method", "Thematic analysis"], a: 1, ex: "Meuser & Nagel: paraphrase → headings → thematic comparison → conceptualisation → generalisation." },
      { q: "Paraphrase → generalisation → reduction belongs to …", o: ["Mayring’s summarising content analysis", "Grounded theory", "Gläser & Laudel", "Kuckartz’s evaluative QCA"], a: 0, ex: "These are the steps of summarising content analysis – in jellyqda the Mayring table." }
    ] }
);
