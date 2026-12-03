/* jellyqda Assistant :: content/en/13-reliability.js
   Texts for "Reliability as a path" (roadmap A3); logic in js/08a-reliability.js.
   Every statement has a source (src at the end of each step; reference list: 07-literature.js).
   German sources are paraphrased (no quotation marks); English sources are quoted verbatim.
   "The Assistant recommends" = our own recommendation, deliberately without a source claim.
   Functions get (already formatted) numbers and return text. */

VISTX.rel = {
  goalL: "What it is about:", srcL: "Sources:",
  steps: [
    { t: "Does it fit?", goal: "A coefficient fits some methods and not others." },
    { t: "Decide", goal: "Unit, category level and minimum change the result – so you decide them beforehand." },
    { t: "Code", goal: "Only material coded independently can be compared meaningfully." },
    { t: "Measure", goal: "With rare codes, kappa and alpha drop although almost everything agrees." },
    { t: "Read", goal: "Scales are conventions, and agreement does not mean correctness." },
    { t: "Act", goal: "Disagreements are material for improving the coding guide." }
  ],

  s1: {
    opts: [["meas", "Measure"], ["cons", "Discuss together"], ["both", "Both"]],
    right: "Fits.", wrong: (x) => "Rather: " + x + ".", open: "It depends.",
    cards: [
      { q: "You use qualitative content analysis. Category system and coding guide are in place, two people split the material.", a: "meas",
        ex: "Intercoder agreement belongs to the tradition of (qualitative) content analysis.",
        src: "Rädiker & Kuckartz (2019, p. 288)" },
      { q: "You work with an interpretive-reconstructive method or grounded theory.", a: "cons",
        ex: "With these methods the question of intercoder agreement arises rarely or not at all. In interpretive social research, quality shows in other criteria, such as appropriateness to the subject, closeness to the data, transparency and reflection on one’s own positionality.",
        src: "Rädiker & Kuckartz (2019, p. 288); Birkholz, Bochmann & Schank (2020, p. 331)" },
      { q: "You are building categories inductively from the material.", a: "cons",
        ex: "While categories are still emerging, computing coefficients makes no sense. Better: several people make suggestions independently, then you compare and discuss them.",
        src: "Rädiker & Kuckartz (2019, pp. 102–103)" },
      { q: "A research group builds categories inductively, codes in a team of three and still wants to know whether it is on course.", a: "both",
        ex: "This is what one research group did: they coded by consensus, used percent agreement repeatedly as a “compass” and finally computed kappa with external coders. It is an experience report, not a rule – and the numbers served as a compass, not as proof of quality.",
        src: "Becker et al. (2019, paras. 8, 10, 15)" },
      { q: "Thesis: you code on your own.", a: "any",
        ex: "There is no single answer. Theses are often solo work; agree with your supervisor whether you can do without intercoder agreement (Eickenberg). For qualitative content analysis, Rädiker & Kuckartz advise against dropping it entirely: a little is better than nothing. Kempny et al. describe the problem: students often work alone, so mutual validation is missing.",
        src: "Eickenberg (2026, pp. 4–5); Rädiker & Kuckartz (2019, p. 290); Kempny et al. (2026, pp. 162–163)" }
    ]
  },

  s2: {
    data: "Example: three interviews with four segments each, the code family “Team” with the subcodes “Help” and “Conflict”. Persons A and B coded independently.",
    minQ: "First, set your minimum for Krippendorff’s alpha:",
    mins: [[0.667, "α ≥ .667 (tentative conclusions)"], [0.8, "α ≥ .800 (reliable conclusions)"]],
    minWhy: "<b>The Assistant recommends:</b> set the minimum before measuring – otherwise it can be chosen to fit the result. Krippendorff (2004b) advises choosing it by the costs of drawing wrong conclusions; Rädiker & Kuckartz (2019, p. 298) recommend justifying it on substantive grounds.",
    locked: "Set. Now choose unit and category level – your minimum stays.",
    units: [["seg", "Unit: segments"], ["doc", "Unit: documents"]],
    lvls: [["code", "each code"], ["fam", "code families"]],
    head: ["Category", "Percent", "Kappa", "Alpha"],
    cats: { h: "Team › Help", k: "Team › Conflict", T: "Team (whole family)" },
    decT: "The smallest value decides",
    dec: (v, min, pass) => "The smallest alpha is " + v + ", your minimum " + min + ": " + (pass ? "reached." : "not reached – back to the coding guide.") +
      " Krippendorff (2004b) recommends testing each category on its own: averages hide unreliable categories.",
    none: "By documents, both assigned the code family in all three interviews: 100 % agreement, but no chance-corrected value can be computed. The same codings can give very different percentages depending on the unit (Rädiker & Kuckartz 2019, pp. 292–295), and with small numbers a single disagreement costs many percentage points (p. 297).",
    afterT: "And if you had chosen the minimum only now?",
    after: "Same codings, four analyses. With “segments · code families” you would pass .667, with “segments · each code” you would not. Whoever chooses unit, level and minimum after measuring can pick the result. So: decide beforehand and state it in the methods section.",
    notComp: "cannot be computed",
    jq: "<b>Analysis → Intercoder</b>: unit of analysis <i>segments</i> or <i>documents</i>, categories <i>each code and subcode</i> or <i>code families</i>. The segments (e.g. speaker turns) are fixed beforehand; a segment counts as coded as soon as a coding touches it. Chance-corrected measures need such units fixed in advance (Rädiker & Kuckartz 2019, p. 303).",
    src: "Krippendorff (2004b), Recommendations (iii) and (iv); Rädiker & Kuckartz (2019, p. 291: do not test all codes at once, first themes, then subcodes; pp. 292–295: unit document or segment; pp. 297–298; p. 303); Hutter (2020, pp. 846–847: test the delimitation of units, too); Becker et al. (2019, para. 8: forming the units needs practice); jellyqda wiki “Intercoder agreement”."
  },

  s3: {
    round: (n) => "Probe " + n,
    start: "A and B coded independently. What happens if B looks at A’s codings while coding?",
    peek: "B peeks at A", reset: "Independent again",
    rising: "The values rise – but not because the coding guide got better.",
    bannerT: "What is measured now is the agreement between you, not the guide",
    banner: "Perfect agreement can also come from coders who “agreed in advance of the coding effort to make their task easy” – then it is no evidence of reliability (Krippendorff 2004b). For percent, kappa and alpha, independent coding is generally mandatory (Rädiker & Kuckartz 2019, p. 289).",
    jqT: "In jellyqda",
    jq: "The <b>blind copy</b> gives the second person the same documents and the same code system with the coding guide, but without your codings.",
    src: "Rädiker & Kuckartz (2019, p. 289); Krippendorff (2004b), Relation Between Agreement and Reliability and Consequences of Lombard et al.’s Reliability Standards; Brennan & Prediger (1981, p. 688: “the assigners operate independently”); Becker et al. (2019, para. 8: even with consensual coding, code independently first, then compare)."
  },

  s4: {
    q: "How common is the code?",
    how: "100 segments. A and B assign the code equally often and disagree in exactly 8 segments (4 + 4) – agreement always stays at 92 %.",
    high: "With common codes, kappa and Brennan & Prediger are close. Choose 10 % or 5 %.",
    low: "Kappa and alpha collapse although 92 % agree: the kappa paradox (Feinstein & Cicchetti 1990). With rare codes, “neither assigned it” is the normal case, so the formula already expects a lot of agreement by chance. Unequal marginal distributions can make Cohen’s kappa absurd and paradoxical (Rädiker & Kuckartz 2019, p. 301). Brennan & Prediger stays at .84: with two categories it is just rescaled percent agreement (2 × .92 − 1) and does not respond to rare codes (Krippendorff 2004b).",
    wayT: "Step-by-step calculation",
    aYes: "A: yes", aNo: "A: no", bYes: "B: yes", bNo: "B: no",
    way: (r, p, a1, b1, pe, k) => [
      "Observed agreement: p₀ = (" + r.both + " + " + r.none + ") / 100 = " + p,
      "A assigns the code in " + a1 + " of the segments, B in " + b1 + ".",
      "Expected chance agreement: pₑ = " + a1 + " × " + b1 + " + (1 − " + a1 + ") × (1 − " + b1 + ") = " + pe,
      "Cohen’s kappa: κ = (p₀ − pₑ) / (1 − pₑ) = " + k,
      "Brennan & Prediger: with two categories pₑ = 1/2, so κₙ = (p₀ − 0.5) / 0.5."
    ],
    maxqda: "If you know MAXQDA: it computes κₙ differently. MAXQDA counts only coded segments and, for a single code, sets Pc = n/(n+1)² (Rädiker & Kuckartz 2019, p. 302). Here every segment has a fixed yes/no decision, so Pc = 1/2 after Brennan & Prediger (1981). Both are right – for different situations.",
    tryT: "Try it yourself: 12 segments",
    src: "Cohen (1960); Brennan & Prediger (1981, pp. 690–694); Feinstein & Cicchetti (1990); Rädiker & Kuckartz (2019, pp. 300–302); Krippendorff (2004b), A Comparison of Seven Agreement Coefficients."
  },

  s5: {
    from: (prev, k, a) => "The markers show the values from step ④ (code in " + prev + " % of the segments): kappa " + k + ", alpha " + a + ".",
    lkT: "Kappa – words after Landis & Koch (1977)",
    kaT: "Alpha – limits after Krippendorff (2004b)",
    ka: ["too low", "tentative", "reliable"],
    conv: "Such scales are conventions. Rädiker & Kuckartz (2019, p. 303) consider the Landis & Koch benchmarks highly questionable; Krippendorff (2004b): “there are no magical numbers”. His limits apply to alpha only, and he rejects Cohen’s kappa as a reliability measure. Different scales give different words: following Mayring, one research group calls kappa values of .823 to .910 very good (Becker et al. 2019, para. 10); after Landis & Koch they would be “almost perfect”. Measures should not be “blindly chosen because of tradition and convention” (Brennan & Prediger 1981, p. 698). <b>The Assistant recommends:</b> report several values and say what each one stands for.",
    qT: "Mini quiz: uniform = correct?",
    model: "Model",
    qtxt: (k, p) => "Imagine there were a model answer. A and B code exactly alike: kappa = " + k + ". But they agree with the model answer in only " + p + ". Did they code well?",
    qo: ["Yes – kappa is 1", "Not necessarily"],
    no: "Not quite.",
    ex: "Both can be wrong in the same way. “agreement is what we measure; reliability is what we wish to infer from it” (Krippendorff 2004b, p. 414). Reliability studies have “no criterion for the ‘correctness’ of judgments” (Cohen, quoted in Brennan & Prediger 1981, p. 692). Whether the categories capture what is meant is a question of validity.",
    src: "Landis & Koch (1977); Krippendorff (2004b), Recommendations (iii), endnote 14, Common Misinterpretations of π and κ, p. 414; Rädiker & Kuckartz (2019, p. 303); Brennan & Prediger (1981, pp. 692, 698); Becker et al. (2019, para. 10)."
  },

  s6: {
    intro: (n, k) => n ? "The " + n + (n === 1 ? " disagreement" : " disagreements") + " from step ③, coded independently (kappa = " + k + "). How do you deal with each one?" : "",
    noneT: "No disagreements left", none: "In this game the guide now holds. Adapt the text block below.",
    seg: (i) => "Segment " + i + ":", who: (a) => a ? "A coded it, B did not." : "B coded it, A did not.",
    acts: [["take", "Agree"], ["sharp", "Sharpen the guide"], ["open", "Open → main category"]],
    why: {
      take: "You discuss the passage, agree on one coding and record the agreement (Rädiker & Kuckartz 2019, pp. 296–297).",
      sharp: "You sharpen definition, coding rule or anchor example. Changes to the category system belong in the research log (Becker et al. 2019, paras. 6, 16).",
      open: "If you cannot agree, the passage stays in the main category for now, until a fitting subcategory is found – this is what one research group did (Becker et al. 2019, para. 9)."
    },
    afterT: "What does this change about the measured value?",
    after: (k, rest) => "Nothing: kappa stays " + k + ". Resolving disagreements after measuring “does not affect the measured reliability” (Krippendorff 2004b, Recommendations iv) – it improves your analysis, not the value. A coefficient should not make you lose sight of improving the category system (Rädiker & Kuckartz 2019, p. 303). So test early and more than once: two documents, discuss the disagreements, two more (pp. 290–291). In this game, " + rest + (rest === 1 ? " disagreement remains" : " disagreements remain") + " in the next probe: only where you sharpened the guide is the cause removed.",
    loop: "Code a new probe (back to ③)",
    textT: "Text block for the methods section",
    textHow: "Built from your settings in ② and the values from ③. The numbers in [square brackets] come from the game – put in your own. Report not just one overall value but also minimum and maximum per code, the number of codings and disagreements, and the causes of remaining differences (Rädiker & Kuckartz 2019, pp. 297–298).",
    textL: "Text",
    text: (o) => "To check the category system, a second person coded [number] of [number] interviews independently, based on the coding guide (blind copy in jellyqda). The units of analysis were " +
      (o.unit === "seg" ? "the segments fixed in advance (speaker turns, n = [number])" : "the documents (n = [number])") + "; we compared " + (o.lvl === "code" ? "each code and subcode separately" : "at the level of code families") +
      ". We set the minimum in advance: Krippendorff’s α ≥ " + (o.min || "[value]") + ". In probe " + o.round + ", percent agreement was [" + o.p + "], Cohen’s κ = [" + o.k + "] and Krippendorff’s α = [" + o.a + "]" +
      " (per code: minimum [value] for “[code]”, maximum [value] for “[code]”; [number] codings, [number] disagreements). We discussed the disagreements together, agreed on one coding, sharpened the coding guide and recorded the changes in the log. [Causes of remaining disagreements.]",
    print: "Print / save as PDF",
    src: "Krippendorff (2004b), Recommendations (iv); Rädiker & Kuckartz (2019, pp. 290–291, 296–298, 303); Becker et al. (2019, paras. 6, 9, 16)."
  }
};
