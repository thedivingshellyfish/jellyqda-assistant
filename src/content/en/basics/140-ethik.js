/* jellyqda Assistant :: content/en/basics/140-ethik.js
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
<div class="md"><p><b>Pseudonymising in practice:</b> jellyqda can replace names while importing – with a key list that stays with you. Try it:</p></div>
${vis("pseudo")}
${box("warn", "⚠️", "The list doesn’t replace thinking", "A key list only finds what you enter. Still read the transcript once: nicknames, departments, rare job titles or a very particular story can give a person away just as well.")}
${box("jq", "🪼", "Why jellyqda helps here", "<b>Pseudonymise …</b> under the import button replaces names before the text is frozen – with a preview of the hits. The list is not stored in the project, the original files are not copied. Besides, fully offline: no cloud, no uploads, the app only runs on your computer. A project is one file; backups go outside the project folder. Interview data don’t belong in Git – the bundled <code>.gitignore</code> excludes them.<br>" + tourLink("pseudo"))}
${box("tip", "🛠️", "Research workshop", "Prepare consent, a data protection concept and the ethics review: ask once, use three times. <a href=\"#/workshop\">Go to the workshop →</a>")}
${transpSection()}`,
    quiz: [
      { q: "What needs especially thorough pseudonymisation in expert interviews?", o: ["Only the name", "Name, organisation, position and recognisable anecdotes", "Nothing, experts speak publicly", "Only the timestamps"], a: 1, ex: "In small fields, the position alone often identifies a person." },
      { q: "A paragraph of your work is based on an answer from an AI chat. What do you do?", o: ["Nothing, AI is not a source", "Cite it as a source (APA: company as author, date, title, description, URL)", "Just thank it in the preface", "Rephrase the answer, then it is your own text"], a: 1, ex: "Content you take over, paraphrase or quote from an AI chat is cited as a source. Source: jellyqda website, page “AI, sovereignty and responsibility”." },
      { q: "What belongs in a disclosure when AI helped with the work?", o: ["Only the name of the tool", "What for, with which tool, how it was checked", "The complete chat history", "Nothing, if you checked everything"], a: 1, ex: "Disclose, for example in the methods section or a footnote: what for, with which tool, how it was checked. But check the local rules first. Source: jellyqda website, page “AI, sovereignty and responsibility”." }
    ] }
);
