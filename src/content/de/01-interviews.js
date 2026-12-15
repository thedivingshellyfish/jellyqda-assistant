/* jellyqda Assistant :: content/de/01-interviews.js
   Interviewformen (IV) und Grade der Offenheit (ST).
   st = Passung zu einem Offenheitsgrad, lg = Passung zu einer Auswertungslogik
   (2 passt gut, 1 möglich, 0 eher nicht); good/ok = typische Auswertungsverfahren;
   pos = Bereich auf der Achse offen (0) … strukturiert (1). */

// st = Passung zum Strukturierungsgrad (2 passt gut, 1 möglich, 0 eher nicht)
// lg = Passung zur Auswertungslogik; good/ok = typische Auswertungsverfahren
const IV = {
  pzi: {
    em: "🎯", name: "Problemzentriertes Interview", by: "Witzel",
    short: "Subjektive Sicht auf ein gesellschaftlich relevantes Problem – Erzählen und gezieltes Nachfragen im Wechsel.",
    wissen: "Erfahrungen, Sichtweisen und Handlungsbegründungen der Befragten zu einem klar umrissenen Problem.",
    pos: [.42, .52],
    st: { offen: 1, halboffen: 2, strukturiert: 0 },
    stNote: { offen: "Geht, wenn du den Leitfaden nur als Gedächtnisstütze im Kopf hast – das PZI braucht aber dein Vorwissen als Rahmen.", halboffen: "Genau dafür gemacht: Leitfaden als Gerüst, Erzählungen bekommen Raum.", strukturiert: "Feste Fragen verhindern die Nachfragen (Sondierungen), von denen das PZI lebt." },
    lg: { de: 1, in: 1, mix: 2, ab: 1 },
    lgNote: "Witzel beschreibt das PZI ausdrücklich als Wechselspiel von Induktion und Deduktion – deduktiv-induktiv ist der Normalfall.",
    ablauf: [["Kurzfragebogen", "Sozialdaten vorab, damit sie das Gespräch nicht stören"], ["Erzählaufforderung", "offener Einstieg ins Problemfeld"], ["Allgemeine Sondierung", "Erzählungen vertiefen: „Wie war das genau?“"], ["Spezifische Sondierung", "Zurückspiegeln, Verständnisfragen, ggf. Konfrontation"], ["Ad-hoc-Fragen", "Leitfadenthemen, die noch fehlen"], ["Postskript", "direkt danach: Eindrücke, Atmosphäre, Auffälligkeiten"]],
    achten: ["Dein Vorwissen ist erlaubt und gewollt – aber als <b>sensibilisierendes Konzept</b>, nicht als Hypothesen, die du abfragst.", "Der Leitfaden ist eine Gedächtnisstütze, kein Fragebogen: Halte die Reihenfolge flexibel.", "Verständnisfragen und Zurückspiegeln nicht suggestiv formulieren („Sie meinen also, dass …?“ sparsam einsetzen).", "Postskript gleich nach dem Gespräch schreiben – es wird später ein Dokument-Memo in jellyqda."],
    auswertung: "Hauptkategorien kannst du aus den Leitfadenthemen ableiten, Subkategorien entstehen am Material. Typisch: inhaltlich strukturierende QIA nach Kuckartz oder eine Kombination aus Mayrings strukturierender und zusammenfassender Analyse.",
    good: ["kuckartz_s", "mayring_s", "mayring_z", "thema"], ok: ["gt", "kuckartz_t", "kuckartz_e", "flick"]
  },
  exp_theo: {
    em: "🧠", name: "Theoriegenerierendes Experteninterview", alt: "auch „theoretisierendes“ Experteninterview", by: "Bogner, Littig & Menz; Meuser & Nagel",
    short: "Expert:innen als Träger:innen von Deutungswissen – Ziel ist eine Theorie über ihre Sichtweisen und Handlungslogiken.",
    wissen: "Deutungswissen: subjektive Relevanzen, Regeln, Sichtweisen und Interpretationen der Expert:innen – oft implizit, nicht einfach abfragbar.",
    pos: [.4, .55],
    st: { offen: 1, halboffen: 2, strukturiert: 0 },
    stNote: { offen: "Möglich, wenn du sehr explorativ arbeitest – aber ohne Leitfaden wird der Vergleich zwischen Expert:innen schwer.", halboffen: "Passt: Der Leitfaden sichert Vergleichbarkeit und kompetentes Auftreten, lässt aber Raum für Deutungen.", strukturiert: "Deutungswissen zeigt sich in Begründungen und Beispielen – feste Fragen schneiden genau das ab." },
    lg: { de: 0, in: 2, mix: 2, ab: 1 },
    lgNote: "Theorie soll aus dem Material entstehen. Induktiv oder deduktiv-induktiv (Hauptthemen aus dem Leitfaden, Konzepte am Material) passen; rein deduktiv widerspricht dem Ziel.",
    ablauf: [["Feldzugang & Rolle", "Wer ist warum Expert:in? Sampling begründen"], ["Einstieg", "Funktion, Aufgaben, Werdegang"], ["Leitfadenblöcke", "offene Fragen zu Problemsichten und Entscheidungen"], ["Nachfragen", "Begründungen, Beispiele, Gegenbeispiele"], ["Abschluss", "„Was haben wir nicht angesprochen?“"], ["Postskript", "Interaktion & Rollenzuschreibung notieren"]],
    achten: ["Frag nicht nur nach Fakten („Wie läuft X ab?“), sondern nach <b>Begründungen und Bewertungen</b> („Warum halten Sie das für sinnvoll?“) – dort steckt das Deutungswissen.", "Reflektiere, als was dich die Expert:innen wahrnehmen (Co-Expert:in, Laie, Kritiker:in …) – das prägt die Antworten. Ins Postskript damit.", "Kleine Felder = hohe Wiedererkennbarkeit: Funktion, Organisation und Anekdoten konsequent pseudonymisieren.", "Den Expert:innen-Status im Methodenteil begründen (Wissen kraft Position, Erfahrung, Zuständigkeit)."],
    auswertung: "Ziel ist Konzept- und Theoriebildung: textnah kodieren (auch in vivo), dann thematisch über alle Interviews vergleichen und schrittweise abstrahieren. Klassisch ist die Auswertung nach Meuser & Nagel; auch Grounded Theory oder Kuckartz mit starkem induktiven Anteil passen.",
    good: ["meuser", "gt", "kuckartz_s"], ok: ["mayring_z", "thema", "kuckartz_t"]
  },
  exp_sys: {
    em: "🗂️", name: "Systematisierendes Experteninterview", by: "Bogner, Littig & Menz; Gläser & Laudel",
    short: "Expert:innen als Quelle für exklusives Fakten- und Prozesswissen – möglichst vollständig und vergleichbar.",
    wissen: "Technisches Wissen und Prozesswissen: Abläufe, Zuständigkeiten, Ereignisse, die nur sie kennen.",
    pos: [.6, .78],
    st: { offen: 0, halboffen: 2, strukturiert: 1 },
    stNote: { offen: "Ohne Leitfaden fehlen dir am Ende Informationen, die du systematisch brauchst.", halboffen: "Passt: Leitfaden aus der Theorie, Raum für Nachfragen zu Details.", strukturiert: "Möglich, wenn das Feld schon gut bekannt ist – du verlierst aber unerwartete Informationen." },
    lg: { de: 2, in: 0, mix: 2, ab: 0 },
    lgNote: "Du suchst Informationen zu theoretisch bestimmten Dimensionen – deduktiv mit offenem Kategoriensystem (neue Ausprägungen dürfen dazukommen).",
    ablauf: [["Theorie & Variablen", "Was genau musst du wissen?"], ["Leitfaden", "Themenblöcke je Dimension"], ["Interview", "gezielt, aber mit Detailnachfragen"], ["Prüfen", "Widersprüche zwischen Quellen notieren"]],
    achten: ["Leitfaden theoriebasiert und vollständig – jede Frage sollte einer Untersuchungsdimension zugeordnet sein.", "Angaben verschiedener Expert:innen vergleichen (Triangulation), Widersprüche in Memos festhalten.", "Nicht zu früh nach Bewertungen fragen, sonst färbt das die Faktenschilderung."],
    auswertung: "Informationen werden entlang vorab definierter Kategorien aus dem Text gezogen (Extraktion nach Gläser & Laudel) – das Kategoriensystem bleibt offen für neue Ausprägungen. Alternativ Mayrings strukturierende Inhaltsanalyse.",
    good: ["glaeser", "mayring_s", "kuckartz_s"], ok: ["kuckartz_e", "meuser"]
  },
  exp_expl: {
    em: "🧭", name: "Exploratives Experteninterview", by: "Bogner, Littig & Menz",
    short: "Erste Orientierung in einem neuen Feld – oft als Vorstudie für Leitfaden oder Hypothesen.",
    wissen: "Kontextwissen über ein noch unbekanntes Feld: Wer ist wichtig? Welche Themen gibt es?",
    pos: [.2, .5],
    st: { offen: 2, halboffen: 2, strukturiert: 0 },
    stNote: { offen: "Passt: Du weißt noch wenig – lass dir das Feld erklären.", halboffen: "Passt: Ein grober Themenleitfaden hilft, nichts Wichtiges zu vergessen.", strukturiert: "Zu früh: Für feste Fragen kennst du das Feld noch nicht gut genug." },
    lg: { de: 0, in: 2, mix: 1, ab: 1 },
    lgNote: "Explorativ heißt: Themen aus dem Material gewinnen – induktiv.",
    ablauf: [["Feld skizzieren", "Akteure, Themen, Begriffe"], ["Offenes Gespräch", "grobe Themenliste"], ["Notizen / Protokoll", "Transkript nicht immer nötig"], ["Ergebnis", "Leitfaden oder Fragestellung schärfen"]],
    achten: ["Als Vorstudie kennzeichnen – die Ergebnisse tragen meist nicht als eigenständiger Befund.", "Breit fragen, Begriffe des Feldes sammeln (sie werden später deine In-vivo-Codes).", "Ein ausführliches Gesprächsprotokoll kann reichen – in jellyqda importierst du es wie ein Transkript."],
    auswertung: "Themen und Begriffe induktiv sammeln und ordnen, z. B. zusammenfassend nach Mayring oder mit einer thematischen Analyse. Ergebnis ist oft ein besserer Leitfaden.",
    good: ["mayring_z", "thema", "kuckartz_s"], ok: ["gt"]
  },
  narrativ: {
    em: "📖", name: "Narratives Interview", by: "Schütze",
    short: "Eine große Stegreiferzählung, z. B. die eigene Lebensgeschichte – die Befragten bestimmen Struktur und Relevanzen.",
    wissen: "Erfahrungsaufschichtung und Prozessstrukturen des Lebenslaufs, wie sie sich in der Erzählung zeigen.",
    pos: [.02, .14],
    st: { offen: 2, halboffen: 0, strukturiert: 0 },
    stNote: { offen: "Nur so: Die Erzählung darf nicht durch Fragen gesteuert werden.", halboffen: "Ein Leitfaden im Hauptteil zerstört die Stegreiferzählung. Nachfragen gibt es erst danach.", strukturiert: "Widerspricht dem Verfahren grundsätzlich." },
    lg: { de: 0, in: 1, mix: 0, ab: 2 },
    lgNote: "Narrative Interviews werden meist rekonstruktiv (sequenziell, abduktiv) ausgewertet. Reine Kategorienzuordnung zerschneidet die Erzählung.",
    ablauf: [["Erzählaufforderung", "eine einzige, gut vorbereitete Eingangsfrage"], ["Haupterzählung", "nicht unterbrechen, nur aktiv zuhören"], ["Immanente Nachfragen", "an Lücken der Erzählung anknüpfen"], ["Exmanente Nachfragen", "eigene Themen, Warum-Fragen"], ["Bilanzierung", "Eigentheorien der Erzählenden"]],
    achten: ["Erzählaufforderung im Pretest prüfen – sie entscheidet über das ganze Interview.", "Pausen aushalten, nicht unterbrechen, keine Bewertungen.", "Viel Zeit einplanen; genau transkribieren (Pausen, Abbrüche, Betonungen), weil die Analyse an der Form ansetzt.", "Interpretation möglichst in einer Gruppe (Interpretationswerkstatt)."],
    auswertung: "Narrationsanalyse: Textsorten unterscheiden (Erzählung, Beschreibung, Argumentation), Sequenz für Sequenz interpretieren, dann kontrastiv vergleichen. jellyqda hilft beim Markieren der Sequenzen und mit Memos – die eigentliche Interpretation passiert im Kopf und in der Gruppe.",
    good: ["narration", "rosenthal", "gt", "doku"], ok: ["ohe", "thema"]
  },
  episodisch: {
    em: "🧩", name: "Episodisches Interview", by: "Flick",
    short: "Verbindet Erzählungen konkreter Situationen mit Fragen nach Begriffen und Definitionen.",
    wissen: "Episodisches Wissen (Erlebtes in Situationen) und semantisches Wissen (Begriffe, Zusammenhänge).",
    pos: [.3, .5],
    st: { offen: 1, halboffen: 2, strukturiert: 0 },
    stNote: { offen: "Geht, aber der gezielte Wechsel zwischen Erzählung und Begriffsfrage braucht einen Leitfaden.", halboffen: "Passt: Leitfaden mit Erzählaufforderungen und Definitionsfragen.", strukturiert: "Situationserzählungen brauchen Raum – feste Fragen sind zu eng." },
    lg: { de: 1, in: 1, mix: 2, ab: 1 },
    lgNote: "Flicks thematisches Kodieren arbeitet fallbezogen und dann vergleichend mit einer am Material entwickelten thematischen Struktur – meist deduktiv-induktiv.",
    ablauf: [["Interviewprinzip erklären", "„Ich bitte Sie immer wieder, Situationen zu erzählen“"], ["Erzählaufforderungen", "„Erzählen Sie eine Situation, in der …“"], ["Begriffsfragen", "„Was verbinden Sie mit …?“"], ["Alltag & Wandel", "Routinen, Veränderungen"], ["Abschluss", "Feedback, Postskript"]],
    achten: ["Das Prinzip zu Beginn erklären, sonst erzählen Befragte nur abstrakt.", "Bewusst zwischen Situation und Definition wechseln.", "Nach konkreten Beispielen fragen, wenn Antworten allgemein bleiben."],
    auswertung: "Thematisches Kodieren (Flick): erst jeden Fall kurz beschreiben und einzeln kodieren, dann eine gemeinsame thematische Struktur bilden und Fälle vergleichen – Summary-Grid und Fallvergleich in jellyqda passen dazu.",
    good: ["flick", "kuckartz_s", "thema"], ok: ["mayring_z", "gt"]
  },
  fokussiert: {
    em: "🎬", name: "Fokussiertes Interview", by: "Merton & Kendall",
    short: "Alle Befragten erleben denselben Stimulus (Film, Text, Situation) – das Interview fragt nach den Reaktionen darauf.",
    wissen: "Subjektive Reaktionen und Deutungen zu einem gemeinsamen, vorher analysierten Stimulus.",
    pos: [.5, .72],
    st: { offen: 0, halboffen: 2, strukturiert: 1 },
    stNote: { offen: "Ohne Leitfaden verlierst du den Bezug zum Stimulus.", halboffen: "Passt: Leitfaden aus der Stimulus-Analyse, offen für unerwartete Reaktionen.", strukturiert: "Möglich, aber Merton & Kendall betonen ausdrücklich Nicht-Beeinflussung und Breite." },
    lg: { de: 2, in: 1, mix: 2, ab: 0 },
    lgNote: "Aus der Analyse des Stimulus entstehen Annahmen und Kategorien – oft deduktiv oder deduktiv-induktiv.",
    ablauf: [["Stimulus analysieren", "Annahmen über Wirkungen"], ["Leitfaden", "aus der Analyse"], ["Stimulus zeigen", "gemeinsame Situation"], ["Interview", "unstrukturiert → zunehmend strukturiert"]],
    achten: ["Gütekriterien nach Merton & Kendall: Nicht-Beeinflussung, Spezifität, Erfassung eines breiten Spektrums, Tiefgründigkeit.", "Spezifische Reaktionen erfragen („Welche Szene …?“), nicht allgemeine Meinungen."],
    auswertung: "Kategorien aus der Stimulus-Analyse vorab festlegen (strukturierend), unerwartete Reaktionen induktiv ergänzen.",
    good: ["mayring_s", "kuckartz_s"], ok: ["thema", "kuckartz_e"]
  },
  leitfaden: {
    em: "📋", name: "Leitfadeninterview (allgemein)", alt: "halbstandardisiertes / teilstrukturiertes Interview", by: "Helfferich u. a.",
    short: "Der Allrounder in Abschlussarbeiten: Themenblöcke, offene Fragen, flexible Nachfragen.",
    wissen: "Erfahrungen, Einschätzungen und Begründungen zu vorab festgelegten Themen.",
    pos: [.45, .8],
    st: { offen: 0, halboffen: 2, strukturiert: 1 },
    stNote: { offen: "Dann ist es eher ein narratives Interview – überlege, ob das zu deiner Frage passt.", halboffen: "Passt: so offen wie möglich, so strukturierend wie nötig.", strukturiert: "Möglich, wenn Vergleichbarkeit wichtiger ist als Tiefe." },
    lg: { de: 1, in: 1, mix: 2, ab: 0 },
    lgNote: "Leitfadenthemen liefern Hauptkategorien, Antworten liefern Subkategorien – deduktiv-induktiv ist naheliegend.",
    ablauf: [["Leitfaden nach SPSS", "Sammeln, Prüfen, Sortieren, Subsumieren"], ["Pretest", "mind. ein Probeinterview"], ["Interview", "Erzählaufforderung je Block, dann Nachfragen"], ["Postskript", "direkt danach"]],
    achten: ["Leitfaden mit dem SPSS-Prinzip (Helfferich) entwickeln: Fragen <b>s</b>ammeln, <b>p</b>rüfen, <b>s</b>ortieren, <b>s</b>ubsumieren.", "Offene Erzählaufforderungen statt Ja/Nein-Fragen.", "Leitfaden im Pretest testen und anpassen – Änderungen dokumentieren."],
    auswertung: "Inhaltlich strukturierende QIA (Kuckartz) oder strukturierende QIA (Mayring) mit induktiven Ergänzungen.",
    good: ["kuckartz_s", "mayring_s", "mayring_z", "thema"], ok: ["kuckartz_t", "kuckartz_e", "gt", "glaeser"]
  },
  gruppe: {
    em: "👥", name: "Gruppendiskussion / Fokusgruppe", by: "Bohnsack; Lamnek",
    short: "Mehrere Personen diskutieren zu einem Grundreiz – sichtbar werden kollektive Orientierungen oder ein Meinungsspektrum.",
    wissen: "Kollektive Orientierungen (Gruppendiskussion) oder Meinungsvielfalt (Fokusgruppe).",
    pos: [.12, .5],
    st: { offen: 2, halboffen: 2, strukturiert: 0 },
    stNote: { offen: "Passt für Gruppendiskussionen: die Selbstläufigkeit ist das Ziel.", halboffen: "Passt für Fokusgruppen mit Moderationsleitfaden.", strukturiert: "Reihum feste Fragen = mehrere Einzelinterviews, die Gruppe geht verloren." },
    lg: { de: 1, in: 2, mix: 2, ab: 2 },
    lgNote: "Kollektive Orientierungen werden rekonstruktiv ausgewertet (dokumentarische Methode); Fokusgruppen meist inhaltsanalytisch.",
    ablauf: [["Grundreiz", "offene Eingangsfrage oder Stimulus"], ["Selbstläufige Diskussion", "Moderation hält sich zurück"], ["Immanente Nachfragen", "an Themen anknüpfen, die die Gruppe selbst aufgebracht hat"], ["Exmanente Nachfragen", "fehlende Themen"]],
    achten: ["Klar entscheiden: Ist die Gruppe oder die einzelne Person die Analyseeinheit?", "Transkript mit eindeutigen Sprecherkürzeln (Am, Bf …) – in jellyqda werden daraus Segmente.", "Zurückhaltend moderieren, Vielredende freundlich bremsen."],
    auswertung: "Rekonstruktiv mit der dokumentarischen Methode (formulierende und reflektierende Interpretation) oder inhaltsanalytisch nach Kuckartz bei Fokusgruppen.",
    good: ["doku", "kuckartz_s", "thema"], ok: ["mayring_z", "mayring_s"]
  }
};

