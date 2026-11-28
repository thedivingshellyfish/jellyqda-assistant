/* jellyqda Assistant :: content/de/09-roadmap.js
   Roadmap texts that depend on the choices: why a method fits (PRWHY),
   the steps in jellyqda (PLAN) and the building block for the methods section (METHOD). */

function PRWHY(sel, p) {
  const out = [];
  if (sel.lg) {
    const v = PR[p].lg[sel.lg], n = LG[sel.lg].name;
    out.push(v === 2 ? "Arbeitet " + n.toLowerCase() + " – passt zu deiner Logik." : v === 1 ? "Lässt sich " + n.toLowerCase() + " anwenden, ist aber nicht der Kern des Verfahrens." : "Arbeitet anders als deine gewählte Logik (" + n + ").");
  }
  if (sel.iv) {
    const iv = IV[sel.iv];
    out.push(iv.good.includes(p) ? "Wird bei der Form „" + iv.name + "“ häufig genutzt." : iv.ok.includes(p) ? "Bei der Form „" + iv.name + "“ möglich – begründe die Wahl im Methodenteil." : "Bei der Form „" + iv.name + "“ eher unüblich.");
  }
  return out.join(" ");
}

function PLAN(sel) {
  const st = ST[sel.st], L = [];
  L.push({ t: "Projekt anlegen & Vorwissen festhalten", d: "Bevor du kodierst: ein Projekt-Memo „Mein Vorwissen & Annahmen“. Das ist die Basis für reflektierte Subjektivität.", r: 'library(jellyqda)\nqda_open("meine-arbeit.jellyqda")\nqda_memo_add("Vorwissen: …", title = "Mein Vorwissen")' });
  L.push({ t: "Transkripte importieren", d: "Segmente nach " + (st.segmode === "speaker" ? "Sprecherwechsel" : "Absätzen") + ". Variablen (z. B. Rolle) gleich mit anlegen; Postskripte als Dokument-Memos.", r: 'qda_import(c("interview_01.docx", "interview_02.docx"), segments = "' + st.segmode + '")\nqda_source_set_var(1, "Rolle", "…")' });
  if (sel.lg === "de") {
    L.push({ t: "Kategoriensystem aus der Theorie anlegen", d: "Hauptkategorien und ggf. Ausprägungen als Subcodes. Eine Restkategorie „Sonstiges“ für Unerwartetes.", r: 'qda_code_add("Kategorie A")\nqda_code_add("Ausprägung 1", parent = "Kategorie A")\nqda_code_add("Sonstiges")' });
    L.push({ t: "Kodierleitfaden schreiben", d: "Definition, Ankerbeispiel, Kodierregel für jede Kategorie (Buch-Symbol).", r: 'qda_code_guide("Kategorie A", definition = "…", rule = "…")' });
    L.push({ t: "Probedurchlauf & Überarbeitung", d: "10–50 % des Materials kodieren, Kategorien und Regeln schärfen. Änderungen in einem Code-Memo begründen." });
    L.push({ t: "Intercoder-Prüfung", d: "Eine zweite Person kodiert das Probematerial in einer Blind-Kopie; vergleichen, Abweichungen besprechen, Leitfaden schärfen.", r: 'b <- qda_intercoder_copy("kodiererin_b.jellyqda")\nqda_intercoder(b)\nqda_intercoder_diff(b)' });
    L.push({ t: "Hauptdurchlauf", d: "Alles kodieren. Suchtreffer-Codieren nur mit anschließender Durchsicht." });
  } else if (sel.lg === "in") {
    L.push({ t: "Initiierende Textarbeit", d: "Erstes Interview langsam lesen, Auffälliges als Textstellen-Memo (Strg+M)." });
    L.push({ t: "Offen kodieren", d: "Textnah benennen, gern In vivo. Noch nicht zu früh ordnen." });
    if (["mayring_z", "meuser", "glaeser"].includes(sel.pr)) L.push({ t: "Paraphrasieren & generalisieren", d: "Analyse → Zusammenfassung (Mayring): Paraphrase und Generalisierung je Coding.", r: 'qda_coding_set_summary(1, paraphrase = "…", generalization = "…")' });
    L.push({ t: "Verdichten", d: "Nach jedem zweiten/dritten Interview: umbenennen, als Subcode umhängen, zusammenführen. Code-Memos mit Definitionen.", r: 'qda_code_move("Code", parent = "Oberkategorie")\nqda_code_merge("Code alt", into = "Code neu")' });
    L.push({ t: "Gegenprüfen mit Wortlisten", d: "Worthäufigkeiten und Stichwort im Kontext zeigen Feldbegriffe und Zusammenhänge.", r: 'qda_words(n = 30)\nqda_kwic("Begriff")' });
  } else if (sel.lg === "mix") {
    L.push({ t: "Hauptkategorien anlegen", d: "Aus Forschungsfrage und Leitfaden – deduktiv. Im Code-Memo vermerken: „vorab gebildet“.", r: 'qda_code_add("Thema aus Leitfaden-Block 1")\nqda_code_add("Thema aus Leitfaden-Block 2")' });
    L.push({ t: "Erster Kodierdurchlauf", d: "Ganzes Material grob mit den Hauptkategorien kodieren (Strg+1…9)." });
    L.push({ t: "Subkategorien am Material bilden", d: "Codings einer Hauptkategorie durchsehen, Subcodes bilden (In vivo, + Subcode). Im Code-Memo: „induktiv gebildet“." });
    L.push({ t: "Kodierleitfaden & zweiter Durchlauf", d: "Leitfaden für das finale System, dann umkodieren in der Coding-Leiste.", r: 'qda_code_guide("Subkategorie", definition = "…", rule = "…")\nqda_coding_recode(12, "Subkategorie")' });
    L.push({ t: "Übereinstimmung prüfen (optional)", d: "Wenn deine Betreuung es verlangt: Eine zweite Person kodiert einen Teil des Materials in einer Blind-Kopie; Abweichungen besprechen.", r: 'b <- qda_intercoder_copy("kodiererin_b.jellyqda")\nqda_intercoder(b)' });
  } else {
    L.push({ t: "Sequenzen markieren", d: "Codes als Lesezeichen nutzen (z. B. „Erzählung“, „Argumentation“, „Eingangspassage“) – nicht als Ergebnis." });
    L.push({ t: "Interpretieren in Memos", d: "Jede Interpretation als Textstellen-Memo direkt an der Sequenz." });
    L.push({ t: "Interpretationsgruppe vorbereiten", d: "Bericht mit Randspalte drucken (A4) – Nummern im Text, Memos am Rand." });
  }
  if (["kuckartz_s", "flick", "kuckartz_t"].includes(sel.pr)) L.push({ t: "Fallzusammenfassungen", d: "Summary Grid: je Kategorie und Fall eine thematische Zusammenfassung.", r: 'qda_summary_set("Hauptkategorie", 1, "…")' });
  L.push({ t: "Fallübergreifend auswerten", d: "Code-Matrix, Fallvergleich nach Variablen, Zitate sammeln.", r: 'qda_matrix()\nqda_case_matrix("Rolle")\nqda_segments("Kategorie A")' });
  if (["kuckartz_s", "kuckartz_t", "gt", "thema", "flick"].includes(sel.pr)) L.push({ t: "Zusammenhänge zwischen Kategorien", d: "Abfrage nach Code-Kombinationen (UND / ODER / NICHT, nach Gruppen); Überschneidungen, Code-Netzwerk und Dokument-Portraits als Hinweise – dann die Stellen lesen.", r: 'qda_query(all = c("Kategorie A", "Kategorie B"))\nqda_plot_network(min_n = 2)\nqda_plot_portrait()' });
  L.push({ t: "Dokumentieren", d: "Bericht, Codebuch und Protokoll für Anhang und Methodenteil; Backup an zweitem Ort, REFI-QDA-Datei als offenes Archiv.", r: 'qda_export("all")\nqda_export("audit")\nqda_backup()\nqda_export_qdpx()' });
  return L;
}

