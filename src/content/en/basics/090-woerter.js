/* jellyqda Assistant :: content/en/basics/090-woerter.js
   Basics module "Word frequencies & keyword in context". Fields: see basics/00-list.js.
   Diagram: vis("woerter") on the example in content/en/10-example.js. */

MOD.push(
  { id: "woerter", icon: "🔤", color: "#f59e0b", title: "Word frequencies & keyword in context", blurb: "Which words come up often – and how are they used? To try out.",
    body: () => `
<div class="md"><p>Two simple tools that help you look at your material from the outside: <b>word frequencies</b> show which words occur often. <b>Keyword in context</b> (KWIC) shows every place where a word is used – with the text before and after it. Try it on the example: tap a word and switch the filler words on and off.</p></div>
${vis("woerter")}
${usePanel({
  when: ["At the start, to get a feel for the material", "When coding inductively, to find terms from the field (candidates for in-vivo codes)", "As a check: have you caught every passage on a topic?"],
  gain: ["You discover how the interviewees themselves talk – their words, not yours", "You find passages you missed while reading", "Within one code, the frequent words show you what it is really about"],
  next: ["A striking word is a reason to read, not a result: look at the passages in context", "If a term keeps coming up, check whether it should become a code of its own", "Missing codings? “Code search hits” adds them – and you check every passage"]
})}
${box("warn", "⚠️", "Frequent doesn’t mean important", "A word can come up often because you asked about it – or because it is simply common in a field. And important things are sometimes said only once. Word forms (“talk”, “talking”) are also counted separately.")}
${box("jq", "🪼", "In jellyqda", "<b>Analysis → Word frequencies</b> (optionally within one code only, without numbers and filler words) and <b>Keyword in context</b>. Clicking a word jumps to the passages.<br>" + tourLink("words"))}`,
    quiz: [
      { q: "“Stress” is the most frequent word in your interviews. What follows?", o: ["Stress is the most important finding", "You look at the passages in context: how and why do people talk about stress?", "You no longer need a code for stress", "You should remove the word from the transcripts"], a: 1, ex: "Frequency is a pointer. What the word means only shows in context – that is what keyword in context is for." },
      { q: "Why does jellyqda hide filler words?", o: ["Because they are misspelled", "Because “and”, “the” and “I” would otherwise top the list and say little about the content", "To save storage", "Because they must not be coded"], a: 1, ex: "Filler words are the most frequent in every text – without them, the words about the content become visible." }
    ] }
);
