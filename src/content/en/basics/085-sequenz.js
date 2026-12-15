/* jellyqda Assistant :: content/en/basics/085-sequenz.js
   Basics module "Sequential analysis & readings": how reconstructive methods proceed,
   an uncovering exercise (vis("sequenz"), texts in 16-sequence.js) and rules for the
   interpretation group. Sources: Rosenthal (2018), Wernet (2014). Fields: see basics/00-list.js. */

MOD.push(
  { id: "sequenz", icon: "🧩", color: "#fb923c", title: "Sequential analysis & readings", blurb: "How reconstructive methods read: sequence by sequence, with readings and follow-up hypotheses – to try out.",
    body: () => `
<div class="md"><p>Reconstructive methods – narrative analysis, biographical case reconstruction, objective hermeneutics, documentary method – do not start with categories. They read a text <b>in its order</b> and ask at every point: what could this mean? What would have to come next?</p>
<p>The pattern: <b>sequence → readings → follow-up hypotheses → next sequence → check</b>, until a provisional <b>case structure hypothesis</b> holds. This is abduction on a small scale.</p></div>
${vis("sequenz")}
<h3 class="mt">Rules for the interpretation group</h3>
<div class="md"><ol>
<li><b>Sequential:</b> what comes later stays covered. Whoever conducted the interview holds back their knowledge too.</li>
<li><b>Many readings:</b> first collect interpretations that are as different as possible, unlikely ones included. They are sorted out against the text, not by taste.</li>
<li><b>Decontextualise:</b> read the passage as if you knew nothing about the case – otherwise you only confirm your assumptions.</li>
<li><b>The text, not the person:</b> what is interpreted is the text. Whoever conducted the interview is not asked for details.</li>
<li><b>Respectful:</b> free imagination is welcome, disparaging or mocking comments about the narrator are not.</li>
<li><b>Grounded in the wording:</b> every reading rests on the text. Refuted readings are visibly struck out, not deleted.</li></ol></div>
<p class="small muted">After Rosenthal (2018) and Wernet (2014); full references under More → Literature.</p>
${box("tip", "💡", "Coding or reading sequentially?", "Coding methods order passages by categories across all cases; sequential methods follow the single case in its order. Both can be combined one after the other – first reconstruct, then compare themes – but a category system does not replace sequential analysis. And: sequential analysis needs texts the participants structured themselves, such as a longer narrative.")}
${box("jq", "🪼", "What jellyqda can do here – and what not", "jellyqda always shows the whole transcript; you have to secure sequential reading yourself, e.g. with the printed <b>report with margin column</b> and a sheet to cover the text. Record readings as <b>passage memos</b> and mark sequences with codes as bookmarks. Do not delete refuted readings, label them (“refuted because …”) – this makes your interpretation traceable.")}
<div class="btnrow"><a class="btn primary" href="#/compass">${ICON.compass} Choose a reconstructive method in the compass</a></div>`,
    quiz: [
      { q: "What do you do before uncovering the next sequence?", o: ["Ask the narrator what they meant", "Form follow-up hypotheses: what would have to come if a reading is right?", "Assign a code", "Pick the most likely reading"], a: 1, ex: "Follow-up hypotheses make readings testable: the next sequence supports or refutes them." },
      { q: "A reading does not fit the next sequence. What happens to it?", o: ["It is deleted and not mentioned", "It is visibly refuted – this is part of traceability", "You move the sequence boundary until it fits", "It stays, because all readings are equally valid"], a: 1, ex: "Readings refuted against the text stay visibly struck out. This shows which interpretations were checked and why they do not hold." }
    ] }
);
