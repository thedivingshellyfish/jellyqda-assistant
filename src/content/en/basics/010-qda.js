/* jellyqda Assistant :: content/en/basics/010-qda.js
   Basics module 'What is qualitative data analysis?'. Fields: see basics/00-list.js. */

MOD.push(
  { id: "qda", icon: "🔎", color: "#38bdf8", title: "What is qualitative data analysis?", blurb: "Understanding instead of measuring: principles, aims and how it differs from statistics.",
    body: () => `
<div class="md"><p>Qualitative data analysis (QDA) opens up <b>meanings</b>: How do people interpret their world, how do they justify their actions, which patterns show across several cases? It is usually based on texts – interview transcripts, field notes, documents.</p></div>
<div class="md"><p>Within qualitative research there are roughly two directions: <b>content-analytic</b> methods order passages by categories across all cases, <b>reconstructive</b> methods follow the single case sequence by sequence and also look for meaning that is not said explicitly.</p></div>
${vis("quali")}
${box("tip", "💡", "Where does content analysis belong? This is disputed", "In the reconstructive tradition (e.g. biographical research), qualitative content analysis is often seen as “semi-structuring”: close to quantitative logic, without single-case analysis. Kuckartz & Rädiker argue that it is grounded in hermeneutics and can analyse case by case (case summaries, building types). For your work this means: name the tradition you follow and explain why your method fits your material.")}
<div class="md"><p><b>Four principles</b> you will find in almost every textbook:</p><ul>
<li><b>Openness</b> – to the unexpected and to what matters to the interviewees.</li>
<li><b>Communication</b> – data emerge in conversation; you are part of the situation.</li>
<li><b>Process</b> – research question, categories and sampling may evolve.</li>
<li><b>Reflexivity</b> – your role, prior knowledge and decisions are made explicit.</li></ul></div>
${box("tip", "💡", "Question first, then method", "The method follows from the research question, not the other way round. The compass helps you connect question, interview type and analysis coherently.")}
${box("warn", "⚠️", "Careful with frequencies", "jellyqda shows numbers (codings per code, percentages in the report). In qualitative research they describe the distribution in your material – they are no evidence of prevalence in a population.")}`,
    quiz: [
      { q: "What is the main aim of qualitative data analysis?", o: ["Secure frequencies statistically", "Understand meanings and patterns", "Test hypotheses with significance tests", "Analyse samples as large as possible"], a: 1, ex: "It is about meaning, interpretations and patterns – not statistical generalisation." },
      { q: "In jellyqda, “motivation” appears in 7 of 10 interviews. What may you conclude?", o: ["70 % of all employees are motivated", "The topic was widely present in your material", "Motivation is the most important factor", "Nothing, numbers are forbidden in QDA"], a: 1, ex: "Numbers describe your material. They are allowed, but not representative." },
      { q: "An interview consists almost only of short answers to fixed guide questions. What fits better?", o: ["A reconstructive sequential analysis", "A content-analytic evaluation", "Both equally well", "No analysis at all"], a: 1, ex: "Reconstructive methods need texts the participants structured themselves – such as a longer narrative. Short question-and-answer pairs are better analysed by categories." }
    ] }
);
