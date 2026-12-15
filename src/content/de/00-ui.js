/* jellyqda Assistant :: content/de/00-ui.js
   Texte der Oberfläche: Knöpfe, Überschriften, Kompass-Fragen, Fahrplan, Startseite, Einstellungen.
   IMG ist der Ordner der Screenshots (relativ zur Seite).
   use = Überschriften des Kastens „Wann lohnt sich das? / Was bringt dir das? / Was folgt daraus?“. */

const IMG = "../img/de/";
const UI = {
  lang: "de", other: { href: "../", label: "EN", title: "English version" },
  title: "jellyqda Assistenz", tagline: "Qualitativ forschen – Schritt für Schritt",
  tabs: ["Start", "Kompass", "Grundlagen", "jellyqda", "Mehr"],
  fit: ["eher nicht", "möglich", "passt gut"], rec: "empfohlen", toGoal: "zu deinem Ziel",
  sup: ["nur unterstützend", "teilweise", "gut unterstützt"], supPre: "jellyqda: ",
  back: "Zurück", next: "Weiter", copy: "Kopieren", copied: "Kopiert ✓", themeDive: "Abtauchen: dunkles Design", themeSurface: "Auftauchen: helles Design", textLabel: "Text",
  shotMissing: "Screenshot erscheint auf der Projektseite",
  steps: ["Ziel", "Interview", "Offenheit", "Logik", "Verfahren", "Fahrplan"],
  komp: {
    title: "Forschungs-Kompass", sub: "In fünf Schritten zu einem stimmigen Vorgehen", showPlan: "Fahrplan zeigen",
    q: {
      zi: ["Was willst du herausfinden?", "Wähle, was deinem Erkenntnisinteresse am nächsten kommt. Das ist nur ein Startpunkt – alles lässt sich später ändern."],
      iv: ["Welche Art von Interview führst du?", "Tippe eine Form an, um mehr zu erfahren.", 'Mit <span class="fit r">empfohlen</span> markiert: was zu deinem Ziel passt.'],
      st: ["Wie offen ist dein Interview?", "Bewertet für: "],
      lg: ["Woher kommen deine Kategorien?", "Die Auswertungslogik. Bewertet nach Interviewform und Offenheit."],
      pr: ["Mit welchem Verfahren wertest du aus?", "Sortiert nach Passung zu deiner Auswahl."]
    }
  },
  det: { ivFor: "Naheliegende Interviewformen", lgFor: "Naheliegende Logik", after: "nach", wissen: "Welches Wissen?", ablauf: "Ablauf", achten: "Worauf achten",
    ausw: "Was das für die Auswertung bedeutet", next: "Nächster Schritt", nextSt: "Wähle den Strukturierungsgrad. Für diese Form:", beispiel: "Beispielfrage",
    seg: "Segmente in jellyqda", wann: "Wann sinnvoll", risiko: "Worauf achten", tools: "Passende jellyqda-Werkzeuge", steps: "Schritte", grenzen: "Grenzen", injq: "In jellyqda" },
  plan: {
    notAll: "Wähle bitte zuerst in allen Schritten etwas aus.", title: "Dein Fahrplan", stimmig: "stimmig",
    verdict: ["Hier knirscht es: Schau dir die roten Stellen am Faden an und überlege, ob eine andere Kombination besser passt.", "Grundsätzlich stimmig – an den gelben Stellen solltest du deine Wahl im Methodenteil begründen.", "Interviewform, Offenheit, Logik und Verfahren greifen gut ineinander."],
    pdf: "Als PDF speichern (A4)", restart: "Neu starten", pdfHint: "Wähle im Druckdialog „Als PDF speichern“. Das Layout ist für A4 vorbereitet.",
    faden: "Der Faden deiner Entscheidungen", fadenLegend: 'Die Linie zwischen zwei Punkten zeigt, wie gut sie zusammenpassen: <span class="fit g">gut</span> <span class="fit o">begründen</span> <span class="fit b">überdenken</span>',
    nodes: ["Ziel", "Interviewform", "Offenheit", "Auswertungslogik", "Verfahren"], change: "ändern",
    goalOk: "Passt zu deinem Ziel.", goalNo: "Nicht die naheliegendste Form für dein Ziel – begründe die Wahl.",
    achten: "⚠️ Worauf du achten solltest", sup0: (n) => "jellyqda unterstützt " + n + " nur als Werkzeug zum Markieren und Notieren – die sequenzielle Interpretation passiert außerhalb, am besten in einer Interpretationsgruppe.",
    stepsT: "🪜 Schritte: ", jq: "🪼 Dein Weg in jellyqda", allSteps: "Alle Funktionen Schritt für Schritt mit Screenshots →",
    method: "✍️ Baustein für den Methodenteil", methodNote: "Ein Startpunkt, kein fertiger Text. Ersetze die Platzhalter in [eckigen Klammern] und beleg sie mit Quellen.",
    lit: "📚 Zum Weiterlesen", litNote: "Prüf bitte die Auflage, bevor du zitierst.",
    wsT: "Weiter in die Forschungs-Werkstatt", ws: "Aus deinem Fahrplan bereitest du jetzt Einwilligung, Datenschutzkonzept und Ethik-Prüfung vor. Interviewform und Auswertungsverfahren übernimmt die Werkstatt schon; du kannst sie dort ändern.", wsBtn: "Zur Forschungs-Werkstatt",
    printTitle: "Forschungs-Fahrplan", printMade: "Erstellt mit der jellyqda Assistenz am ", printUrl: "thedivingshellyfish.github.io/jellyqda-assistant/de/"
  },
  home: {
    progress: "geschafft", heroDone: "Dein Fahrplan steht 🎉", heroNew: "Wo stehst du gerade?",
    heroText: "Der Kompass führt dich von deiner Forschungsfrage über die Interviewform bis zum passenden Auswertungsverfahren – und zeigt, was das in jellyqda bedeutet.",
    kpi: ["Grundlagen", "jellyqda-Schritte", "Checklisten"], start: " Kompass starten", cont: " Kompass fortsetzen", seePlan: " Fahrplan ansehen",
    startWith: "Womit möchtest du anfangen?",
    tiles: [["Forschungs-Kompass", "Interviewform, Offenheit, Logik, Verfahren – mit Passungs-Check und Fahrplan als A4-PDF."], ["Grundlagen", "Induktiv & deduktiv, Mayring, Kuckartz, Fälle, Abfragen, Grafiken, Intercoder, Teamarbeit, Gütekriterien – zum Ausprobieren und mit Mini-Quiz."], ["jellyqda Schritt für Schritt", "Von der Installation bis zum A4-Bericht – mit Screenshots und R-Code."], ["Checklisten", "Vor der Erhebung, Transkription, Analyse, Methodenteil."], ["Forschungs-Werkstatt", "Einmal fragen, dreimal nutzen: Entwürfe für Einwilligung, Datenschutzkonzept und Ethik-Prüfung."]],
    faq: "Beliebte Fragen",
    faqs: [["#/basics/intercoder", "🤝", "Intercoder-Übereinstimmung – brauche ich das?", "mit Kappa-Rechner zum Ausprobieren"], ["#/basics/logik", "🔁", "Induktiv oder deduktiv – was passt zu mir?", "mit interaktivem Schaubild"], ["#/basics/interviews", "🎙️", "Offen, halboffen, leitfadengestützt – was ist der Unterschied?", "Interviewformen im Überblick"], ["#/basics/verfahren", "🧭", "Mayring, Kuckartz oder Meuser & Nagel?", "Verfahren-Landkarte"], ["#/basics/mayring", "🪜", "Wie geht Paraphrase → Generalisierung → Reduktion?", "zum Durchklicken"], ["#/more/glossar", "🔤", "Was heißt eigentlich …?", " Begriffe im Glossar"]]
  },
  foot: 'jellyqda ist frei (MIT) und läuft komplett offline · <a href="https://github.com/thedivingshellyfish/jellyqda/blob/main/docs/wiki/de/Home.md">Wiki</a> · <a href="#/more/set">Datenschutz</a>',
  basics: { title: "Grundlagen", read: (a, b) => a + " von " + b + " gelesen", quiz: "Quiz", quizT: "🎯 Kurz geprüft", right: "Richtig! ", wrong: "Nicht ganz. ", mark: " Als gelesen markieren", isRead: " Gelesen", good: "Gut gemacht ✓", crumb: "Grundlagen" },
  tour: { title: "jellyqda Schritt für Schritt", done: (a, b) => a + " von " + b + " erledigt", step: "Schritt", asR: "Dasselbe als R-Code:", tip: "Tipp", isDone: " Erledigt", doneNext: " Erledigt & weiter",
    more: 'Ausführlich mit allen Details: <a href="https://github.com/thedivingshellyfish/jellyqda/blob/main/docs/wiki/de/Home.md">Wiki</a> · <a href="https://thedivingshellyfish.github.io/jellyqda/dev/reference/">R-Referenz</a>',
    tags: { start: ["n", "Grundlagen"], beide: ["mix", "induktiv & deduktiv"], de: ["de", "eher deduktiv"], in: ["in", "eher induktiv"] } },
  more: { title: "Mehr", sub: "Checklisten, Glossar, Literatur, Datenschutz & Einstellungen", tabs: [["check", "Checklisten"], ["glossar", "Glossar"], ["lit", "Literatur"], ["set", "Daten & Einstellungen"]],
    search: "Begriff suchen …", noHit: "Kein Treffer.", litHint: "Eine Auswahl zum Einstieg. Prüf bitte die Auflage, bevor du zitierst.",
    theme: "Darstellung", themeSub: "Hell, dunkel oder wie dein System", themes: [["auto", "Auto"], ["light", "Hell"], ["dark", "Dunkel"]],
    wipe: "Gespeicherte Daten löschen", wipeSub: "Kompass-Auswahl, Quiz, Checklisten und erledigte Schritte aus diesem Browser entfernen", wipeBtn: " Löschen",
    wipeQ: "Wirklich alle gespeicherten Daten dieser Seite aus deinem Browser löschen?", wiped: "Gelöscht",
    privT: "🔒 Wo deine Daten liegen",
    priv: "<p>Diese Seite <b>setzt keine Cookies</b> und hat <b>kein Tracking</b>. Damit dein Fortschritt beim nächsten Besuch noch da ist, speichert sie ihn im <b>lokalen Speicher deines Browsers</b> (<code>localStorage</code>) – technisch ähnlich wie ein Cookie, aber er wird nie an einen Server geschickt.</p><p>Gespeichert werden nur: deine Auswahl im Kompass, Quiz-Antworten, abgehakte Checklisten und Schritte, deine Antworten in der Forschungs-Werkstatt sowie die Darstellung (hell/dunkel). Keine Forschungsdaten – und bitte trag in der Werkstatt keine Namen von Teilnehmenden ein.</p><p>Die Daten bleiben auf diesem Gerät und in diesem Browser. Im privaten Fenster werden sie beim Schließen verworfen. Löschen kannst du sie jederzeit hier unten oder über die Browser-Einstellungen („Websitedaten löschen“).</p><p><b>Hosting:</b> Die Seite liegt bei <a href=\"https://docs.github.com/de/pages/getting-started-with-github-pages/about-github-pages#data-collection\">GitHub Pages</a> (GitHub, Inc., USA). Beim Aufruf speichert GitHub aus Sicherheitsgründen deine IP-Adresse in seinen Protokollen – darauf haben wir keinen Einfluss und keinen Zugriff (<a href=\"https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement\">Datenschutzerklärung von GitHub</a>). Die Seite selbst lädt nichts von anderen Servern nach. Fragen: jellyqda {@} systemli.org</p>",
    noStore: "Dein Browser erlaubt gerade keinen lokalen Speicher (z. B. privates Fenster). Die Seite funktioniert trotzdem, vergisst den Fortschritt aber beim Schließen."
  },
  notice: { t: "Keine Cookies, kein Tracking.", d: "Dein Fortschritt wird nur lokal in deinem Browser gespeichert.", ok: "Verstanden", more: "Mehr dazu" },
  use: { when: "Wann lohnt sich das?", gain: "Was bringt dir das?", next: "Was folgt daraus?" }, toTour: "In jellyqda",
  check: { tot: "Checklisten" }
};
