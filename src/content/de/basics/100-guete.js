/* jellyqda Assistant :: content/de/basics/100-guete.js
   Basics module 'Gütekriterien & Reflexivität'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "guete", icon: "✅", color: "#4ade80", title: "Gütekriterien & Reflexivität", blurb: "Wie qualitative Forschung überzeugt – ohne Reliabilitätskoeffizienten-Fetisch.",
    body: () => `
<div class="md"><p>Für qualitative Forschung gelten eigene Gütekriterien. Häufig zitiert sind die Kernkriterien nach <b>Steinke</b>:</p><ul>
<li><b>Intersubjektive Nachvollziehbarkeit</b> – Vorgehen dokumentieren, Regeln offenlegen, in Gruppen interpretieren.</li>
<li><b>Indikation</b> – passen Frage, Methode und Auswertung zusammen? (genau das prüft der Kompass)</li>
<li><b>Empirische Verankerung</b> – Aussagen mit Textstellen belegen.</li>
<li><b>Limitation</b> – Grenzen der Verallgemeinerbarkeit benennen.</li>
<li><b>Kohärenz</b> – Widersprüche nicht glätten, sondern bearbeiten.</li>
<li><b>Relevanz</b> – was trägt die Studie bei?</li>
<li><b>Reflektierte Subjektivität</b> – deine Rolle im Forschungsprozess.</li></ul></div>
${box("tip", "💡", "Konsensuelles Kodieren", "Zu zweit dieselben Interviews kodieren, Unterschiede besprechen und Kodierregeln schärfen. Das Gespräch über Abweichungen ist oft wertvoller als ein Übereinstimmungswert.")}
<div class="md"><p><b>Intercoder-Übereinstimmung</b> – kodieren zwei Personen dasselbe Material gleich? Gängige Maße:</p></div>
<div class="tblwrap"><table class="tbl"><tr><th>Maß</th><th>Was es tut</th><th>Faustregel</th></tr>
<tr><td><b>Prozentuale Übereinstimmung</b></td><td>Anteil der Einheiten, die beide gleich kodiert haben</td><td>leicht lesbar, ignoriert aber den Zufall</td></tr>
<tr><td><b>Cohens Kappa</b></td><td>zufallsbereinigte Übereinstimmung (zwei Personen)</td><td>ab .61 „substanziell“, ab .81 „fast vollkommen“ (Landis & Koch)</td></tr>
<tr><td><b>Brennan & Prediger</b></td><td>Kappa mit gleichverteiltem Zufall – robust, wenn ein Code selten ist</td><td>wie Kappa</td></tr>
<tr><td><b>Krippendorffs Alpha</b></td><td>zufallsbereinigt, kommt mit fehlenden Daten zurecht</td><td>≥ .80 verlässlich, ≥ .667 vorläufig (Krippendorff)</td></tr></table></div>
${box("warn", "⚠️", "Seltene Codes, niedriges Kappa", "Ist ein Code sehr selten, kann Kappa niedrig sein, obwohl beide fast immer übereinstimmen. Schau auch auf die prozentuale Übereinstimmung und Brennan & Prediger – und berichte alle.")}
${box("jq", "🪼", "In jellyqda", "<b>Analyse → Intercoder</b>: Blind-Kopie weitergeben, die Datei der zweiten Person zurückladen, alle vier Maße je Code und insgesamt sehen und die Abweichungen mit „Zeigen“ und „Übernehmen“ durchgehen. Die Ergebnisse stehen auch im Bericht.")}
${box("jq", "🪼", "Verfahrensdokumentation geschenkt", "Jede Aktion steht mit Zeitstempel im Protokoll: <code>qda_export(\"audit\")</code>. Codebuch, Kodierleitfaden und Memos landen im Bericht – ideal für Anhang und Methodenteil.")}`,
    quiz: [
      { q: "Welches Kriterium prüft, ob Forschungsfrage, Methode und Auswertung zusammenpassen?", o: ["Relevanz", "Indikation", "Limitation", "Kohärenz"], a: 1, ex: "Indikation des Forschungsprozesses: Ist das Vorgehen dem Gegenstand angemessen?" },
      { q: "Zwei Personen stimmen bei 96 % der Segmente überein, aber Kappa für einen seltenen Code ist nur .45. Warum?", o: ["Die Software hat sich verrechnet", "Kappa bereinigt den Zufall – bei seltenen Codes ist die erwartete Übereinstimmung sehr hoch", "96 % sind zu wenig", "Kappa funktioniert nur mit drei Personen"], a: 1, ex: "Bei einem seltenen Code ist „beide haben ihn nicht vergeben“ der Normalfall. Prozent, Kappa und Brennan & Prediger zusammen berichten und die Abweichungen anschauen." }
    ] }
);
