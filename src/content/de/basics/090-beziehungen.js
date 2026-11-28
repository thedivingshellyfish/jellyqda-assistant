/* jellyqda Assistant :: content/de/basics/090-beziehungen.js
   Basics module 'Zusammenhänge: Abfragen & Grafiken'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "beziehungen", icon: "🕸️", color: "#60a5fa", title: "Zusammenhänge: Abfragen & Grafiken", blurb: "Welche Codes gemeinsam vorkommen – und was das (nicht) bedeutet.",
    body: () => `
<div class="md"><p>Ist das Material kodiert, ändern sich die Fragen: <b>Wo treffen zwei Themen aufeinander?</b> Sprechen Pflegekräfte anders über Belastung als Ärztinnen? Wie entfaltet sich ein Interview? jellyqda beantwortet das mit einer Abfrage und drei Grafiken – alle aus deinen Codings gebaut, alle mit einem Klick zurück zu den Textstellen.</p></div>
<div class="tblwrap"><table class="tbl"><tr><th>Werkzeug</th><th>Frage</th><th>Gut für</th></tr>
<tr><td><b>Abfrage</b> (UND / ODER / NICHT)</td><td>Welche Stellen enthalten A und B, aber nicht C – nur in Gruppe X?</td><td>Komplexe Analysen nach Kuckartz, Teilgruppen vergleichen, Fälle für Typen finden</td></tr>
<tr><td><b>Überschneidungs-Heatmap</b></td><td>Welche Codes kommen wie oft gemeinsam vor (Segment, Dokument, überlappend)?</td><td>Überblick über Zusammenhänge, Trennschärfe der Kategorien prüfen</td></tr>
<tr><td><b>Code-Netzwerk</b></td><td>Welche Codes bilden Gruppen?</td><td>Axiales Kodieren (Grounded Theory), erste thematische Landkarte (Braun & Clarke)</td></tr>
<tr><td><b>Dokument-Portraits</b></td><td>Wie ist jedes Interview durch Codes gegliedert?</td><td>Fallvergleich, Gesprächsverlauf, typische vs. untypische Fälle</td></tr></table></div>
${box("tip", "💡", "„Gemeinsam“ festlegen", "Derselbe Sprecherbeitrag (Segment) ist die übliche Wahl: nah genug für einen echten Zusammenhang. Dasselbe Dokument ist weit – in einem langen Interview kommt fast alles gemeinsam vor. Halte deine Wahl im Methodenteil fest.")}
${box("warn", "⚠️", "Gemeinsam ist nicht ursächlich", "Wenn „Belastung“ und „Führung“ oft zusammen vorkommen, sagt das nichts über Ursache und Wirkung – vielleicht wurde einfach in einer Frage nach beidem gefragt. Zahlen zeigen, wo du lesen solltest; die Deutung kommt aus den Textstellen.")}
${box("jq", "🪼", "In jellyqda", "<b>Analyse → Abfrage</b> und <b>Grafiken</b> in der Werkzeugleiste. Treffer lassen sich als neuer Code speichern (ein Rückgängig-Schritt), jede Grafik ist ein SVG und erscheint im Bericht.")}`,
    quiz: [
      { q: "„Belastung“ und „Führung“ kommen in 14 Segmenten gemeinsam vor. Was folgt daraus?", o: ["Schlechte Führung verursacht Belastung", "Die beiden Themen kommen oft zusammen zur Sprache – diese Stellen lesen", "14 ist signifikant", "Die Codes sollten zusammengeführt werden"], a: 1, ex: "Gemeinsames Vorkommen ist ein Hinweis, kein Befund. Zelle anklicken, Stellen lesen, dann deuten." },
      { q: "Du willst alle Stellen zu „Unterstützung“, aber ohne „Konflikte“, nur von Pflegekräften. Was nimmst du?", o: ["Worthäufigkeiten", "Abfrage mit ODER = Unterstützung, NICHT = Konflikte, Variable Rolle = Pflege", "Code-Netzwerk", "Stichwort im Kontext"], a: 1, ex: "Genau das ist die Kombination aus ODER/NICHT und Variablenfilter in der Abfrage." }
    ] }
);
