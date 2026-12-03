/* jellyqda Assistant :: content/de/15-workshop.js
   Texte der Forschungs-Werkstatt (Roadmap A2): Fragen, „Warum fragen wir das?“, Entwürfe, Spiel, Quiz.
   Logik in js/08c-workshop.js. Quellen-Dossier von Shelly freigegeben (Dezember 2026).
   Kurzbelege: RatSWD 2020 = Handreichung Datenschutz, RatSWD 2017 = Forschungsethische Grundsätze,
   Qualiservice 2020 = Kretzer u. a., Erläuterungen zu den Einwilligungsvorlagen. Volle Angaben in LIT unten. */

Object.assign(LIT, {
  dsgvo: "Verordnung (EU) 2016/679 des Europäischen Parlaments und des Rates vom 27. April 2016 (Datenschutz-Grundverordnung). <i>Amtsblatt der EU, L 119</i>, 1–88. " + lnk("https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679", "EUR-Lex"),
  ratswd2020: "RatSWD [Rat für Sozial- und Wirtschaftsdaten] (2020). <i>Handreichung Datenschutz</i> (2., vollständig überarbeitete Aufl.). RatSWD Output 8 (6). " + doi("10.17620/02671.50"),
  ratswd2017: "RatSWD [Rat für Sozial- und Wirtschaftsdaten] (2017). <i>Forschungsethische Grundsätze und Prüfverfahren in den Sozial- und Wirtschaftswissenschaften</i>. RatSWD Output 9 (5). " + doi("10.17620/02671.1"),
  qs2020: "Kretzer, S., Mozygemba, K., Heuer, J.-O. & Huber, E. (2020). <i>Erläuterungen zur Verwendung der von Qualiservice bereitgestellten Vorlagen für die informierte Einwilligung</i>. Qualiservice Working Papers 2-2020. " + doi("10.26092/elib/192"),
  qs2023: "Mozygemba, K. & Hollstein, B. (2023). <i>Anonymisierung und Pseudonymisierung qualitativer textbasierter Forschungsdaten – eine Handreichung</i>. Qualiservice Working Papers 5-2023. " + doi("10.26092/elib/2525"),
  dgsa2020: "DGSA [Deutsche Gesellschaft für Soziale Arbeit] (2020). <i>Forschungsethische Prinzipien und wissenschaftliche Standards für Forschung der Sozialen Arbeit. Forschungsethikkodex der DGSA</i>. " + lnk("https://www.dgsa.de/fileadmin/Dokumente/Forschungsethikkommission/Forschungsethikkodex_DGSA.pdf", "dgsa.de"),
  dgs2017: "DGS & BSiD [Deutsche Gesellschaft für Soziologie & Berufsverband für Soziologie in Deutschland] (2017). <i>Ethik-Kodex der DGS und des BSiD</i> (verabschiedet am 10.06.2017). " + lnk("https://soziologie.de/fileadmin/user_upload/dokumente/Ethik-Kodex_2017-06-10.pdf", "soziologie.de"),
  vonunger2014: "von Unger, H., Narimani, P. & M'Bayo, R. (Hrsg.) (2014). <i>Forschungsethik in der qualitativen Forschung. Reflexivität, Perspektiven, Positionen</i>. Springer VS. " + doi("10.1007/978-3-658-04289-9")
});

const QS_URL = "https://www.qualiservice.org/de/datenschutz.html";

