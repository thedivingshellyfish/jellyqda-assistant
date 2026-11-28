/* jellyqda Assistant :: content/en/10-example.js
   The shared example of the diagrams on word frequencies, queries and
   graphics (js/05-diagrams-analysis.js): two short, made-up interviews with
   five segments (speaker turns) each and four codes.
     codes  [key, name, colour]  (colours: colour-blind friendly, as in jellyqda)
     roles  values of the document variable "role" (for the group filter)
     docs   name (long), short (label in lists), role, segs: [text, [code keys]]
   The German version (content/de/10-example.js) has the same structure and the
   same distribution of codes, so the numbers are the same in both languages. */

VISTX.toy = {
  codes: [["bel", "Workload", "#E69F00"], ["fue", "Leadership", "#56B4E9"], ["fam", "Family", "#009E73"], ["team", "Team", "#CC79A7"]],
  roles: ["nurse", "doctor"],
  docs: [
    { name: "Interview A (nurse)", short: "A", role: "nurse", segs: [
      ["After three night shifts in a row I am just tired.", ["bel"]],
      ["The manager plans the shifts without talking to us.", ["fue", "bel"]],
      ["My family hardly sees me during the week.", ["fam", "bel"]],
      ["Luckily the team catches a lot.", ["team"]],
      ["When the manager says thank you, it helps the whole team.", ["fue", "team"]]] },
    { name: "Interview B (doctor)", short: "B", role: "doctor", segs: [
      ["The rota is actually fine.", []],
      ["What stresses me is all the paperwork.", ["bel"]],
      ["I can talk openly with my manager about anything.", ["fue"]],
      ["After long shifts I am too tired for my family.", ["fam", "bel"]],
      ["In the team we share the hard cases.", ["team", "bel"]]] }
  ]
};
