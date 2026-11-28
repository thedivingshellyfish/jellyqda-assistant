/* jellyqda Assistant :: content/de/basics/125-teamarbeit.js
   Grundlagen-Modul „Im Team auswerten“. Felder: siehe basics/00-list.js.
   Schaubild: vis("team") – der Ablauf in vier Schritten
   (Texte: content/de/12-diagram-texts-team.js, VISTX.team). */

MOD.push(
  { id: "teamarbeit", icon: "👯", color: "#14b8a6", title: "Im Team auswerten", blurb: "Aufteilen, unabhängig kodieren, wieder zusammenführen – in vier Schritten zum Durchklicken.",
    body: () => `
<div class="md"><p>Zu zweit oder in einer Forschungsgruppe auswerten heißt: Ihr teilt das Material auf, jede Person kodiert für sich, und am Ende kommt alles in ein Projekt. jellyqda braucht dafür keinen Server – jede Person hat ihre eigene Projektdatei. Klick dich durch die vier Schritte:</p></div>
${vis("team")}
${usePanel({
  when: ["Bei vielen Interviews, die eine Person allein nicht schafft", "In Forschungsgruppen und Lehrforschungsprojekten", "Wenn zwei Personen sich gegenseitig prüfen sollen (dann mit Intercoder-Übereinstimmung)"],
  gain: ["Ihr arbeitet parallel, auch offline und ohne gemeinsames Konto", "Alles landet in einem Projekt: Codings, neue Codes, Memos, Variablen, Fälle", "Konflikte werden sichtbar statt still überschrieben"],
  next: ["Einigt euch vorher auf Codesystem und Kodierleitfaden – das spart die meisten Konflikte", "Prüft an zwei, drei Interviews gemeinsam die Übereinstimmung, bevor ihr den Rest aufteilt", "Nach dem Zusammenführen: doppelte Codes (z. B. „Unterstützung“ und „unterstützung“) zusammenführen und die Konflikte besprechen"]
})}
${box("warn", "⚠️", "Zusammenführen ist kein Strg+Z-Schritt", "Weil dabei viel auf einmal passiert, lässt es sich nicht einfach rückgängig machen. jellyqda legt deshalb direkt davor ein Backup an – zurück geht es über dieses Backup. Schau dir vorher die Vorschau an.")}
${box("jq", "🪼", "In jellyqda", "<b>Export → Projekt zusammenführen …</b>: Datei eines Teammitglieds wählen, Vorschau prüfen, zusammenführen. Dokumente werden am Text erkannt, Codes am Pfad; nichts kommt doppelt. Kopien gibt’s unter <b>Analyse → Intercoder → Blind-Kopie herunterladen</b> – oder du kopierst einfach die Datei.<br>" + tourLink("team"))}`,
    quiz: [
      { q: "Ben hat bei Interview A die Rolle „Ärztin“ eingetragen, du „Pflege“. Was passiert beim Zusammenführen?", o: ["Bens Wert überschreibt deinen", "Dein Projekt behält „Pflege“; die Abweichung wird als Konflikt angezeigt", "Beide Werte werden gelöscht", "Das Zusammenführen bricht ab"], a: 1, ex: "Bei Konflikten behält das offene Projekt seinen Wert – die Vorschau zeigt sie, damit ihr darüber sprechen könnt." },
      { q: "Du führst dieselbe Kopie versehentlich zweimal zusammen. Was passiert?", o: ["Alle Codings sind doppelt", "Nichts Neues – was schon da ist, wird nicht noch einmal übernommen", "Das Projekt wird beschädigt", "jellyqda löscht die Kopie"], a: 1, ex: "jellyqda erkennt Dokumente am Text und Codings an Dokument, Code und Textstelle – doppelt kommt nichts dazu." }
    ] }
);
