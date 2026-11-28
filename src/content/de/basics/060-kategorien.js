/* jellyqda Assistant :: content/de/basics/060-kategorien.js
   Grundlagen-Modul „Codes, Kategorien & Kodierleitfaden“. Felder: siehe basics/00-list.js. */

MOD.push(
  { id: "kategorien", icon: "🌳", color: "#fb923c", title: "Codes, Kategorien & Kodierleitfaden", blurb: "Wie ein gutes Kategoriensystem aussieht – und warum Ankerbeispiele Gold wert sind.",
    body: () => `
<div class="md"><p>Ein <b>Code</b> ist ein Etikett für eine Textstelle. Mehrere Codes zusammen bilden ein <b>Kategoriensystem</b> – in jellyqda als Codebaum mit Codes und Subcodes, jede Familie in einer Farbe, verbunden durch einen „Faden“.</p></div>
${vis("baum")}
<div class="md"><p><b>Kodierleitfaden</b> – die drei Spalten, die jede Kategorie nachvollziehbar machen:</p></div>
<div class="tblwrap"><table class="tbl"><tr><th>Kategorie</th><th>Definition</th><th>Ankerbeispiel</th><th>Kodierregel</th></tr>
<tr><td><b>Teamklima › Unterstützung</b></td><td>Aussagen über konkrete Hilfe durch Kolleg:innen</td><td>„Bei uns im Team, da hilft jeder jedem.“ (B3, Abs. 12)</td><td>Nur erlebte Hilfe, nicht Wünsche. Wünsche → „Unterstützungsbedarf“</td></tr></table></div>
<div class="md mt"><p><b>Gute Kategorien sind …</b></p><ul>
<li><b>trennscharf</b> – eine Textstelle passt klar in die eine oder andere Kategorie (sonst: Kodierregel schärfen),</li>
<li><b>auf einer Ebene</b> – Subcodes einer Familie sind gleichartig (nicht „Konflikte“ neben „Interview 3“),</li>
<li><b>überschaubar</b> – lieber wenige gut definierte Hauptkategorien als 200 lose Codes,</li>
<li><b>dokumentiert</b> – Definition und Änderungen stehen in Code-Memos.</li></ul></div>
${box("tip", "💡", "Analyseeinheiten festlegen", "Was ist die kleinste kodierbare Einheit (Wort, Satz, Sinnabschnitt)? Wie viel Kontext darfst du heranziehen? Kurz entscheiden und im Methodenteil nennen. In jellyqda helfen Segmente: „ganzes Segment“ kodiert einen Redebeitrag am Stück.")}
${box("jq", "🪼", "In jellyqda", "Buch-Symbol am Code öffnet den Kodierleitfaden. Eine kodierte Stelle anklicken → „Als Ankerbeispiel für …“. Definition und Regel erscheinen beim Kodieren als Hinweis über dem Code.")}`,
    quiz: [
      { q: "Zwei Kodierende ordnen dieselbe Stelle verschiedenen Kategorien zu. Was hilft am ehesten?", o: ["Mehr Codes anlegen", "Kodierregel und Ankerbeispiele schärfen", "Die Stelle ignorieren", "Nur noch Häufigkeiten zählen"], a: 1, ex: "Kodierregeln klären Grenzfälle, Ankerbeispiele zeigen den Prototyp." }
    ] }
);
