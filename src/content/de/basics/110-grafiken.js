/* jellyqda Assistant :: content/de/basics/110-grafiken.js
   Grundlagen-Modul „Grafiken: Überschneidungen, Netzwerk, Portraits“. Felder: siehe basics/00-list.js.
   Schaubild: vis("grafiken") – drei Reiter auf dem Beispiel aus content/de/10-example.js. */

MOD.push(
  { id: "grafiken", icon: "📊", color: "#38bdf8", title: "Grafiken: Überschneidungen, Netzwerk, Portraits", blurb: "Drei Bilder deiner Codings – was sie zeigen, wann sie helfen und was daraus folgt.",
    body: () => `
<div class="md"><p>Grafiken machen sichtbar, was in Tabellen untergeht. jellyqda zeichnet drei davon – alle aus deinen Codings, alle mit einem Klick zurück zu den Textstellen:</p>
<ul><li><b>Heatmap</b> – welche Codes wie oft zusammen vorkommen</li><li><b>Code-Netzwerk</b> – dieselben Zahlen als Punkte und Linien: Welche Codes bilden Gruppen?</li><li><b>Dokument-Portraits</b> – jedes Interview als farbiger Streifen: Wo taucht ein Thema auf?</li></ul>
<p>Schau dir die drei am Beispiel aus zwei kurzen Interviews an und tippe in der Heatmap eine Zelle an.</p></div>
${vis("grafiken")}
${usePanel({
  when: ["Wenn ein großer Teil des Materials kodiert ist – vorher zeigen die Bilder vor allem Lücken", "Beim Übergang von der Fallanalyse zur fallübergreifenden Analyse", "Zur Prüfung deines Kategoriensystems: Zwei Codes, die fast immer zusammen vorkommen, sind vielleicht nicht trennscharf"],
  gain: ["Einen Überblick über Zusammenhänge, den du im Text so nicht siehst", "Heatmap und Netzwerk: Ideen für Beziehungen zwischen Kategorien (z. B. für axiales Kodieren oder eine thematische Landkarte)", "Portraits: typische und untypische Fälle, Verlauf eines Gesprächs, Vergleich von Gruppen"],
  next: ["Von jeder auffälligen Zelle oder Linie zurück zu den Stellen: Was bedeutet der Zusammenhang?", "Eine Vermutung („Belastung als Querschnittsthema“) hältst du als Memo fest und prüfst sie mit einer Abfrage", "Für die Arbeit: Grafiken als SVG speichern und im Text erklären, was „zusammen“ heißt"]
})}
${box("warn", "⚠️", "Bilder überzeugen schnell", "Eine dicke Linie wirkt wie ein Ergebnis. Sie zählt aber nur, wie oft zwei Codes nebeneinander stehen – sie sagt nichts über Ursache, Wirkung oder Wichtigkeit. Erst die Stellen zeigen, wie die Themen zusammenhängen.")}
${box("jq", "🪼", "In jellyqda", "<b>Grafiken</b> in der Werkzeugleiste: Heatmap, Code-Netzwerk und Dokument-Portraits, „gemeinsam“ wählbar (Segment, Dokument, überlappend). Klicks führen zu den Stellen, jede Grafik lässt sich als SVG speichern und erscheint im Bericht.<br>" + tourLink("graphics"))}`,
    quiz: [
      { q: "Zwei Codes kommen in der Heatmap fast immer zusammen vor. Was prüfst du?", o: ["Nichts, das ist ein klares Ergebnis", "Ob die beiden Codes trennscharf sind – oder eigentlich dasselbe meinen", "Ob die Farbe stimmt", "Ob die Interviews zu lang sind"], a: 1, ex: "Sehr hohe Überschneidung kann auf einen echten Zusammenhang hindeuten – oder darauf, dass zwei Codes nicht sauber getrennt sind. Die Stellen zeigen es." },
      { q: "Wofür eignen sich Dokument-Portraits besonders?", o: ["Für Signifikanztests", "Um zu sehen, wo im Gespräch ein Thema auftaucht, und Fälle zu vergleichen", "Um Transkripte zu korrigieren", "Um Codes umzubenennen"], a: 1, ex: "Ein Portrait zeigt den Verlauf eines Interviews in den Farben der Codes – so fallen typische und untypische Fälle auf." }
    ] }
);
