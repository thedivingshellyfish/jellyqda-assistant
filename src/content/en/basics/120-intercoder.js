/* jellyqda Assistant :: content/en/basics/120-intercoder.js
   Basics module "Intercoder agreement". Fields: see basics/00-list.js.
   Diagram: vis("kappa") – a small calculator for two people and twelve segments. */

MOD.push(
  { id: "intercoder", icon: "🤝", color: "#22c55e", title: "Intercoder agreement", blurb: "Do two people code the same way? Kappa & co. to try out – and what you do with the result.",
    body: () => `
<div class="md"><p>If your categories are well described, a second person should code the same passages in a similar way. <b>Intercoder agreement</b> measures exactly that: two people code the same material independently, then the codings are compared.</p>
<p>The path below takes you through an intercoder check in six steps, each with a small game. What you choose in one step carries over into the next. The sources are listed under each step.</p></div>
${vis("rel")}
<div class="tblwrap"><table class="tbl"><tr><th>Measure</th><th>What it does</th><th>Rough guide</th></tr>
<tr><td><b>Percent agreement</b></td><td>share of segments both coded the same way</td><td>easy to understand, but ignores chance</td></tr>
<tr><td><b>Cohen’s kappa</b></td><td>agreement, corrected for what would match by chance anyway</td><td>from .61 “substantial”, from .81 “almost perfect” (Landis & Koch)</td></tr>
<tr><td><b>Brennan & Prediger</b></td><td>like kappa, but with uniform chance – robust with rare codes</td><td>same scale as kappa. But note: with two categories (code assigned: yes/no) it is just rescaled percent agreement (2 × percent − 1), so it often flatters</td></tr>
<tr><td><b>Krippendorff’s alpha</b></td><td>chance-corrected, also for more people and missing values</td><td>≥ .800 reliable, ≥ .667 tentative (Krippendorff 2004b). These limits apply to alpha only, not to kappa</td></tr></table></div>
${usePanel({
  when: ["With a deductive approach and a coding guideline – above all after the trial run", "When your supervisor or a journal asks for a value", "When several people split the material and should code the same way"],
  gain: ["You find out whether your categories are understandable for others – not just for you", "The disagreements show you exactly where definition or coding rule are unclear", "A reported value strengthens the comprehensibility of your work"],
  next: ["Above the minimum you set beforehand: go on with the main run, report the values in the methods section", "Below it: go through the disagreements together, sharpen the coding rule, add anchor examples", "Then: a new probe with further documents – test early and more than once (Rädiker & Kuckartz 2019, pp. 290–291)"]
})}
${box("tip", "💡", "Consensual coding as an alternative", "While categories emerge inductively, and with interpretive-reconstructive methods, a coefficient usually makes little sense (Rädiker & Kuckartz 2019, pp. 102–103, 288). Then you code independently, discuss every disagreement and agree on one version. In any case, a coefficient should not make you lose sight of improving the category system (ibid., p. 303).")}
${box("jq", "🪼", "In jellyqda", "<b>Analysis → Intercoder</b>: <b>Download blind copy</b> and hand it over, load the second person’s file back, see all four measures per code and overall, and go through the disagreements with “Show” and “Take over”. The results also go into the report.<br>" + tourLink("intercoder"))}`,
    quiz: [
      { q: "You agree on 96 % of the segments, but kappa for a rare code is only .45. Why?", o: ["The software miscalculated", "Kappa corrects for chance – with rare codes, agreement by chance alone is already very high", "96 % is too low", "Kappa only works with three coders"], a: 1, ex: "With a rare code, “neither of us coded it” is the normal case. Report percent agreement, kappa and Brennan & Prediger together and look at the disagreements." },
      { q: "Kappa is .55. What is the best next step?", o: ["Code on and keep quiet about the value", "Discuss the disagreements together, revise coding rule and anchor examples, new trial run", "Create more codes", "Replace the second coder"], a: 1, ex: "A low value shows that you understand the category differently – you settle that on the material and in the coding guideline." },
      { q: "You are building categories inductively from the material. Is this the right moment for kappa?", o: ["Yes – the earlier, the better", "No – now rather make suggestions independently and discuss them together", "Yes, but only with three people", "Kappa is only for questionnaires"], a: 1, ex: "While categories are being built, computing coefficients makes no sense; better, several people make suggestions independently and compare them (Rädiker & Kuckartz 2019, pp. 102–103)." },
      { q: "Why do you decide unit, category level and minimum before measuring?", o: ["Because jellyqda requires it", "Because otherwise you can pick the analysis that gives the nicest result", "So that kappa gets higher", "It does not matter as long as you report the value"], a: 1, ex: "The same codings give very different values depending on the unit (Rädiker & Kuckartz 2019, pp. 292–295). Setting the minimum beforehand is the Assistant’s recommendation; what counts then is the smallest value of any category (Krippendorff 2004b)." },
      { q: "A and B coded exactly alike, kappa = 1. What do you know now?", o: ["That the coding is correct", "That both coded alike – not whether it is correct", "That the coding guide is finished", "That no further probe is needed"], a: 1, ex: "“agreement is what we measure; reliability is what we wish to infer from it” (Krippendorff 2004b, p. 414). Whether the coding is right is a question of validity." },
      { q: "After measuring, you agree on all disagreements. What happens to the measured value?", o: ["It rises to 1", "Nothing – agreeing improves the analysis, not the value", "It drops", "You recompute and report the higher value"], a: 1, ex: "Resolving disagreements afterwards does not affect the measured reliability (Krippendorff 2004b). The value only improves in a new probe with a sharpened guide." }
    ] }
);
