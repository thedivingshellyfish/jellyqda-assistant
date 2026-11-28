/* jellyqda Assistant :: content/en/basics/030-prozess.js
   Basics module 'The research process'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "prozess", icon: "🗺️", color: "#34d399", title: "The research process", blurb: "From the question to the methods section – and where jellyqda helps.",
    body: () => `
<div class="md"><p>Qualitative research rarely runs in a strictly linear way. A plan still helps – above all to start analysing in time.</p></div>
${vis("prozess")}
${box("tip", "💡", "Start analysing early", "Code the first interview before you have conducted them all. You will see whether your guide works, and your postscript is still fresh.")}
${box("warn", "⚠️", "Time planning", "A rule of thumb from practice: transcription takes several times the length of the interview, and analysis almost always takes longer than planned. Build in buffers.")}`,
    quiz: [
      { q: "When is a good time to start coding?", o: ["Only when all interviews are transcribed", "After the first interviews", "After writing up the results", "Before developing the guide"], a: 1, ex: "Early coding improves guide and sampling – in grounded theory it is even required." }
    ] }
);
