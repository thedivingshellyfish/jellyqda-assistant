/* jellyqda Assistant :: content/en/09-roadmap.js
   Roadmap texts that depend on the choices: why a method fits (PRWHY),
   the steps in jellyqda (PLAN) and the building block for the methods section (METHOD). */

function PRWHY(sel, p) {
  const out = [];
  if (sel.lg) {
    const v = PR[p].lg[sel.lg], n = LG[sel.lg].name.toLowerCase();
    out.push(v === 2 ? "Fits your " + n + " logic." : v === 1 ? "Can be applied in a " + n + " way, but that isn’t the core of the method." : "Works differently from your chosen logic (" + LG[sel.lg].name + ").");
  }
  if (sel.iv) {
    const iv = IV[sel.iv];
    out.push(iv.good.includes(p) ? "Often used with the " + iv.name.toLowerCase() + "." : iv.ok.includes(p) ? "Possible with the " + iv.name.toLowerCase() + " – justify the choice in your methods section." : "Rather unusual for the " + iv.name.toLowerCase() + ".");
  }
  return out.join(" ");
}

function PLAN(sel) {
  const st = ST[sel.st], L = [];
  L.push({ t: "Create the project & record prior knowledge", d: "Before you code: a project memo “My prior knowledge & assumptions”. It is the basis for reflected subjectivity.", r: 'library(jellyqda)\nqda_open("my-thesis.jellyqda")\nqda_memo_add("Prior knowledge: …", title = "My prior knowledge")' });
  L.push({ t: "Import transcripts", d: "Segments by " + (st.segmode === "speaker" ? "speaker turn" : "paragraph") + ". Set variables (e.g. role) right away; postscripts as document memos. Replace names right at import with a key list (Pseudonymise …)." + (sel.iv === "gruppe" ? " Then create one case per speaker (Cases …)." : ""), r: 'key <- qda_pseudonyms("key_list.csv")\nqda_import(c("interview_01.docx", "interview_02.docx"), segments = "' + st.segmode + '", pseudonyms = key)' + (sel.iv === "gruppe" ? '\nqda_cases_from_speakers(1)' : '') + '\nqda_source_set_var(1, "Role", "…")' });
  if (sel.lg === "de") {
    L.push({ t: "Set up the category system from theory", d: "Main categories and, if needed, values as subcodes. A residual category “Other” for the unexpected.", r: 'qda_code_add("Category A")\nqda_code_add("Value 1", parent = "Category A")\nqda_code_add("Other")' });
    L.push({ t: "Write the coding guideline", d: "Definition, anchor example and coding rule for each category (book icon).", r: 'qda_code_guide("Category A", definition = "…", rule = "…")' });
    L.push({ t: "Trial run & revision", d: "Code 10–50 % of the material, sharpen categories and rules. Justify changes in a code memo." });
    L.push({ t: "Intercoder check", d: "A second person codes the trial material in a blind copy; compare, discuss the disagreements, sharpen the guideline.", r: 'b <- qda_intercoder_copy("coder_b.jellyqda")\nqda_intercoder(b)\nqda_intercoder_diff(b)' });
    L.push({ t: "Main run", d: "Code everything. Use search-hit coding only with a review afterwards." });
  } else if (sel.lg === "in") {
    L.push({ t: "Initial work with the text", d: "Read the first interview slowly, note anything striking as a passage memo (Ctrl+M)." });
    L.push({ t: "Code openly", d: "Name things close to the text, in vivo is welcome. Don’t organise too early." });
    if (["mayring_z", "meuser", "glaeser"].includes(sel.pr)) L.push({ t: "Paraphrase & generalise", d: "Analysis → Summary (Mayring): paraphrase and generalisation per coding.", r: 'qda_coding_set_summary(1, paraphrase = "…", generalization = "…")' });
    L.push({ t: "Condense", d: "After every second or third interview: rename, move as a subcode, merge. Code memos with definitions.", r: 'qda_code_move("Code", parent = "Parent category")\nqda_code_merge("Old code", into = "New code")' });
    L.push({ t: "Cross-check with word lists", d: "Word frequencies and keyword in context reveal field terms and connections.", r: 'qda_words(n = 30)\nqda_kwic("term")' });
  } else if (sel.lg === "mix") {
    L.push({ t: "Create main categories", d: "From research question and guide – deductive. Note in the code memo: “defined in advance”.", r: 'qda_code_add("Topic from guide block 1")\nqda_code_add("Topic from guide block 2")' });
    L.push({ t: "First coding cycle", d: "Code all material roughly with the main categories (Ctrl+1…9)." });
    L.push({ t: "Build subcategories from the material", d: "Review the codings of a main category, build subcodes (in vivo, + Subcode). In the code memo: “built inductively”." });
    L.push({ t: "Coding guideline & second cycle", d: "Guideline for the final system, then recode in the coding bar.", r: 'qda_code_guide("Subcategory", definition = "…", rule = "…")\nqda_coding_recode(12, "Subcategory")' });
    L.push({ t: "Check agreement (optional)", d: "If your supervisor asks for it: a second person codes a part of the material in a blind copy; discuss the disagreements.", r: 'b <- qda_intercoder_copy("coder_b.jellyqda")\nqda_intercoder(b)' });
  } else {
    if (sel.pr === "rosenthal") L.push({ t: "Order the biographical data", d: "Record the biographical data (what happened when) in chronological order in a document memo – separate from the narrative. They are analysed first." });
    L.push({ t: "Mark sequences", d: "Use codes as bookmarks (e.g. “Narration”, “Argumentation”, “Opening passage”) – not as results." });
    L.push({ t: "Interpret in memos", d: "Each interpretation as a passage memo right at the sequence." });
    L.push({ t: "Prepare the interpretation group", d: "Print the report with margin column (A4) – numbers in the text, memos in the margin." });
  }
  if (["kuckartz_s", "flick", "kuckartz_t"].includes(sel.pr)) L.push({ t: "Case summaries", d: "Summary grid: one thematic summary per category and case.", r: 'qda_summary_set("Main category", 1, "…")' });
  L.push({ t: "Cross-case analysis", d: "Code matrix, case comparison by variables, collect quotes.", r: 'qda_matrix()\nqda_case_matrix("Role")\nqda_segments("Category A")' });
  if (["kuckartz_s", "kuckartz_t", "gt", "thema", "flick"].includes(sel.pr)) L.push({ t: "Relations between categories", d: "Query for combinations of codes (AND / OR / NOT, by group); co-occurrence, code network and document portraits as pointers – then read the passages.", r: 'qda_query(all = c("Category A", "Category B"))\nqda_plot_network(min_n = 2)\nqda_plot_portrait()' });
  L.push({ t: "Document", d: "Report, codebook and audit trail for appendix and methods section; backup in a second place, REFI-QDA file as an open archive.", r: 'qda_export("all")\nqda_export("audit")\nqda_backup()\nqda_export_qdpx()' });
  return L;
}

