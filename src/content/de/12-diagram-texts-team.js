/* jellyqda Assistant :: content/de/12-diagram-texts-team.js
   Texte der Schaubilder zu jellyqda 0.10 (Zeichnung: js/08-diagrams-team.js):
     faelle  drei Situationen (modes): Dokumente (docs) mit Fall (c) oder mit
             Beiträgen (turns: [Kürzel, Fall, Text]), die Fälle, eine kleine
             Code-Matrix (matrix: Zeile je Code, Spalte je Fall), Bildunterschrift
             (cap) und wie es in jellyqda geht (how); colors: Farbe je Fall
     team    vier Schritte: t Titel, cols [Überschrift, [[Text, Klasse, Schild]]],
             d Erklärung; Klassen: new (neu), old (schon da), conf (Konflikt)
     pseudo  Beispiel-Zuordnungsliste (key), Beispiel-Transkript (text) und
             die Beschriftungen
   Die englische Fassung hat dieselbe Struktur und dieselben Zahlen. */

Object.assign(VISTX, {
  faelle: {
    caseL: "Fall", matrixT: "Was die Code-Matrix dann vergleicht", howT: "So geht’s in jellyqda",
    codes: ["Belastung", "Führung", "Team"],
    colors: { A: "#E69F00", B: "#56B4E9", C: "#009E73", P1: "#E69F00", P2: "#56B4E9", B1: "#E69F00", B2: "#56B4E9", B3: "#009E73" },
    modes: {
      doc: { label: "Fall = Dokument",
        docs: [{ name: "Interview_A.docx", c: "A" }, { name: "Interview_B.docx", c: "B" }, { name: "Interview_C.docx", c: "C" }],
        cases: ["A", "B", "C"], matrix: [[3, 1, 2], [2, 0, 1], [1, 2, 0]],
        cap: "Der Normalfall: Jedes Interview ist eine Person. Dafür brauchst du keine eigenen Fälle – Dokumentvariablen wie Rolle oder Alter reichen.",
        how: "Nichts extra zu tun: Setz Variablen am Dokument und wähl in der Code-Matrix unter „Spalten“ den Fallvergleich nach dieser Variable." },
      multi: { label: "Mehrere Dokumente je Fall",
        docs: [{ name: "P1_Welle1.docx", c: "P1" }, { name: "P1_Welle2.docx", c: "P1" }, { name: "P2_Welle1.docx", c: "P2" }, { name: "P2_Feldnotizen.md", c: "P2" }],
        cases: ["P1", "P2"], matrix: [[4, 2], [2, 3], [1, 1]],
        cap: "Längsschnitt oder Interview plus Feldnotizen: Eine Person (oder ein Team) steckt in mehreren Dateien. Der Fall bündelt sie – gezählt wird je Person, nicht je Datei.",
        how: "Gib den Dokumenten eine Variable wie Person = P1 und klick unter „Fälle …“ auf „Ein Fall je Wert“ – oder ordne die Dokumente von Hand zu. In R: <code>qda_cases_from_variable(\"Person\")</code>." },
      group: { label: "Mehrere Fälle in einem Dokument",
        docs: [{ name: "Gruppendiskussion.txt", turns: [["I", "", "Wie plant ihr eure Schichten?"], ["B1", "B1", "Wir planen zusammen."],
          ["B2", "B2", "Meistens macht das die Leitung."], ["B3", "B3", "Bei uns gar nicht."], ["B1", "B1", "Tauschen geht aber immer."]] }],
        cases: ["B1", "B2", "B3"], matrix: [[2, 1, 0], [1, 2, 1], [1, 0, 0]],
        cap: "Gruppeninterview oder Fokusgruppe: Jede Person ist ein eigener Fall – ihre Beiträge sind Textstellen im selben Dokument. Wer interviewt, gehört zu keinem Fall.",
        how: "Teil das Dokument nach Sprecherwechseln ein und klick unter „Fälle …“ auf „Ein Fall je Sprecher*in“. In R: <code>qda_cases_from_speakers(\"Gruppendiskussion.txt\")</code>." }
    }
  },

  team: {
    steps: [
      { t: "Aufsetzen", cols: [["Dein Projekt", [["📄 3 Interviews (A, B, C)"], ["🏷️ Codes: Team, Belastung"], ["📖 Kodierleitfaden"]]]],
        d: "Eine Person legt das Projekt an: Dokumente, Codesystem, Kodierleitfaden. Je klarer der Leitfaden, desto weniger Konflikte später." },
      { t: "Kopien verteilen", cols: [["Dein Projekt", [["📄 3 Interviews (A, B, C)"], ["🏷️ Codes: Team, Belastung"], ["📖 Kodierleitfaden"]]],
          ["Kopie für Ben", [["📄 3 Interviews (A, B, C)"], ["🏷️ Codes: Team, Belastung"], ["📖 Kodierleitfaden"]]]],
        d: "Gib Ben eine Kopie – einfach die Datei oder eine Blind-Kopie ohne deine Codings (Analyse → Intercoder). Ihr teilt die Interviews auf: du A, Ben B und C." },
      { t: "Kodieren", cols: [["Dein Projekt", [["✏️ A · Seg. 2: Team"], ["✏️ A · Seg. 5: Belastung"], ["🔖 A: Rolle = Pflege"]]],
          ["Kopie von Ben", [["✏️ A · Seg. 2: Team"], ["✏️ B · Seg. 3: Belastung"], ["🏷️ neuer Code: Belastung › Schichtarbeit"], ["✏️ C · Seg. 7: Schichtarbeit"], ["🔖 A: Rolle = Ärztin"], ["📝 Memo „B wirkt erschöpft“"]]]],
        d: "Jede Person kodiert in ihrer eigenen Datei – ohne Server, auch offline. Ben hat nebenbei einen Subcode angelegt, eine Stelle in A genauso kodiert wie du und bei A eine andere Rolle eingetragen." },
      { t: "Zusammenführen", cols: [["Kopie von Ben", [["✏️ A · Seg. 2: Team"], ["✏️ B · Seg. 3: Belastung"], ["🏷️ Belastung › Schichtarbeit"], ["✏️ C · Seg. 7: Schichtarbeit"], ["🔖 A: Rolle = Ärztin"], ["📝 Memo „B wirkt erschöpft“"]]],
          ["Dein Projekt danach", [["✏️ A · Seg. 2: Team", "old", "schon da"], ["✏️ B · Seg. 3: Belastung", "new", "neu"], ["🏷️ Belastung › Schichtarbeit", "new", "neu"],
            ["✏️ C · Seg. 7: Schichtarbeit", "new", "neu"], ["🔖 A: Rolle bleibt „Pflege“", "conf", "Konflikt"], ["📝 Memo „B wirkt erschöpft“", "new", "neu"]]]],
        d: "Export → „Projekt zusammenführen …“: Die Vorschau zeigt, was neu ist, was schon da ist und wo es Konflikte gibt. Bei einem Konflikt behält dein Projekt seinen Wert – sprecht kurz darüber. Vorher legt jellyqda automatisch ein Backup an." }
    ]
  },

  pseudo: {
    keyL: "Zuordnungsliste – eine Zeile je Name, Original = Ersatz. Probier’s aus und ändere etwas:",
    key: "Anna Schmidt = [Person A]\nAnna = [Person A]\nHamburg = [Stadt 1]\nKlinikum Nord = [Arbeitgeber 1]\nBen = [Person B]",
    text: ["I: Anna, wie bist du nach Hamburg gekommen?", "B: Ich bin Anna Schmidt und arbeite seit 2019 am Klinikum Nord.",
      "B: Mein Kollege Ben hat mich damals eingearbeitet.", "I: Und wie war der Anfang?", "B: Schwer. Ohne Ben hätte ich es in Hamburg nicht geschafft."],
    wholeL: "nur ganze Wörter", caseL: "Groß-/Kleinschreibung ignorieren", outL: "So kommt das Transkript in jellyqda an",
    ok: "Alle Namen der Liste wurden gefunden. Genau das passiert in jellyqda beim Import – bevor der Text eingefroren wird, auch im Dokumentnamen.",
    zero: "Ein Name mit 0 Treffern ist vielleicht anders geschrieben – oder schon Teil eines längeren Namens (längere Namen werden zuerst ersetzt)."
  }
});
