/* jellyqda Assistant :: content/de/11-diagram-texts-analysis.js
   Texte der neueren Schaubilder (Zeichnung: js/05-diagrams-analysis.js):
     prozess   Forschungsprozess: P = Phasen { t Titel, s Kurztext, what, tip, jq },
               loop = erste und letzte Phase der Schleife im zirkulären Modus
     woerter   Worthäufigkeiten + Stichwort im Kontext; stop = Füllwörter
     abfrage   Abfrage mit UND / ODER / NICHT; say() baut den Satz zur Abfrage
     grafiken  Heatmap, Netzwerk, Portraits; read = „So liest du das“ je Reiter
     kappa     Intercoder-Rechner; rate = Stufen nach Landis & Koch (1977)
     guete     Gütekriterien nach Steinke: C = { em, t, what, how, jq }
   Funktionen (z. B. hits, say) bekommen Zahlen oder Namen und geben Text zurück. */

Object.assign(VISTX, {
  prozess: {
    modes: ["Linear geplant", "Zirkulär (z. B. Grounded Theory)"], tipL: "Tipp", loop: [1, 8],
    loopTxt: "Bei Grounded Theory – und oft auch sonst – gehst du diese Schritte mehrmals durch: erheben, auswerten, dann gezielt neue Fälle auswählen (theoretisches Sampling), bis neue Interviews nichts Neues mehr bringen (Sättigung).",
    P: [
      { t: "Fragestellung & Vorwissen", s: "Was willst du wissen – und was weißt du schon?",
        what: "Formuliere deine Forschungsfrage so konkret, dass du am Ende sagen kannst, ob du sie beantwortet hast. Schreib dazu auf, was du schon vermutest – nicht, um es zu bestätigen, sondern um es im Blick zu behalten.",
        tip: "Wie-Fragen passen gut zu qualitativer Forschung: „Wie erleben …?“, „Wie gehen … mit … um?“", jq: "Projekt-Memo „Mein Vorwissen“" },
      { t: "Sampling & Feldzugang", s: "Wen fragst du, wie viele, warum?",
        what: "Überleg dir, welche Personen dir unterschiedliche Blickwinkel auf deine Frage geben. In der qualitativen Forschung zählt nicht die Menge, sondern die Vielfalt der Fälle.",
        tip: "Plane Zeit für den Zugang ein – Anfragen, Rückmeldungen und Termine dauern oft länger als die Interviews selbst.", jq: "Dokument-Variablen (z. B. Rolle) für den späteren Fallvergleich" },
      { t: "Leitfaden & Pretest", s: "Fragen sammeln, sortieren, ausprobieren",
        what: "Sammle alle Fragen, die dir einfallen, prüfe und sortiere sie (SPSS-Prinzip nach Helfferich). Probier den Leitfaden dann in einem Probeinterview aus.",
        tip: "Hör dir das Probeinterview an: Wo redest du zu viel, wo kommen nur kurze Antworten?", jq: "" },
      { t: "Erhebung", s: "Interviews führen, Postskript schreiben",
        what: "Führe die Interviews, nimm sie auf und schreib direkt danach ein Postskript: Stimmung, Auffälligkeiten, alles, was nicht auf der Aufnahme ist.",
        tip: "Fang schon nach den ersten Interviews mit der Auswertung an – so merkst du früh, ob dein Leitfaden trägt.", jq: "Postskript als Dokument-Memo" },
      { t: "Transkription", s: "Aus Gesprochenem wird Text",
        what: "Leg Transkriptionsregeln fest, schreib die Aufnahmen ab und pseudonymisiere Namen, Orte und Organisationen.",
        tip: "Rechne mit einem Vielfachen der Interviewdauer. Spracherkennung auf deinem eigenen Rechner kann helfen, ersetzt aber das Korrekturhören nicht.", jq: "Zeitmarken und Sprecherkürzel → ein Segment je Sprecherbeitrag" },
      { t: "Import & Segmente", s: "Die Transkripte kommen in jellyqda",
        what: "Importiere die Transkripte. jellyqda friert den Text ein, damit Markierungen nie verrutschen, und teilt ihn in Segmente – nach Absätzen oder Sprecherwechseln.",
        tip: "Pseudonymisiere vor dem Import – danach ist der Text bewusst unveränderlich.", jq: "Import, Variablen, Segmente" },
      { t: "Kodieren & Kategorien", s: "Textstellen bekommen Codes",
        what: "Ordne Textstellen Codes zu – deduktiv aus Theorie oder Leitfaden, induktiv aus dem Material oder beides. Halte in einem Kodierleitfaden fest, was jede Kategorie meint.",
        tip: "Mach einen Probedurchlauf mit 10–50 % des Materials und überarbeite danach die Kategorien.", jq: "Codebaum, Kodierleitfaden, Intercoder" },
      { t: "Interpretieren", s: "Was bedeutet das für deine Frage?",
        what: "Fasse zusammen, paraphrasiere, schreib Memos: Was sagt eine Stelle über deine Frage aus? Hier entsteht der eigentliche Erkenntnisgewinn.",
        tip: "Schreib ein Memo, sobald dir etwas auffällt – später ist die Idee weg.", jq: "Memos, Mayring-Tabelle, Summary-Grid" },
      { t: "Fallübergreifend analysieren", s: "Muster über alle Fälle",
        what: "Vergleiche Fälle und Gruppen, such Muster und Zusammenhänge zwischen Kategorien. Zahlen und Grafiken zeigen dir, wo du genauer lesen solltest.",
        tip: "Geh von jedem Muster zurück zu den Textstellen – ein Befund braucht Belege.", jq: "Code-Matrix, Abfrage, Grafiken, Worthäufigkeiten" },
      { t: "Bericht & Methodenteil", s: "Ergebnisse zeigen, Vorgehen offenlegen",
        what: "Stell deine Ergebnisse mit Zitaten dar und beschreib Schritt für Schritt, wie du vorgegangen bist – so können andere deine Analyse nachvollziehen.",
        tip: "Codebuch, Kodierleitfaden und Protokoll gehören in den Anhang – das erfüllt gleich mehrere Gütekriterien.", jq: "Bericht, Codebuch, Protokoll, REFI-QDA" }
    ]
  },

  woerter: {
    stopLbl: "Füllwörter ausblenden", top: "Häufigste Wörter im Beispiel", kwic: "Stichwort im Kontext", pick: "Tippe ein Wort an, um alle Stellen zu sehen.",
    capOn: "Ohne Füllwörter bleiben die Wörter übrig, die etwas über den Inhalt sagen.",
    capOff: "Mit Füllwörtern stehen „die“, „ich“ und „bin“ ganz oben – das sagt wenig über den Inhalt.",
    kwicCap: "Jede Fundstelle mit ihrer Umgebung. Achte auf Wortformen: „Dienste“, „Diensten“ und „Dienstplan“ zählen getrennt.",
    stop: ["der", "die", "das", "dem", "den", "des", "und", "ich", "mit", "uns", "zu", "mal", "wenn", "ist", "bin", "mir", "eher", "viel", "viele", "für", "meine", "mich", "unter",
      "am", "nach", "nur", "einfach", "ohne", "kann", "über", "alles", "im", "wir", "auf", "zum", "ganzen", "in", "eigentlich", "drei", "stück", "woche", "kaum", "sie", "es", "ein", "eine", "nicht", "so", "macht"]
  },

  abfrage: {
    short: ["egal", "UND", "ODER", "NICHT"],
    how: "Tippe einen Code mehrmals an: egal → <b>UND</b> (muss vorkommen) → <b>ODER</b> (mindestens einer davon) → <b>NICHT</b> (darf nicht vorkommen).",
    unit: ["im selben Segment", "im selben Interview"], allRoles: "alle Rollen",
    empty: "Wähle mindestens einen Code mit UND oder ODER.",
    say: (all, any, none, unit, role) => "Stellen " + (unit === "doc" ? "(ganze Interviews) " : "") + "mit " +
      [all.length ? all.join(" UND ") : "", any.length ? (all.length ? "und mindestens einem von " : "mindestens einem von ") + any.join(" / ") : ""].filter(Boolean).join(" ") +
      (none.length ? ", aber OHNE " + none.join(" / ") : "") + (role ? " – nur " + role : "") + ".",
    hits: (n, of, unit) => n + " von " + of + (unit === "doc" ? " Interviews" : " Segmenten") + " passen"
  },

  grafiken: {
    tabs: ["Heatmap", "Netzwerk", "Portraits"],
    heatCap: "Jede Zelle zählt die Segmente, in denen beide Codes vorkommen. Je dunkler, desto häufiger. Tippe eine Zelle an.",
    cellTwo: (a, b, n) => a + " + " + b + ": " + n + (n === 1 ? " Segment" : " Segmente"),
    cellOne: (a, n) => a + " kommt in " + n + (n === 1 ? " Segment" : " Segmenten") + " vor",
    netCap: "Punkte = Codes (größer = häufiger), Linien = Codes, die im selben Segment vorkommen (dicker = öfter).",
    min: (m) => m === 1 ? "alle Linien" : "nur ab " + m + "-mal",
    portCap: "Jedes Interview als Streifen, ein Feld je Segment in den Farben seiner Codes – von Anfang bis Ende.",
    readT: "So liest du das",
    read: {
      heat: "Belastung und Familie stehen zweimal im selben Segment: In A sieht die Familie die Person kaum, in B ist sie nach dem Dienst zu müde für die Familie. Diese Bedeutung zeigen erst die Stellen – die Zahl sagt dir, wo du lesen solltest, nicht, was es bedeutet.",
      net: "Belastung steht in der Mitte vieler Verbindungen. Das ist ein Hinweis für deine Interpretation („Belastung als Querschnittsthema?“), den du an den Textstellen prüfst – kein Ergebnis an sich.",
      port: "In A zieht sich Belastung durch die erste Hälfte, Team-Themen kommen erst am Ende. B ist ausgeglichener. Portraits helfen, typische und untypische Fälle zu finden und den Verlauf eines Gesprächs zu sehen."
    }
  },

  kappa: {
    rows: ["Person A", "Person B"], dec: ",",
    presets: [["good", "Gute Übereinstimmung"], ["chance", "Wie geraten"], ["rare", "Seltener Code"]],
    how: "Beide haben dieselben 12 Segmente mit dem Code „Unterstützung im Team“ kodiert (✓) oder nicht. Tippe Felder an und schau, wie sich die Werte ändern. Rot umrandet = Abweichung.",
    m: { p: "Prozentuale Übereinstimmung", k: "Cohens Kappa", bp: "Brennan & Prediger", a: "Krippendorffs Alpha" },
    rating: "Einordnung von Kappa nach Landis & Koch:",
    legend: "Farbe der Balken, auf dem angezeigten Wert: Kappa und Brennan & Prediger nach Landis & Koch (1977) – grün ab 0,61 (substanziell), gelb ab 0,41 (mittelmäßig); Alpha nach Krippendorff (2004a, S. 241) – grün ab 0,80, gelb ab 0,67 (.667, vorläufige Schlüsse). Die Prozent-Übereinstimmung bleibt neutral: Sie ignoriert den Zufall und hat keine eigene Grenze. Dieselben Grenzen wie in jellyqda.",
    rate: ["schlecht", "etwas", "ausreichend", "mittelmäßig", "substanziell", "fast vollkommen"],
    diffs: (d) => d + (d === 1 ? " Abweichung" : " Abweichungen"),
    nextT: "Was folgt daraus?",
    next: {
      hi: "Ihr versteht die Kategorie gleich. Du kannst mit dem Hauptdurchlauf weitermachen – und berichtest den Wert im Methodenteil.",
      mid: "Brauchbar, aber noch nicht sicher. Geht die Abweichungen gemeinsam durch: Wo ist die Kodierregel unklar? Ergänzt ein Ankerbeispiel für die Grenzfälle.",
      lo: "Ihr versteht die Kategorie unterschiedlich. Überarbeite Definition und Kodierregel, besprecht Beispiele und macht einen neuen Probedurchlauf, bevor du weiterkodierst.",
      rare: "Fast immer gleich – und trotzdem ein niedriges Kappa? Bei seltenen Codes erwartet Kappa schon durch Zufall sehr viel Übereinstimmung. Schau auf Prozent und Brennan & Prediger, berichte alle Werte und besprecht die wenigen Abweichungen.",
      none: "Kappa lässt sich nicht berechnen, wenn beide nie (oder immer) kodieren – dann gibt es nichts zu vergleichen."
    }
  },

  guete: {
    howL: "Wie du es zeigst",
    C: [
      { em: "🔍", t: "Intersubjektive Nachvollziehbarkeit", what: "Andere sollen verstehen können, wie du von den Interviews zu deinen Ergebnissen gekommen bist.",
        how: "Beschreib dein Vorgehen Schritt für Schritt, leg Kodierleitfaden und Codebuch offen und interpretiere wichtige Stellen in einer Gruppe.", jq: "Protokoll, Codebuch, Bericht" },
      { em: "🧩", t: "Indikation", what: "Passen Frage, Interviewform und Auswertungsverfahren zusammen?",
        how: "Begründe jede Entscheidung im Methodenteil – genau das prüft der Kompass dieser Assistenz.", jq: "Fahrplan aus dem Kompass" },
      { em: "📌", t: "Empirische Verankerung", what: "Deine Aussagen stützen sich auf das Material, nicht auf Vermutungen.",
        how: "Belege jede Aussage mit Zitaten und Fundstellen; prüfe Muster aus Zahlen und Grafiken an den Textstellen.", jq: "Codings, Abfrage, Bericht mit Fundstellen" },
      { em: "📏", t: "Limitation", what: "Für wen und unter welchen Bedingungen gelten deine Ergebnisse?",
        how: "Benenne die Grenzen: Wen hast du nicht befragt? Was könnte in einem anderen Feld anders sein?", jq: "Dokument-Variablen zeigen, wer im Sample ist" },
      { em: "🧵", t: "Kohärenz", what: "Deine Ergebnisse ergeben ein stimmiges Bild – Widersprüche werden nicht geglättet.",
        how: "Zeig Widersprüche offen und arbeite mit ihnen: Oft steckt gerade dort etwas Interessantes.", jq: "Memos, Fallvergleich, Portraits" },
      { em: "💡", t: "Relevanz", what: "Was trägt deine Arbeit bei – für Forschung oder Praxis?",
        how: "Sag am Ende klar, was jetzt besser verstanden ist und wer damit etwas anfangen kann.", jq: "Projekt-Memo zu deinem Beitrag" },
      { em: "🪞", t: "Reflektierte Subjektivität", what: "Du bist Teil des Forschungsprozesses – dein Vorwissen und deine Rolle prägen, was du siehst.",
        how: "Halte dein Vorwissen fest, notiere Irritationen und überlege, wie deine Rolle das Gespräch beeinflusst hat.", jq: "Projekt-Memo „Mein Vorwissen“, Postskripte" }
    ]
  }
});
