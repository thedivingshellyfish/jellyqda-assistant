/* jellyqda Assistant :: content/de/13-reliability.js
   Texte für „Reliabilität als Weg“ (Roadmap A3), Logik in js/08a-reliability.js.
   Jede Aussage hat eine Quelle (src am Ende jedes Schritts, Literaturliste: 07-literature.js).
   „Empfehlung der Assistenz“ = unsere Empfehlung, bewusst ohne Quellenbehauptung.
   Funktionen bekommen Zahlen (schon formatiert) und geben Text zurück. */

VISTX.rel = {
  goalL: "Worum es geht:", srcL: "Quellen:",
  steps: [
    { t: "Passt es?", goal: "Ein Koeffizient passt zu manchen Verfahren, zu anderen nicht." },
    { t: "Festlegen", goal: "Einheit, Kategorienebene und Mindestwert beeinflussen das Ergebnis – deshalb legst du sie vorher fest." },
    { t: "Kodieren", goal: "Nur unabhängig kodiertes Material lässt sich sinnvoll vergleichen." },
    { t: "Messen", goal: "Bei seltenen Codes fallen Kappa und Alpha, obwohl fast alles übereinstimmt." },
    { t: "Lesen", goal: "Skalen sind Konventionen, und Übereinstimmung heißt nicht Richtigkeit." },
    { t: "Handeln", goal: "Abweichungen sind Arbeitsmaterial für den Kodierleitfaden." }
  ],

  s1: {
    opts: [["meas", "Messen"], ["cons", "Gemeinsam besprechen"], ["both", "Beides"]],
    right: "Passt.", wrong: (x) => "Eher: " + x + ".", open: "Kommt drauf an.",
    cards: [
      { q: "Ihr arbeitet mit der qualitativen Inhaltsanalyse. Kategoriensystem und Kodierleitfaden stehen, zwei Personen teilen sich das Material auf.", a: "meas",
        ex: "Die Intercoder-Übereinstimmung gehört zur Tradition der (qualitativen) Inhaltsanalyse.",
        src: "Rädiker & Kuckartz (2019, S. 288)" },
      { q: "Du arbeitest interpretativ-rekonstruktiv oder mit der Grounded Theory.", a: "cons",
        ex: "Bei diesen Verfahren stellt sich die Frage nach der Intercoder-Übereinstimmung „selten bis gar nicht“. In der interpretativen Sozialforschung zeigt sich Qualität an anderen Kriterien, etwa Gegenstandsangemessenheit, Empirienähe, Transparenz und der Reflexion der eigenen Positionalität.",
        src: "Rädiker & Kuckartz (2019, S. 288); Birkholz, Bochmann & Schank (2020, S. 331)" },
      { q: "Ihr bildet gerade induktiv Kategorien am Material.", a: "cons",
        ex: "Während die Kategorien entstehen, ist es nicht sinnvoll, Koeffizienten zu berechnen. Besser: Mehrere Personen machen unabhängig Vorschläge, dann tauscht ihr euch aus.",
        src: "Rädiker & Kuckartz (2019, S. 102–103)" },
      { q: "Eine Forschungsgruppe bildet induktiv Kategorien, kodiert zu dritt und will trotzdem wissen, ob sie noch auf Kurs ist.", a: "both",
        ex: "So hat es eine Forschungsgruppe gemacht: konsensuell kodiert, die prozentuale Übereinstimmung wiederholt als „Kompass“ genutzt und am Ende Kappa mit externen Kodierenden berechnet. Das ist ein Erfahrungsbericht, keine Regel – und die Zahlen dienen dort als Kompass, nicht als Gütebeweis.",
        src: "Becker et al. (2019, Abs. 8, 10, 15)" },
      { q: "Abschlussarbeit: Du kodierst allein.", a: "any",
        ex: "Hier gibt es keine eindeutige Antwort. Abschlussarbeiten sind oft Einzelarbeiten; sprich mit deiner Betreuung ab, ob du auf die Intercoder-Übereinstimmung verzichten kannst (Eickenberg). Rädiker & Kuckartz raten bei der qualitativen Inhaltsanalyse davon ab, ganz darauf zu verzichten: „wenig ist besser als gar nicht“. Kempny et al. beschreiben das Problem: Studierende arbeiten „häufig alleine, wodurch eine wechselseitige Validierung fehlt“.",
        src: "Eickenberg (2026, S. 4–5); Rädiker & Kuckartz (2019, S. 290); Kempny et al. (2026, S. 162–163)" }
    ]
  },

  s2: {
    data: "Beispiel: drei Interviews mit je vier Segmenten, die Code-Familie „Team“ mit den Subcodes „Hilfe“ und „Konflikt“. Person A und B haben unabhängig kodiert.",
    minQ: "Leg zuerst deinen Mindestwert für Krippendorffs Alpha fest:",
    mins: [[0.667, "α ≥ .667 (vorläufige Schlüsse)"], [0.8, "α ≥ .800 (verlässliche Schlüsse)"]],
    minWhy: "<b>Empfehlung der Assistenz:</b> den Mindestwert vor dem Messen festlegen – sonst kann man ihn passend zum Ergebnis wählen. Krippendorff (2004b) rät, ihn nach den Kosten falscher Schlüsse zu wählen; Rädiker & Kuckartz (2019, S. 298) empfehlen, die Festlegung inhaltlich zu begründen.",
    locked: "Festgelegt. Wähle jetzt Einheit und Kategorienebene – dein Mindestwert bleibt.",
    units: [["seg", "Einheit: Segmente"], ["doc", "Einheit: Dokumente"]],
    lvls: [["code", "jeder Code"], ["fam", "Code-Familien"]],
    head: ["Kategorie", "Prozent", "Kappa", "Alpha"],
    cats: { h: "Team › Hilfe", k: "Team › Konflikt", T: "Team (ganze Familie)" },
    decT: "Entscheidend ist der kleinste Wert",
    dec: (v, min, pass) => "Der kleinste Alpha-Wert ist " + v + ", dein Mindestwert " + min + ": " + (pass ? "erreicht." : "nicht erreicht – zurück an den Kodierleitfaden.") +
      " Krippendorff (2004b) empfiehlt, jede Kategorie einzeln zu prüfen: Mittelwerte verstecken unzuverlässige Kategorien.",
    none: "Nach Dokumenten haben beide die Code-Familie in allen drei Interviews vergeben: 100 % Übereinstimmung, aber kein zufallsbereinigter Wert ist berechenbar. Dieselben Codierungen können je nach Einheit sehr verschiedene Prozentwerte ergeben (Rädiker & Kuckartz 2019, S. 292–295), und bei kleinen Zahlen kostet schon eine Abweichung viele Prozentpunkte (S. 297).",
    afterT: "Und wenn du den Mindestwert erst jetzt gewählt hättest?",
    after: "Dieselben Codierungen, vier Auswertungen. Mit „Segmente · Code-Familien“ käme man über .667, mit „Segmente · jeder Code“ nicht. Wer Einheit, Ebene und Mindestwert erst nach dem Messen wählt, kann sich das Ergebnis aussuchen. Deshalb: vorher festlegen und im Methodenteil nennen.",
    notComp: "nicht berechenbar",
    jq: "<b>Analyse → Intercoder</b>: Analyseeinheit <i>Segmente</i> oder <i>Dokumente</i>, Kategorien <i>jeder Code und Subcode</i> oder <i>Code-Familien</i>. Die Segmente (z. B. Sprecherbeiträge) stehen vorab fest; ein Segment gilt als kodiert, sobald ein Coding es berührt. Zufallsbereinigte Maße brauchen solche vorab festgelegten Einheiten (Rädiker & Kuckartz 2019, S. 303).",
    src: "Krippendorff (2004b), Recommendations (iii) und (iv); Rädiker & Kuckartz (2019, S. 291: nicht alle Codes auf einmal prüfen, erst Themen, dann Subcodes; S. 292–295: Einheit Dokument oder Segment; S. 297–298; S. 303); Hutter (2020, S. 846–847: auch das Abgrenzen der Einheiten prüfen); Becker et al. (2019, Abs. 8: das Bilden der Einheiten muss geübt werden); jellyqda-Wiki „Intercoder-Übereinstimmung“."
  },

  s3: {
    round: (n) => n + ". Probe",
    start: "A und B haben unabhängig kodiert. Was passiert, wenn B beim Kodieren bei A nachschaut?",
    peek: "B schaut bei A ab", reset: "Wieder unabhängig",
    rising: "Die Werte steigen – aber nicht, weil der Kodierleitfaden besser geworden ist.",
    bannerT: "Gemessen wird jetzt die Absprache, nicht der Leitfaden",
    banner: "Volle Übereinstimmung kann auch entstehen, wenn sich Kodierende „in advance of the coding effort“ abgesprochen haben – dann ist sie kein Beleg für Reliabilität (Krippendorff 2004b). Für Prozent, Kappa und Alpha ist die unabhängige Codierung „generell Pflicht“ (Rädiker & Kuckartz 2019, S. 289).",
    jqT: "In jellyqda",
    jq: "Die <b>Blind-Kopie</b> gibt der zweiten Person dieselben Dokumente und dasselbe Codesystem samt Kodierleitfaden, aber ohne deine Codings.",
    src: "Rädiker & Kuckartz (2019, S. 289); Krippendorff (2004b), Relation Between Agreement and Reliability und Consequences of Lombard et al.’s Reliability Standards; Brennan & Prediger (1981, S. 688: „the assigners operate independently“); Becker et al. (2019, Abs. 8: auch beim konsensuellen Kodieren erst unabhängig kodieren, dann vergleichen)."
  },

  s4: {
    q: "Wie häufig ist der Code?",
    how: "100 Segmente. A und B vergeben den Code gleich oft und weichen in genau 8 Segmenten voneinander ab (4 + 4) – die Übereinstimmung bleibt immer bei 92 %.",
    high: "Bei häufigen Codes liegen Kappa und Brennan & Prediger nah beieinander. Wähle 10 % oder 5 %.",
    low: "Kappa und Alpha stürzen ab, obwohl 92 % übereinstimmen: das Kappa-Paradox (Feinstein & Cicchetti 1990). Bei seltenen Codes ist „beide haben ihn nicht vergeben“ der Normalfall, also erwartet die Formel schon durch Zufall sehr viel Übereinstimmung. Ungleiche Randverteilungen können bei Cohens Kappa zu „abstrusen und paradoxen Werten“ führen (Rädiker & Kuckartz 2019, S. 301). Brennan & Prediger bleibt bei .84: Bei zwei Kategorien ist es nur die umgerechnete Prozent-Übereinstimmung (2 × .92 − 1) und reagiert nicht auf seltene Codes (Krippendorff 2004b).",
    wayT: "Rechenweg Schritt für Schritt",
    aYes: "A: ja", aNo: "A: nein", bYes: "B: ja", bNo: "B: nein",
    way: (r, p, a1, b1, pe, k) => [
      "Beobachtete Übereinstimmung: p₀ = (" + r.both + " + " + r.none + ") / 100 = " + p,
      "A vergibt den Code in " + a1 + " der Segmente, B in " + b1 + ".",
      "Erwartete Zufallsübereinstimmung: pₑ = " + a1 + " × " + b1 + " + (1 − " + a1 + ") × (1 − " + b1 + ") = " + pe,
      "Cohens Kappa: κ = (p₀ − pₑ) / (1 − pₑ) = " + k,
      "Brennan & Prediger: Bei zwei Kategorien ist pₑ = 1/2, also κₙ = (p₀ − 0,5) / 0,5."
    ],
    maxqda: "Wer MAXQDA kennt: Dort ist κₙ anders gerechnet. MAXQDA zählt nur codierte Segmente und setzt für einen einzelnen Code Pc = n/(n+1)² (Rädiker & Kuckartz 2019, S. 302). Hier hat jedes Segment eine feste Ja/Nein-Entscheidung, also Pc = 1/2 nach Brennan & Prediger (1981). Beides stimmt – für verschiedene Situationen.",
    tryT: "Selbst ausprobieren: 12 Segmente",
    src: "Cohen (1960); Brennan & Prediger (1981, S. 690–694); Feinstein & Cicchetti (1990); Rädiker & Kuckartz (2019, S. 300–302); Krippendorff (2004b), A Comparison of Seven Agreement Coefficients."
  },

  s5: {
    from: (prev, k, a) => "Die Marker zeigen die Werte aus Schritt ④ (Code in " + prev + " % der Segmente): Kappa " + k + ", Alpha " + a + ".",
    lkT: "Kappa – Worte nach Landis & Koch (1977)",
    kaT: "Alpha – Grenzen nach Krippendorff (2004b)",
    ka: ["zu niedrig", "vorläufig", "verlässlich"],
    conv: "Solche Skalen sind Konventionen. Rädiker & Kuckartz (2019, S. 303) halten die Benchmarks von Landis & Koch für „sehr kritisch zu betrachten“; Krippendorff (2004b): „there are no magical numbers“. Seine Grenzen gelten nur für Alpha, und Cohens Kappa lehnt er als Reliabilitätsmaß ab. Verschiedene Skalen geben verschiedene Worte: Eine Forschungsgruppe nennt Kappa-Werte von .823 bis .910 mit Mayring „sehr gut“ (Becker et al. 2019, Abs. 10), nach Landis & Koch wären sie „fast vollkommen“. Maße sollten nicht „blindly chosen because of tradition and convention“ werden (Brennan & Prediger 1981, S. 698). <b>Empfehlung der Assistenz:</b> mehrere Werte berichten und sagen, welcher wofür steht.",
    qT: "Mini-Quiz: einheitlich = richtig?",
    model: "Muster",
    qtxt: (k, p) => "Stell dir vor, es gäbe eine Musterlösung. A und B kodieren völlig gleich: Kappa = " + k + ". Mit der Musterlösung stimmen sie aber nur zu " + p + " überein. Haben sie gut kodiert?",
    qo: ["Ja – Kappa ist 1", "Nicht unbedingt"],
    no: "Nicht ganz.",
    ex: "Beide können sich gleich irren. „agreement is what we measure; reliability is what we wish to infer from it“ (Krippendorff 2004b, S. 414). Reliabilitätsstudien haben „no criterion for the ‚correctness‘ of judgments“ (Cohen, zitiert nach Brennan & Prediger 1981, S. 692). Ob die Kategorien das Gemeinte treffen, ist eine Frage der Validität.",
    src: "Landis & Koch (1977); Krippendorff (2004b), Recommendations (iii), Endnote 14, Common Misinterpretations of π and κ, S. 414; Rädiker & Kuckartz (2019, S. 303); Brennan & Prediger (1981, S. 692, 698); Becker et al. (2019, Abs. 10)."
  },

  s6: {
    intro: (n, k) => n ? "Die " + n + (n === 1 ? " Abweichung" : " Abweichungen") + " aus Schritt ③, unabhängig kodiert (Kappa = " + k + "). Wie geht ihr mit jeder um?" : "",
    noneT: "Keine Abweichungen mehr", none: "In diesem Spiel trägt der Leitfaden jetzt. Passe unten den Textbaustein an.",
    seg: (i) => "Segment " + i + ":", who: (a) => a ? "A hat kodiert, B nicht." : "B hat kodiert, A nicht.",
    acts: [["take", "Einigen"], ["sharp", "Leitfaden schärfen"], ["open", "Offen → Hauptkategorie"]],
    why: {
      take: "Ihr besprecht die Stelle, einigt euch auf eine Codierung und haltet die Einigung fest (Rädiker & Kuckartz 2019, S. 296–297).",
      sharp: "Ihr schärft Definition, Kodierregel oder Ankerbeispiel. Änderungen am Kategoriensystem gehören ins Forschungsprotokoll (Becker et al. 2019, Abs. 6, 16).",
      open: "Findet ihr keine Einigung, bleibt die Stelle vorerst in der Hauptkategorie, bis eine passende Unterkategorie gefunden ist – so hat es eine Forschungsgruppe gemacht (Becker et al. 2019, Abs. 9)."
    },
    afterT: "Was ändert das am gemessenen Wert?",
    after: (k, rest) => "Nichts: Kappa bleibt " + k + ". Abweichungen nach dem Messen aufzulösen ändert die gemessene Reliabilität nicht (Krippendorff 2004b, Recommendations iv) – es verbessert eure Auswertung, nicht den Wert. Ein Koeffizient soll nicht dazu verleiten, „die Verbesserung des Kategoriensystems aus dem Auge zu verlieren“ (Rädiker & Kuckartz 2019, S. 303). Prüft deshalb früh und mehrfach: zwei Dokumente, Abweichungen besprechen, zwei weitere (S. 290–291). In diesem Spiel bleiben in der nächsten Probe " + rest + (rest === 1 ? " Abweichung" : " Abweichungen") + ": Nur wo ihr den Leitfaden geschärft habt, ist die Ursache behoben.",
    loop: "Neue Probe kodieren (zurück zu ③)",
    textT: "Textbaustein für den Methodenteil",
    textHow: "Aus deinen Einstellungen in ② und den Werten aus ③. Die Zahlen in [eckigen Klammern] stammen aus dem Spiel – setze deine eigenen ein. Berichte nicht nur einen Gesamtwert, sondern auch Minimum und Maximum je Code, die Zahl der Codings und Abweichungen und die Ursachen verbleibender Unterschiede (Rädiker & Kuckartz 2019, S. 297–298).",
    textL: "Text",
    text: (o) => "Zur Prüfung des Kategoriensystems kodierte eine zweite Person [Anzahl] von [Anzahl] Interviews unabhängig auf Grundlage des Kodierleitfadens (Blind-Kopie in jellyqda). Analyseeinheit waren " +
      (o.unit === "seg" ? "die vorab festgelegten Segmente (Sprecherbeiträge, n = [Anzahl])" : "die Dokumente (n = [Anzahl])") + "; verglichen wurde " + (o.lvl === "code" ? "jeder Code und Subcode einzeln" : "auf der Ebene der Code-Familien") +
      ". Den Mindestwert legten wir vorab fest: Krippendorffs α ≥ " + (o.min || "[Wert]") + ". In der " + o.round + ". Probe betrug die prozentuale Übereinstimmung [" + o.p + "], Cohens κ = [" + o.k + "] und Krippendorffs α = [" + o.a + "]" +
      " (je Code: Minimum [Wert] bei „[Code]“, Maximum [Wert] bei „[Code]“; [Anzahl] Codings, [Anzahl] Abweichungen). Abweichungen besprachen wir gemeinsam, einigten uns auf eine Codierung, schärften den Kodierleitfaden und hielten die Änderungen im Protokoll fest. [Ursachen verbleibender Abweichungen.]",
    print: "Drucken / als PDF",
    src: "Krippendorff (2004b), Recommendations (iv); Rädiker & Kuckartz (2019, S. 290–291, 296–298, 303); Becker et al. (2019, Abs. 6, 9, 16)."
  }
};
