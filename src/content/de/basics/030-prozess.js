/* jellyqda Assistant :: content/de/basics/030-prozess.js
   Basics module 'Der Forschungsprozess'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "prozess", icon: "🗺️", color: "#34d399", title: "Der Forschungsprozess", blurb: "Von der Frage bis zum Methodenteil – und wo jellyqda dir hilft.",
    body: () => `
<div class="md"><p>Qualitative Forschung verläuft selten streng linear. Trotzdem hilft ein Ablaufplan – vor allem, um rechtzeitig mit der Auswertung zu beginnen.</p></div>
${vis("prozess")}
${box("tip", "💡", "Früh mit der Analyse anfangen", "Kodiere das erste Interview, bevor du alle geführt hast. Du merkst so, ob der Leitfaden funktioniert, und dein Postskript ist noch frisch.")}
${box("warn", "⚠️", "Zeitplanung", "Faustregel aus der Praxis: Transkription kostet ein Vielfaches der Interviewdauer, und die Auswertung dauert fast immer länger als geplant. Plane Puffer ein.")}`,
    quiz: [
      { q: "Wann ist ein guter Zeitpunkt, mit dem Kodieren zu beginnen?", o: ["Erst wenn alle Interviews transkribiert sind", "Schon nach den ersten Interviews", "Nach dem Schreiben der Ergebnisse", "Vor der Entwicklung des Leitfadens"], a: 1, ex: "Frühes Kodieren verbessert Leitfaden und Sampling – bei Grounded Theory ist es sogar Pflicht." }
    ] }
);
