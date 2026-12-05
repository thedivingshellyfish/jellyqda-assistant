/* jellyqda Assistant :: content/de/basics/080-kuckartz.js
   Grundlagen-Modul „Kuckartz: 7 Phasen“. Felder: siehe basics/00-list.js. */

MOD.push(
  { id: "kuckartz", icon: "⭕", color: "#22d3ee", title: "Kuckartz: 7 Phasen", blurb: "Die inhaltlich strukturierende QIA – rund um die Forschungsfrage.",
    body: () => `
<div class="md"><p>Die inhaltlich strukturierende QIA nach Kuckartz & Rädiker ist in vielen Abschlussarbeiten der Standard. Die Phasen kreisen um die Forschungsfrage – du gehst nicht stur im Kreis, sondern kehrst immer wieder zu ihr zurück. Tippe auf eine Phase.</p></div>
${vis("kreis")}
${box("jq", "🪼", "Fallbezogene Zusammenfassungen", "Kuckartz empfiehlt thematische Fallzusammenfassungen je Kategorie und Fall. Genau dafür gibt es in jellyqda das <b>Summary-Grid</b> (Code × Dokument).")}
${box("jq", "🪼", "Komplexe Analysen", "Phase 6 fragt nach Zusammenhängen zwischen Kategorien und Vergleichen von Gruppen. In jellyqda: die <b>Abfrage</b> (Codes mit UND / ODER / NICHT, nach Variablen) und die <b>Grafiken</b> (Überschneidungen, Code-Netzwerk, Dokument-Portraits).")}`,
    quiz: [
      { q: "Wo entstehen bei Kuckartz typischerweise die Subkategorien?", o: ["Vorab aus der Theorie", "Induktiv am Material nach dem ersten Kodierprozess", "Aus Worthäufigkeiten", "Erst beim Schreiben"], a: 1, ex: "Phase 4: Subkategorien werden induktiv am bereits grob kodierten Material gebildet." }
    ] }
);
