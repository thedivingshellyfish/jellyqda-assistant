/* jellyqda Assistant :: content/en/basics/100-guete.js
   Basics module 'Quality criteria & reflexivity'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "guete", icon: "✅", color: "#4ade80", title: "Quality criteria & reflexivity", blurb: "How qualitative research convinces – without fetishising reliability coefficients.",
    body: () => `
<div class="md"><p>Qualitative research has its own quality criteria. Frequently cited are the core criteria after <b>Steinke</b>:</p><ul>
<li><b>Intersubjective comprehensibility</b> – document the process, disclose rules, interpret in groups.</li>
<li><b>Indication</b> – do question, method and analysis fit together? (exactly what the compass checks)</li>
<li><b>Empirical grounding</b> – back up claims with passages.</li>
<li><b>Limitation</b> – name the limits of generalisability.</li>
<li><b>Coherence</b> – don’t smooth over contradictions, work with them.</li>
<li><b>Relevance</b> – what does the study contribute?</li>
<li><b>Reflected subjectivity</b> – your role in the research process.</li></ul></div>
${box("tip", "💡", "Consensual coding", "Two people code the same interviews, discuss the differences and sharpen the coding rules. The conversation about disagreements is often worth more than an agreement score.")}
<div class="md"><p><b>Intercoder agreement</b> – do two people code the same material in the same way? Common measures:</p></div>
<div class="tblwrap"><table class="tbl"><tr><th>Measure</th><th>What it does</th><th>Rough guide</th></tr>
<tr><td><b>Percent agreement</b></td><td>share of units both coded the same way</td><td>easy to read, but ignores chance</td></tr>
<tr><td><b>Cohen’s kappa</b></td><td>agreement corrected for chance (two coders)</td><td>from .61 “substantial”, from .81 “almost perfect” (Landis & Koch)</td></tr>
<tr><td><b>Brennan & Prediger</b></td><td>kappa with uniform chance – robust when a code is rare</td><td>as kappa</td></tr>
<tr><td><b>Krippendorff’s alpha</b></td><td>chance-corrected, works with missing data</td><td>≥ .80 reliable, ≥ .667 tentative (Krippendorff)</td></tr></table></div>
${box("warn", "⚠️", "Rare codes, low kappa", "If a code is very rare, kappa can be low although the two coders almost always agree. Look at percent agreement and Brennan & Prediger as well – and report all of them.")}
${box("jq", "🪼", "In jellyqda", "<b>Analysis → Intercoder</b>: hand over a blind copy, load the second person’s file back, see all four measures per code and overall, and go through the disagreements with “Show” and “Take over”. The results also go into the report.")}
${box("jq", "🪼", "Documentation for free", "Every action is in the audit trail with a timestamp: <code>qda_export(\"audit\")</code>. Codebook, coding guideline and memos go into the report – ideal for appendix and methods section.")}`,
    quiz: [
      { q: "Which criterion checks whether research question, method and analysis fit together?", o: ["Relevance", "Indication", "Limitation", "Coherence"], a: 1, ex: "Indication of the research process: is the approach appropriate to the subject?" },
      { q: "Two coders agree on 96 % of the segments, but kappa for a rare code is only .45. Why?", o: ["The software miscalculated", "Kappa corrects for chance – with rare codes the expected agreement is very high", "96 % is too low", "Kappa only works with three coders"], a: 1, ex: "With a rare code, “both didn’t code it” is the normal case. Report percent agreement, kappa and Brennan & Prediger together and look at the disagreements." }
    ] }
);