/* ---------- Offenheit ---------- */
const ST = {
  offen: {
    em: "🌊", name: "Offen (narrativ)", short: "Eine Erzählaufforderung, kaum Vorgaben. Die Befragten strukturieren selbst.",
    frage: "„Erzählen Sie doch bitte, wie es dazu kam, dass Sie … – alles, was Ihnen wichtig ist.“",
    folgen: ["Material ist sehr unterschiedlich lang und aufgebaut; Themen tauchen an unvorhersehbaren Stellen auf.", "Induktive oder rekonstruktive Auswertung liegt nahe.", "Ein vorab festes Kategoriensystem passt selten."],
    seg: "Segmente nach <b>Absätzen</b> (oder später von Hand nach Sinnabschnitten) – Sprecherwechsel sind selten, die Redebeiträge riesig.",
    segmode: "blankline", lg: { de: 0, in: 2, mix: 1, ab: 2 }
  },
  halboffen: {
    em: "🧵", name: "Halboffen (leitfadengestützt)", short: "Leitfaden mit Themenblöcken und offenen Fragen, Reihenfolge flexibel, Nachfragen erlaubt.",
    frage: "„Wie erleben Sie die Zusammenarbeit im Team?“ – danach: „Können Sie ein Beispiel erzählen?“",
    folgen: ["Leitfadenthemen liefern ein Gerüst für Hauptkategorien, die Antworten liefern Subkategorien.", "Achtung: Antworten zu einem Thema stehen nicht nur bei „ihrer“ Frage – das ganze Interview kodieren, nicht nur Frage-Antwort-Paare.", "Deduktiv-induktiv ist der Normalfall."],
    seg: "Segmente nach <b>Sprecherwechsel</b> (<code>[00:01:12] B: …</code>) – jede Antwort ein Segment.",
    segmode: "speaker", lg: { de: 1, in: 2, mix: 2, ab: 1 }
  },
  strukturiert: {
    em: "🧱", name: "Strukturiert (fester Leitfaden)", short: "Feste Fragen in fester Reihenfolge, ggf. mit Antwortvorgaben.",
    frage: "„Frage 4: Wie zufrieden sind Sie mit … – bitte begründen Sie kurz.“",
    folgen: ["Hohe Vergleichbarkeit, wenig Tiefe und Überraschung.", "Deduktive Kategorien liegen nahe; Häufigkeiten werden verführerisch – sie bleiben aber qualitativ zu deuten.", "Nahe an der standardisierten Befragung: prüfen, ob ein Fragebogen nicht besser passt."],
    seg: "Segmente nach <b>Sprecherwechsel</b>; jede Antwort ist einer Frage zugeordnet.",
    segmode: "speaker", lg: { de: 2, in: 1, mix: 1, ab: 0 }
  }
};
