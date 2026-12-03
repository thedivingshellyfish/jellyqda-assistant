/* jellyqda Assistant :: content/en/15-workshop.js
   Texts of the research workshop (roadmap A2): questions, "Why do we ask?", drafts, game, quiz.
   Logic in js/08c-workshop.js. Source dossier approved by Shelly (December 2026).
   As agreed, the English pages use the same legal framework (GDPR + German BDSG).
   Short citations: RatSWD 2020 = Data Protection Guide (cited by section, same structure as the German
   edition), RatSWD 2017 = research ethics principles (German only, cited by page), Qualiservice 2020 =
   Kretzer et al., notes on the consent templates (German, cited by page). Full references in LIT below. */

Object.assign(LIT, {
  dsgvo: "Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 (General Data Protection Regulation). <i>Official Journal of the EU, L 119</i>, 1–88. " + lnk("https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32016R0679", "EUR-Lex"),
  ratswd2020: "RatSWD [German Data Forum] (2020). <i>Data protection guide</i> (2nd fully revised ed.). RatSWD Output 8 (6). " + doi("10.17620/02671.57"),
  ratswd2017: "RatSWD [German Data Forum] (2017). <i>Forschungsethische Grundsätze und Prüfverfahren in den Sozial- und Wirtschaftswissenschaften</i> [Research ethics principles and review procedures in the social and economic sciences]. RatSWD Output 9 (5). " + doi("10.17620/02671.1") + " (in German)",
  qs2020: "Kretzer, S., Mozygemba, K., Heuer, J.-O. & Huber, E. (2020). <i>Erläuterungen zur Verwendung der von Qualiservice bereitgestellten Vorlagen für die informierte Einwilligung</i> [Notes on using the Qualiservice templates for informed consent]. Qualiservice Working Papers 2-2020. " + doi("10.26092/elib/192") + " (in German; templates also in English)",
  qs2023: "Mozygemba, K. & Hollstein, B. (2023). <i>Anonymisierung und Pseudonymisierung qualitativer textbasierter Forschungsdaten – eine Handreichung</i> [Anonymising and pseudonymising qualitative text-based research data: a guide]. Qualiservice Working Papers 5-2023. " + doi("10.26092/elib/2525") + " (in German)",
  dgsa2020: "DGSA [German Society for Social Work] (2020). <i>Forschungsethische Prinzipien und wissenschaftliche Standards für Forschung der Sozialen Arbeit. Forschungsethikkodex der DGSA</i> [Research ethics code of the DGSA]. " + lnk("https://www.dgsa.de/fileadmin/Dokumente/Forschungsethikkommission/Forschungsethikkodex_DGSA.pdf", "dgsa.de") + " (in German)",
  dgs2017: "DGS & BSiD [German Sociological Association & Professional Association of German Sociologists] (2017). <i>Ethik-Kodex der DGS und des BSiD</i> [Code of ethics] (adopted 10 June 2017). " + lnk("https://soziologie.de/fileadmin/user_upload/dokumente/Ethik-Kodex_2017-06-10.pdf", "soziologie.de") + " (in German)",
  vonunger2014: "von Unger, H., Narimani, P. & M'Bayo, R. (Eds.) (2014). <i>Forschungsethik in der qualitativen Forschung. Reflexivität, Perspektiven, Positionen</i> [Research ethics in qualitative research]. Springer VS. " + doi("10.1007/978-3-658-04289-9") + " (in German)"
});

const QS_URL = "https://www.qualiservice.org/en/the-helpdesk/data-protection.html";

