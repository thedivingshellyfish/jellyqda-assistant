/* jellyqda Assistant :: content/de/basics/085-sequenz.js
   Grundlagen-Modul „Sequenzanalyse & Lesarten“: das Vorgehen rekonstruktiver Verfahren,
   eine Aufdeck-Übung (vis("sequenz"), Texte in 16-sequence.js) und Regeln für die
   Interpretationsgruppe. Quellen: Rosenthal (2015), Wernet (2009). Felder: siehe basics/00-list.js. */

MOD.push(
  { id: "sequenz", icon: "🧩", color: "#fb923c", title: "Sequenzanalyse & Lesarten", blurb: "Wie rekonstruktive Verfahren lesen: Sequenz für Sequenz, mit Lesarten, Folgehypothesen – zum Ausprobieren.",
    body: () => `
<div class="md"><p>Rekonstruktive Verfahren – Narrationsanalyse, biografische Fallrekonstruktion, Objektive Hermeneutik, dokumentarische Methode – fangen nicht mit Kategorien an. Sie lesen einen Text <b>in seiner Reihenfolge</b> und fragen bei jeder Stelle: Was könnte das bedeuten? Was müsste dann als Nächstes kommen?</p>
<p>Die Figur: <b>Sequenz → Lesarten → Folgehypothesen → nächste Sequenz → prüfen</b>, bis eine vorläufige <b>Fallstrukturhypothese</b> trägt. Das ist Abduktion im Kleinen.</p></div>
${vis("sequenz")}
<h3 class="mt">Regeln für die Interpretationsgruppe</h3>
<div class="md"><ol>
<li><b>Sequenziell:</b> Was später kommt, bleibt abgedeckt. Auch wer das Interview geführt hat, hält sein Wissen zurück.</li>
<li><b>Viele Lesarten:</b> Erst möglichst verschiedene Deutungen sammeln, auch unwahrscheinliche. Aussortiert wird am Text, nicht nach Geschmack.</li>
<li><b>Dekontextualisieren:</b> Die Stelle so lesen, als wüsstest du nichts über den Fall – sonst bestätigst du nur deine Vorannahmen.</li>
<li><b>Der Text, nicht die Person:</b> Interpretiert wird der Text. Wer das Interview geführt hat, wird nicht zu Details befragt.</li>
<li><b>Wertschätzend:</b> Freies Fantasieren ist erwünscht, abwertende oder hämische Kommentare über die erzählende Person nicht.</li>
<li><b>Am Wortlaut begründen:</b> Jede Lesart stützt sich auf den Text. Widerlegte Lesarten werden sichtbar gestrichen, nicht gelöscht.</li></ol></div>
<p class="small muted">Nach Rosenthal (2015) und Wernet (2009); vollständige Angaben unter Mehr → Literatur.</p>
${box("tip", "💡", "Kodieren oder sequenziell lesen?", "Kodierverfahren ordnen Textstellen über alle Fälle hinweg nach Kategorien; sequenzielle Verfahren folgen dem einzelnen Fall in seiner Reihenfolge. Beides lässt sich nacheinander verbinden – erst rekonstruieren, dann Themen vergleichen –, aber ein Kategoriensystem ersetzt keine Sequenzanalyse. Und: Sequenzanalyse braucht Texte, die die Befragten selbst strukturiert haben, etwa eine längere Erzählung.")}
${box("jq", "🪼", "Was jellyqda dabei kann – und was nicht", "jellyqda zeigt immer das ganze Transkript; das sequenzielle Lesen musst du selbst sichern, z. B. mit dem gedruckten <b>Bericht mit Randspalte</b> und einem Blatt zum Abdecken. Lesarten hältst du als <b>Textstellen-Memos</b> fest, Sequenzen markierst du mit Codes als Lesezeichen. Verworfene Lesarten nicht löschen, sondern kennzeichnen („verworfen, weil …“) – das macht deine Interpretation nachvollziehbar.")}
<div class="btnrow"><a class="btn primary" href="#/compass">${ICON.compass} Im Kompass ein rekonstruktives Verfahren wählen</a></div>`,
    quiz: [
      { q: "Was tust du, bevor du die nächste Sequenz aufdeckst?", o: ["Die erzählende Person fragen, wie es gemeint war", "Folgehypothesen bilden: Was müsste kommen, wenn eine Lesart stimmt?", "Einen Code vergeben", "Die wahrscheinlichste Lesart auswählen"], a: 1, ex: "Folgehypothesen machen die Lesarten prüfbar: Die nächste Sequenz stützt sie oder widerlegt sie." },
      { q: "Eine Lesart passt nicht zur nächsten Sequenz. Was passiert mit ihr?", o: ["Sie wird gelöscht und nicht erwähnt", "Sie wird sichtbar verworfen – das gehört zur Nachvollziehbarkeit", "Man verschiebt die Sequenzgrenze, bis sie passt", "Sie bleibt, weil alle Lesarten gleich gültig sind"], a: 1, ex: "Am Text verworfene Lesarten bleiben sichtbar gestrichen. So sieht man, welche Deutungen geprüft wurden und warum sie nicht tragen." }
    ] }
);
