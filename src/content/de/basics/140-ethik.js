/* jellyqda Assistant :: content/de/basics/140-ethik.js
   Grundlagen-Modul „Transkription, Datenschutz & Ethik“. Felder: siehe basics/00-list.js. */

MOD.push(
  { id: "ethik", icon: "🔒", color: "#f87171", title: "Transkription, Datenschutz & Ethik", blurb: "Einwilligung, Pseudonymisierung und ein Transkriptformat, das jellyqda versteht.",
    body: () => `
<div class="md"><p>Interviewdaten sind personenbezogen und oft sensibel. Bevor die Analyse beginnt, sollten drei Dinge geklärt sein:</p><ol>
<li><b>Informierte Einwilligung</b> – Zweck, Aufbewahrung, Löschung, Rücktrittsrecht; schriftlich dokumentiert.</li>
<li><b>Pseudonymisierung</b> – Namen, Orte, Firmen, seltene Funktionen ersetzen. Bei Expert:innen besonders gründlich: kleine Felder machen Personen wiedererkennbar.</li>
<li><b>Sichere Speicherung</b> – Rohdaten getrennt von der Zuordnungsliste, kein Upload in Cloud-Dienste ohne Vereinbarung.</li></ol></div>
<div class="md"><p><b>Transkriptformat</b>, mit dem jellyqda Segmente nach Sprecherwechsel erkennt:</p></div>
${vis("transkript")}
${box("tip", "💡", "Transkriptionsregeln festlegen", "Einfaches oder erweitertes Transkript? Dialekt glätten? Pausen notieren? Leg die Regeln vorab fest (z. B. nach Dresing & Pehl) und nenne sie im Methodenteil. Für rekonstruktive Verfahren brauchst du mehr Details als für eine Inhaltsanalyse.")}
<div class="md"><p><b>Pseudonymisieren in der Praxis:</b> jellyqda kann Namen beim Import ersetzen – mit einer Zuordnungsliste, die nur bei dir bleibt. Probier es aus:</p></div>
${vis("pseudo")}
${box("warn", "⚠️", "Die Liste ersetzt kein Nachdenken", "Eine Zuordnungsliste findet nur, was du einträgst. Lies das Transkript trotzdem einmal durch: Spitznamen, Abteilungen, seltene Jobtitel oder eine sehr bestimmte Geschichte können eine Person ebenso verraten.")}
${box("jq", "🪼", "Warum jellyqda hier hilft", "<b>Pseudonymisieren …</b> unter dem Import-Knopf ersetzt Namen, bevor der Text eingefroren wird – mit Vorschau der Treffer. Die Liste wird nicht im Projekt gespeichert, die Originaldateien werden nicht kopiert. Außerdem komplett offline: keine Cloud, keine Uploads, die App läuft nur auf deinem Rechner. Ein Projekt ist eine Datei; Backups landen außerhalb des Projektordners. Interviewdaten gehören nicht in Git – die mitgelieferte <code>.gitignore</code> schließt sie aus.<br>" + tourLink("pseudo"))}
${box("tip", "🛠️", "Forschungs-Werkstatt", "Einwilligung, Datenschutzkonzept und Ethik-Prüfung vorbereiten: einmal fragen, dreimal nutzen. <a href=\"#/workshop\">Zur Werkstatt →</a>")}
${transpSection()}`,
    quiz: [
      { q: "Was gehört bei Experteninterviews besonders gründlich pseudonymisiert?", o: ["Nur der Name", "Name, Organisation, Funktion und erkennbare Anekdoten", "Nichts, Expert:innen sprechen öffentlich", "Nur die Zeitmarken"], a: 1, ex: "In kleinen Feldern reicht oft die Funktion, um eine Person zu erkennen." },
      { q: "Ein Absatz deiner Arbeit beruht auf einer Antwort aus einem KI-Chat. Was tust du?", o: ["Nichts, KI ist keine Quelle", "Als Quelle zitieren (APA: Hersteller als Autor, Datum, Titel, Beschreibung, URL)", "Nur im Vorwort danken", "Die Antwort umformulieren, dann ist es eigener Text"], a: 1, ex: "Übernommene, paraphrasierte oder zitierte Inhalte aus einem KI-Chat werden als Quelle zitiert. Quelle: jellyqda-Webseite, Seite „KI, Souveränität und Verantwortung“." },
      { q: "Was gehört in eine Offenlegung, wenn KI beim Arbeiten geholfen hat?", o: ["Nur der Name des Werkzeugs", "Wofür, mit welchem Werkzeug, wie geprüft", "Der komplette Chatverlauf", "Nichts, wenn du alles geprüft hast"], a: 1, ex: "Offenlegen, zum Beispiel im Methodenteil oder in einer Fußnote: wofür, mit welchem Werkzeug, wie geprüft. Zuerst aber die Regeln vor Ort prüfen. Quelle: jellyqda-Webseite, Seite „KI, Souveränität und Verantwortung“." }
    ] }
);
