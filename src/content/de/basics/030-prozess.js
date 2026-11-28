/* jellyqda Assistant :: content/de/basics/030-prozess.js
   Grundlagen-Modul „Der Forschungsprozess“. Felder: siehe basics/00-list.js.
   Schaubild: vis("prozess") – Phasen zum Antippen, linear oder zirkulär
   (Texte: content/de/11-diagram-texts-analysis.js, VISTX.prozess). */

MOD.push(
  { id: "prozess", icon: "🗺️", color: "#34d399", title: "Der Forschungsprozess", blurb: "Von der Frage bis zum Methodenteil – zum Durchklicken, mit dem, was jellyqda dir abnimmt.",
    body: () => `
<div class="md"><p>Ein Forschungsprojekt besteht aus zehn Etappen. Du musst sie nicht stur nacheinander abarbeiten – aber es hilft, zu wissen, wo du gerade stehst und was als Nächstes kommt. <b>Tippe eine Etappe an</b>, um zu sehen, was du dort tust, und schalte oben auf „zirkulär“, um zu sehen, wie sich die Schritte wiederholen können.</p></div>
${vis("prozess")}
${box("tip", "💡", "Früh mit der Auswertung anfangen", "Kodiere das erste Interview, bevor du alle geführt hast. So merkst du, ob dein Leitfaden funktioniert, und dein Postskript ist noch frisch.")}
${box("warn", "⚠️", "Zeit einplanen", "Faustregel aus der Praxis: Die Transkription kostet ein Vielfaches der Interviewdauer, und die Auswertung dauert fast immer länger als gedacht. Plane Puffer ein – besonders vor der Abgabe.")}`,
    quiz: [
      { q: "Wann ist ein guter Zeitpunkt, mit dem Kodieren anzufangen?", o: ["Erst wenn alle Interviews transkribiert sind", "Schon nach den ersten Interviews", "Nach dem Schreiben der Ergebnisse", "Vor der Entwicklung des Leitfadens"], a: 1, ex: "Früh kodieren verbessert Leitfaden und Sampling – bei Grounded Theory ist es sogar Pflicht." },
      { q: "Warum solltest du vor dem Import in jellyqda pseudonymisieren?", o: ["Weil jellyqda sonst nicht startet", "Weil der Text nach dem Import bewusst unveränderlich ist", "Weil Namen die Worthäufigkeiten verfälschen", "Musst du nicht"], a: 1, ex: "Der Text wird eingefroren, damit Markierungen nie verrutschen – Änderungen gehen danach nur über einen neuen Import." }
    ] }
);
