/* jellyqda Assistant :: content/en/01-interviews.js
   Interview types (IV) and degrees of openness (ST).
   st = fit with a degree of openness, lg = fit with an analysis logic
   (2 good fit, 1 possible, 0 rather not); good/ok = typical analysis methods;
   pos = range on the open (0) ... structured (1) axis. */

// st = fit with the degree of structure (2 good fit, 1 possible, 0 rather not)
// lg = fit with the analysis logic; good/ok = typical analysis methods
const IV = {
  pzi: {
    em: "🎯", name: "Problem-centred interview", by: "Witzel",
    short: "Subjective views on a socially relevant problem: narration and targeted follow-up questions take turns.",
    wissen: "Experiences, views and reasons for action regarding a clearly defined problem.",
    pos: [.42, .52],
    st: { offen: 1, halboffen: 2, strukturiert: 0 },
    stNote: { offen: "Works if you keep the guide in your head as a memory aid – but the PCI needs your prior knowledge as a frame.", halboffen: "Made for this: the guide is a scaffold, narratives get room.", strukturiert: "Fixed questions prevent the probing on which the PCI depends." },
    lg: { de: 1, in: 1, mix: 2, ab: 1 },
    lgNote: "Witzel explicitly describes the PCI as an interplay of induction and deduction – deductive-inductive is the norm.",
    ablauf: [["Short questionnaire", "socio-demographics first, so they don't disturb the talk"], ["Narrative prompt", "open entry into the problem"], ["General probing", "deepen narratives: “What exactly happened?”"], ["Specific probing", "mirroring, comprehension questions, confrontation if needed"], ["Ad-hoc questions", "guide topics not yet covered"], ["Postscript", "right after: impressions, atmosphere, anything striking"]],
    achten: ["Your prior knowledge is allowed and wanted – but as a <b>sensitising concept</b>, not as hypotheses you test.", "The guide is a memory aid, not a questionnaire: keep the order flexible.", "Don't phrase comprehension questions suggestively (use “So you mean that …?” sparingly).", "Write the postscript straight after the interview – it becomes a document memo in jellyqda."],
    auswertung: "Main categories can come from the guide topics, subcategories emerge from the material. Typical: Kuckartz’s content-structuring QCA, or a combination of Mayring’s structuring and summarising analysis.",
    good: ["kuckartz_s", "mayring_s", "mayring_z", "thema"], ok: ["gt", "kuckartz_t", "kuckartz_e", "flick"]
  },
  exp_theo: {
    em: "🧠", name: "Theory-generating expert interview", alt: "sometimes called “theorising” expert interview", by: "Bogner, Littig & Menz; Meuser & Nagel",
    short: "Experts as holders of interpretive knowledge – the aim is a theory of their views and logics of action.",
    wissen: "Interpretive knowledge: the experts’ subjective relevances, rules, views and interpretations – often implicit, not easy to ask for directly.",
    pos: [.4, .55],
    st: { offen: 1, halboffen: 2, strukturiert: 0 },
    stNote: { offen: "Possible if you work very exploratively – but without a guide, comparing experts becomes hard.", halboffen: "Good fit: the guide ensures comparability and a competent appearance, yet leaves room for interpretations.", strukturiert: "Interpretive knowledge shows in reasons and examples – fixed questions cut exactly that off." },
    lg: { de: 0, in: 2, mix: 2, ab: 1 },
    lgNote: "Theory should emerge from the material. Inductive or deductive-inductive (main topics from the guide, concepts from the material) fit; purely deductive contradicts the aim.",
    ablauf: [["Access & role", "Who counts as an expert, and why? Justify your sampling"], ["Opening", "position, tasks, career"], ["Guide blocks", "open questions on problems and decisions"], ["Follow-up", "reasons, examples, counter-examples"], ["Closing", "“What haven’t we talked about?”"], ["Postscript", "note the interaction and how they saw you"]],
    achten: ["Don’t just ask for facts (“How does X work?”), ask for <b>reasons and judgements</b> (“Why do you think that makes sense?”) – that is where interpretive knowledge lies.", "Reflect on how the experts see you (co-expert, layperson, critic …) – it shapes their answers. Note it in the postscript.", "Small fields = easy to recognise: consistently pseudonymise position, organisation and anecdotes.", "Justify the expert status in your methods section (knowledge by position, experience, responsibility)."],
    auswertung: "The aim is building concepts and theory: code close to the text (in vivo, too), then compare themes across all interviews and abstract step by step. The classic choice is Meuser & Nagel; grounded theory or Kuckartz with a strong inductive part also fit.",
    good: ["meuser", "gt", "kuckartz_s"], ok: ["mayring_z", "thema", "kuckartz_t"]
  },
  exp_sys: {
    em: "🗂️", name: "Systematising expert interview", by: "Bogner, Littig & Menz; Gläser & Laudel",
    short: "Experts as a source of exclusive factual and process knowledge – as complete and comparable as possible.",
    wissen: "Technical and process knowledge: procedures, responsibilities, events only they know about.",
    pos: [.6, .78],
    st: { offen: 0, halboffen: 2, strukturiert: 1 },
    stNote: { offen: "Without a guide you will end up missing information you systematically need.", halboffen: "Good fit: a theory-based guide with room to probe for details.", strukturiert: "Possible if the field is already well known – but you lose unexpected information." },
    lg: { de: 2, in: 0, mix: 2, ab: 0 },
    lgNote: "You are looking for information on theoretically defined dimensions – deductive with an open category system (new values may be added).",
    ablauf: [["Theory & variables", "What exactly do you need to know?"], ["Guide", "topic blocks per dimension"], ["Interview", "focused, with follow-up on details"], ["Cross-check", "note contradictions between sources"]],
    achten: ["A theory-based, complete guide – every question should belong to one dimension of your study.", "Compare statements of different experts (triangulation) and record contradictions in memos.", "Don’t ask for judgements too early, or they colour the factual account."],
    auswertung: "Information is extracted from the text along categories defined in advance (extraction after Gläser & Laudel) – the category system stays open for new values. Alternatively Mayring’s structuring content analysis.",
    good: ["glaeser", "mayring_s", "kuckartz_s"], ok: ["kuckartz_e", "meuser"]
  },
  exp_expl: {
    em: "🧭", name: "Exploratory expert interview", by: "Bogner, Littig & Menz",
    short: "First orientation in a new field – often a pilot study for a guide or hypotheses.",
    wissen: "Context knowledge about a field that is still unknown: Who matters? What are the issues?",
    pos: [.2, .5],
    st: { offen: 2, halboffen: 2, strukturiert: 0 },
    stNote: { offen: "Good fit: you know little yet – let them explain the field.", halboffen: "Good fit: a rough topic list helps you not to forget anything important.", strukturiert: "Too early: you don’t know the field well enough for fixed questions." },
    lg: { de: 0, in: 2, mix: 1, ab: 1 },
    lgNote: "Exploratory means gaining topics from the material – inductive.",
    ablauf: [["Sketch the field", "actors, topics, terms"], ["Open conversation", "rough topic list"], ["Notes / protocol", "a transcript is not always needed"], ["Result", "sharpen the guide or the research question"]],
    achten: ["Label it as a pilot study – the results rarely stand as findings on their own.", "Ask broadly and collect the field’s own terms (they become your in-vivo codes later).", "A detailed interview protocol may be enough – jellyqda imports it like a transcript."],
    auswertung: "Collect and organise topics and terms inductively, e.g. summarising after Mayring or with a thematic analysis. The result is often a better interview guide.",
    good: ["mayring_z", "thema", "kuckartz_s"], ok: ["gt"]
  },
  narrativ: {
    em: "📖", name: "Narrative interview", by: "Schütze",
    short: "One long improvised narrative, e.g. the person’s life story – the interviewees decide on structure and relevance.",
    wissen: "How experiences build up and the process structures of the life course, as they show in the narrative.",
    pos: [.02, .14],
    st: { offen: 2, halboffen: 0, strukturiert: 0 },
    stNote: { offen: "The only way: the narrative must not be steered by questions.", halboffen: "A guide in the main part destroys the improvised narrative. Questions only come afterwards.", strukturiert: "Contradicts the method fundamentally." },
    lg: { de: 0, in: 1, mix: 0, ab: 2 },
    lgNote: "Narrative interviews are usually analysed reconstructively (sequentially, abductively). Simply assigning categories cuts the narrative into pieces.",
    ablauf: [["Narrative prompt", "one single, well-prepared opening question"], ["Main narrative", "don’t interrupt, just listen actively"], ["Immanent questions", "follow up gaps in the narrative"], ["Exmanent questions", "your own topics, why-questions"], ["Balancing phase", "the narrator’s own theories"]],
    achten: ["Pilot the narrative prompt – it decides the whole interview.", "Endure pauses, don’t interrupt, don’t judge.", "Plan plenty of time; transcribe precisely (pauses, breaks, emphasis), because the analysis starts from the form.", "Interpret in a group if you can (interpretation workshop)."],
    auswertung: "Narrative analysis: distinguish text types (narration, description, argumentation), interpret sequence by sequence, then compare contrastively. jellyqda helps with marking sequences and with memos – the actual interpretation happens in your head and in the group.",
    good: ["narration", "rosenthal", "gt", "doku"], ok: ["ohe", "thema"]
  },
  episodisch: {
    em: "🧩", name: "Episodic interview", by: "Flick",
    short: "Combines narratives of concrete situations with questions about concepts and definitions.",
    wissen: "Episodic knowledge (experiences in situations) and semantic knowledge (concepts, relationships).",
    pos: [.3, .5],
    st: { offen: 1, halboffen: 2, strukturiert: 0 },
    stNote: { offen: "Works, but switching deliberately between narratives and concept questions needs a guide.", halboffen: "Good fit: a guide with narrative prompts and definition questions.", strukturiert: "Narratives of situations need space – fixed questions are too narrow." },
    lg: { de: 1, in: 1, mix: 2, ab: 1 },
    lgNote: "Flick’s thematic coding works case by case and then comparatively, with a thematic structure developed from the material – usually deductive-inductive.",
    ablauf: [["Explain the principle", "“I will keep asking you to tell me about situations”"], ["Narrative prompts", "“Tell me about a situation when …”"], ["Concept questions", "“What do you associate with …?”"], ["Everyday life & change", "routines, changes"], ["Closing", "feedback, postscript"]],
    achten: ["Explain the principle at the start, otherwise people only answer in the abstract.", "Switch deliberately between situation and definition.", "Ask for concrete examples when answers stay general."],
    auswertung: "Thematic coding (Flick): first describe and code each case on its own, then build a shared thematic structure and compare cases – the summary grid and case comparison in jellyqda fit this well.",
    good: ["flick", "kuckartz_s", "thema"], ok: ["mayring_z", "gt"]
  },
  fokussiert: {
    em: "🎬", name: "Focused interview", by: "Merton & Kendall",
    short: "All interviewees experience the same stimulus (film, text, situation) – the interview asks about their reactions to it.",
    wissen: "Subjective reactions and interpretations of a shared stimulus that you analysed beforehand.",
    pos: [.5, .72],
    st: { offen: 0, halboffen: 2, strukturiert: 1 },
    stNote: { offen: "Without a guide you lose the link to the stimulus.", halboffen: "Good fit: a guide derived from the stimulus analysis, open to unexpected reactions.", strukturiert: "Possible, but Merton & Kendall explicitly stress non-direction and range." },
    lg: { de: 2, in: 1, mix: 2, ab: 0 },
    lgNote: "The stimulus analysis produces assumptions and categories – often deductive or deductive-inductive.",
    ablauf: [["Analyse the stimulus", "assumptions about its effects"], ["Guide", "derived from the analysis"], ["Show the stimulus", "shared situation"], ["Interview", "unstructured → increasingly structured"]],
    achten: ["Quality criteria after Merton & Kendall: non-direction, specificity, range, depth and personal context.", "Ask for specific reactions (“Which scene …?”), not general opinions."],
    auswertung: "Fix categories from the stimulus analysis in advance (structuring), add unexpected reactions inductively.",
    good: ["mayring_s", "kuckartz_s"], ok: ["thema", "kuckartz_e"]
  },
  leitfaden: {
    em: "📋", name: "Semi-structured interview (general)", alt: "guided interview / interview with a topic guide", by: "Helfferich; Brinkmann & Kvale",
    short: "The all-rounder in theses: topic blocks, open questions, flexible follow-ups.",
    wissen: "Experiences, assessments and reasons regarding topics fixed in advance.",
    pos: [.45, .8],
    st: { offen: 0, halboffen: 2, strukturiert: 1 },
    stNote: { offen: "Then it is closer to a narrative interview – check whether that fits your question.", halboffen: "Good fit: as open as possible, as structured as necessary.", strukturiert: "Possible if comparability matters more than depth." },
    lg: { de: 1, in: 1, mix: 2, ab: 0 },
    lgNote: "Guide topics provide main categories, answers provide subcategories – deductive-inductive is the obvious choice.",
    ablauf: [["Guide via the SPSS principle", "collect, check, sort, subsume"], ["Pilot", "at least one test interview"], ["Interview", "narrative prompt per block, then follow-ups"], ["Postscript", "right after"]],
    achten: ["Develop the guide with Helfferich’s SPSS principle (German: <b>S</b>ammeln, <b>P</b>rüfen, <b>S</b>ortieren, <b>S</b>ubsumieren – collect, check, sort, subsume).", "Open narrative prompts instead of yes/no questions.", "Pilot the guide and adapt it – document the changes."],
    auswertung: "Kuckartz’s content-structuring QCA or Mayring’s structuring content analysis with inductive additions.",
    good: ["kuckartz_s", "mayring_s", "mayring_z", "thema"], ok: ["kuckartz_t", "kuckartz_e", "gt", "glaeser"]
  },
  gruppe: {
    em: "👥", name: "Group discussion / focus group", by: "Bohnsack; Krueger & Casey",
    short: "Several people discuss an opening stimulus – revealing collective orientations or a range of opinions.",
    wissen: "Collective orientations (group discussion) or a spectrum of opinions (focus group).",
    pos: [.12, .5],
    st: { offen: 2, halboffen: 2, strukturiert: 0 },
    stNote: { offen: "Good fit for group discussions: a self-sustaining discussion is the goal.", halboffen: "Good fit for focus groups with a moderation guide.", strukturiert: "Fixed questions in turn = several individual interviews, the group is lost." },
    lg: { de: 1, in: 2, mix: 2, ab: 2 },
    lgNote: "Collective orientations are analysed reconstructively (documentary method); focus groups usually with content analysis.",
    ablauf: [["Opening stimulus", "open question or stimulus"], ["Self-sustaining discussion", "the moderator holds back"], ["Immanent questions", "tie in with topics the group itself brought up"], ["Exmanent questions", "missing topics"]],
    achten: ["Decide clearly: is the group or the individual the unit of analysis?", "Transcribe with unique speaker labels (Am, Bf …) – jellyqda turns them into segments.", "Moderate with restraint, gently slow down dominant speakers."],
    auswertung: "Reconstructively with the documentary method (formulating and reflecting interpretation), or with Kuckartz’s content analysis for focus groups.",
    good: ["doku", "kuckartz_s", "thema"], ok: ["mayring_z", "mayring_s"]
  }
};

