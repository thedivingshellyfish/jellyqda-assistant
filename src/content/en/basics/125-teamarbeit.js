/* jellyqda Assistant :: content/en/basics/125-teamarbeit.js
   Basics module "Analysing as a team". Fields: see basics/00-list.js.
   Diagram: vis("team") – the workflow in four steps
   (texts: content/en/12-diagram-texts-team.js, VISTX.team). */

MOD.push(
  { id: "teamarbeit", icon: "👯", color: "#14b8a6", title: "Analysing as a team", blurb: "Split up, code independently, merge back – four steps to click through.",
    body: () => `
<div class="md"><p>Analysing in pairs or in a research group means: you split the material, everyone codes on their own, and in the end everything comes together in one project. jellyqda needs no server for that – everyone has their own project file. Click through the four steps:</p></div>
${vis("team")}
${usePanel({
  when: ["With many interviews that one person can’t manage alone", "In research groups and teaching research projects", "When two people should check each other (then with intercoder agreement)"],
  gain: ["You work in parallel, offline too and without a shared account", "Everything ends up in one project: codings, new codes, memos, variables, cases", "Conflicts become visible instead of being silently overwritten"],
  next: ["Agree on the code system and coding guideline first – that saves most conflicts", "Check agreement together on two or three interviews before you split the rest", "After merging: merge duplicate codes (e.g. “Support” and “support”) and talk about the conflicts"]
})}
${box("warn", "⚠️", "Merging is not a Ctrl+Z step", "Because a lot happens at once, it can’t simply be undone. So jellyqda writes a backup right before – you go back by restoring that backup. Look at the preview first.")}
${box("jq", "🪼", "In jellyqda", "<b>Export → Merge projects …</b>: choose a team member’s file, check the preview, merge. Documents are recognised by their text, codes by their path; nothing comes in twice. Copies: <b>Analysis → Intercoder → Download blind copy</b> – or simply copy the file.<br>" + tourLink("team"))}`,
    quiz: [
      { q: "Ben entered the role “doctor” for interview A, you entered “nurse”. What happens when merging?", o: ["Ben’s value overwrites yours", "Your project keeps “nurse”; the difference is shown as a conflict", "Both values are deleted", "Merging stops"], a: 1, ex: "In a conflict the open project keeps its value – the preview shows it so you can talk about it." },
      { q: "You accidentally merge the same copy twice. What happens?", o: ["All codings are doubled", "Nothing new – what is already there is not taken over again", "The project gets damaged", "jellyqda deletes the copy"], a: 1, ex: "jellyqda recognises documents by their text and codings by document, code and passage – nothing is added twice." }
    ] }
);
