/* jellyqda Assistant :: content/en/basics/100-beziehungen.js
   Basics module "Finding relations: queries". Fields: see basics/00-list.js.
   Diagram: vis("abfrage") on the example in content/en/10-example.js.
   (The id stays "beziehungen" so that "read" from earlier visits is kept.) */

MOD.push(
  { id: "beziehungen", icon: "🕸️", color: "#60a5fa", title: "Finding relations: queries", blurb: "Where do two topics come up together – and where don’t they? AND, OR, NOT to try out.",
    body: () => `
<div class="md"><p>Once your material is coded, the questions change. No longer “What do people say about workload?”, but: <b>Where is workload connected to leadership?</b> Do nurses talk about it differently from doctors? That is what <b>queries</b> are for: you combine codes like in a search engine.</p>
<ul><li><b>AND</b> – all of these codes must occur</li><li><b>OR</b> – at least one of them</li><li><b>NOT</b> – this code must not occur</li></ul>
<p>Try it on the example of two short interviews. Tap <i>Workload</i> once (AND) and <i>Family</i> three times (NOT), for instance.</p></div>
${vis("abfrage")}
${box("tip", "💡", "What does “together” mean?", "Switch between “in the same segment” and “in the same interview” at the top. The same speaker turn is usually the better choice: close enough for a real connection. In a whole interview, almost everything comes up together at some point. Note your choice in the methods section.")}
${usePanel({
  when: ["When the material is (largely) coded", "For Kuckartz’s “complex analyses”: relations between categories", "To compare groups, e.g. by role, age or site"],
  gain: ["You find every passage for a combination directly – instead of searching for it", "You see differences between groups", "With NOT you discover the exceptions: who talks about workload but never about the team?"],
  next: ["The hit list is a reading list: read the passages before you interpret the combination", "A stable pattern can become a code of its own – in jellyqda you save the hits as a code with one click", "You describe differences between groups with quotes, not only with numbers"]
})}
${box("warn", "⚠️", "Together is not causal", "If workload and leadership often occur together, that says nothing about cause and effect – maybe the interviewer simply asked about both in one question. The query shows you where to read; the interpretation comes from the passages.")}
${box("jq", "🪼", "In jellyqda", "<b>Analysis → Query</b>: three fields (AND, OR, NOT), a filter by document variables, hits with “Show”, save as a code or download as CSV. How often codes occur together at all is shown by the graphics (next module).<br>" + tourLink("query"))}`,
    quiz: [
      { q: "You want all passages on “Team” but without “Workload”, only from nurses. What do you set?", o: ["Team = AND, Workload = AND", "Team = AND, Workload = NOT, role = nurse", "Team = OR, Workload = OR", "Word frequencies for “team”"], a: 1, ex: "AND for what must occur, NOT for what must be missing – and the group filter for the role." },
      { q: "The query “Workload AND Leadership” finds 14 segments. What follows?", o: ["Poor leadership causes workload", "The two topics often come up together – now you read the passages", "14 is significant", "The codes should be merged"], a: 1, ex: "Co-occurrence is a pointer, not a finding. Only the passages show how the topics are connected." }
    ] }
);
