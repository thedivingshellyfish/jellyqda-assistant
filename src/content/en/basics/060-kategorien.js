/* jellyqda Assistant :: content/en/basics/060-kategorien.js
   Basics module 'Codes, categories & coding guideline'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "kategorien", icon: "🌳", color: "#fb923c", title: "Codes, categories & coding guideline", blurb: "What a good category system looks like – and why anchor examples are gold.",
    body: () => `
<div class="md"><p>A <b>code</b> is a label for a passage. Codes together form a <b>category system</b> – in jellyqda a code tree with codes and subcodes, each family in its own colour, connected by a “thread”.</p></div>
${vis("baum")}
<div class="md"><p><b>Coding guideline</b> – the three columns that make every category transparent:</p></div>
<div class="tblwrap"><table class="tbl"><tr><th>Category</th><th>Definition</th><th>Anchor example</th><th>Coding rule</th></tr>
<tr><td><b>Team climate › Support</b></td><td>Statements about concrete help from colleagues</td><td>“In our team everyone helps everyone.” (R3, para. 12)</td><td>Only help actually experienced, not wishes. Wishes → “Need for support”</td></tr></table></div>
<div class="md mt"><p><b>Good categories are …</b></p><ul>
<li><b>distinct</b> – a passage clearly fits one category or the other (if not: sharpen the coding rule),</li>
<li><b>on one level</b> – subcodes of a family are of the same kind (not “Conflicts” next to “Interview 3”),</li>
<li><b>manageable</b> – a few well-defined main categories rather than 200 loose codes,</li>
<li><b>documented</b> – definition and changes are kept in code memos.</li></ul></div>
${box("tip", "💡", "Define units of analysis", "What is the smallest unit you code (word, sentence, unit of meaning)? How much context may you draw on? Decide briefly and state it in your methods section. Segments help in jellyqda: “whole segment” codes one speaker turn at once.")}
${box("jq", "🪼", "In jellyqda", "The book icon at a code opens the coding guideline. Click a coded passage → “As anchor example for …”. Definition and rule appear as a hint above the code while you code.")}`,
    quiz: [
      { q: "Two coders assign the same passage to different categories. What helps most?", o: ["Create more codes", "Sharpen the coding rule and anchor examples", "Ignore the passage", "Only count frequencies"], a: 1, ex: "Coding rules settle borderline cases, anchor examples show the prototype." }
    ] }
);
