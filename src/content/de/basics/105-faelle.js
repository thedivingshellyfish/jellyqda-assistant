/* jellyqda Assistant :: content/de/basics/105-faelle.js
   Grundlagen-Modul „Fälle: Was vergleichst du eigentlich?“. Felder: siehe basics/00-list.js.
   Schaubild: vis("faelle") – drei Situationen zum Umschalten
   (Texte: content/de/12-diagram-texts-team.js, VISTX.faelle). */

MOD.push(
  { id: "faelle", icon: "🧩", color: "#f97316", title: "Fälle: Was vergleichst du eigentlich?", blurb: "Ein Interview, eine Person, ein Team? Wann ein Fall mehr ist als ein Dokument – zum Umschalten.",
    body: () => `
<div class="md"><p>Ein <b>Fall</b> ist die Einheit, die du vergleichst: eine Person, ein Team, eine Organisation, eine Schule. Oft ist das einfach ein Interview. Aber nicht immer – und dann vergleichst du ohne Fälle aus Versehen <i>Dateien</i> statt <i>Personen</i>. Schalte zwischen den drei Situationen um:</p></div>
${vis("faelle")}
${usePanel({
  when: ["Wenn eine Person mehrfach interviewt wurde (Längsschnitt, mehrere Wellen)", "Wenn zu einem Fall verschiedene Materialien gehören (Interview, Feldnotizen, Protokoll)", "Bei Gruppeninterviews und Fokusgruppen, wenn du die Teilnehmenden vergleichen willst"],
  gain: ["Zahlen und Vergleiche beziehen sich auf das, was dich interessiert – Personen, nicht Dateien", "Fallvariablen (Standort, Altersgruppe …) gelten für alle Dokumente eines Falls", "Im Gruppeninterview siehst du, wer welche Themen einbringt"],
  next: ["Leg vor dem Kodieren fest, was in deiner Studie ein Fall ist – und schreib es in den Methodenteil", "Vergleiche Fälle in der Code-Matrix und lies die Stellen dahinter", "Im Gruppeninterview: Unterschiede zwischen Personen sind nicht gleich Unterschiede zwischen Gruppen – bei der dokumentarischen Methode zählt die Gruppe als Ganzes"]
})}
${box("warn", "⚠️", "Fall ist nicht gleich Stichprobe", "Fälle machen Vergleiche sauberer, aber nicht repräsentativ. Drei Personen aus Team Nord gegen zwei aus Team Süd sind ein Hinweis, kein Beleg für „die“ Teams.")}
${box("jq", "🪼", "In jellyqda", "<b>Fälle …</b> im Dokumente-Bereich: Fall anlegen, Dokumente oder markierte Stellen zuordnen, Fallvariablen setzen – oder viele Fälle auf einmal (je Sprecher*in, je Wert einer Variable). Jeder Schritt lässt sich mit Strg+Z rückgängig machen.<br>" + tourLink("cases"))}`,
    quiz: [
      { q: "Du hast jede Person zweimal interviewt (vorher/nachher). Was ist dein Fall?", o: ["Jedes Interview", "Die Person – mit beiden Interviews", "Jede Antwort", "Das ganze Projekt"], a: 1, ex: "Die Person ist die Vergleichseinheit. Ein Fall mit beiden Dokumenten verhindert, dass du dieselbe Person doppelt zählst." },
      { q: "In einer Fokusgruppe sprechen B1, B2 und B3. Wie vergleichst du die drei?", o: ["Gar nicht, es ist ja ein Dokument", "Ein Fall je Sprecher*in – ihre Beiträge sind Textstellen im selben Dokument", "Drei Kopien des Dokuments importieren", "Nur über Worthäufigkeiten"], a: 1, ex: "Fälle können Textstellen sein. jellyqda legt sie dir aus den Sprecherkürzeln automatisch an." }
    ] }
);