const WSTX = {
  title: "Forschungs-Werkstatt", sub: "Einwilligung · Datenschutz · Ethik",
  intro: "Einmal fragen, dreimal nutzen: Viele Fragen gehören in alle drei Dokumente. Wer sie einmal beantwortet, bekommt drei Entwürfe zum Drucken und sieht nebenbei, wie Einwilligung, Datenschutz und Ethik zusammenhängen. Die informierte Einwilligung ist Teil des gesetzlichen Datenschutzes und zugleich ein forschungsethischer Grundsatz.",
  introSrc: "RatSWD 2017, S. 21 (Abschnitt 3.3)",
  draftT: "Entwürfe, keine Rechtsberatung",
  draft: "Die Werkstatt hilft beim Nachdenken und Formulieren. Die Vorlagen und Formulare deiner Hochschule haben Vorrang. Binde die oder den Datenschutzbeauftragten früh ein. Checklisten bieten „eine Orientierung, sollten aber keinem Automatismus Vorschub leisten“.",
  draftSrc: "RatSWD 2020, S. 34 (Abschnitt 10.3); Qualiservice 2020, S. 6–7; RatSWD 2017, S. 27 (wörtlich)",
  lawT: "Welches Recht gilt hier?",
  law: "Die Werkstatt stützt sich auf die Datenschutz-Grundverordnung (DSGVO) und für die deutschen Besonderheiten auf § 27 Bundesdatenschutzgesetz (BDSG). Die DSGVO erlaubt nationale Ergänzungen, auch für die Forschung. Für staatliche Hochschulen gelten die Landesdatenschutzgesetze. Sie enthalten zu § 27 BDSG Parallelvorschriften, die sich inhaltlich stark ähneln. Deshalb nehmen wir wie der RatSWD § 27 BDSG als Beispiel. Wo Gesetz und Forschungsethik unterschiedlich streng sind, folgt die Werkstatt dem strengeren Maßstab.",
  lawSrc: "RatSWD 2020, S. 15 (Abschnitt 3.2)",
  privT: "Keine Namen von Teilnehmenden eintragen",
  priv: "Deine Antworten bleiben nur in diesem Browser (localStorage) und werden nirgendwohin geschickt. Mit „Exportieren“ sicherst du sie als Datei auf deinem Gerät, zum Beispiel für einen anderen Browser oder für die Betreuung.",
  exp: "Exportieren", imp: "Importieren", wipe: "Antworten löschen", wipeQ: "Alle Antworten der Werkstatt löschen?", wiped: "Antworten gelöscht.",
  impOk: "Antworten importiert.", impBad: "Diese Datei passt nicht zur Werkstatt.",
  fromKompass: "aus dem Kompass", answered: (n, t) => n + " von " + t + " Fragen beantwortet",
  why: "Warum fragen wir das?", srcL: "Quellen:",
  docsL: { E: "Einwilligung", D: "Datenschutz", K: "Ethik" },
  yn: ["Ja", "Nein", "Noch unklar"],
  detailL: "Kurz beschreiben (ohne Namen)",

  blocks: [
    { id: "A", t: "Projekt", q: [
      { k: "a1", t: "Titel des Projekts", type: "text", docs: "EDK", ph: "z. B. Wege in die Selbstständigkeit nach der Jugendhilfe",
        why: "Er steht oben auf jedem Dokument; die Vorlagen beginnen mit Titel und Kürzel.", src: "Qualiservice 2020, S. 10" },
      { k: "a2", t: "Fragestellung und Ziel", type: "area", docs: "EDK", ph: "Was willst du herausfinden, und wozu?",
        why: "Teilnehmende sind über Zielsetzung und Vorgehen zu informieren. Personenbezogene Daten dürfen nur für festgelegte, eindeutige Zwecke erhoben werden (Zweckbindung).", src: "RatSWD 2017, S. 21 (3.3.1); DSGVO Art. 5 Abs. 1 lit. b, Art. 13 Abs. 1 lit. c" },
      { k: "a3", t: "Art der Arbeit und Laufzeit", type: "text", docs: "EK", ph: "z. B. Masterarbeit, März bis August 2027",
        why: "Die Vorlagen fragen nach der Laufzeit. Die Art der Arbeit klärt, wer betreut und wer Ansprechperson ist.", src: "Qualiservice 2020, S. 10" },
      { k: "a4", t: "Verantwortliche Stelle und Ansprechperson", type: "text", docs: "ED", ph: "Hochschule, Betreuung, Kontakt – bei Betreuung oder Datenschutzbeauftragten erfragen",
        why: "Name und Kontaktdaten der Verantwortlichen sind Pflichtangaben. Wer in der Forschung verantwortlich ist, „ist nicht einfach zu beantworten“; an Hochschulen kommt oft eine zentrale Verantwortlichkeit in Betracht. Deshalb hier nachfragen statt raten.", src: "DSGVO Art. 13 Abs. 1 lit. a und b; RatSWD 2020, S. 20 (4.4)" },
      { k: "a5", t: "Welcher Ethik-Kodex passt zu deinem Fach?", type: "choice", multi: true, opts: ["DGSA (Soziale Arbeit)", "DGS/BSiD (Soziologie)"], detail: "Anderer Kodex?", docs: "K",
        why: "Teil der forschungsethischen Selbstprüfung: „Welcher bestehende Ethik-Kodex … ist für meine Forschung relevant?“", src: "RatSWD 2017, S. 26; DGSA 2020; DGS/BSiD 2017" }
    ] },
    { id: "B", t: "Teilnehmende", q: [
      { k: "b1", t: "Wer wird befragt, wie viele?", type: "text", docs: "DK", ph: "z. B. 8 Fachkräfte aus der offenen Jugendarbeit",
        why: "Datenminimierung: nicht mehr Daten erheben als nötig. Zuerst ist zu prüfen, ob eine Erhebung für die Erkenntnis überhaupt nötig ist.", src: "DSGVO Art. 5 Abs. 1 lit. c; DGSA 2020, S. 4" },
      { k: "b2", t: "Wie ist der Zugang zum Feld?", type: "area", docs: "K", ph: "z. B. über die Leitung einer Einrichtung, über Aushänge",
        why: "Zugänge, etwa über Gatekeeper, können Machtverhältnisse des Feldes reproduzieren und bestimmte Gruppen ausschließen.", src: "DGSA 2020, S. 5 (3.2)" },
      { k: "b3", t: "Gehören Teilnehmende zu besonders verletzlichen Gruppen?", type: "yn", detail: "Welche? (z. B. Menschen in Krisen)", docs: "EK",
        why: "Dann „dürfte eine Prüfung durch eine Ethikkommission angezeigt sein“. Zugleich gilt: Menschen nicht auf ihre Verletzlichkeit reduzieren, sondern als Subjekte anerkennen, die selbst einschätzen und entscheiden.", src: "RatSWD 2017, S. 27 (Indikator 3); DGSA 2020, S. 4 (3.1)" },
      { k: "b4", t: "Gibt es Abhängigkeiten?", type: "yn", detail: "Welche? (z. B. Menschen, die du beruflich begleitest)", docs: "EK",
        why: "Bei einem Über-/Unterordnungsverhältnis ist die Freiwilligkeit zweifelhaft. Bei einem klaren Ungleichgewicht ist eine Einwilligung keine gültige Rechtsgrundlage.", src: "RatSWD 2020, S. 21 (Beispiel); RatSWD 2017, S. 22 (3.3.2); DSGVO Erwägungsgrund 43" },
      { k: "b5", t: "Minderjährige oder nicht einwilligungsfähige Personen?", type: "yn", detail: "Wer? (Alter, Situation)", docs: "EK",
        why: "Es gibt keine feste Altersgrenze; die Einsichtsfähigkeit liegt regelmäßig zwischen 14 und 16 Jahren. Üblich ist die Einwilligung der Jugendlichen und der Sorgeberechtigten; ein Nein der Jugendlichen können Eltern nicht aufheben.", src: "RatSWD 2020, S. 22 (4.5); RatSWD 2017, S. 22–23 (3.3.3)" },
      { k: "b6", t: "Sprechen Teilnehmende über Dritte?", type: "yn", detail: "Über wen? (z. B. Angehörige, Kolleg*innen)", docs: "ED",
        why: "Die Einwilligung der Befragten reicht für Daten über Dritte nicht aus. Laut DGSA dürfen solche Äußerungen ohne Einwilligung der Dritten verwendet werden, „sofern nicht auf die Identität dieser Personen geschlossen werden kann“.", src: "RatSWD 2020, S. 27 (6.1); DGSA 2020, S. 6 (Fn. 25)" }
    ] },
    { id: "C", t: "Erhebung", q: [
      { k: "c1", t: "Interviewform", type: "text", docs: "EK", ph: "z. B. leitfadengestütztes Interview", pre: () => S.sel.iv ? IV[S.sel.iv].name : "",
        why: "Teilnehmende sind über das methodische Vorgehen zu informieren.", src: "RatSWD 2017, S. 21 (3.3.1); Qualiservice 2020, S. 10" },
      { k: "c6", t: "Auswertungsverfahren", type: "text", docs: "K", ph: "z. B. inhaltlich strukturierende Inhaltsanalyse", pre: () => S.sel.pr ? PR[S.sel.pr].name + " (" + PR[S.sel.pr].by + ")" : "",
        why: "Das Ethik-Konzept beschreibt das Vorhaben mit Fragestellung und Methode.", src: "RatSWD 2017, S. 26" },
      { k: "c2", t: "Aufnahme", type: "choice", multi: true, opts: ["Audio", "Video", "Notizen"], docs: "ED",
        why: "Die Vorlagen nennen Audio- und Videoaufzeichnungen ausdrücklich als Projektdaten.", src: "Qualiservice 2020, S. 13" },
      { k: "c3", t: "Dauer und Anzahl der Termine", type: "text", docs: "E", ph: "z. B. ein Termin, etwa 60 Minuten",
        why: "Umfang und Zeitaufwand werden benannt.", src: "Qualiservice 2020, S. 10" },
      { k: "c4", t: "Ort oder Online-Dienst", type: "text", docs: "D", ph: "z. B. Räume der Einrichtung; Videokonferenz-Dienst der Hochschule",
        why: "Wer im Auftrag Daten verarbeitet, muss hinreichende Garantien bieten. Eine Übermittlung außerhalb von EU und EWR braucht eine gesonderte Prüfung.", src: "DSGVO Art. 28 Abs. 1; RatSWD 2020, S. 34 (10.2)" },
      { k: "c5", t: "Aufwandsentschädigung", type: "text", docs: "E", ph: "z. B. keine; oder 20 € Gutschein",
        why: "Die Vorlagen haben dafür einen eigenen Abschnitt.", src: "Qualiservice 2020, S. 11" }
    ] },
    { id: "D", t: "Daten", q: [
      { k: "d1", t: "Welche personenbezogenen Daten entstehen?", type: "area", docs: "ED", ph: "z. B. Kontaktdaten, Audioaufnahme, Transkript, Kurzfragebogen",
        why: "Personenbezogen sind alle Informationen, die sich auf eine identifizierte oder identifizierbare Person beziehen. Die Vorlagen trennen Kontaktdaten und Projektdaten.", src: "DSGVO Art. 4 Nr. 1; Qualiservice 2020, S. 13" },
      { k: "d2", t: "Können besondere Kategorien vorkommen?", type: "yn", detail: "Welche? (z. B. Gesundheit, Religion, sexuelle Orientierung)", docs: "EDK",
        why: "Ihre Verarbeitung ist grundsätzlich untersagt. Ausnahmen sind unter anderem eine ausdrückliche Einwilligung oder eine gesetzliche Grundlage für Forschungszwecke. Bei umfangreicher Verarbeitung ist eine Datenschutz-Folgenabschätzung zu prüfen.", src: "DSGVO Art. 9 Abs. 1, Abs. 2 lit. a und j, Art. 35 Abs. 3 lit. b; RatSWD 2020, S. 33 (10.1)" },
      { k: "d3", t: "Wer transkribiert, womit?", type: "text", docs: "DK", ph: "z. B. ich selbst, offline am eigenen Rechner",
        why: "Vertraulichkeit gilt für alle mit Datenzugriff, ausdrücklich auch für „Schreibkräfte“. Externe Dienste verarbeiten im Auftrag und müssen hinreichende Garantien bieten.", src: "DGS/BSiD 2017, § 2 Nr. 7 (S. 3); DSGVO Art. 28 Abs. 1" },
      { k: "d4", t: "Pseudonymisierung: wann und wie?", type: "text", docs: "ED", ph: "z. B. Namen beim Import in jellyqda ersetzen",
        why: "Pseudonymisierung ist eine der genannten Schutzmaßnahmen, aber pseudonymisierte Daten bleiben personenbezogen. Teilnehmende sind über die Grenzen der Anonymisierbarkeit aufzuklären.", src: "DSGVO Art. 4 Nr. 5, Art. 32 Abs. 1 lit. a, Art. 89 Abs. 1, Erwägungsgrund 26; DGSA 2020, S. 4" },
      { k: "d5", t: "Wo liegt die Zuordnungsliste?", type: "text", docs: "D", ph: "z. B. verschlüsselt, getrennt vom Projekt",
        why: "Pseudonymisierung setzt voraus, dass die zusätzlichen Informationen „gesondert aufbewahrt werden“. Die Vorlagen speichern Kontaktdaten getrennt von den Projektdaten.", src: "DSGVO Art. 4 Nr. 5; Qualiservice 2020, S. 14" },
      { k: "d6", t: "Speicherung: wo, und wer hat Zugang?", type: "text", docs: "D", ph: "z. B. Hochschul-Speicher, nur ich und meine Betreuung",
        why: "Sichere Aufbewahrung wählen und den Kreis der Zugangsberechtigten auf das Nötige beschränken.", src: "RatSWD 2020, S. 33 (10.2)" },
      { k: "d7", t: "Löschung: wann?", type: "text", docs: "ED", ph: "z. B. Aufnahmen nach der Transkription, Transkripte nach … Jahren",
        why: "Die Speicherdauer ist eine Pflichtangabe; eine maximale Speicherfrist sollte festgelegt werden. Die Vorlagen nennen als Beispiel zehn Jahre nach den DFG-Leitlinien – nur wenn es so vorgesehen ist.", src: "DSGVO Art. 5 Abs. 1 lit. e, Art. 13 Abs. 2 lit. a; RatSWD 2020, S. 34 (10.2); Qualiservice 2020, S. 13" },
      { k: "d8", t: "Weitergabe oder Archivierung geplant?", type: "yn", detail: "An wen? (z. B. Forschungsdatenzentrum)", docs: "ED",
        why: "Eine geplante Weitergabe an Partner, Repositorien oder zur Archivierung ist schon in der Einwilligung zu verankern. Qualiservice empfiehlt dafür eine eigene, spätere Einwilligung.", src: "RatSWD 2020, S. 27 (6.1); Qualiservice 2020, S. 5" }
    ] },
    { id: "E", t: "Einwilligung", q: [
      { k: "e1", t: "Wie informierst du?", type: "choice", multi: true, opts: ["schriftlich", "mündlich", "leichte Sprache", "Sprachmittlung"], docs: "EK",
        why: "Inhalte sind verständlich zu vermitteln, gegebenenfalls in leichter Sprache oder mehrsprachig. Die Aufklärung ist persönlich, verständlich und wo nötig mit Assistenz oder Sprachmittlung zu gestalten.", src: "RatSWD 2017, S. 21 (3.3.1); DGSA 2020, S. 6 (3.3)" },
      { k: "e2", t: "Form der Einwilligung", type: "choice", opts: ["schriftlich mit Unterschrift", "Textform (z. B. digital)", "mündlich, dokumentiert"], docs: "E",
        why: "Die DSGVO verlangt keine Schriftform, aber einen Nachweis; die Textform empfiehlt sich. Andere Formen als die schriftliche mit Datenschutzbeauftragten abstimmen.", src: "DSGVO Art. 7 Abs. 1; RatSWD 2020, S. 22 (4.5); Qualiservice 2020, S. 3" },
      { k: "e3", t: "Wie und bei wem kann jemand widerrufen?", type: "text", docs: "ED", ph: "z. B. formlos per E-Mail an …",
        why: "Ein Widerruf ist jederzeit möglich und muss so einfach sein wie die Einwilligung; darauf wird vorher hingewiesen. Wer nicht teilnimmt, darf keine Nachteile haben.", src: "DSGVO Art. 7 Abs. 3; RatSWD 2020, S. 27 (6.1)" },
      { k: "e4", t: "Gestaltest du die Einwilligung als Prozess?", type: "yn", detail: "Wie? (z. B. erneut fragen, bevor zitiert wird)", docs: "EK",
        why: "In qualitativen Studien gilt das Prinzip der Offenheit; das Einverständnis wird als „dialogischer Prozess“ verstanden. Es ist „nicht mit einer einmaligen Unterschrift zu Beginn des Forschungsprozesses abgegolten“.", src: "RatSWD 2017, S. 23 (3.3.4); DGSA 2020, S. 6 (3.3)" },
      { k: "e5", t: "Brauchst du eine breite Einwilligung für ein Forschungsfeld?", type: "yn", detail: "Für welches Feld?", docs: "E",
        why: "Für Forschung ist eine Einwilligung für „bestimmte Bereiche wissenschaftlicher Forschung“ möglich, wenn anerkannte ethische Standards eingehalten werden. Sie bleibt für die Zukunft widerruflich.", src: "DSGVO Erwägungsgrund 33; RatSWD 2020, S. 21–22 (4.5)" }
    ] },
    { id: "F", t: "Schutz", q: [
      { k: "f1", t: "Können belastende Themen zur Sprache kommen?", type: "yn", detail: "Welche?", docs: "EK",
        why: "Risiken und Belastungen sind minimal zu halten; Risiken, die über das Alltägliche hinausgehen, sind den Teilnehmenden zu erklären. Interviews zu traumatisierenden Erfahrungen sind ein Hinweis, eine Ethikkommission zu fragen.", src: "DGSA 2020, S. 4 (3.1); DGS/BSiD 2017, § 2 Nr. 5 (S. 3); RatSWD 2017, S. 27 (Indikator 5)" },
      { k: "f2", t: "Was tust du, wenn es jemandem nicht gut geht?", type: "area", docs: "EK", ph: "z. B. Pause anbieten, abbrechen, Liste mit Beratungsstellen mitbringen",
        why: "Forschende sollen sich verantwortlich zeigen und „angemessene Angebote der Unterstützung vermitteln“.", src: "DGSA 2020, S. 4" },
      { k: "f6", t: "Kann die Studie der Gruppe der Teilnehmenden schaden oder nutzen?", type: "area", docs: "K", ph: "z. B. Gefahr der Stigmatisierung; Nutzen für die Praxis",
        why: "Teil der Selbstprüfung: Schaden und Nutzen für die Gruppe, und ob Risiken und erwartbarer Nutzen in einem ausgewogenen Verhältnis stehen. Auch zu reflektieren: ob die Forschung selbst zu stigmatisierenden Adressierungen beiträgt.", src: "RatSWD 2017, S. 26; DGSA 2020, S. 4" },
      { k: "f3", t: "Gibt es Risiken für dich als Forschende*r?", type: "area", docs: "K", ph: "z. B. belastende Erzählungen, Interviews an fremden Orten",
        why: "Teil der Selbstprüfung: Risiken für Forschende, die über das im Alltag Übliche hinausgehen, und wie du sie verringerst.", src: "RatSWD 2017, S. 26" },
      { k: "f4", t: "Rückmeldung an die Teilnehmenden", type: "text", docs: "K", ph: "z. B. Zusammenfassung der Ergebnisse per Post",
        why: "Auch der Rückzug aus dem Feld ist eine sensible Übergangsphase, etwa im Hinblick auf Erwartungen an die Forschung, und gegebenenfalls zu gestalten.", src: "DGSA 2020, S. 6 (Fn. 23)" },
      { k: "f5", t: "Wer kann dich beraten?", type: "text", docs: "K", ph: "z. B. Betreuung, Forschungswerkstatt, Datenschutzbeauftragte",
        why: "Austausch mit Peers und Betreuenden fördert die Reflexion. Bei begründetem Zweifel wird empfohlen, das Votum einer Ethikkommission einzuholen.", src: "RatSWD 2017, S. 25–26 (4.1.2)" }
    ] }
  ],

  docsT: "Deine drei Entwürfe",
  docsIntro: "Jeder Entwurf füllt sich mit deinen Antworten. Was noch fehlt, steht als [Lücke in eckigen Klammern] da.",
  docTiles: [["consent", "📝", "Information und Einwilligung", "Gegliedert nach den vier Abschnitten der Qualiservice-Vorlagen."], ["data", "🔒", "Datenschutzkonzept", "Gegliedert nach der Checkliste der RatSWD-Handreichung."], ["ethics", "🧭", "Konzept für die Ethik-Prüfung", "Gegliedert nach den Selbstprüfungsfragen des RatSWD."]],
  docHead: "Die Formulare deiner Hochschule haben Vorrang.",
  docMade: "Entwurf aus der jellyqda Forschungs-Werkstatt · ",
  gapsLeft: (n) => n ? n + " Lücken sind noch offen – sie stehen in [eckigen Klammern]." : "Keine Lücken mehr offen. Lies den Entwurf trotzdem mit deiner Betreuung durch.",
  print: "Als PDF speichern (A4)", backWs: "Zur Werkstatt",
  printUrl: "thedivingshellyfish.github.io/jellyqda-assistant/de/",

  gameT: "Spiel: Wohin gehört diese Frage?",
  gameIntro: "Ordne jede Frage den Dokumenten zu, in die sie gehört – oft sind es mehrere.",
  check: "Prüfen", gameOk: "Genau.", gameNo: (x) => "Richtig wäre: " + x + ".",
  gameCards: ["d3", "b4", "d7", "f1", "c4", "a2"],

  quizT: "Quiz",
  quiz: [
    { q: "Gilt die Altersgrenze von 16 Jahren aus Art. 8 DSGVO für Interviews mit Jugendlichen?", o: ["Ja, immer", "Nein, Art. 8 gilt für Dienste der Informationsgesellschaft", "Nur bei Videoaufnahmen", "Nur in Bayern"], a: 1,
      ex: "Art. 8 regelt Angebote von Diensten der Informationsgesellschaft. Für Forschung gibt es keine feste Grenze; die Einsichtsfähigkeit liegt regelmäßig zwischen 14 und 16 Jahren. Quellen: DSGVO Art. 8 Abs. 1; RatSWD 2020, S. 22." },
    { q: "Sind pseudonymisierte Transkripte noch personenbezogene Daten?", o: ["Nein, die Namen sind ja weg", "Ja, solange sie mit Zusatzinformationen zuordenbar sind", "Nur die Audioaufnahme", "Nur, wenn sie veröffentlicht werden"], a: 1,
      ex: "Pseudonymisierte Daten, die mit zusätzlichen Informationen einer Person zugeordnet werden könnten, gelten als Informationen über eine identifizierbare Person. Quellen: DSGVO Erwägungsgrund 26; RatSWD 2020, S. 22." },
    { q: "Muss eine Einwilligung schriftlich mit Unterschrift sein?", o: ["Ja, sonst ist sie unwirksam", "Nein, aber sie muss nachweisbar sein", "Nur bei Minderjährigen", "Nein, mündlich reicht immer ohne Dokumentation"], a: 1,
      ex: "Die DSGVO verlangt keine Schriftform. Die Verantwortlichen müssen die Einwilligung aber nachweisen können; die Textform empfiehlt sich. Quellen: DSGVO Art. 7 Abs. 1; RatSWD 2020, S. 22." },
    { q: "Eine Teilnehmerin widerruft ihre Einwilligung. Was gilt?", o: ["Alles bisher Ausgewertete wird rechtswidrig", "Der Widerruf gilt für die Zukunft; die bisherige Verarbeitung bleibt rechtmäßig", "Ein Widerruf ist nach dem Interview nicht mehr möglich", "Sie muss Gründe nennen"], a: 1,
      ex: "Der Widerruf berührt nicht die Rechtmäßigkeit der Verarbeitung bis zum Widerruf und muss so einfach sein wie die Einwilligung. Quelle: DSGVO Art. 7 Abs. 3." },
    { q: "Eine Sozialarbeiterin will Klient*innen befragen, die sie selbst begleitet. Was ist das Problem?", o: ["Keines, sie kennt das Feld gut", "Die Abhängigkeit gefährdet die Freiwilligkeit", "Das Interview wird zu lang", "Es gibt zu wenige Teilnehmende"], a: 1,
      ex: "In einem Abhängigkeitsverhältnis ist fraglich, ob die Einwilligung freiwillig ist; bei klarem Ungleichgewicht ist sie keine gültige Rechtsgrundlage. Quellen: RatSWD 2017, S. 22; DSGVO Erwägungsgrund 43." }
  ],
  litT: "📚 Quellen der Werkstatt",
  litKeys: ["dsgvo", "ratswd2020", "ratswd2017", "qs2020", "qs2023", "dgsa2020", "dgs2017", "vonunger2014"],
  litNote: "von Unger u. a. (2014) und Mozygemba & Hollstein (2023) zum Weiterlesen; auf sie stützt sich keine Aussage der Werkstatt.",

  /* ---------- Entwürfe: g(k, Lücke) = Antwort oder Lücke, y(k) = 0 ja / 1 nein / 2 unklar, c(k) = gewählte Optionen ---------- */
  docs: {
    consent: { title: "Information und Einwilligungserklärung", src: "Gliederung: Qualiservice 2020, S. 4; geprüfte Vorlagen zum Anpassen: " + lnk(QS_URL, "qualiservice.org"), sections: [
      { h: "1. Information zum Forschungsvorhaben", body: (g, y, c) =>
        "<p>Wir möchten Sie um Ihre Teilnahme am Forschungsvorhaben „" + g("a1", "Titel") + "“ bitten. Es handelt sich um " + g("a3", "Art der Arbeit und Laufzeit") + ".</p>" +
        "<p><b>Worum geht es?</b> " + g("a2", "Fragestellung und Ziel in verständlicher Sprache") + "</p>" +
        "<p><b>Wie läuft die Teilnahme ab?</b> Sie nehmen an einem Interview teil (Form: " + g("c1", "Interviewform") + "). Umfang: " + g("c3", "Dauer und Anzahl der Termine") + ". Aufgezeichnet wird: " + c("c2", "Aufnahme") + ". Ort: " + g("c4", "Ort oder Online-Dienst") + ".</p>" +
        "<p><b>Aufwandsentschädigung:</b> " + g("c5", "Aufwandsentschädigung oder „keine“") + "</p>" +
        (y("f1") === 0 ? "<p><b>Belastende Themen:</b> Im Gespräch kann es um " + g("f1_d", "Themen") + " gehen. Sie können jederzeit eine Pause machen oder das Gespräch beenden. " + g("f2", "Unterstützungsangebote") + "</p>" : "") +
        "<p><b>Freiwilligkeit:</b> Die Teilnahme ist freiwillig. Sie können jederzeit ohne Angabe von Gründen aufhören, ohne dass Ihnen Nachteile entstehen.</p>" +
        (y("e4") === 0 ? "<p>Wenn sich im Verlauf des Projekts etwas Wichtiges ändert, sprechen wir erneut mit Ihnen: " + g("e4_d", "wie und wann") + "</p>" : ""),
        src: "Qualiservice 2020, S. 10–12; RatSWD 2017, S. 21; RatSWD 2020, S. 27; DGS/BSiD 2017, § 2 Nr. 5; DGSA 2020, S. 6" },
      { h: "2. Was passiert mit Ihren Daten?", body: (g, y, c) =>
        "<p><b>Welche Daten?</b> " + g("d1", "Kontaktdaten und Projektdaten") + "</p>" +
        (y("d2") === 0 ? "<p>Die Daten können besondere Kategorien personenbezogener Daten enthalten, etwa " + g("d2_d", "welche") + ".</p>" : "") +
        "<p><b>Wie werden sie verarbeitet?</b> Transkription: " + g("d3", "wer, womit") + ". Pseudonymisierung: " + g("d4", "wann und wie") + ". Die Zuordnungsliste wird getrennt aufbewahrt: " + g("d5", "wo") + ".</p>" +
        (y("b6") === 0 ? "<p>Wenn Sie über andere Personen sprechen, werden auch deren Namen und erkennbare Angaben ersetzt.</p>" : "") +
        "<p><b>Wer hat Zugang?</b> " + g("d6", "Speicherort und Zugang") + "</p>" +
        "<p><b>Wie lange?</b> " + g("d7", "Löschfristen") + "</p>" +
        "<p><b>Weitergabe:</b> " + (y("d8") === 0 ? g("d8_d", "an wen, wozu") + " Dafür bitten wir Sie gesondert um Ihre Einwilligung." : y("d8") === 1 ? "Eine Weitergabe an Dritte ist nicht geplant." : '<span class="gap">[Weitergabe oder Archivierung geplant?]</span>') + "</p>" +
        "<p><b>Veröffentlichung:</b> Ergebnisse werden ohne Bezug zu Ihrer Person veröffentlicht; Interviews werden nur in Ausschnitten zitiert. Eine vollständige Anonymisierung lässt sich nicht in jedem Fall garantieren.</p>" +
        "<p><b>Ihre Rechte:</b> Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Widerspruch und Beschwerde bei einer Datenschutz-Aufsichtsbehörde. Ihre Einwilligung können Sie jederzeit für die Zukunft widerrufen: " + g("e3", "wie und bei wem") + ". Was bis dahin verarbeitet wurde, bleibt rechtmäßig.</p>" +
        "<p><b>Verantwortlich:</b> " + g("a4", "verantwortliche Stelle und Kontakt") + ' · <span class="gap">[Kontakt der oder des Datenschutzbeauftragten]</span></p>',
        src: "DSGVO Art. 7 Abs. 3, Art. 9 Abs. 1, Art. 13 Abs. 1 und 2; Qualiservice 2020, S. 13–15; DGSA 2020, S. 4 und S. 6 (Fn. 25); RatSWD 2020, S. 27" },
      { h: "3. Einwilligung zur Teilnahme", body: (g, y, c) =>
        '<p class="wsck">☐ Ich wurde über das Forschungsvorhaben informiert, hatte Gelegenheit, Fragen zu stellen, und nehme freiwillig teil.</p>' +
        '<p class="wsck">☐ Ich bin mit der Aufzeichnung (' + c("c2", "Aufnahme") + ") einverstanden.</p>",
        src: "Qualiservice 2020, S. 4–5" },
      { h: "4. Datenschutzrechtliche Einwilligung", body: (g, y, c) =>
        '<p class="wsck">☐ Ich willige ein, dass meine personenbezogenen Daten wie oben beschrieben verarbeitet werden.</p>' +
        (y("d2") === 0 ? '<p class="wsck">☐ Ich willige ausdrücklich ein, dass dabei auch besondere Kategorien personenbezogener Daten (' + g("d2_d", "welche") + ") verarbeitet werden.</p>" : "") +
        (y("b5") === 0 ? '<p class="small">Bei Minderjährigen unterschreiben die Jugendlichen und die Sorgeberechtigten; ohne das Ja der Jugendlichen keine Teilnahme.</p>' : "") +
        '<div class="wssign"><span>Ort, Datum, Unterschrift Teilnehmende*r</span>' + (y("b5") === 0 ? "<span>Ort, Datum, Unterschrift Sorgeberechtigte</span>" : "") +
        "<span>Ort, Datum, Unterschrift Forschende*r: Ich habe über alle wesentlichen Aspekte und Risiken informiert.</span></div>",
        src: "DSGVO Art. 6 Abs. 1 lit. a, Art. 9 Abs. 2 lit. a; Qualiservice 2020, S. 4–5; RatSWD 2017, S. 23" }
    ] },
    data: { title: "Datenschutzkonzept", src: "Gliederung: RatSWD 2020, S. 33–34 (Abschnitte 10.1 und 10.2)", sections: [
      { h: "1. Vorhaben und Verantwortliche", body: (g) => "<p><b>Projekt:</b> " + g("a1", "Titel") + "</p><p><b>Ziel:</b> " + g("a2", "Fragestellung und Ziel") + "</p><p><b>Verantwortlich:</b> " + g("a4", "verantwortliche Stelle und Kontakt") + "</p>",
        src: "DSGVO Art. 13 Abs. 1 lit. a–c" },
      { h: "2. Personenbezogene Daten und Rechtsgrundlage", body: (g, y) =>
        "<p><b>Daten:</b> " + g("d1", "welche Daten") + "</p><p><b>Rechtsgrundlage:</b> Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO.</p>" +
        (y("d2") === 0 ? "<p><b>Besondere Kategorien:</b> " + g("d2_d", "welche") + ". Zusätzliche Grundlage: ausdrückliche Einwilligung nach Art. 9 Abs. 2 lit. a DSGVO.</p>" : y("d2") === 1 ? "<p><b>Besondere Kategorien:</b> nach jetziger Planung nicht.</p>" : '<p><b>Besondere Kategorien:</b> <span class="gap">[klären]</span></p>') +
        '<p class="small">Dokumentiere, warum du diese Rechtsgrundlage für einschlägig hältst; gesetzliche Grundlagen wie § 27 BDSG mit Datenschutzbeauftragten prüfen.</p>',
        src: "DSGVO Art. 6 Abs. 1 lit. a, Art. 9 Abs. 2 lit. a und j; RatSWD 2020, S. 33–34 (10.1, 10.3)" },
      { h: "3. Datenminimierung", body: (g) => "<p><b>Teilnehmende:</b> " + g("b1", "wer, wie viele") + "</p><p>Es werden nur Daten erhoben, die für die Fragestellung nötig sind. " + '<span class="gap">[begründen: Könnte die Aufgabe mit weniger Daten oder mit anonymen bzw. pseudonymen Daten erfüllt werden?]</span></p>',
        src: "DSGVO Art. 5 Abs. 1 lit. c; RatSWD 2020, S. 33 (10.1)" },
      { h: "4. Technische und organisatorische Maßnahmen", body: (g) =>
        "<p><b>Transkription:</b> " + g("d3", "wer, womit") + "</p><p><b>Pseudonymisierung:</b> " + g("d4", "wann und wie") + "</p><p><b>Zuordnungsliste:</b> " + g("d5", "wo, getrennt aufbewahrt") + "</p>" +
        "<p><b>Speicherort und Zugang:</b> " + g("d6", "wo, wer") + "</p><p><b>Erhebung:</b> " + g("c4", "Ort oder Online-Dienst") + "</p>" +
        '<p class="small">Externe Dienste (Transkription, Videokonferenz, Cloud) verarbeiten im Auftrag: hinreichende Garantien nach Art. 28 DSGVO; Übermittlungen außerhalb von EU und EWR gesondert prüfen.</p>',
        src: "DSGVO Art. 4 Nr. 5, Art. 28 Abs. 1, Art. 32 Abs. 1 lit. a; RatSWD 2020, S. 33–34 (10.1, 10.2)" },
      { h: "5. Datenschutz-Folgenabschätzung", body: (g, y) => "<p>" + (y("d2") === 0 ? "Es können besondere Kategorien verarbeitet werden. Mit Datenschutzbeauftragten klären, ob eine Datenschutz-Folgenabschätzung nötig ist." : "Mit Datenschutzbeauftragten klären, ob die Verarbeitung voraussichtlich ein hohes Risiko hat und eine Datenschutz-Folgenabschätzung nötig ist.") + "</p>",
        src: "DSGVO Art. 35 Abs. 1 und Abs. 3 lit. b; RatSWD 2020, S. 33 (10.1)" },
      { h: "6. Information, Widerruf und Rechte", body: (g) => "<p>Die Teilnehmenden werden vor der Erhebung mit dem Informationsblatt (Entwurf 1) informiert. Widerruf: " + g("e3", "wie und bei wem") + ". Eine Möglichkeit zum Widerspruch (Löschung) wird eingeräumt.</p>",
        src: "DSGVO Art. 7 Abs. 3, Art. 13; RatSWD 2020, S. 34 (10.2)" },
      { h: "7. Speicherdauer und Löschung", body: (g) => "<p>" + g("d7", "Löschfristen") + "</p>", src: "DSGVO Art. 5 Abs. 1 lit. e; RatSWD 2020, S. 34 (10.2)" },
      { h: "8. Weitergabe und Dritte", body: (g, y) =>
        "<p><b>Weitergabe oder Archivierung:</b> " + (y("d8") === 0 ? g("d8_d", "an wen, wozu") + " (eigene Einwilligung)" : y("d8") === 1 ? "nicht geplant" : '<span class="gap">[klären]</span>') + "</p>" +
        "<p><b>Daten über Dritte:</b> " + (y("b6") === 0 ? g("b6_d", "über wen") + " – Namen und erkennbare Angaben werden ersetzt." : y("b6") === 1 ? "nach jetziger Planung nicht" : '<span class="gap">[klären]</span>') + "</p>",
        src: "RatSWD 2020, S. 27 (6.1) und S. 34 (10.2); DGSA 2020, S. 6 (Fn. 25)" }
    ] },
    ethics: { title: "Konzept für die Ethik-Prüfung", src: "Gliederung: Selbstprüfungsfragen in RatSWD 2017, S. 26; Indikatoren S. 27", sections: [
      { h: "1. Vorhaben", body: (g) => "<p><b>Projekt:</b> " + g("a1", "Titel") + " (" + g("a3", "Art der Arbeit und Laufzeit") + ")</p><p><b>Fragestellung:</b> " + g("a2", "Fragestellung und Ziel") + "</p><p><b>Methode:</b> " + g("c1", "Interviewform") + "; Auswertung: " + g("c6", "Auswertungsverfahren") + "</p>",
        src: "RatSWD 2017, S. 26" },
      { h: "2. Ethik-Kodex", body: (g, y, c) => "<p>" + c("a5", "Kodex wählen") + "</p>", src: "RatSWD 2017, S. 26; DGSA 2020; DGS/BSiD 2017" },
      { h: "3. Teilnehmende und Zugang", body: (g, y) =>
        "<p><b>Wer:</b> " + g("b1", "wer, wie viele") + "</p><p><b>Zugang:</b> " + g("b2", "Zugang zum Feld") + "</p>" +
        "<p><b>Verletzliche Gruppen:</b> " + yt(y, g, "b3") + "</p><p><b>Abhängigkeiten:</b> " + yt(y, g, "b4") + "</p><p><b>Minderjährige oder nicht Einwilligungsfähige:</b> " + yt(y, g, "b5") + "</p>",
        src: "RatSWD 2017, S. 22–23 und S. 27; DGSA 2020, S. 4–5" },
      { h: "4. Risiken für Teilnehmende und ihre Gruppe", body: (g, y) =>
        "<p><b>Belastende Themen:</b> " + yt(y, g, "f1") + "</p><p><b>Maßnahmen:</b> " + g("f2", "Pause, Abbruch, Unterstützungsangebote") + "</p>" +
        "<p><b>Schaden und Nutzen für die Gruppe:</b> " + g("f6", "Schaden, Nutzen, Abwägung") + "</p><p><b>Daten über Dritte:</b> " + yt(y, g, "b6") + "</p>",
        src: "RatSWD 2017, S. 26; DGSA 2020, S. 4; DGS/BSiD 2017, § 2 Nr. 5" },
      { h: "5. Risiken für Forschende", body: (g) => "<p>" + g("f3", "Risiken und wie du sie verringerst") + "</p>", src: "RatSWD 2017, S. 26" },
      { h: "6. Informierte Einwilligung", body: (g, y, c) => "<p><b>Information:</b> " + c("e1", "wie") + "</p><p><b>Form:</b> " + c("e2", "Form") + "</p><p><b>Als Prozess:</b> " + yt(y, g, "e4") + "</p><p>Siehe Entwurf „Information und Einwilligungserklärung“.</p>",
        src: "RatSWD 2017, S. 21–23; DGSA 2020, S. 6" },
      { h: "7. Datenschutz", body: (g) => "<p>Pseudonymisierung: " + g("d4", "wann und wie") + ". Löschung: " + g("d7", "Löschfristen") + ". Einzelheiten im Entwurf „Datenschutzkonzept“.</p>", src: "RatSWD 2017, S. 25" },
      { h: "8. Unvorhergesehenes, Beratung und Rückmeldung", body: (g) => "<p><b>Beratung:</b> " + g("f5", "wer berät dich") + "</p><p><b>Rückmeldung an die Teilnehmenden:</b> " + g("f4", "wie") + "</p><p>" + '<span class="gap">[Wie erkennst du nicht vorhersehbare ethische Fragen im Verlauf, und wie gehst du damit um?]</span></p>',
        src: "RatSWD 2017, S. 25–26; DGSA 2020, S. 6 (Fn. 23)" },
      { h: "9. Eine Ethikkommission fragen?", body: (g, y) => {
        const hits = [[y("b3") === 0, "besonders verletzliche Teilnehmende (Indikator 3)"], [y("f1") === 0, "möglicherweise belastende oder traumatisierende Themen (Indikator 5)"]].filter((x) => x[0]).map((x) => x[1]);
        return (hits.length ? "<p>Nach deinen Antworten treffen diese Hinweise zu: <b>" + hits.join("; ") + "</b>. Dann dürfte eine Prüfung durch eine Ethikkommission angezeigt sein.</p>" : "<p>Nach deinen Antworten trifft keiner der beiden abgefragten Hinweise zu.</p>") +
          "<p>Prüfe außerdem: Werden Teilnehmende nicht vollständig oder nicht zutreffend informiert (Indikator 4)? Führen weitere Personen Interviews, für die besondere Risiken entstehen (Indikator 6)? Wird ein Votum extern verlangt, ist eine Ethikkommission zu fragen.</p>" +
          '<p class="small">Die Hinweise ersetzen keine Prüfung: Fragebögen zur Selbstprüfung „bieten daher eine Orientierung, sollten aber keinem Automatismus Vorschub leisten“.</p>'; },
        src: "RatSWD 2017, S. 27–28 (Indikatoren, Zitat S. 27)" }
    ] }
  }
};
/* „ja/nein/unklar“ mit Details, für das Ethik-Konzept */
const yt = (y, g, k) => y(k) === 0 ? "ja – " + g(k + "_d", "Details") : y(k) === 1 ? "nein" : y(k) === 2 ? '<span class="gap">[noch unklar]</span>' : '<span class="gap">[beantworten]</span>';
