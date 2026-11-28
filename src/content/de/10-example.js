/* jellyqda Assistant :: content/de/10-example.js
   Das gemeinsame Beispiel der Schaubilder zu Worthäufigkeiten, Abfragen und
   Grafiken (js/05-diagrams-analysis.js): zwei kurze, frei erfundene Interviews
   mit je fünf Segmenten (Sprecherbeiträgen) und vier Codes.
     codes  [Schlüssel, Name, Farbe]  (Farben: farbenblind-freundlich, wie in jellyqda)
     roles  Werte der Dokument-Variablen „Rolle“ (für den Gruppenfilter)
     docs   name (lang), short (Kürzel in Listen), role, segs: [Text, [Code-Schlüssel]]
   Die englische Fassung (content/en/10-example.js) hat dieselbe Struktur und
   dieselbe Verteilung der Codes, damit die Zahlen in beiden Sprachen gleich sind. */

VISTX.toy = {
  codes: [["bel", "Belastung", "#E69F00"], ["fue", "Führung", "#56B4E9"], ["fam", "Familie", "#009E73"], ["team", "Team", "#CC79A7"]],
  roles: ["Pflege", "Ärztin"],
  docs: [
    { name: "Interview A (Pflege)", short: "A", role: "Pflege", segs: [
      ["Nach drei Nachtdiensten am Stück bin ich einfach nur müde.", ["bel"]],
      ["Die Leitung plant die Dienste, ohne mit uns zu reden.", ["fue", "bel"]],
      ["Meine Familie sieht mich unter der Woche kaum.", ["fam", "bel"]],
      ["Zum Glück fängt das Team viel auf.", ["team"]],
      ["Wenn die Leitung mal Danke sagt, hilft das dem ganzen Team.", ["fue", "team"]]] },
    { name: "Interview B (Ärztin)", short: "B", role: "Ärztin", segs: [
      ["Der Dienstplan ist eigentlich in Ordnung.", []],
      ["Stress macht mir eher die viele Dokumentation.", ["bel"]],
      ["Mit der Leitung kann ich offen über alles reden.", ["fue"]],
      ["Nach langen Diensten bin ich für meine Familie zu müde.", ["fam", "bel"]],
      ["Im Team teilen wir die schweren Fälle auf.", ["team", "bel"]]] }
  ]
};
