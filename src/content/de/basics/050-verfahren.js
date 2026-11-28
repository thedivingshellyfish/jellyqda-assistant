/* jellyqda Assistant :: content/de/basics/050-verfahren.js
   Grundlagen-Modul „Verfahren-Landkarte“. Felder: siehe basics/00-list.js. */

MOD.push(
  { id: "verfahren", icon: "🧭", color: "#fbbf24", title: "Verfahren-Landkarte", blurb: "Mayring, Kuckartz, Meuser & Nagel, Grounded Theory … wo steht was?",
    body: () => `
<div class="md"><p>Die Karte ordnet Verfahren nach zwei Achsen: <b>woher die Kategorien kommen</b> (deduktiv ↔ induktiv) und <b>wie tief interpretiert wird</b> (inhaltsanalytisch-beschreibend ↔ rekonstruktiv). Die Farbe zeigt, wie gut jellyqda das Verfahren unterstützt. Tippe auf einen Punkt.</p></div>
${vis("karte")}
${box("tip", "💡", "Eine Vereinfachung", "Die Positionen sind grob – viele Verfahren lassen sich deduktiver oder induktiver anwenden. Entscheidend ist, dass du dein Vorgehen begründest und die Schritte des gewählten Verfahrens nachvollziehbar dokumentierst.")}`,
    quiz: [
      { q: "Welches Verfahren wurde speziell für Experteninterviews entwickelt?", o: ["Narrationsanalyse", "Auswertung nach Meuser & Nagel", "Dokumentarische Methode", "Thematische Analyse"], a: 1, ex: "Meuser & Nagel: Paraphrase → Überschriften → thematischer Vergleich → Konzeptualisierung → Generalisierung." },
      { q: "Paraphrase → Generalisierung → Reduktion gehört zu …", o: ["Mayrings zusammenfassender Inhaltsanalyse", "Grounded Theory", "Gläser & Laudel", "Kuckartz’ evaluativer QIA"], a: 0, ex: "Das sind die Z-Regeln der zusammenfassenden Inhaltsanalyse – in jellyqda als Mayring-Tabelle." }
    ] }
);