function METHOD(sel) {
  const iv = IV[sel.iv], st = ST[sel.st], pr = PR[sel.pr];
  const lgTxt = { de: "deduktiv; die Kategorien wurden vorab aus [Theorie/Forschungsstand] abgeleitet und in einem Kodierleitfaden mit Definitionen, Ankerbeispielen und Kodierregeln festgehalten", in: "induktiv; die Kategorien wurden schrittweise am Material entwickelt und regelmäßig verdichtet", mix: "deduktiv-induktiv; Hauptkategorien wurden aus [Leitfaden/Theorie] abgeleitet, Subkategorien induktiv am Material gebildet", ab: "rekonstruktiv; die Interviews wurden sequenziell interpretiert, Codes dienten der Strukturierung des Materials" }[sel.lg];
  return "Die Daten wurden in [N] Interviews erhoben, geführt als " + iv.name + " (nach " + iv.by + "). " +
    "Die Interviews waren " + st.name.toLowerCase().replace(" (", ", ").replace(")", "") + " angelegt und dauerten zwischen [x] und [y] Minuten. " +
    "Sie wurden aufgezeichnet, nach [Transkriptionsregeln] transkribiert und pseudonymisiert. " +
    "Die Auswertung erfolgte " + lgTxt + ", orientiert an der " + pr.name + " nach " + pr.by + ". " +
    "Kodiert wurde computergestützt mit dem R-Paket jellyqda (Version 0.9.4). " +
    (sel.lg === "de" || sel.lg === "mix" ? "Die Intercoder-Übereinstimmung wurde an [n] Interviews geprüft, die eine zweite Person unabhängig kodierte (Cohens κ = [x], Krippendorffs α = [x]); Abweichungen wurden besprochen und der Kodierleitfaden überarbeitet. " : "") +
    "Kodierleitfaden, Memos und ein vollständiges Änderungsprotokoll der Analyse sind im Anhang dokumentiert.";
}
