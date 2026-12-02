/* jellyqda Assistant :: content/en/basics/120-intercoder.js
   Basics module "Intercoder agreement". Fields: see basics/00-list.js.
   Diagram: vis("kappa") – a small calculator for two people and twelve segments. */

MOD.push(
  { id: "intercoder", icon: "🤝", color: "#22c55e", title: "Intercoder agreement", blurb: "Do two people code the same way? Kappa & co. to try out – and what you do with the result.",
    body: () => `
<div class="md"><p>If your categories are well described, a second person should code the same passages in a similar way. <b>Intercoder agreement</b> measures exactly that: two people code the same material independently, then the codings are compared.</p>
<p>Play with the calculator: tap fields as if you or the second person had coded a segment. Also try “Rare code” – something surprising happens there.</p></div>
${vis("kappa")}
<div class="tblwrap"><table class="tbl"><tr><th>Measure</th><th>What it does</th><th>Rough guide</th></tr>
<tr><td><b>Percent agreement</b></td><td>share of segments both coded the same way</td><td>easy to understand, but ignores chance</td></tr>
<tr><td><b>Cohen’s kappa</b></td><td>agreement, corrected for what would match by chance anyway</td><td>from .61 “substantial”, from .81 “almost perfect” (Landis & Koch)</td></tr>
<tr><td><b>Brennan & Prediger</b></td><td>like kappa, but with uniform chance – robust with rare codes</td><td>same scale as kappa. But note: with two categories (code assigned: yes/no) it is just rescaled percent agreement (2 × percent − 1), so it often flatters</td></tr>
<tr><td><b>Krippendorff’s alpha</b></td><td>chance-corrected, also for more people and missing values</td><td>≥ .800 reliable, ≥ .667 tentative (Krippendorff 2004). These limits apply to alpha only, not to kappa</td></tr></table></div>
${usePanel({
  when: ["With a deductive approach and a coding guideline – above all after the trial run", "When your supervisor or a journal asks for a value", "When several people split the material and should code the same way"],
  gain: ["You find out whether your categories are understandable for others – not just for you", "The disagreements show you exactly where definition or coding rule are unclear", "A reported value strengthens the comprehensibility of your work"],
  next: ["From about .80: go on with the main run, report the value in the methods section", "Between .60 and .80: go through the disagreements together, sharpen the coding rule, add anchor examples", "Below that: revise the category and do a new trial run"]
})}
${box("tip", "💡", "Consensual coding as an alternative", "With inductive and reconstructive methods a coefficient often makes little sense – the categories only emerge as you go. Then you code in pairs, discuss every disagreement and agree on one version. The conversation about disagreements is often worth more than any number.")}
${box("jq", "🪼", "In jellyqda", "<b>Analysis → Intercoder</b>: <b>Download blind copy</b> and hand it over, load the second person’s file back, see all four measures per code and overall, and go through the disagreements with “Show” and “Take over”. The results also go into the report.<br>" + tourLink("intercoder"))}`,
    quiz: [
      { q: "You agree on 96 % of the segments, but kappa for a rare code is only .45. Why?", o: ["The software miscalculated", "Kappa corrects for chance – with rare codes, agreement by chance alone is already very high", "96 % is too low", "Kappa only works with three coders"], a: 1, ex: "With a rare code, “neither of us coded it” is the normal case. Report percent agreement, kappa and Brennan & Prediger together and look at the disagreements." },
      { q: "Kappa is .55. What is the best next step?", o: ["Code on and keep quiet about the value", "Discuss the disagreements together, revise coding rule and anchor examples, new trial run", "Create more codes", "Replace the second coder"], a: 1, ex: "A low value shows that you understand the category differently – you settle that on the material and in the coding guideline." }
    ] }
);
