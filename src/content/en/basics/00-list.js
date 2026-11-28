/* jellyqda Assistant :: content/en/basics/00-list.js
   The basics: one file per module, shown in file-name order.
   Each file adds one module with MOD.push({...}):
     id     stable name, used in the address (#/basics/<id>) and to remember 'read'
     icon, color, title, blurb   tile on the basics page
     body   () => HTML; vis('<name>') inserts an interactive diagram,
            box(kind, emoji, title, text) a hint box (tip | warn | jq),
            usePanel({ when, gain, next }) the "when? / what for? / what follows?" panel,
            tourLink('<id>') a button to the matching step of the jellyqda tour
     quiz   [{ q, o: [options], a: index of the right one, ex: explanation }] */

const MOD = [];
