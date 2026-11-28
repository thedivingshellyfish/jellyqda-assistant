/* jellyqda Assistant :: content/de/basics/00-list.js
   Die Grundlagen: eine Datei je Modul, angezeigt in der Reihenfolge der Dateinamen.
   Jede Datei fügt mit MOD.push({...}) ein Modul hinzu:
     id     fester Name, steht in der Adresse (#/basics/<id>) und merkt sich „gelesen“
     icon, color, title, blurb   Kachel auf der Grundlagen-Seite
     body   () => HTML; vis('<name>') fügt ein interaktives Schaubild ein,
            box(Art, Emoji, Titel, Text) einen Hinweiskasten (tip | warn | jq),
            usePanel({ when, gain, next }) den Kasten „Wann? / Was bringt's? / Was folgt?“,
            tourLink('<id>') einen Knopf zum passenden Schritt der jellyqda-Tour
     quiz   [{ q Frage, o: [Antworten], a: Index der richtigen, ex: Erklärung }] */

const MOD = [];
