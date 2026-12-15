/* jellyqda Assistant :: content/de/16-sequence.js
   Texte der Aufdeck-Übung „Sequenzanalyse & Lesarten“ (Zeichnung: js/08d-sequence.js),
   eingefügt im Grundlagen-Modul basics/085-sequenz.js.
   S = Sequenzen { t Text, check: [[Lesart, Status, Begründung]] (Prüfung der bisherigen
   Lesarten beim Aufdecken dieser Sequenz; Status + gestützt, - verworfen, ~ offen),
   les: [[Lesart, Text]] neue Lesarten, folge Folgehypothese }.
   Der Text ist erfunden. Vorgehen nach Rosenthal (2015) und Wernet (2009). */

Object.assign(VISTX, {
  seq: {
    intro: "Ein erfundener Anfang einer Lebensgeschichte, Antwort auf die Bitte „Erzählen Sie mir Ihre Lebensgeschichte“. Notier zu jeder Sequenz erst eigene Lesarten – dann vergleiche mit den Beispielen.",
    seqL: "Sequenz", cover: "noch abgedeckt",
    show: "Beispiel zeigen", hide: "Beispiel ausblenden",
    next: "Nächste Sequenz aufdecken", back: "Zurück", restart: "Von vorn",
    checkT: "Prüfung der bisherigen Lesarten", newT: "Lesarten zu dieser Sequenz", folgeT: "Folgehypothese: Was müsste als Nächstes kommen?",
    st: { "+": "gestützt", "-": "verworfen", "~": "offen" },
    endT: "Vorläufige Fallstrukturhypothese",
    end: "Die Person präsentiert ihre Lebensgeschichte als Selbstbehauptung gegen die Herkunftsfamilie: Der eigentliche Anfang ist das Weggehen, nicht die Geburt. Die fehlende Anerkennung durch die Mutter bleibt offen – und prägt die Erzählung mit („trotzdem“).",
    endNote: "Vorläufig heißt: Die Hypothese wird am ganzen Interview weiter geprüft und kann noch fallen. In der biografischen Fallrekonstruktion kommt die Analyse der biografischen Daten (was wann tatsächlich geschah) als eigener Schritt dazu.",
    S: [
      { t: "„Ja, also … wo soll ich da anfangen?“",
        les: [["A", "Die Person ist unsicher, was von ihr erwartet wird."], ["B", "Es gibt so viel zu erzählen, dass der Anfang schwerfällt – eine bewegte Geschichte."], ["C", "Eine Floskel, um Zeit zu gewinnen; die Person hat eine fertige Version im Kopf."]],
        folge: "Stimmt A, folgt eine Rückfrage an die Interviewerin. Stimmt B, springt die Erzählung mitten in ein Ereignis. Stimmt C, beginnt ein glatter, chronologischer Lebenslauf („Geboren bin ich …“)." },
      { t: "„Geboren bin ich 1968, in einem kleinen Dorf – aber das ist eigentlich nicht so wichtig.“",
        check: [["A", "-", "keine Rückfrage, die Person fängt selbst an"], ["B", "~", "noch kein Sprung ins Geschehen"], ["C", "~", "chronologischer Beginn – aber sofort wieder zurückgenommen"]],
        les: [["D", "Die Person kennt das Muster „ein Lebenslauf beginnt mit der Geburt“ – und bricht es: Sie will selbst bestimmen, was zählt."], ["E", "Die Herkunft, das Dorf, ist etwas, wovon sie sich abgrenzt."]],
        folge: "Stimmen D oder E, setzt die Person gleich einen eigenen, „eigentlichen“ Anfang – vermutlich ein Ereignis, das mit Weggehen oder Abgrenzung zu tun hat." },
      { t: "„Wichtig wird es erst, als ich mit sechzehn von zu Hause weggegangen bin.“",
        check: [["B", "+", "die Erzählung setzt bei einem Wendepunkt ein"], ["C", "-", "die Person verlässt die Chronologie und setzt einen eigenen Anfang"], ["D", "+", "der eigentliche Anfang ist selbst gewählt"], ["E", "+", "von zu Hause weggehen heißt: sich von der Herkunft abgrenzen"]],
        les: [["F", "Weggehen als Befreiung: Die Person präsentiert sich als jemand, der sich selbst gemacht hat."], ["G", "Weggehen als Bruch: Damals ist etwas verloren gegangen, das bis heute nachwirkt."]],
        folge: "Stimmt F, folgt eine Aufstiegs- oder Erfolgsgeschichte. Stimmt G, tauchen Hinweise auf einen Konflikt mit der Familie auf." },
      { t: "„Meine Mutter hat das bis heute nicht verstanden.“",
        check: [["F", "~", "noch keine Erfolgsgeschichte – aber auch nicht widerlegt"], ["G", "+", "der Konflikt mit der Familie reicht bis in die Gegenwart"]],
        les: [["H", "Die Erzählung richtet sich auch an die Mutter: Die Person rechtfertigt ihren Weg."], ["I", "Die Anerkennung der Familie fehlt – und ist trotz aller Abgrenzung wichtig."]],
        folge: "Stimmt H, folgen argumentierende Passagen: Begründungen, Bilanzen, ein „trotzdem“." },
      { t: "„Aber gut – ich hab ja dann trotzdem was aus mir gemacht.“",
        check: [["F", "+", "jetzt kommt die Selbstbehauptung: „was aus mir gemacht“"], ["H", "+", "bilanzierend und rechtfertigend: „trotzdem“"], ["I", "+", "„aber gut“ wischt die fehlende Anerkennung beiseite, ohne sie aufzulösen"]] }
    ]
  }
});
