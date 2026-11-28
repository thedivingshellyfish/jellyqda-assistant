/* jellyqda Assistant :: content/en/basics/040-interviews.js
   Basics module 'Interview types & openness'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "interviews", icon: "🎙️", color: "#f472b6", title: "Interview types & openness", blurb: "From narrative to structured: which type for which question – and what “guide-based” actually means.",
    body: () => `
<div class="md"><p>Interview types differ above all in <b>how strongly you structure the conversation</b> and <b>which kind of knowledge</b> you want to collect. Tap a row for details.</p></div>
${vis("spektrum")}
${box("tip", "💡", "“Guide-based” is not a degree of openness", "The term describes the instrument, not the openness: there are semi-open guides (flexible order, lots of room for narratives) and structured ones (fixed questions). Most textbooks mean the semi-open one when they say semi-structured interview.")}
${box("warn", "⚠️", "Openness shapes the analysis", "The more open the data collection, the less a rigid category system fixed in advance fits. Analysing a narrative interview purely deductively throws away exactly what you conducted it for.")}
${box("jq", "🪼", "Open survey answers", "Not an interview, but often part of a thesis: the open answers of an online survey. jellyqda imports them as CSV or Excel – one document per respondent, one segment per answer, closed questions as variables. Short written answers suit content-analytic methods (structuring, evaluative) better than reconstructive ones.")}
<div class="btnrow"><a class="btn primary" href="#/compass">${ICON.compass} Choose your type in the compass</a></div>`,
    quiz: [
      { q: "Which interview depends on an uninterrupted improvised narrative?", o: ["Problem-centred interview", "Narrative interview", "Systematising expert interview", "Focused interview"], a: 1, ex: "Schütze’s narrative interview: let them tell first, questions only afterwards." },
      { q: "You want to reconstruct the interpretive knowledge of managers. What fits best?", o: ["Systematising expert interview", "Theory-generating expert interview", "Standardised questionnaire", "Focused interview"], a: 1, ex: "Interpretive knowledge (views, logics of action) is the core of the theory-generating expert interview." }
    ] }
);
