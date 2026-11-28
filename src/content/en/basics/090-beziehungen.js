/* jellyqda Assistant :: content/en/basics/090-beziehungen.js
   Basics module 'Relations: queries & graphics'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "beziehungen", icon: "🕸️", color: "#60a5fa", title: "Relations: queries & graphics", blurb: "Which codes occur together – and what that does (not) tell you.",
    body: () => `
<div class="md"><p>Once the material is coded, the questions change: <b>Where do two topics meet?</b> Do nurses talk about workload differently from doctors? How does an interview unfold? jellyqda answers these with a query and three graphics – all built from your codings, all with a click back to the passages.</p></div>
<div class="tblwrap"><table class="tbl"><tr><th>Tool</th><th>Question</th><th>Good for</th></tr>
<tr><td><b>Query</b> (AND / OR / NOT)</td><td>Which passages contain A and B, but not C – only in group X?</td><td>Kuckartz’s complex analyses, comparing subgroups, finding cases for types</td></tr>
<tr><td><b>Co-occurrence heatmap</b></td><td>Which codes appear together how often (same segment, document or overlapping)?</td><td>Overview of relations, checking whether categories are distinct</td></tr>
<tr><td><b>Code network</b></td><td>Which codes form clusters?</td><td>Axial coding (grounded theory), a first thematic map (Braun & Clarke)</td></tr>
<tr><td><b>Document portraits</b></td><td>How is each interview structured by codes?</td><td>Case comparison, course of a conversation, typical vs. atypical cases</td></tr></table></div>
${box("tip", "💡", "Define “together”", "Same speaker turn (segment) is the usual choice: close enough for a real connection. Same document is broad – almost everything co-occurs in a long interview. Note your choice in the methods section.")}
${box("warn", "⚠️", "Co-occurrence is not causality", "If “Workload” and “Leadership” often appear together, that says nothing about cause and effect – maybe the interviewer simply asked about both in one question. Numbers show you where to read; the interpretation comes from the passages.")}
${box("jq", "🪼", "In jellyqda", "<b>Analysis → Query</b> and <b>Graphics</b> in the toolbar. Hits can be saved as a new code (one undo step), every graphic is an SVG and appears in the report.")}`,
    quiz: [
      { q: "“Workload” and “Leadership” co-occur in 14 segments. What can you conclude?", o: ["Poor leadership causes workload", "The two topics often come up together – read those passages", "14 is significant", "The codes should be merged"], a: 1, ex: "Co-occurrence is a pointer, not a finding. Click the cell, read the passages, then interpret." },
      { q: "You want all passages on “Support” but not “Conflicts”, only from nurses. What do you use?", o: ["Word frequencies", "Query with any = Support, none = Conflicts, variable role = nurse", "Code network", "Keyword in context"], a: 1, ex: "That is exactly the combination of OR/NOT and a variable filter in the query." }
    ] }
);
