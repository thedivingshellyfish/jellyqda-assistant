/* jellyqda Assistant :: content/de/basics/040-interviews.js
   Grundlagen-Modul „Interviewformen & Offenheit“. Felder: siehe basics/00-list.js. */

MOD.push(
  { id: "interviews", icon: "🎙️", color: "#f472b6", title: "Interviewformen & Offenheit", blurb: "Von narrativ bis strukturiert: welche Form für welche Frage – und was „leitfadengestützt“ eigentlich heißt.",
    body: () => `
<div class="md"><p>Interviewformen unterscheiden sich vor allem darin, <b>wie stark du das Gespräch strukturierst</b> und <b>welches Wissen</b> du erheben willst. Tippe auf eine Zeile für Details.</p></div>
${vis("spektrum")}
${box("tip", "💡", "„Leitfadengestützt“ ist kein eigener Offenheitsgrad", "Der Begriff beschreibt das Instrument, nicht die Offenheit: Es gibt halboffene Leitfäden (Reihenfolge flexibel, viel Raum für Erzählung) und strukturierte (feste Fragen). Die meisten Lehrbücher meinen mit Leitfadeninterview das halboffene.")}
${box("warn", "⚠️", "Die Offenheit prägt die Auswertung", "Je offener die Erhebung, desto weniger passt ein starres, vorab festgelegtes Kategoriensystem. Ein narratives Interview rein deduktiv auszuwerten verschenkt genau das, wofür du es geführt hast.")}
${box("jq", "🪼", "Offene Antworten aus Fragebögen", "Kein Interview, aber oft Teil einer Abschlussarbeit: die offenen Antworten einer Online-Umfrage. jellyqda importiert sie als CSV oder Excel – ein Dokument je Person, ein Segment je Antwort, geschlossene Fragen als Variablen. Kurze schriftliche Antworten passen besser zu inhaltsanalytischen Verfahren (strukturierend, evaluativ) als zu rekonstruktiven.")}
<div class="btnrow"><a class="btn primary" href="#/compass">${ICON.compass} Im Kompass deine Form wählen</a></div>`,
    quiz: [
      { q: "Welches Interview lebt von einer ununterbrochenen Stegreiferzählung?", o: ["Problemzentriertes Interview", "Narratives Interview", "Systematisierendes Experteninterview", "Fokussiertes Interview"], a: 1, ex: "Schützes narratives Interview: erst erzählen lassen, Nachfragen erst danach." },
      { q: "Du willst das Deutungswissen von Führungskräften rekonstruieren. Was passt am besten?", o: ["Systematisierendes Experteninterview", "Theoriegenerierendes Experteninterview", "Standardisierter Fragebogen", "Fokussiertes Interview"], a: 1, ex: "Deutungswissen (Sichtweisen, Handlungslogiken) ist der Kern des theoriegenerierenden Experteninterviews." }
    ] }
);
