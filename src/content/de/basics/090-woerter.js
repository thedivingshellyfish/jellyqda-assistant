/* jellyqda Assistant :: content/de/basics/090-woerter.js
   Grundlagen-Modul „Worthäufigkeiten & Stichwort im Kontext“. Felder: siehe basics/00-list.js.
   Schaubild: vis("woerter") auf dem Beispiel aus content/de/10-example.js. */

MOD.push(
  { id: "woerter", icon: "🔤", color: "#f59e0b", title: "Worthäufigkeiten & Stichwort im Kontext", blurb: "Welche Wörter fallen oft – und wie werden sie benutzt? Zum Ausprobieren.",
    body: () => `
<div class="md"><p>Zwei einfache Werkzeuge, die dir helfen, dein Material von außen anzuschauen: <b>Worthäufigkeiten</b> zeigen, welche Wörter oft vorkommen. <b>Stichwort im Kontext</b> (KWIC, „keyword in context“) zeigt jede Stelle, an der ein Wort fällt – mit dem Text davor und danach. Probier es am Beispiel aus: Tippe ein Wort an und schalte die Füllwörter ein und aus.</p></div>
${vis("woerter")}
${usePanel({
  when: ["Zu Beginn, um ein Gefühl für das Material zu bekommen", "Beim induktiven Kodieren, um Begriffe aus dem Feld zu finden (Kandidaten für In-vivo-Codes)", "Zur Kontrolle: Hast du alle Stellen zu einem Thema erwischt?"],
  gain: ["Du entdeckst, wie die Befragten selbst sprechen – ihre Wörter, nicht deine", "Du findest Stellen, die du beim Lesen übersehen hast", "Innerhalb eines Codes zeigen dir die häufigen Wörter, worum es dort eigentlich geht"],
  next: ["Ein auffälliges Wort ist ein Anlass zum Lesen, kein Ergebnis: Schau dir die Stellen im Kontext an", "Taucht ein Begriff immer wieder auf, prüfe, ob er ein eigener Code werden sollte", "Fehlende Codings? Mit „Suchtreffer codieren“ holst du sie nach – und prüfst jede Stelle"]
})}
${box("warn", "⚠️", "Häufig heißt nicht wichtig", "Ein Wort kann oft fallen, weil du danach gefragt hast – oder weil es in einer Branche einfach üblich ist. Und wichtige Dinge werden manchmal nur einmal gesagt. Wortformen („Dienst“, „Dienste“, „Dienstplan“) zählen außerdem getrennt.")}
${box("jq", "🪼", "In jellyqda", "<b>Analyse → Worthäufigkeiten</b> (auf Wunsch nur innerhalb eines Codes, ohne Zahlen und Füllwörter) und <b>Stichwort im Kontext</b>. Ein Klick auf ein Wort springt zu den Stellen.<br>" + tourLink("words"))}`,
    quiz: [
      { q: "In deinen Interviews ist „Stress“ das häufigste Wort. Was folgt daraus?", o: ["Stress ist das wichtigste Ergebnis", "Du schaust dir die Stellen im Kontext an: Wie und wozu wird über Stress gesprochen?", "Du brauchst keinen Code für Stress mehr", "Du solltest das Wort aus den Transkripten entfernen"], a: 1, ex: "Häufigkeit ist ein Hinweis. Was das Wort bedeutet, zeigt erst der Kontext – Stichwort im Kontext ist genau dafür da." },
      { q: "Warum blendet jellyqda Füllwörter aus?", o: ["Weil sie falsch geschrieben sind", "Weil „und“, „die“ und „ich“ sonst ganz oben stehen und wenig über den Inhalt sagen", "Um Speicherplatz zu sparen", "Weil sie nicht kodiert werden dürfen"], a: 1, ex: "Füllwörter sind in jedem Text am häufigsten – ohne sie werden die inhaltlichen Wörter sichtbar." }
    ] }
);
