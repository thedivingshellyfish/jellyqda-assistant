/* jellyqda Assistant :: content/de/basics/010-qda.js
   Grundlagen-Modul „Was ist qualitative Datenanalyse?“. Felder: siehe basics/00-list.js. */

MOD.push(
  { id: "qda", icon: "🔎", color: "#38bdf8", title: "Was ist qualitative Datenanalyse?", blurb: "Verstehen statt messen: Prinzipien, Ziele und was sie von Statistik unterscheidet.",
    body: () => `
<div class="md"><p>Qualitative Datenanalyse (QDA) erschließt <b>Bedeutungen</b>: Wie deuten Menschen ihre Welt, wie begründen sie ihr Handeln, welche Muster zeigen sich über mehrere Fälle? Grundlage sind meist Texte – Interviewtranskripte, Feldnotizen, Dokumente.</p></div>
${vis("quali")}
<div class="md"><p><b>Vier Prinzipien</b>, die in fast jedem Lehrbuch auftauchen:</p><ul>
<li><b>Offenheit</b> – für Unerwartetes, für die Relevanzen der Befragten.</li>
<li><b>Kommunikation</b> – Daten entstehen im Gespräch; du bist Teil der Situation.</li>
<li><b>Prozesshaftigkeit</b> – Fragestellung, Kategorien und Sampling dürfen sich entwickeln.</li>
<li><b>Reflexivität</b> – deine Rolle, dein Vorwissen und deine Entscheidungen werden offengelegt.</li></ul></div>
${box("tip", "💡", "Erst die Frage, dann das Verfahren", "Die Methode folgt aus der Forschungsfrage, nicht umgekehrt. Der Kompass hilft dir, Frage, Interviewform und Auswertung stimmig zu verbinden.")}
${box("warn", "⚠️", "Häufigkeiten mit Vorsicht", "jellyqda zeigt Zahlen (Codings je Code, Prozent im Bericht). In der qualitativen Forschung beschreiben sie die Verteilung im Material – sie sind kein Beleg für Verbreitung in einer Population.")}`,
    quiz: [
      { q: "Was ist das Hauptziel qualitativer Datenanalyse?", o: ["Häufigkeiten statistisch absichern", "Bedeutungen und Muster verstehen", "Hypothesen per Signifikanztest prüfen", "Möglichst große Stichproben auswerten"], a: 1, ex: "Es geht um Sinn, Deutungen und Muster – nicht um statistische Verallgemeinerung." },
      { q: "In jellyqda kommt „Motivation“ in 7 von 10 Interviews vor. Was darfst du daraus schließen?", o: ["70 % aller Beschäftigten sind motiviert", "Das Thema war in deinem Material breit präsent", "Motivation ist der wichtigste Faktor", "Nichts, Zahlen sind in QDA verboten"], a: 1, ex: "Zahlen beschreiben dein Material. Sie sind erlaubt, aber nicht repräsentativ." }
    ] }
);
