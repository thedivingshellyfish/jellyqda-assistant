/* jellyqda Assistant :: content/en/basics/105-faelle.js
   Basics module "Cases: what are you actually comparing?". Fields: see basics/00-list.js.
   Diagram: vis("faelle") – three situations to switch between
   (texts: content/en/12-diagram-texts-team.js, VISTX.faelle). */

MOD.push(
  { id: "faelle", icon: "🧩", color: "#f97316", title: "Cases: what are you actually comparing?", blurb: "An interview, a person, a team? When a case is more than one document – to switch through.",
    body: () => `
<div class="md"><p>A <b>case</b> is the unit you compare: a person, a team, an organisation, a school. Often that is simply one interview. But not always – and then, without cases, you end up comparing <i>files</i> instead of <i>people</i> by accident. Switch between the three situations:</p></div>
${vis("faelle")}
${usePanel({
  when: ["When a person was interviewed more than once (longitudinal study, several waves)", "When different material belongs to one case (interview, field notes, minutes)", "In group interviews and focus groups, when you want to compare the participants"],
  gain: ["Numbers and comparisons refer to what you care about – people, not files", "Case variables (site, age group …) apply to all documents of a case", "In a group interview you see who brings up which topics"],
  next: ["Decide before coding what a case is in your study – and write it in the methods section", "Compare cases in the code matrix and read the passages behind the numbers", "In a group interview, differences between people are not differences between groups – in the documentary method the group as a whole counts"]
})}
${box("warn", "⚠️", "A case is not a sample", "Cases make comparisons cleaner, not representative. Three people from team North against two from team South are a pointer, not evidence about “the” teams.")}
${box("jq", "🪼", "In jellyqda", "<b>Cases …</b> in the documents panel: create a case, assign documents or marked passages, set case variables – or create many cases at once (per speaker, per value of a variable). Every step can be undone with Ctrl+Z.<br>" + tourLink("cases"))}`,
    quiz: [
      { q: "You interviewed every person twice (before/after). What is your case?", o: ["Each interview", "The person – with both interviews", "Each answer", "The whole project"], a: 1, ex: "The person is the unit of comparison. One case with both documents keeps you from counting the same person twice." },
      { q: "In a focus group, B1, B2 and B3 speak. How do you compare the three?", o: ["Not at all, it is one document", "One case per speaker – their turns are passages in the same document", "Import three copies of the document", "Only with word frequencies"], a: 1, ex: "Cases can be passages. jellyqda creates them for you from the speaker labels." }
    ] }
);
