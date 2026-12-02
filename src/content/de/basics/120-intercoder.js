/* jellyqda Assistant :: content/de/basics/120-intercoder.js
   Grundlagen-Modul „Intercoder-Übereinstimmung“. Felder: siehe basics/00-list.js.
   Schaubild: vis("kappa") – ein kleiner Rechner für zwei Personen und zwölf Segmente. */

MOD.push(
  { id: "intercoder", icon: "🤝", color: "#22c55e", title: "Intercoder-Übereinstimmung", blurb: "Kodieren zwei Personen gleich? Kappa & Co. zum Ausprobieren – und was du mit dem Ergebnis machst.",
    body: () => `
<div class="md"><p>Wenn deine Kategorien gut beschrieben sind, sollte eine zweite Person dieselben Stellen ähnlich kodieren. Die <b>Intercoder-Übereinstimmung</b> misst genau das: Zwei Personen kodieren dasselbe Material unabhängig voneinander, dann wird verglichen.</p>
<p>Spiel mit dem Rechner: Tippe Felder an, als hättest du oder die zweite Person ein Segment kodiert. Probier auch „Seltener Code“ aus – dort passiert etwas Überraschendes.</p></div>
${vis("kappa")}
<div class="tblwrap"><table class="tbl"><tr><th>Maß</th><th>Was es tut</th><th>Faustregel</th></tr>
<tr><td><b>Prozentuale Übereinstimmung</b></td><td>Anteil der Segmente, die beide gleich kodiert haben</td><td>leicht verständlich, berücksichtigt aber keinen Zufall</td></tr>
<tr><td><b>Cohens Kappa</b></td><td>Übereinstimmung, bereinigt um das, was schon durch Zufall passen würde</td><td>ab .61 „substanziell“, ab .81 „fast vollkommen“ (Landis & Koch)</td></tr>
<tr><td><b>Brennan & Prediger</b></td><td>wie Kappa, aber mit gleich verteiltem Zufall – robust bei seltenen Codes</td><td>Skala wie Kappa. Aber Vorsicht: Bei zwei Kategorien (Code vergeben: ja/nein) ist es nur die umgerechnete Prozent-Übereinstimmung (2 × Prozent − 1) und fällt daher oft schmeichelhaft aus</td></tr>
<tr><td><b>Krippendorffs Alpha</b></td><td>zufallsbereinigt, auch für mehr Personen und fehlende Werte</td><td>≥ .800 verlässlich, ≥ .667 vorläufig (Krippendorff 2004). Diese Grenzen gelten nur für Alpha, nicht für Kappa</td></tr></table></div>
${usePanel({
  when: ["Bei deduktivem Vorgehen mit Kodierleitfaden – vor allem nach dem Probedurchlauf", "Wenn deine Betreuung oder ein Journal einen Wert verlangt", "Wenn mehrere Personen das Material aufteilen und gleich kodieren sollen"],
  gain: ["Du erfährst, ob deine Kategorien für andere verständlich sind – nicht nur für dich", "Die Abweichungen zeigen dir genau, wo Definition oder Kodierregel unklar sind", "Ein berichteter Wert stärkt die Nachvollziehbarkeit deiner Arbeit"],
  next: ["Ab etwa .80: weiter mit dem Hauptdurchlauf, Wert im Methodenteil berichten", "Zwischen .60 und .80: Abweichungen gemeinsam durchgehen, Kodierregel schärfen, Ankerbeispiele ergänzen", "Darunter: Kategorie überarbeiten und neuen Probedurchlauf machen"]
})}
${box("tip", "💡", "Konsensuelles Kodieren als Alternative", "Bei induktiven und rekonstruktiven Verfahren ist ein Koeffizient oft nicht sinnvoll – die Kategorien entstehen ja erst. Dann kodiert ihr zu zweit, besprecht jede Abweichung und einigt euch. Das Gespräch über Abweichungen ist oft wertvoller als jede Zahl.")}
${box("jq", "🪼", "In jellyqda", "<b>Analyse → Intercoder</b>: <b>Blind-Kopie herunterladen</b> und weitergeben, die Datei der zweiten Person zurückladen, alle vier Maße je Code und insgesamt sehen und die Abweichungen mit „Zeigen“ und „Übernehmen“ durchgehen. Die Ergebnisse stehen auch im Bericht.<br>" + tourLink("intercoder"))}`,
    quiz: [
      { q: "Ihr stimmt bei 96 % der Segmente überein, aber Kappa für einen seltenen Code ist nur .45. Warum?", o: ["Die Software hat sich verrechnet", "Kappa bereinigt den Zufall – bei seltenen Codes ist schon die zufällige Übereinstimmung sehr hoch", "96 % sind zu wenig", "Kappa funktioniert nur mit drei Personen"], a: 1, ex: "Bei einem seltenen Code ist „beide haben ihn nicht vergeben“ der Normalfall. Berichte Prozent, Kappa und Brennan & Prediger zusammen und schau dir die Abweichungen an." },
      { q: "Kappa liegt bei .55. Was ist der beste nächste Schritt?", o: ["Weiterkodieren und den Wert verschweigen", "Abweichungen gemeinsam besprechen, Kodierregel und Ankerbeispiele überarbeiten, neuer Probedurchlauf", "Mehr Codes anlegen", "Die zweite Person austauschen"], a: 1, ex: "Ein niedriger Wert zeigt, dass ihr die Kategorie unterschiedlich versteht – das klärt ihr am Material und im Kodierleitfaden." }
    ] }
);
