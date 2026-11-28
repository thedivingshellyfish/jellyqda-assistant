/* jellyqda Assistant :: content/en/basics/020-logik.js
   Basics module 'Inductive, deductive, abductive'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "logik", icon: "🔁", color: "#a78bfa", title: "Inductive, deductive, abductive", blurb: "Where do the categories come from? The key decision – with an interactive diagram.",
    body: () => `
<div class="md"><p>The central question of every analysis: <b>Where do your categories come from?</b></p></div>
${vis("logik")}
<div class="tblwrap"><table class="tbl"><tr><th>Logic</th><th>Categories come from …</th><th>typical methods</th></tr>
<tr><td><span class="tag de">deductive</span></td><td>theory, literature, interview guide</td><td>Mayring structuring, Gläser & Laudel, Kuckartz evaluative</td></tr>
<tr><td><span class="tag in">inductive</span></td><td>the material itself</td><td>Mayring summarising, Meuser & Nagel, grounded theory</td></tr>
<tr><td><span class="tag mix">deductive-inductive</span></td><td>both: main categories in advance, subcategories from the material</td><td>Kuckartz content-structuring, Flick, thematic analysis</td></tr>
<tr><td><span class="tag ab">abductive</span></td><td>surprising findings that need a new explanation</td><td>grounded theory, narrative analysis, documentary method</td></tr></table></div>
${box("tip", "💡", "Purely inductive doesn’t exist", "Nobody reads a transcript without prior knowledge. What matters is making it explicit – e.g. in a project memo “My prior knowledge” in jellyqda, before you start coding.")}
${box("jq", "🪼", "In jellyqda", "Deductive: set up codes in advance + coding guideline. Inductive: mark text → <b>In vivo</b>, organise later by moving and merging codes. Everything can be undone (Ctrl+Z) and is in the audit trail.")}`,
    quiz: [
      { q: "You create codes from the topic blocks of your guide and add subcodes while reading. That is …", o: ["purely deductive", "purely inductive", "deductive-inductive", "abductive"], a: 2, ex: "Main categories in advance, subcategories from the material: the classic mixed approach." },
      { q: "Which jellyqda function is typically inductive?", o: ["Filling in the coding guideline in advance", "In-vivo code", "Code all search hits", "Case comparison"], a: 1, ex: "In vivo turns the interviewees’ own words into the code." }
    ] }
);
