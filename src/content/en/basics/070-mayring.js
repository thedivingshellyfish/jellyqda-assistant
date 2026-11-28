/* jellyqda Assistant :: content/en/basics/070-mayring.js
   Basics module 'Summarising after Mayring'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "mayring", icon: "🪜", color: "#c084fc", title: "Summarising after Mayring", blurb: "Paraphrase → generalisation → reduction – click through an example.",
    body: () => `
<div class="md"><p>Summarising content analysis condenses material step by step. Click through the four stages – this is what it later looks like in jellyqda’s <b>Mayring table</b>.</p></div>
${vis("mayring")}
${box("tip", "💡", "Fix the level of abstraction first", "How general should the generalisation be? “Missing mentor” or “need for support”? Set the level before you generalise, and stick to it.")}
${box("warn", "⚠️", "Don’t skip the final check", "At the end, check whether the reduced category system still represents the original material. Clicking a row of the Mayring table jumps to the passage in the document.")}`,
    quiz: [
      { q: "“Would quit without her colleagues” is …", o: ["a paraphrase", "a generalisation", "a category", "an anchor example"], a: 0, ex: "Content briefly in your own words, still close to the individual case – a paraphrase." }
    ] }
);
