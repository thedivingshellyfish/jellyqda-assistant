/* jellyqda Assistant :: content/en/basics/110-ethik.js
   Basics module 'Transcription, data protection & ethics'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "ethik", icon: "🔒", color: "#f87171", title: "Transcription, data protection & ethics", blurb: "Consent, pseudonymisation and a transcript format jellyqda understands.",
    body: () => `
<div class="md"><p>Interview data are personal and often sensitive. Three things should be settled before analysis starts:</p><ol>
<li><b>Informed consent</b> – purpose, storage, deletion, right to withdraw; documented in writing.</li>
<li><b>Pseudonymisation</b> – replace names, places, companies, rare positions. Be especially thorough with experts: small fields make people recognisable.</li>
<li><b>Secure storage</b> – raw data separate from the key list, no upload to cloud services without an agreement.</li></ol></div>
<div class="md"><p><b>Transcript format</b> from which jellyqda builds segments by speaker turn:</p></div>
${vis("transkript")}
${box("tip", "💡", "Fix transcription rules", "Simple or detailed transcript? Smooth out dialect? Note pauses? Fix the rules in advance (e.g. after Dresing & Pehl) and state them in the methods section. Reconstructive methods need more detail than a content analysis.")}
${box("jq", "🪼", "Why jellyqda helps here", "Fully offline: no cloud, no uploads, the app only runs on your computer. A project is one file; backups go outside the project folder. Interview data don’t belong in Git – the bundled <code>.gitignore</code> excludes them.")}`,
    quiz: [
      { q: "What needs especially thorough pseudonymisation in expert interviews?", o: ["Only the name", "Name, organisation, position and recognisable anecdotes", "Nothing, experts speak publicly", "Only the timestamps"], a: 1, ex: "In small fields, the position alone often identifies a person." }
    ] }
);
