/* jellyqda Assistant :: content/de/basics/070-mayring.js
   Grundlagen-Modul „Zusammenfassen nach Mayring“. Felder: siehe basics/00-list.js. */

MOD.push(
  { id: "mayring", icon: "🪜", color: "#c084fc", title: "Zusammenfassen nach Mayring", blurb: "Paraphrase → Generalisierung → Reduktion – zum Durchklicken an einem Beispiel.",
    body: () => `
<div class="md"><p>Die zusammenfassende Inhaltsanalyse verdichtet Material schrittweise. Klick dich durch die vier Stufen – so sieht das später in der <b>Mayring-Tabelle</b> von jellyqda aus.</p></div>
${vis("mayring")}
${box("tip", "💡", "Abstraktionsniveau vorher festlegen", "Wie allgemein soll die Generalisierung sein? „Fehlende Mentorin“ oder „Unterstützungsbedarf“? Leg das Niveau fest, bevor du generalisierst, und halte es durch.")}
${box("warn", "⚠️", "Rücküberprüfung nicht vergessen", "Am Ende prüfst du, ob das reduzierte Kategoriensystem das Ausgangsmaterial noch repräsentiert. Ein Klick auf eine Zeile der Mayring-Tabelle springt zur Stelle im Dokument.")}`,
    quiz: [
      { q: "„Würde ohne Kolleginnen kündigen“ ist …", o: ["eine Paraphrase", "eine Generalisierung", "eine Kategorie", "ein Ankerbeispiel"], a: 0, ex: "Inhalt knapp in eigenen Worten, noch nah am Einzelfall – eine Paraphrase." }
    ] }
);
