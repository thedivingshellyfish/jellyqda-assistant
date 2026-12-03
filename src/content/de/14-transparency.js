/* jellyqda Assistant :: content/de/14-transparency.js
   Texte für „Transparenz in der eigenen Arbeit“ (Roadmap A4), Logik in js/08b-transparency.js.
   Grundlage ist die Seite „KI, Souveränität und Verantwortung“ der jellyqda-Webseite (von Shelly kuratiert);
   die zwei Fragen stehen dort wörtlich. Quellen am Ende jedes Teils. */

const ETHIK_URL = "https://thedivingshellyfish.github.io/jellyqda/de/ethik/";
const ETHIK_SRC = "jellyqda-Webseite, Seite <a href=\"" + ETHIK_URL + "\" target=\"_blank\" rel=\"noopener noreferrer\">„KI, Souveränität und Verantwortung“</a> (Stand Dezember 2026)";

VISTX.transp = {
  title: "Transparenz in deiner eigenen Arbeit",
  intro: "Wenn du selbst mit KI arbeitest – beim Schreiben, Programmieren oder Recherchieren –, gehört das offen in deine Arbeit. Die Positionen im Feld unterscheiden sich: Die Zeitschrift <i>Qualitative Psychology</i> (APA) rät, KI beim Schreiben ganz zu vermeiden; das <i>Journal of Open Source Software</i> erlaubt sie, verlangt aber eine Offenlegung. Vier Faustregeln:",
  rules: [
    "<b>Zuerst die Regeln vor Ort prüfen:</b> Prüfungsordnung, Betreuung, Zeitschrift. Sie gehen weit auseinander.",
    "<b>Als Quelle zitieren</b>, wenn du Inhalte aus einem KI-Chat übernimmst, paraphrasierst oder zitierst (APA: Hersteller als Autor, Datum, Titel, Beschreibung, URL).",
    "<b>Offenlegen statt zitieren</b>, wenn KI beim Arbeiten geholfen hat, zum Beispiel im Methodenteil oder in einer Fußnote: wofür, mit welchem Werkzeug, wie geprüft.",
    "<b>Keine Daten von Teilnehmenden</b> in KI-Dienste geben, die Daten speichern."
  ],
  rulesSrc: ETHIK_SRC + ", Abschnitte „Positionen im Feld“ und „KI-Hilfe in der eigenen Arbeit offenlegen“; dort verlinkt: <a href=\"https://apastyle.apa.org/blog/cite-generative-ai-references\" target=\"_blank\" rel=\"noopener noreferrer\">APA Style</a>, <a href=\"https://www.apa.org/pubs/journals/qua/ai-policy\" target=\"_blank\" rel=\"noopener noreferrer\">KI-Richtlinie von Qualitative Psychology</a>, <a href=\"https://joss.readthedocs.io/en/latest/policies.html\" target=\"_blank\" rel=\"noopener noreferrer\">JOSS-Richtlinien</a>.",

  gameT: "Spiel: zitieren, offenlegen oder lieber nicht?",
  opts: [["cite", "Zitieren"], ["disc", "Offenlegen"], ["no", "Lieber nicht / erst prüfen"]],
  right: "Passt.", wrong: (x) => "Eher: " + x + ".",
  cards: [
    { q: "Du übernimmst eine Formulierung aus einem KI-Chat in deinen Theorieteil.", a: "cite",
      ex: "Übernommene, paraphrasierte oder zitierte Inhalte aus einem KI-Chat zitierst du als Quelle – nach APA mit dem Hersteller als Autor, Datum, Titel, Beschreibung und URL.",
      src: ETHIK_SRC + "; APA Style (dort verlinkt)" },
    { q: "Eine KI hat dir geholfen, den R-Code für deine Grafiken zu schreiben. Du hast jede Grafik geprüft.", a: "disc",
      ex: "Hat KI beim Arbeiten geholfen, legst du das offen, etwa im Methodenteil oder in einer Fußnote: wofür, mit welchem Werkzeug, wie geprüft.",
      src: ETHIK_SRC },
    { q: "Du willst ein Transkript in einen Online-KI-Dienst laden und zusammenfassen lassen.", a: "no",
      ex: "Keine Daten von Teilnehmenden in KI-Dienste, die Daten speichern. Auch <i>Qualitative Psychology</i> rät, vertrauliche Daten nicht in KI-Programme zu geben, die Daten speichern.",
      src: ETHIK_SRC + ", Abschnitte „Positionen im Feld“ und „KI-Hilfe in der eigenen Arbeit offenlegen“" },
    { q: "Eine KI nennt dir eine Studie, die genau zu deiner These passt.", a: "no",
      ex: "Erst prüfen: Lies das Original und zitiere das Original. Erfundene Inhalte und Quellen sind eines der Bedenken, die <i>Qualitative Psychology</i> nennt; keine Quelle wird ungeprüft zitiert.",
      src: ETHIK_SRC + ", Abschnitte „Positionen im Feld“ und „Meine Position“" },
    { q: "Eine KI hat die Sprache deiner Interviewfragen geglättet. Du hast jede Frage geprüft und selbst entschieden.", a: "disc",
      ex: "Auch das ist Hilfe beim Arbeiten: offenlegen, wofür, mit welchem Werkzeug, wie geprüft. Ob das erlaubt ist, sagen Prüfungsordnung, Betreuung oder Zeitschrift.",
      src: ETHIK_SRC }
  ],

  citeT: "Software zitieren",
  cite: "Auch Software ist eine Quelle, mit der du gearbeitet hast. Jede Version von jellyqda hat eine dauerhafte DOI auf Zenodo. Nach APA zum Beispiel (setz die Version ein, mit der du gearbeitet hast):",
  citeRef: "Pröhl, S. (2026). jellyqda (Version 0.11.0) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.24657122",
  citeR: 'citation("jellyqda")           # so zitierst du jellyqda\npackageVersion("jellyqda")     # mit welcher Version du arbeitest\ncitation()                     # so zitierst du R selbst',
  citeMore: "Auf GitHub zeigt der Knopf „Cite this repository“ dieselben Angaben wie <code>citation(\"jellyqda\")</code>.",
  citeSrc: ETHIK_SRC + ", Abschnitt „jellyqda zitieren“; CITATION.cff im jellyqda-Repository; R-Hilfe <code>?citation</code>.",

  reflT: "Zum Weiterdenken: zwei Fragen",
  reflIntro: "Diese zwei Fragen stehen auf der Ethik-Seite von jellyqda zur Diskussion. Es gibt keine fertige Antwort – nimm sie als Anstoß für dein eigenes Projekt.",
  discuss: "Mitdiskutieren",
  questions: [
    { t: "Frage 1 · Souveränität", nr: "#35", url: "https://github.com/thedivingshellyfish/jellyqda/discussions/35",
      ctx: "Mit KI kann eine Fachperson ein Werkzeug nach den Logiken ihrer eigenen Profession bauen und jede Person entsprechend ihrer Lebenswelt. Das Bauen hängt aber (häufig) an KI-Diensten bei großen Anbietenden. Initiativen wie Codeberg schließen wiederum überwiegend KI-programmierte Projekte aus.",
      q: "Welche Souveränität zählt für die Forschung: über die Daten, die Infrastruktur oder die Gestaltung eigener Werkzeuge?",
      hint: "Zum Weiterdenken: die drei Ebenen digitaler Souveränität auf der Ethik-Seite (Daten, Infrastruktur, Gestaltung)." },
    { t: "Frage 2 · Verantwortung und Vertrauen", nr: "#37", url: "https://github.com/thedivingshellyfish/jellyqda/discussions/37",
      ctx: "Eine Person, so wie ich, baut mit KI ein Werkzeug für sensible Interviewdaten. Interviews enthalten oft sehr Persönliches, und wer sie verarbeitet, trägt Verantwortung gegenüber den Menschen, die sie gegeben haben. Bei kommerzieller QDA-Software vertrauen wir meist Code, den niemand von außen einsehen kann. Bei jellyqda ist der Code offen und getestet, und es ist offengelegt, dass Teile davon mit KI geschrieben wurden.",
      q: "Welche Bedingungen müssen für dich erfüllt sein, damit sensible Daten von einem mit KI co-programmierten Programm verarbeitet werden dürfen? Reichen Offenlegung, Tests und offener Quellcode?",
      hint: "" }
  ],
  reflNote: "Zum Mitdiskutieren brauchst du ein kostenloses GitHub-Konto; ohne Konto: jellyqda {@} systemli.org. Mehr zu KI, Souveränität und Verantwortung auf der " + "<a href=\"" + ETHIK_URL + "\" target=\"_blank\" rel=\"noopener noreferrer\">Ethik-Seite</a>.",
  reflSrc: ETHIK_SRC + ", Abschnitt „Zur Diskussion“ (Fragen wörtlich)."
};