/* ---------- Degree of openness ---------- */
const ST = {
  offen: {
    em: "🌊", name: "Open (narrative)", short: "One narrative prompt, hardly any guidance. Interviewees structure the talk themselves.",
    frage: "“Please tell me how it came about that you … – everything that matters to you.”",
    folgen: ["Material varies a lot in length and structure; topics appear in unpredictable places.", "An inductive or reconstructive analysis is the obvious choice.", "A category system fixed in advance rarely fits."],
    seg: "Segments by <b>paragraphs</b> (or later by hand, by units of meaning) – speaker turns are rare and very long.",
    segmode: "blankline", lg: { de: 0, in: 2, mix: 1, ab: 2 }
  },
  halboffen: {
    em: "🧵", name: "Semi-open (guide-based)", short: "A guide with topic blocks and open questions, flexible order, follow-ups allowed.",
    frage: "“How do you experience working together in your team?” – then: “Could you tell me about an example?”",
    folgen: ["Guide topics give a scaffold for main categories, answers give subcategories.", "Careful: answers on a topic don’t only appear after “their” question – code the whole interview, not just question–answer pairs.", "Deductive-inductive is the norm."],
    seg: "Segments by <b>speaker turn</b> (<code>[00:01:12] R: …</code>) – each answer is one segment.",
    segmode: "speaker", lg: { de: 1, in: 2, mix: 2, ab: 1 }
  },
  strukturiert: {
    em: "🧱", name: "Structured (fixed guide)", short: "Fixed questions in a fixed order, possibly with answer options.",
    frage: "“Question 4: How satisfied are you with … – please give a short reason.”",
    folgen: ["High comparability, little depth and surprise.", "Deductive categories are the obvious choice; frequencies become tempting – but they still need qualitative interpretation.", "Close to a standardised survey: check whether a questionnaire would fit better."],
    seg: "Segments by <b>speaker turn</b>; each answer belongs to one question.",
    segmode: "speaker", lg: { de: 2, in: 1, mix: 1, ab: 0 }
  }
};
