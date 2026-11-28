/* jellyqda Assistant :: content/en/basics/030-prozess.js
   Basics module "The research process". Fields: see basics/00-list.js.
   Diagram: vis("prozess") – phases to tap, linear or circular
   (texts: content/en/11-diagram-texts-analysis.js, VISTX.prozess). */

MOD.push(
  { id: "prozess", icon: "🗺️", color: "#34d399", title: "The research process", blurb: "From the question to the methods section – to click through, with what jellyqda takes off your hands.",
    body: () => `
<div class="md"><p>A research project has ten stages. You don’t have to work through them strictly one after the other – but it helps to know where you are and what comes next. <b>Tap a stage</b> to see what you do there, and switch to “circular” at the top to see how the steps can repeat.</p></div>
${vis("prozess")}
${box("tip", "💡", "Start analysing early", "Code the first interview before you have conducted them all. You will see whether your guide works, and your postscript is still fresh.")}
${box("warn", "⚠️", "Plan your time", "A rule of thumb from practice: transcription takes several times the length of the interview, and analysis almost always takes longer than you think. Build in buffers – especially before the deadline.")}`,
    quiz: [
      { q: "When is a good time to start coding?", o: ["Only when all interviews are transcribed", "After the first interviews", "After writing up the results", "Before developing the guide"], a: 1, ex: "Early coding improves guide and sampling – in grounded theory it is even required." },
      { q: "Why should you pseudonymise before importing into jellyqda?", o: ["Otherwise jellyqda won’t start", "Because the text is deliberately unchangeable after the import", "Because names distort the word frequencies", "You don’t have to"], a: 1, ex: "The text is frozen so that markings never drift – changes afterwards only work through a new import." }
    ] }
);
