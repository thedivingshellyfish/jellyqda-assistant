/* jellyqda Assistant :: content/de/basics/100-beziehungen.js
   Grundlagen-Modul „Zusammenhänge finden: Abfragen“. Felder: siehe basics/00-list.js.
   Schaubild: vis("abfrage") auf dem Beispiel aus content/de/10-example.js.
   (Die id bleibt „beziehungen“, damit „gelesen“ aus früheren Besuchen erhalten bleibt.) */

MOD.push(
  { id: "beziehungen", icon: "🕸️", color: "#60a5fa", title: "Zusammenhänge finden: Abfragen", blurb: "Wo kommen zwei Themen zusammen vor – und wo gerade nicht? Mit UND, ODER, NICHT zum Ausprobieren.",
    body: () => `
<div class="md"><p>Wenn dein Material kodiert ist, ändern sich die Fragen. Nicht mehr „Was sagen die Leute zu Belastung?“, sondern: <b>Wo hängt Belastung mit Führung zusammen?</b> Sprechen Pflegekräfte anders darüber als Ärztinnen? Genau dafür gibt es <b>Abfragen</b>: Du kombinierst Codes wie in einer Suchmaschine.</p>
<ul><li><b>UND</b> – alle diese Codes müssen vorkommen</li><li><b>ODER</b> – mindestens einer davon</li><li><b>NICHT</b> – dieser Code darf nicht vorkommen</li></ul>
<p>Probier es am Beispiel aus zwei kurzen Interviews aus. Tippe zum Beispiel <i>Belastung</i> einmal (UND) und <i>Familie</i> dreimal (NICHT) an.</p></div>
${vis("abfrage")}
${box("tip", "💡", "Was heißt „zusammen“?", "Schalte oben zwischen „im selben Segment“ und „im selben Interview“ um. Derselbe Sprecherbeitrag ist meist die bessere Wahl: nah genug für einen echten Zusammenhang. Im ganzen Interview kommt dagegen fast alles irgendwann zusammen vor. Halte deine Wahl im Methodenteil fest.")}
${usePanel({
  when: ["Wenn das Material (weitgehend) kodiert ist", "Für die „komplexen Analysen“ nach Kuckartz: Zusammenhänge zwischen Kategorien", "Zum Vergleich von Gruppen, z. B. nach Rolle, Alter oder Standort"],
  gain: ["Du findest gezielt alle Stellen zu einer Kombination – statt sie zu suchen", "Du siehst Unterschiede zwischen Gruppen", "Über NICHT entdeckst du die Ausnahmen: Wer spricht über Belastung, aber nie über das Team?"],
  next: ["Die Trefferliste ist eine Leseliste: Lies die Stellen, bevor du die Kombination deutest", "Ein stabiles Muster kann ein eigener Code werden – in jellyqda speicherst du die Treffer mit einem Klick als Code", "Unterschiede zwischen Gruppen beschreibst du mit Zitaten, nicht nur mit Zahlen"]
})}
${box("warn", "⚠️", "Zusammen heißt nicht ursächlich", "Wenn Belastung und Führung oft zusammen vorkommen, sagt das nichts über Ursache und Wirkung – vielleicht wurde einfach nach beidem in einer Frage gefragt. Die Abfrage zeigt dir, wo du lesen solltest; die Deutung kommt aus den Textstellen.")}
${box("jq", "🪼", "In jellyqda", "<b>Analyse → Abfrage</b>: drei Felder (UND, ODER, NICHT), ein Filter nach Dokument-Variablen, Treffer mit „Zeigen“, als Code speichern oder als CSV herunterladen. Wie oft Codes überhaupt zusammen vorkommen, zeigen dir die Grafiken (nächstes Modul).<br>" + tourLink("query"))}`,
    quiz: [
      { q: "Du willst alle Stellen zu „Team“, aber ohne „Belastung“, nur von Pflegekräften. Was stellst du ein?", o: ["Team = UND, Belastung = UND", "Team = UND, Belastung = NICHT, Rolle = Pflege", "Team = ODER, Belastung = ODER", "Worthäufigkeiten für „Team“"], a: 1, ex: "UND für das, was vorkommen muss, NICHT für das, was fehlen soll – und der Gruppenfilter für die Rolle." },
      { q: "Die Abfrage „Belastung UND Führung“ findet 14 Segmente. Was folgt daraus?", o: ["Schlechte Führung verursacht Belastung", "Die beiden Themen kommen oft zusammen zur Sprache – jetzt liest du die Stellen", "14 ist signifikant", "Die Codes sollten zusammengeführt werden"], a: 1, ex: "Gemeinsames Vorkommen ist ein Hinweis, kein Befund. Erst die Stellen zeigen, wie die Themen zusammenhängen." }
    ] }
);