const WSTX = {
  title: "Research workshop", sub: "Consent · data protection · ethics",
  intro: "Ask once, use three times: many questions belong in all three documents. Answer them once and you get three drafts to print – and you see along the way how consent, data protection and ethics fit together. Informed consent is part of statutory data protection and, at the same time, a principle of research ethics.",
  introSrc: "RatSWD 2017, p. 21 (section 3.3)",
  draftT: "Drafts, not legal advice",
  draft: "The workshop helps you think and phrase things. Your university’s templates and forms take precedence. Involve the data protection officer early. Checklists offer orientation but should not lead to an automatism.",
  draftSrc: "RatSWD 2020, sec. 10.3; Qualiservice 2020, pp. 6–7; RatSWD 2017, p. 27",
  lawT: "Which law applies here?",
  law: "The workshop is based on the General Data Protection Regulation (GDPR) and, for German specifics, on Section 27 of the German Federal Data Protection Act (BDSG). The GDPR allows national additions, including for research. Public universities in Germany fall under the data protection acts of the federal states; they contain provisions parallel to Section 27 BDSG that are very similar in content. That is why we follow the RatSWD and use Section 27 BDSG as the example. We apply this framework on the English pages too. Where law and research ethics differ in strictness, the workshop follows the stricter standard. Outside Germany, also check your national rules.",
  lawSrc: "RatSWD 2020, sec. 3.2",
  privT: "Don’t enter participants’ names",
  priv: "Your answers stay in this browser only (localStorage) and are never sent anywhere. With “Export” you save them as a file on your device, for example for another browser or for your supervisor.",
  exp: "Export", imp: "Import", wipe: "Delete answers", wipeQ: "Delete all answers in the workshop?", wiped: "Answers deleted.",
  impOk: "Answers imported.", impBad: "This file doesn’t match the workshop.",
  fromKompass: "from the compass", answered: (n, t) => n + " of " + t + " questions answered",
  why: "Why do we ask?", srcL: "Sources:",
  docsL: { E: "Consent", D: "Data protection", K: "Ethics" },
  yn: ["Yes", "No", "Not sure yet"],
  detailL: "Describe briefly (no names)",

  blocks: [
    { id: "A", t: "Project", q: [
      { k: "a1", t: "Project title", type: "text", docs: "EDK", ph: "e.g. Paths to independence after youth welfare",
        why: "It goes at the top of every document; the templates start with title and short name.", src: "Qualiservice 2020, p. 10" },
      { k: "a2", t: "Research question and aim", type: "area", docs: "EDK", ph: "What do you want to find out, and why?",
        why: "Participants must be informed about the aims and procedure. Personal data may only be collected for specified, explicit purposes (purpose limitation).", src: "RatSWD 2017, p. 21 (3.3.1); GDPR Art. 5(1)(b), Art. 13(1)(c)" },
      { k: "a3", t: "Type of work and duration", type: "text", docs: "EK", ph: "e.g. master’s thesis, March to August 2027",
        why: "The templates ask for the duration. The type of work clarifies who supervises and who the contact person is.", src: "Qualiservice 2020, p. 10" },
      { k: "a4", t: "Controller and contact person", type: "text", docs: "ED", ph: "University, supervisor, contact – ask your supervisor or data protection officer",
        why: "The identity and contact details of the controller must be provided. Who counts as the controller in research is not easy to answer; at universities, central responsibility can often be assumed. So ask rather than guess.", src: "GDPR Art. 13(1)(a) and (b); RatSWD 2020, sec. 4.4" },
      { k: "a5", t: "Which code of ethics fits your field?", type: "choice", multi: true, opts: ["DGSA (social work)", "DGS/BSiD (sociology)"], detail: "Another code?", docs: "K",
        why: "Part of the research ethics self-check: which existing code of ethics or guideline is relevant for your research?", src: "RatSWD 2017, p. 26; DGSA 2020; DGS/BSiD 2017" }
    ] },
    { id: "B", t: "Participants", q: [
      { k: "b1", t: "Who will you interview, and how many?", type: "text", docs: "DK", ph: "e.g. 8 practitioners from open youth work",
        why: "Data minimisation: collect no more data than necessary. First check whether collecting data is needed for the research at all.", src: "GDPR Art. 5(1)(c); DGSA 2020, p. 4" },
      { k: "b2", t: "How do you access the field?", type: "area", docs: "K", ph: "e.g. through the head of an organisation, through notices",
        why: "Access, for example through gatekeepers, can reproduce power relations in the field and exclude certain groups.", src: "DGSA 2020, p. 5 (3.2)" },
      { k: "b3", t: "Do participants belong to particularly vulnerable groups?", type: "yn", detail: "Which? (e.g. people in crisis)", docs: "EK",
        why: "Then a review by an ethics committee is likely to be indicated. At the same time: don’t reduce people to their vulnerability, but recognise them as subjects who make their own assessments and decisions.", src: "RatSWD 2017, p. 27 (indicator 3); DGSA 2020, p. 4 (3.1)" },
      { k: "b4", t: "Are there dependencies?", type: "yn", detail: "Which? (e.g. people you support at work)", docs: "EK",
        why: "In a relationship of superiority and subordination, voluntariness is doubtful. Where there is a clear imbalance, consent is not a valid legal ground.", src: "RatSWD 2020, sec. 4.5 (example); RatSWD 2017, p. 22 (3.3.2); GDPR Recital 43" },
      { k: "b5", t: "Minors or people who cannot consent?", type: "yn", detail: "Who? (age, situation)", docs: "EK",
        why: "There is no fixed age limit; the capacity to understand is usually reached between 14 and 16. It is common to require consent from the young person and from the parents or guardians; parents cannot override a young person’s no.", src: "RatSWD 2020, sec. 4.5; RatSWD 2017, pp. 22–23 (3.3.3)" },
      { k: "b6", t: "Will participants talk about third parties?", type: "yn", detail: "About whom? (e.g. relatives, colleagues)", docs: "ED",
        why: "The respondents’ consent is not enough for data about third parties. According to the DGSA, such statements may be used without the third parties’ consent as long as their identity cannot be inferred.", src: "RatSWD 2020, sec. 6.1; DGSA 2020, p. 6 (fn. 25)" }
    ] },
    { id: "C", t: "Data collection", q: [
      { k: "c1", t: "Interview type", type: "text", docs: "EK", ph: "e.g. guided interview", pre: () => S.sel.iv ? IV[S.sel.iv].name : "",
        why: "Participants must be informed about the methodological procedure.", src: "RatSWD 2017, p. 21 (3.3.1); Qualiservice 2020, p. 10" },
      { k: "c6", t: "Analysis method", type: "text", docs: "K", ph: "e.g. content-structuring qualitative content analysis", pre: () => S.sel.pr ? PR[S.sel.pr].name + " (" + PR[S.sel.pr].by + ")" : "",
        why: "The ethics concept describes the project with its research question and method.", src: "RatSWD 2017, p. 26" },
      { k: "c2", t: "Recording", type: "choice", multi: true, opts: ["Audio", "Video", "Notes"], docs: "ED",
        why: "The templates explicitly list audio and video recordings as project data.", src: "Qualiservice 2020, p. 13" },
      { k: "c3", t: "Duration and number of sessions", type: "text", docs: "E", ph: "e.g. one session, about 60 minutes",
        why: "The scope and time required are stated.", src: "Qualiservice 2020, p. 10" },
      { k: "c4", t: "Place or online service", type: "text", docs: "D", ph: "e.g. the organisation’s rooms; the university’s video conferencing service",
        why: "Anyone processing data on your behalf must provide sufficient guarantees. Transfers outside the EU and EEA require a separate check.", src: "GDPR Art. 28(1); RatSWD 2020, sec. 10.2" },
      { k: "c5", t: "Compensation", type: "text", docs: "E", ph: "e.g. none; or a €20 voucher",
        why: "The templates have a section of their own for it.", src: "Qualiservice 2020, p. 11" }
    ] },
    { id: "D", t: "Data", q: [
      { k: "d1", t: "Which personal data will be produced?", type: "area", docs: "ED", ph: "e.g. contact details, audio recording, transcript, short questionnaire",
        why: "Personal data means any information relating to an identified or identifiable person. The templates separate contact data from project data.", src: "GDPR Art. 4(1); Qualiservice 2020, p. 13" },
      { k: "d2", t: "Could special categories come up?", type: "yn", detail: "Which? (e.g. health, religion, sexual orientation)", docs: "EDK",
        why: "Processing them is prohibited in principle. Exceptions include explicit consent or a legal basis for research purposes. For large-scale processing, check whether a data protection impact assessment is needed.", src: "GDPR Art. 9(1), 9(2)(a) and (j), Art. 35(3)(b); RatSWD 2020, sec. 10.1" },
      { k: "d3", t: "Who transcribes, and with what?", type: "text", docs: "DK", ph: "e.g. myself, offline on my own computer",
        why: "Confidentiality applies to everyone with access to the data, explicitly including typists. External services process data on your behalf and must provide sufficient guarantees.", src: "DGS/BSiD 2017, § 2 no. 7 (p. 3); GDPR Art. 28(1)" },
      { k: "d4", t: "Pseudonymisation: when and how?", type: "text", docs: "ED", ph: "e.g. replace names when importing into jellyqda",
        why: "Pseudonymisation is one of the safeguards named, but pseudonymised data remain personal data. Participants must be told about the limits of anonymisation.", src: "GDPR Art. 4(5), Art. 32(1)(a), Art. 89(1), Recital 26; DGSA 2020, p. 4" },
      { k: "d5", t: "Where is the key list kept?", type: "text", docs: "D", ph: "e.g. encrypted, separate from the project",
        why: "Pseudonymisation requires the additional information to be kept separately. The templates store contact data separately from project data.", src: "GDPR Art. 4(5); Qualiservice 2020, p. 14" },
      { k: "d6", t: "Storage: where, and who has access?", type: "text", docs: "D", ph: "e.g. university storage, only me and my supervisor",
        why: "Choose secure storage and limit access to those who need to work with the data.", src: "RatSWD 2020, sec. 10.2" },
      { k: "d7", t: "Deletion: when?", type: "text", docs: "ED", ph: "e.g. recordings after transcription, transcripts after … years",
        why: "The storage period must be provided; a maximum storage period should be set. The templates give ten years under the DFG guidelines as an example – only if that is what is planned.", src: "GDPR Art. 5(1)(e), Art. 13(2)(a); RatSWD 2020, sec. 10.2; Qualiservice 2020, p. 13" },
      { k: "d8", t: "Are sharing or archiving planned?", type: "yn", detail: "With whom? (e.g. a research data centre)", docs: "ED",
        why: "Any planned sharing with partners or repositories, or archiving, must already be covered in the consent. Qualiservice recommends a separate, later consent for it.", src: "RatSWD 2020, sec. 6.1; Qualiservice 2020, p. 5" }
    ] },
    { id: "E", t: "Consent", q: [
      { k: "e1", t: "How do you inform participants?", type: "choice", multi: true, opts: ["in writing", "orally", "plain language", "language mediation"], docs: "EK",
        why: "Information must be communicated in an understandable way, in plain language or several languages if needed. The information process should be personal, understandable and, where necessary, supported by assistance or language mediation.", src: "RatSWD 2017, p. 21 (3.3.1); DGSA 2020, p. 6 (3.3)" },
      { k: "e2", t: "Form of consent", type: "choice", opts: ["written, with signature", "text form (e.g. digital)", "oral, documented"], docs: "E",
        why: "The GDPR does not require written consent, but it does require proof; text form is advisable. Agree on forms other than written consent with the data protection officer.", src: "GDPR Art. 7(1); RatSWD 2020, sec. 4.5; Qualiservice 2020, p. 3" },
      { k: "e3", t: "How, and with whom, can someone withdraw?", type: "text", docs: "ED", ph: "e.g. informally by email to …",
        why: "Consent can be withdrawn at any time, and withdrawing must be as easy as giving consent; participants are told this beforehand. Those who don’t take part must not suffer any disadvantage.", src: "GDPR Art. 7(3); RatSWD 2020, sec. 6.1" },
      { k: "e4", t: "Do you treat consent as a process?", type: "yn", detail: "How? (e.g. ask again before quoting)", docs: "EK",
        why: "In qualitative studies the principle of openness applies; consent is understood as a dialogical process. It is not settled by a single signature at the start of the research.", src: "RatSWD 2017, p. 23 (3.3.4); DGSA 2020, p. 6 (3.3)" },
      { k: "e5", t: "Do you need broad consent for an area of research?", type: "yn", detail: "Which area?", docs: "E",
        why: "In research, consent can be given to certain areas of scientific research when in keeping with recognised ethical standards. It can still be withdrawn for the future.", src: "GDPR Recital 33; RatSWD 2020, sec. 4.5" }
    ] },
    { id: "F", t: "Protection", q: [
      { k: "f1", t: "Could distressing topics come up?", type: "yn", detail: "Which?", docs: "EK",
        why: "Risks and burdens must be kept to a minimum; risks beyond what is usual in everyday life must be explained to participants. Interviews about traumatic experiences are a sign to consult an ethics committee.", src: "DGSA 2020, p. 4 (3.1); DGS/BSiD 2017, § 2 no. 5 (p. 3); RatSWD 2017, p. 27 (indicator 5)" },
      { k: "f2", t: "What will you do if someone is not doing well?", type: "area", docs: "EK", ph: "e.g. offer a break, stop, bring a list of counselling services",
        why: "Researchers should take responsibility and refer people to appropriate support.", src: "DGSA 2020, p. 4" },
      { k: "f6", t: "Could the study harm or benefit the participants’ group?", type: "area", docs: "K", ph: "e.g. risk of stigmatisation; benefit for practice",
        why: "Part of the self-check: harm and benefit for the group, and whether risks and expected benefits are in balance. Also reflect on whether the research itself contributes to stigmatising labels.", src: "RatSWD 2017, p. 26; DGSA 2020, p. 4" },
      { k: "f3", t: "Are there risks for you as a researcher?", type: "area", docs: "K", ph: "e.g. distressing accounts, interviews in unfamiliar places",
        why: "Part of the self-check: risks for researchers beyond what is usual in everyday life, and how you reduce them.", src: "RatSWD 2017, p. 26" },
      { k: "f4", t: "Feedback to participants", type: "text", docs: "K", ph: "e.g. a summary of the results by post",
        why: "Leaving the field is a sensitive transition, for example regarding expectations of the research, and may need to be planned.", src: "DGSA 2020, p. 6 (fn. 23)" },
      { k: "f5", t: "Who can advise you?", type: "text", docs: "K", ph: "e.g. supervisor, research workshop, data protection officer",
        why: "Exchange with peers and supervisors supports reflection. Where reasonable doubts remain, seeking the opinion of an ethics committee is recommended.", src: "RatSWD 2017, pp. 25–26 (4.1.2)" }
    ] }
  ],

  docsT: "Your three drafts",
  docsIntro: "Each draft fills with your answers. Anything still missing appears as a [gap in square brackets].",
  docTiles: [["consent", "📝", "Information and consent", "Structured like the four sections of the Qualiservice templates."], ["data", "🔒", "Data protection concept", "Structured like the checklist in the RatSWD guide."], ["ethics", "🧭", "Concept for the ethics review", "Structured like the RatSWD self-check questions."]],
  docHead: "Your university’s forms take precedence.",
  docMade: "Draft from the jellyqda research workshop · ",
  gapsLeft: (n) => n ? n + " gaps are still open – they appear in [square brackets]." : "No gaps left. Still go through the draft with your supervisor.",
  print: "Save as PDF (A4)", backWs: "Back to the workshop",
  printUrl: "thedivingshellyfish.github.io/jellyqda-assistant/",

  gameT: "Game: where does this question belong?",
  gameIntro: "Assign each question to the documents it belongs in – often more than one.",
  check: "Check", gameOk: "Exactly.", gameNo: (x) => "Correct would be: " + x + ".",
  gameCards: ["d3", "b4", "d7", "f1", "c4", "a2"],

  quizT: "Quiz",
  quiz: [
    { q: "Does the age limit of 16 in Art. 8 GDPR apply to interviews with young people?", o: ["Yes, always", "No, Art. 8 applies to information society services", "Only for video recordings", "Only in Bavaria"], a: 1,
      ex: "Art. 8 covers information society services offered to children. For research there is no fixed limit; the capacity to understand is usually reached between 14 and 16. Sources: GDPR Art. 8(1); RatSWD 2020, sec. 4.5." },
    { q: "Are pseudonymised transcripts still personal data?", o: ["No, the names are gone", "Yes, as long as additional information can link them to a person", "Only the audio recording", "Only if they are published"], a: 1,
      ex: "Pseudonymised data that could be attributed to a person by using additional information count as information on an identifiable person. Sources: GDPR Recital 26; RatSWD 2020, sec. 4.5." },
    { q: "Does consent have to be written and signed?", o: ["Yes, otherwise it is invalid", "No, but it must be demonstrable", "Only for minors", "No, oral consent is always enough, without documentation"], a: 1,
      ex: "The GDPR does not require written consent. The controller must, however, be able to demonstrate it; text form is advisable. Sources: GDPR Art. 7(1); RatSWD 2020, sec. 4.5." },
    { q: "A participant withdraws her consent. What applies?", o: ["Everything analysed so far becomes unlawful", "The withdrawal applies to the future; earlier processing remains lawful", "Withdrawal is no longer possible after the interview", "She has to give reasons"], a: 1,
      ex: "Withdrawal does not affect the lawfulness of processing before it, and it must be as easy as giving consent. Source: GDPR Art. 7(3)." },
    { q: "A social worker wants to interview clients she supports herself. What is the problem?", o: ["None, she knows the field well", "The dependency puts voluntariness at risk", "The interview gets too long", "There are too few participants"], a: 1,
      ex: "In a relationship of dependency it is doubtful whether consent is voluntary; with a clear imbalance it is not a valid legal ground. Sources: RatSWD 2017, p. 22; GDPR Recital 43." }
  ],
  litT: "📚 Sources of the workshop",
  litKeys: ["dsgvo", "ratswd2020", "ratswd2017", "qs2020", "qs2023", "dgsa2020", "dgs2017", "vonunger2014"],
  litNote: "von Unger et al. (2014) and Mozygemba & Hollstein (2023) are further reading; no statement in the workshop relies on them.",

  /* ---------- Drafts: g(k, gap) = answer or gap, y(k) = 0 yes / 1 no / 2 not sure, c(k) = chosen options ---------- */
  docs: {
    consent: { title: "Information sheet and consent form", src: "Structure: Qualiservice 2020, p. 4; checked templates to adapt (German and English): " + lnk(QS_URL, "qualiservice.org"), sections: [
      { h: "1. Information about the research project", body: (g, y, c) =>
        "<p>We would like to ask you to take part in the research project “" + g("a1", "title") + "”. It is " + g("a3", "type of work and duration") + ".</p>" +
        "<p><b>What is it about?</b> " + g("a2", "research question and aim in plain language") + "</p>" +
        "<p><b>What does taking part involve?</b> You take part in an interview (type: " + g("c1", "interview type") + "). Scope: " + g("c3", "duration and number of sessions") + ". Recorded: " + c("c2", "recording") + ". Place: " + g("c4", "place or online service") + ".</p>" +
        "<p><b>Compensation:</b> " + g("c5", "compensation or “none”") + "</p>" +
        (y("f1") === 0 ? "<p><b>Distressing topics:</b> The conversation may touch on " + g("f1_d", "topics") + ". You can take a break or end the conversation at any time. " + g("f2", "support services") + "</p>" : "") +
        "<p><b>Voluntary participation:</b> Taking part is voluntary. You can stop at any time without giving reasons and without any disadvantage to you.</p>" +
        (y("e4") === 0 ? "<p>If something important changes during the project, we will talk to you again: " + g("e4_d", "how and when") + "</p>" : ""),
        src: "Qualiservice 2020, pp. 10–12; RatSWD 2017, p. 21; RatSWD 2020, sec. 6.1; DGS/BSiD 2017, § 2 no. 5; DGSA 2020, p. 6" },
      { h: "2. What happens to your data?", body: (g, y, c) =>
        "<p><b>Which data?</b> " + g("d1", "contact data and project data") + "</p>" +
        (y("d2") === 0 ? "<p>The data may include special categories of personal data, such as " + g("d2_d", "which") + ".</p>" : "") +
        "<p><b>How are they processed?</b> Transcription: " + g("d3", "who, with what") + ". Pseudonymisation: " + g("d4", "when and how") + ". The key list is kept separately: " + g("d5", "where") + ".</p>" +
        (y("b6") === 0 ? "<p>If you talk about other people, their names and identifying details are replaced too.</p>" : "") +
        "<p><b>Who has access?</b> " + g("d6", "storage and access") + "</p>" +
        "<p><b>How long?</b> " + g("d7", "deletion periods") + "</p>" +
        "<p><b>Sharing:</b> " + (y("d8") === 0 ? g("d8_d", "with whom, what for") + " We will ask for your consent to this separately." : y("d8") === 1 ? "No sharing with third parties is planned." : '<span class="gap">[sharing or archiving planned?]</span>') + "</p>" +
        "<p><b>Publication:</b> Results are published without reference to you; interviews are quoted in excerpts only. Complete anonymisation cannot be guaranteed in every case.</p>" +
        "<p><b>Your rights:</b> access, rectification, erasure, restriction of processing, objection, and a complaint to a data protection supervisory authority. You can withdraw your consent at any time for the future: " + g("e3", "how and with whom") + ". Processing up to that point remains lawful.</p>" +
        "<p><b>Controller:</b> " + g("a4", "controller and contact") + ' · <span class="gap">[contact of the data protection officer]</span></p>',
        src: "GDPR Art. 7(3), Art. 9(1), Art. 13(1) and (2); Qualiservice 2020, pp. 13–15; DGSA 2020, p. 4 and p. 6 (fn. 25); RatSWD 2020, sec. 6.1" },
      { h: "3. Consent to take part", body: (g, y, c) =>
        '<p class="wsck">☐ I have been informed about the research project, had the opportunity to ask questions, and take part voluntarily.</p>' +
        '<p class="wsck">☐ I agree to the recording (' + c("c2", "recording") + ").</p>",
        src: "Qualiservice 2020, pp. 4–5" },
      { h: "4. Consent under data protection law", body: (g, y, c) =>
        '<p class="wsck">☐ I consent to my personal data being processed as described above.</p>' +
        (y("d2") === 0 ? '<p class="wsck">☐ I explicitly consent to special categories of personal data (' + g("d2_d", "which") + ") also being processed.</p>" : "") +
        (y("b5") === 0 ? '<p class="small">For minors, both the young person and the parents or guardians sign; without the young person’s yes, there is no participation.</p>' : "") +
        '<div class="wssign"><span>Place, date, signature of participant</span>' + (y("b5") === 0 ? "<span>Place, date, signature of parent or guardian</span>" : "") +
        "<span>Place, date, signature of researcher: I have explained all essential aspects and risks.</span></div>",
        src: "GDPR Art. 6(1)(a), Art. 9(2)(a); Qualiservice 2020, pp. 4–5; RatSWD 2017, p. 23" }
    ] },
    data: { title: "Data protection concept", src: "Structure: RatSWD 2020, sec. 10.1 and 10.2", sections: [
      { h: "1. Project and controller", body: (g) => "<p><b>Project:</b> " + g("a1", "title") + "</p><p><b>Aim:</b> " + g("a2", "research question and aim") + "</p><p><b>Controller:</b> " + g("a4", "controller and contact") + "</p>",
        src: "GDPR Art. 13(1)(a)–(c)" },
      { h: "2. Personal data and legal basis", body: (g, y) =>
        "<p><b>Data:</b> " + g("d1", "which data") + "</p><p><b>Legal basis:</b> consent under Art. 6(1)(a) GDPR.</p>" +
        (y("d2") === 0 ? "<p><b>Special categories:</b> " + g("d2_d", "which") + ". Additional basis: explicit consent under Art. 9(2)(a) GDPR.</p>" : y("d2") === 1 ? "<p><b>Special categories:</b> not planned at present.</p>" : '<p><b>Special categories:</b> <span class="gap">[clarify]</span></p>') +
        '<p class="small">Document why you consider this legal basis applicable; check statutory bases such as Section 27 BDSG with the data protection officer.</p>',
        src: "GDPR Art. 6(1)(a), Art. 9(2)(a) and (j); RatSWD 2020, sec. 10.1 and 10.3" },
      { h: "3. Data minimisation", body: (g) => "<p><b>Participants:</b> " + g("b1", "who, how many") + "</p><p>Only data needed for the research question are collected. " + '<span class="gap">[justify: could the task be done with less data, or with anonymous or pseudonymous data?]</span></p>',
        src: "GDPR Art. 5(1)(c); RatSWD 2020, sec. 10.1" },
      { h: "4. Technical and organisational measures", body: (g) =>
        "<p><b>Transcription:</b> " + g("d3", "who, with what") + "</p><p><b>Pseudonymisation:</b> " + g("d4", "when and how") + "</p><p><b>Key list:</b> " + g("d5", "where, kept separately") + "</p>" +
        "<p><b>Storage and access:</b> " + g("d6", "where, who") + "</p><p><b>Data collection:</b> " + g("c4", "place or online service") + "</p>" +
        '<p class="small">External services (transcription, video conferencing, cloud) process data on your behalf: sufficient guarantees under Art. 28 GDPR; check transfers outside the EU and EEA separately.</p>',
        src: "GDPR Art. 4(5), Art. 28(1), Art. 32(1)(a); RatSWD 2020, sec. 10.1 and 10.2" },
      { h: "5. Data protection impact assessment", body: (g, y) => "<p>" + (y("d2") === 0 ? "Special categories may be processed. Clarify with the data protection officer whether a data protection impact assessment is needed." : "Clarify with the data protection officer whether the processing is likely to result in a high risk and a data protection impact assessment is needed.") + "</p>",
        src: "GDPR Art. 35(1) and (3)(b); RatSWD 2020, sec. 10.1" },
      { h: "6. Information, withdrawal and rights", body: (g) => "<p>Participants are informed before data collection with the information sheet (draft 1). Withdrawal: " + g("e3", "how and with whom") + ". An option to object (erasure) is provided.</p>",
        src: "GDPR Art. 7(3), Art. 13; RatSWD 2020, sec. 10.2" },
      { h: "7. Storage period and deletion", body: (g) => "<p>" + g("d7", "deletion periods") + "</p>", src: "GDPR Art. 5(1)(e); RatSWD 2020, sec. 10.2" },
      { h: "8. Sharing and third parties", body: (g, y) =>
        "<p><b>Sharing or archiving:</b> " + (y("d8") === 0 ? g("d8_d", "with whom, what for") + " (separate consent)" : y("d8") === 1 ? "not planned" : '<span class="gap">[clarify]</span>') + "</p>" +
        "<p><b>Data about third parties:</b> " + (y("b6") === 0 ? g("b6_d", "about whom") + " – names and identifying details are replaced." : y("b6") === 1 ? "not planned at present" : '<span class="gap">[clarify]</span>') + "</p>",
        src: "RatSWD 2020, sec. 6.1 and 10.2; DGSA 2020, p. 6 (fn. 25)" }
    ] },
    ethics: { title: "Concept for the ethics review", src: "Structure: self-check questions in RatSWD 2017, p. 26; indicators p. 27", sections: [
      { h: "1. Project", body: (g) => "<p><b>Project:</b> " + g("a1", "title") + " (" + g("a3", "type of work and duration") + ")</p><p><b>Research question:</b> " + g("a2", "research question and aim") + "</p><p><b>Method:</b> " + g("c1", "interview type") + "; analysis: " + g("c6", "analysis method") + "</p>",
        src: "RatSWD 2017, p. 26" },
      { h: "2. Code of ethics", body: (g, y, c) => "<p>" + c("a5", "choose a code") + "</p>", src: "RatSWD 2017, p. 26; DGSA 2020; DGS/BSiD 2017" },
      { h: "3. Participants and access", body: (g, y) =>
        "<p><b>Who:</b> " + g("b1", "who, how many") + "</p><p><b>Access:</b> " + g("b2", "access to the field") + "</p>" +
        "<p><b>Vulnerable groups:</b> " + yt(y, g, "b3") + "</p><p><b>Dependencies:</b> " + yt(y, g, "b4") + "</p><p><b>Minors or people who cannot consent:</b> " + yt(y, g, "b5") + "</p>",
        src: "RatSWD 2017, pp. 22–23 and p. 27; DGSA 2020, pp. 4–5" },
      { h: "4. Risks for participants and their group", body: (g, y) =>
        "<p><b>Distressing topics:</b> " + yt(y, g, "f1") + "</p><p><b>Measures:</b> " + g("f2", "break, stopping, support services") + "</p>" +
        "<p><b>Harm and benefit for the group:</b> " + g("f6", "harm, benefit, balance") + "</p><p><b>Data about third parties:</b> " + yt(y, g, "b6") + "</p>",
        src: "RatSWD 2017, p. 26; DGSA 2020, p. 4; DGS/BSiD 2017, § 2 no. 5" },
      { h: "5. Risks for researchers", body: (g) => "<p>" + g("f3", "risks and how you reduce them") + "</p>", src: "RatSWD 2017, p. 26" },
      { h: "6. Informed consent", body: (g, y, c) => "<p><b>Information:</b> " + c("e1", "how") + "</p><p><b>Form:</b> " + c("e2", "form") + "</p><p><b>As a process:</b> " + yt(y, g, "e4") + "</p><p>See the draft “Information sheet and consent form”.</p>",
        src: "RatSWD 2017, pp. 21–23; DGSA 2020, p. 6" },
      { h: "7. Data protection", body: (g) => "<p>Pseudonymisation: " + g("d4", "when and how") + ". Deletion: " + g("d7", "deletion periods") + ". Details in the draft “Data protection concept”.</p>", src: "RatSWD 2017, p. 25" },
      { h: "8. The unexpected, advice and feedback", body: (g) => "<p><b>Advice:</b> " + g("f5", "who advises you") + "</p><p><b>Feedback to participants:</b> " + g("f4", "how") + "</p><p>" + '<span class="gap">[How will you notice unforeseeable ethical questions during the project, and how will you deal with them?]</span></p>',
        src: "RatSWD 2017, pp. 25–26; DGSA 2020, p. 6 (fn. 23)" },
      { h: "9. Consult an ethics committee?", body: (g, y) => {
        const hits = [[y("b3") === 0, "particularly vulnerable participants (indicator 3)"], [y("f1") === 0, "possibly distressing or traumatic topics (indicator 5)"]].filter((x) => x[0]).map((x) => x[1]);
        return (hits.length ? "<p>According to your answers, these indicators apply: <b>" + hits.join("; ") + "</b>. Then a review by an ethics committee is likely to be indicated.</p>" : "<p>According to your answers, neither of the two indicators asked about applies.</p>") +
          "<p>Also check: are participants not fully or not accurately informed (indicator 4)? Will other people conduct interviews who face particular risks (indicator 6)? If an opinion is required externally, an ethics committee must be consulted.</p>" +
          '<p class="small">The indicators do not replace a review: self-check questionnaires offer orientation but should not lead to an automatism.</p>'; },
        src: "RatSWD 2017, pp. 27–28 (indicators)" }
    ] }
  }
};
/* yes / no / not sure with details, for the ethics concept */
const yt = (y, g, k) => y(k) === 0 ? "yes – " + g(k + "_d", "details") : y(k) === 1 ? "no" : y(k) === 2 ? '<span class="gap">[not sure yet]</span>' : '<span class="gap">[answer]</span>';
