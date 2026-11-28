/* jellyqda Assistant :: content/de/basics/020-logik.js
   Grundlagen-Modul „Induktiv, deduktiv, abduktiv“. Felder: siehe basics/00-list.js. */

MOD.push(
  { id: "logik", icon: "🔁", color: "#a78bfa", title: "Induktiv, deduktiv, abduktiv", blurb: "Woher kommen die Kategorien? Die wichtigste Weichenstellung – mit interaktivem Schaubild.",
    body: () => `
<div class="md"><p>Die zentrale Frage jeder Auswertung: <b>Woher kommen deine Kategorien?</b></p></div>
${vis("logik")}
<div class="tblwrap"><table class="tbl"><tr><th>Logik</th><th>Kategorien kommen aus …</th><th>typische Verfahren</th></tr>
<tr><td><span class="tag de">deduktiv</span></td><td>Theorie, Forschungsstand, Leitfaden</td><td>Mayring strukturierend, Gläser & Laudel, Kuckartz evaluativ</td></tr>
<tr><td><span class="tag in">induktiv</span></td><td>dem Material selbst</td><td>Mayring zusammenfassend, Meuser & Nagel, Grounded Theory</td></tr>
<tr><td><span class="tag mix">deduktiv-induktiv</span></td><td>beidem: Hauptkategorien vorab, Subkategorien am Material</td><td>Kuckartz inhaltlich strukturierend, Flick, thematische Analyse</td></tr>
<tr><td><span class="tag ab">abduktiv</span></td><td>überraschenden Befunden, die eine neue Erklärung brauchen</td><td>Grounded Theory, Narrationsanalyse, dokumentarische Methode</td></tr></table></div>
${box("tip", "💡", "Rein induktiv gibt es nicht", "Niemand liest ein Transkript ohne Vorwissen. Wichtig ist, es offenzulegen – z. B. in einem Projekt-Memo „Mein Vorwissen“ in jellyqda, bevor du mit dem Kodieren beginnst.")}
${box("jq", "🪼", "In jellyqda", "Deduktiv: Codes vorab anlegen + Kodierleitfaden. Induktiv: Text markieren → <b>In vivo</b>, später ordnen mit Umhängen und Zusammenführen. Beides ist jederzeit rückgängig zu machen (Strg+Z) und steht im Protokoll.")}`,
    quiz: [
      { q: "Du legst Codes aus den Themenblöcken deines Leitfadens an und ergänzt Subcodes beim Lesen. Das ist …", o: ["rein deduktiv", "rein induktiv", "deduktiv-induktiv", "abduktiv"], a: 2, ex: "Hauptkategorien vorab, Subkategorien am Material: die klassische Mischform." },
      { q: "Welche jellyqda-Funktion ist typisch induktiv?", o: ["Kodierleitfaden vorab ausfüllen", "In-vivo-Code", "Alle Suchtreffer codieren", "Fallvergleich"], a: 1, ex: "In vivo macht die Worte der Befragten selbst zum Code." }
    ] }
);
