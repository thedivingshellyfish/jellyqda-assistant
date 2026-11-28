/* jellyqda Assistant :: content/de/08-diagram-texts.js
   Texts of the interactive diagrams in the basics (VISTX.<diagram>).
   The drawing code is in js/04-diagrams.js and js/05-diagrams-analysis.js. */

const VISTX = {
  quali: { head: ["", "qualitativ", "quantitativ"], rows: [["Ziel", "verstehen, rekonstruieren", "messen, erklären, prüfen"], ["Daten", "Texte, Bilder, Beobachtungen", "Zahlen, standardisierte Antworten"], ["Stichprobe", "klein, gezielt ausgewählt", "groß, möglichst zufällig"], ["Vorgehen", "offen, zirkulär", "standardisiert, linear"], ["Verallgemeinerung", "auf Theorie / Typen", "auf eine Population"]] },
  logik: { layers: [["Theorie & Vorwissen", "Forschungsstand, Leitfaden"], ["Kategorien", "Codes & Subcodes"], ["Material", "Transkripte, Notizen"]],
    l: { ableiten: "ableiten", anwenden: "anwenden", buendeln: "bündeln", verall: "verallgemeinern", haupt: ["Haupt-", "kategorien"], sub: ["Sub-", "kategorien"], schaerfen: "schärfen", ab1: "Überraschung → Hypothese", ab2: "am Material prüfen" },
    aria: "Schaubild ",
    txt: { de: "<b>Deduktiv:</b> Die Theorie gibt Kategorien vor, du wendest sie mit einem Kodierleitfaden auf das Material an.", in: "<b>Induktiv:</b> Aus Textstellen werden Codes, aus Codes Kategorien, aus Kategorien Konzepte.", mix: "<b>Deduktiv-induktiv:</b> Hauptkategorien kommen aus Theorie oder Leitfaden (blau), Subkategorien entstehen am Material (violett).", ab: "<b>Abduktiv:</b> Ein überraschender Befund verlangt eine neue Erklärung, die du am Material prüfst – ein Kreislauf." } },
  spek: { axis: ["offen", "halboffen", "strukturiert"], cap: "Punkt = typischer Strukturierungsgrad, gestrichelt = üblicher Spielraum.", wissen: "Wissen:", take: " Im Kompass übernehmen" },
  karte: { aria: "Landkarte der Auswertungsverfahren", x: ["◀ deduktiv", "induktiv ▶"], y: ["beschreibend ▶", "◀ rekonstruktiv"], cap: "Tippe auf einen Punkt, um das Verfahren zu sehen." },
  prozess: { P: [["Fragestellung & Vorwissen", "Frage präzisieren, Vorwissen offenlegen", "Projekt-Memo"], ["Sampling & Feldzugang", "Wer, wie viele, warum?", ""], ["Leitfaden & Pretest", "SPSS-Prinzip, Probeinterview", ""], ["Erhebung", "Interview + Postskript", "Dokument-Memo"],
      ["Transkription", "Regeln, Pseudonymisierung, Zeitmarken", ""], ["Import & Segmente", "Text einfrieren, Variablen", "Import"], ["Kodieren & Kategorien", "deduktiv / induktiv", "Codebaum, Kodierleitfaden"], ["Interpretieren", "Memos, Zusammenfassungen", "Memos, Mayring, Summary Grid"],
      ["Fallübergreifend analysieren", "Vergleiche, Muster, Typen", "Matrix, Abfrage, Grafiken"], ["Bericht & Methodenteil", "belegen, dokumentieren", "Bericht, Protokoll, REFI-QDA"]],
    loop: "↻ Bei Grounded Theory wechseln sich Erhebung und Auswertung ab (theoretisches Sampling)." },
  baum: { T: [["#E69F00", "Berufsweg", 12, [["KMU", 7], ["Konzern", 4]]], ["#009E73", "Teamklima", 18, [["Unterstützung", 11], ["Konflikte", 5]]], ["#CC79A7", "Motivation", 9, [["intrinsisch", 6], ["extrinsisch", 3]]]],
    cap: "So sieht der Codebaum in jellyqda aus: Hauptcode voll gefärbt, Subcodes mit Rahmen am farbigen Faden. Σ zählt die Codings inklusive Subcodes." },
  mayring: { D: [["„Also ich war fünf Jahre in so ’nem kleinen Betrieb, da musste man halt alles machen, von Buchhaltung bis Kundengespräch.“", "Fünf Jahre im Kleinbetrieb, musste alle Aufgaben übernehmen", "Breites Aufgabenspektrum im KMU", 0],
      ["„Was mir wirklich gefehlt hat, war jemand, den man mal fragen kann, so ’ne Mentorin oder so.“", "Hat eine Ansprechperson/Mentorin vermisst", "Fehlende Unterstützung durch Mentoring", 1],
      ["„Bei uns im Team, da hilft jeder jedem, das ist echt das, was mich hält.“", "Gegenseitige Hilfe im Team hält sie im Job", "Team als Bindungsfaktor", 2],
      ["„Ehrlich gesagt, ohne die Kolleginnen wär ich längst weg.“", "Würde ohne Kolleginnen kündigen", "Team als Bindungsfaktor", 2]],
    K: [["Aufgabenvielfalt im KMU", "#E69F00"], ["Unterstützungsbedarf", "#56B4E9"], ["Team als Bindungsfaktor", "#009E73"]],
    L: ["Original", "Paraphrase", "Generalisierung", "Reduktion"], th: ["Textstelle", "Paraphrase", "Generalisierung", "Kategorie"],
    cap: ["Vier Textstellen aus einem (fiktiven) Interview.", "Z1 Paraphrase: Inhalt knapp in eigenen Worten, ohne Ausschmückungen.", "Z2 Generalisierung: auf ein einheitliches Abstraktionsniveau heben. Die beiden letzten Stellen werden gleich!", "Z3/Z4 Reduktion: Bedeutungsgleiches streichen, Ähnliches bündeln – aus vier Stellen werden drei Kategorien. In jellyqda: das sind deine Codes."] },
  kreis: { P: [["Initiierende Textarbeit", "Lesen, wichtige Stellen markieren, Memos und erste Fallzusammenfassungen schreiben.", "Memos, Dokument-Memos"], ["Hauptkategorien entwickeln", "Meist aus Forschungsfrage, Theorie und Leitfaden.", "+ Code, Kodierleitfaden"], ["Erster Kodierprozess", "Das gesamte Material mit den Hauptkategorien kodieren.", "Kodier-Leiste, Strg+1…9"],
      ["Subkategorien induktiv bilden", "Alle Stellen einer Hauptkategorie zusammenstellen und Subkategorien am Material bilden.", "Codings eines Codes, + Subcode, In vivo"], ["Zweiter Kodierprozess", "Das Material mit dem ausdifferenzierten System erneut kodieren.", "Umkodieren in der Coding-Leiste"],
      ["Einfache & komplexe Analysen", "Kategorienbasiert, fallbezogen, Zusammenhänge, Fallvergleiche.", "Matrix, Abfrage, Grafiken"], ["Verschriftlichen & dokumentieren", "Ergebnisse darstellen, Vorgehen nachvollziehbar machen.", "Bericht, Codebuch, Protokoll"]],
    center: ["Forschungs-", "frage(n)"], phase: "Phase ", aria: "Sieben Phasen nach Kuckartz" },
  transkript: '<div class="transcript">' +
    '<div><span class="ts">[00:01:12]</span> <span class="sp">I:</span> Erzählen Sie doch mal, wie Sie zu <span class="ps">[Firma A]</span> gekommen sind.</div>' +
    '<div><span class="ts">[00:01:20]</span> <span class="sp">B3:</span> Ja, also (.) das war eigentlich Zufall. <span class="pa">(lacht)</span> Ich hab in <span class="ps">[Stadt B]</span> studiert und …</div>' +
    '<div><span class="ts">[00:02:47]</span> <span class="sp">I:</span> Wie war das dann am Anfang im Team?</div></div>' +
    '<div class="cap"><span style="color:var(--accent2)">■</span> Zeitmarke &nbsp; <span style="color:var(--accent)">■</span> Sprecherkürzel – daraus bildet jellyqda mit <code>segments = "speaker"</code> je Redebeitrag ein Segment. &nbsp; <span style="color:var(--warn)">■</span> Pseudonym in eckigen Klammern.</div>'
};
