/* jellyqda Assistant :: content/en/12-diagram-texts-team.js
   Texts of the diagrams on jellyqda 0.10 (drawing: js/08-diagrams-team.js):
     faelle  three situations (modes): documents (docs) with a case (c) or
             with turns (turns: [label, case, text]), the cases, a small code
             matrix (matrix: one row per code, one column per case), caption
             (cap) and how it works in jellyqda (how); colors: colour per case
     team    four steps: t title, cols [heading, [[text, class, badge]]],
             d explanation; classes: new, old (already there), conf (conflict)
     pseudo  example key list (key), example transcript (text) and labels
   The German version has the same structure and the same numbers. */

Object.assign(VISTX, {
  faelle: {
    caseL: "Case", matrixT: "What the code matrix then compares", howT: "How it works in jellyqda",
    codes: ["Workload", "Leadership", "Team"],
    colors: { A: "#E69F00", B: "#56B4E9", C: "#009E73", P1: "#E69F00", P2: "#56B4E9", B1: "#E69F00", B2: "#56B4E9", B3: "#009E73" },
    modes: {
      doc: { label: "Case = document",
        docs: [{ name: "Interview_A.docx", c: "A" }, { name: "Interview_B.docx", c: "B" }, { name: "Interview_C.docx", c: "C" }],
        cases: ["A", "B", "C"], matrix: [[3, 1, 2], [2, 0, 1], [1, 2, 0]],
        cap: "The usual situation: each interview is one person. You don’t need cases of your own for that – document variables such as role or age are enough.",
        how: "Nothing extra to do: set variables on the documents and choose the case comparison by that variable under “Columns” in the code matrix." },
      multi: { label: "Several documents per case",
        docs: [{ name: "P1_wave1.docx", c: "P1" }, { name: "P1_wave2.docx", c: "P1" }, { name: "P2_wave1.docx", c: "P2" }, { name: "P2_fieldnotes.md", c: "P2" }],
        cases: ["P1", "P2"], matrix: [[4, 2], [2, 3], [1, 1]],
        cap: "A longitudinal study or interview plus field notes: one person (or team) is spread over several files. The case bundles them – counting is per person, not per file.",
        how: "Give the documents a variable such as person = P1 and click “One case per value” under “Cases …” – or assign the documents by hand. In R: <code>qda_cases_from_variable(\"person\")</code>." },
      group: { label: "Several cases in one document",
        docs: [{ name: "group_discussion.txt", turns: [["I", "", "How do you plan your shifts?"], ["B1", "B1", "We plan them together."],
          ["B2", "B2", "Mostly the manager does it."], ["B3", "B3", "Not at all, where I work."], ["B1", "B1", "But we can always swap."]] }],
        cases: ["B1", "B2", "B3"], matrix: [[2, 1, 0], [1, 2, 1], [1, 0, 0]],
        cap: "A group interview or focus group: each person is a case of their own – their turns are passages in the same document. Whoever interviews belongs to no case.",
        how: "Segment the document by speaker turns and click “One case per speaker” under “Cases …”. In R: <code>qda_cases_from_speakers(\"group_discussion.txt\")</code>." }
    }
  },

  team: {
    steps: [
      { t: "Set up", cols: [["Your project", [["📄 3 interviews (A, B, C)"], ["🏷️ Codes: Team, Workload"], ["📖 Coding guideline"]]]],
        d: "One person sets up the project: documents, code system, coding guideline. The clearer the guideline, the fewer conflicts later." },
      { t: "Hand out copies", cols: [["Your project", [["📄 3 interviews (A, B, C)"], ["🏷️ Codes: Team, Workload"], ["📖 Coding guideline"]]],
          ["Copy for Ben", [["📄 3 interviews (A, B, C)"], ["🏷️ Codes: Team, Workload"], ["📖 Coding guideline"]]]],
        d: "Give Ben a copy – simply the file, or a blind copy without your codings (Analysis → Intercoder). You split the interviews: you take A, Ben B and C." },
      { t: "Code", cols: [["Your project", [["✏️ A · seg. 2: Team"], ["✏️ A · seg. 5: Workload"], ["🔖 A: role = nurse"]]],
          ["Ben’s copy", [["✏️ A · seg. 2: Team"], ["✏️ B · seg. 3: Workload"], ["🏷️ new code: Workload › Shift work"], ["✏️ C · seg. 7: Shift work"], ["🔖 A: role = doctor"], ["📝 Memo “B seems exhausted”"]]]],
        d: "Everyone codes in their own file – no server, offline too. Along the way Ben created a subcode, coded one passage in A exactly like you did and entered a different role for A." },
      { t: "Merge", cols: [["Ben’s copy", [["✏️ A · seg. 2: Team"], ["✏️ B · seg. 3: Workload"], ["🏷️ Workload › Shift work"], ["✏️ C · seg. 7: Shift work"], ["🔖 A: role = doctor"], ["📝 Memo “B seems exhausted”"]]],
          ["Your project afterwards", [["✏️ A · seg. 2: Team", "old", "already there"], ["✏️ B · seg. 3: Workload", "new", "new"], ["🏷️ Workload › Shift work", "new", "new"],
            ["✏️ C · seg. 7: Shift work", "new", "new"], ["🔖 A: role stays “nurse”", "conf", "conflict"], ["📝 Memo “B seems exhausted”", "new", "new"]]]],
        d: "Export → “Merge projects …”: the preview shows what is new, what is already there and where there are conflicts. In a conflict your project keeps its value – have a quick chat about it. jellyqda writes a backup first." }
    ]
  },

  pseudo: {
    keyL: "Key list – one line per name, original = replacement. Try it and change something:",
    key: "Anna Schmidt = [Person A]\nAnna = [Person A]\nHamburg = [City 1]\nNorth Hospital = [Employer 1]\nBen = [Person B]",
    text: ["I: Anna, how did you come to Hamburg?", "R: I’m Anna Schmidt and I’ve worked at North Hospital since 2019.",
      "R: My colleague Ben showed me the ropes back then.", "I: And how was the start?", "R: Hard. Without Ben I wouldn’t have made it in Hamburg."],
    wholeL: "whole words only", caseL: "ignore upper/lower case", outL: "This is how the transcript arrives in jellyqda",
    ok: "Every name on the list was found. This is exactly what jellyqda does when importing – before the text is frozen, and in the document name too.",
    zero: "A name with 0 hits is perhaps spelled differently – or already part of a longer name (longer names are replaced first)."
  }
});
