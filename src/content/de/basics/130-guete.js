/* jellyqda Assistant :: content/de/basics/130-guete.js
   Grundlagen-Modul „Gütekriterien & Reflexivität“. Felder: siehe basics/00-list.js.
   Schaubild: vis("guete") – die sieben Kernkriterien nach Steinke zum Antippen. */

MOD.push(
  { id: "guete", icon: "✅", color: "#4ade80", title: "Gütekriterien & Reflexivität", blurb: "Woran man gute qualitative Forschung erkennt – und wie du es in deiner Arbeit zeigst.",
    body: () => `
<div class="md"><p>Qualitative Forschung wird nicht mit Signifikanztests geprüft, sondern mit eigenen <b>Gütekriterien</b>. Am häufigsten zitiert sind die sieben Kernkriterien nach <b>Steinke</b>. Im Kern fragen sie alle dasselbe: <i>Kann jemand anderes nachvollziehen und glauben, was du herausgefunden hast?</i></p>
<p>Tippe ein Kriterium an – du siehst, was es bedeutet, wie du es in deiner Arbeit zeigst und was jellyqda dafür mitbringt.</p></div>
${vis("guete")}
${usePanel({
  when: ["Schon bei der Planung – mehrere Kriterien entscheiden sich vor der ersten Erhebung (Indikation, Sampling)", "Während der Auswertung – Memos und Protokoll entstehen nebenbei", "Beim Schreiben des Methodenteils und der Diskussion"],
  gain: ["Eine Gliederung für deinen Methodenteil", "Antworten auf die typischen Fragen in Gutachten und Verteidigung", "Mehr Vertrauen in deine eigenen Ergebnisse"],
  next: ["Leg früh ein Projekt-Memo „Mein Vorwissen“ an – das ist die Grundlage für reflektierte Subjektivität", "Gib Codebuch, Kodierleitfaden und Protokoll in den Anhang", "Benenne im Diskussionsteil, für wen deine Ergebnisse gelten – und für wen nicht"]
})}
${box("tip", "💡", "Zu zweit ist besser", "Ob als Intercoder-Prüfung mit Kappa oder als konsensuelles Kodieren mit Gespräch: Eine zweite Perspektive ist der schnellste Weg zu mehr Nachvollziehbarkeit. Wie das geht, zeigt das Modul „Intercoder-Übereinstimmung“.")}
${box("jq", "🪼", "Dokumentation gibt’s gratis", "Jede Aktion steht mit Zeitstempel im Protokoll (<code>qda_export(\"audit\")</code>). Codebuch, Kodierleitfaden, Memos und Intercoder-Ergebnisse landen im Bericht – ideal für Anhang und Methodenteil.<br>" + tourLink("report"))}`,
    quiz: [
      { q: "Welches Kriterium prüft, ob Forschungsfrage, Methode und Auswertung zusammenpassen?", o: ["Relevanz", "Indikation", "Limitation", "Kohärenz"], a: 1, ex: "Indikation des Forschungsprozesses: Ist das Vorgehen dem Gegenstand angemessen? Genau das prüft der Kompass." },
      { q: "In deinen Interviews widersprechen sich zwei Gruppen deutlich. Was ist im Sinne der Kohärenz richtig?", o: ["Die kleinere Gruppe weglassen", "Den Widerspruch zeigen und deuten – er ist oft der interessanteste Befund", "Einen Mittelwert bilden", "Weitere Interviews führen, bis der Widerspruch verschwindet"], a: 1, ex: "Kohärenz heißt nicht Harmonie: Widersprüche werden offengelegt und erklärt, nicht geglättet." }
    ] }
);