function METHOD(sel) {
  const iv = IV[sel.iv], st = ST[sel.st], pr = PR[sel.pr];
  const lgTxt = { de: "deductively; categories were derived in advance from [theory/literature] and recorded in a coding guideline with definitions, anchor examples and coding rules", in: "inductively; categories were developed step by step from the material and condensed regularly", mix: "deductively-inductively; main categories were derived from [the interview guide/theory], subcategories were built inductively from the material", ab: "reconstructively; the interviews were interpreted sequentially, codes served to structure the material" }[sel.lg];
  return "Data were collected in [N] interviews, conducted in the format “" + iv.name + "” (after " + iv.by + "). " +
    "The interviews were " + st.name.toLowerCase().replace(" (", ", ").replace(")", "") + " and lasted between [x] and [y] minutes. " +
    "They were recorded, transcribed following [transcription rules] and pseudonymised. " +
    "The analysis was carried out " + lgTxt + ", following " + pr.name + " (" + pr.by + "). " +
    "Coding was computer-assisted with the R package jellyqda (version 0.10.0). " +
    (sel.lg === "de" || sel.lg === "mix" ? "Intercoder agreement was checked on [n] interviews coded independently by a second person (Cohen’s κ = [x], Krippendorff’s α = [x]); disagreements were discussed and the coding guideline revised. " : "") +
    "Coding guideline, memos and a complete audit trail of the analysis are documented in the appendix.";
}
