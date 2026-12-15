/* jellyqda Assistant :: content/en/07-literature.js
   Literature: key -> reference (HTML). IVLIT: literature per interview type. */

/* Links: lnk(url) shows the address as a link, lnk(url, text) with its own text.
   A link loads nothing; only a click opens the page (new tab, no referrer). */
const lnk = (u, t) => '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + (t || u) + "</a>";
const doi = (d) => lnk("https://doi.org/" + d);

const LIT = {
  mayring: "Mayring, P. (2014). <i>Qualitative content analysis: Theoretical foundation, basic procedures and software solution</i>. Klagenfurt (open access, SSOAR). " + lnk("https://nbn-resolving.org/urn:nbn:de:0168-ssoar-395173", "urn:nbn:de:0168-ssoar-395173"),
  kuckartz: "Kuckartz, U. & Rädiker, S. (2023). <i>Qualitative content analysis: Methods, practice and software</i> (2nd ed.). Sage.",
  witzel: "Witzel, A. & Reiter, H. (2012). <i>The problem-centred interview</i>. Sage.",
  bogner: "Bogner, A., Littig, B. & Menz, W. (Eds.) (2009). <i>Interviewing experts</i>. Palgrave Macmillan.",
  meuser: "Meuser, M. & Nagel, U. (2009). The expert interview and changes in knowledge production. In A. Bogner, B. Littig & W. Menz (Eds.), <i>Interviewing experts</i> (pp. 17–42). Palgrave Macmillan.",
  glaeser: "Gläser, J. & Laudel, G. (2013). Life with and without coding: Two methods for early-stage data analysis in qualitative research aiming at causal explanations. <i>Forum Qualitative Social Research, 14</i>(2), Art. 5.",
  helfferich: "Helfferich, C. (2011). <i>Die Qualität qualitativer Daten</i> (4th ed.). VS Verlag. (German; source of the SPSS principle)",
  brinkmann: "Brinkmann, S. & Kvale, S. (2015). <i>InterViews: Learning the craft of qualitative research interviewing</i> (3rd ed.). Sage.",
  schuetze: "Schütze, F. (1983). Biographieforschung und narratives Interview. <i>Neue Praxis, 13</i>(3), 283–293. (German original of the narrative interview)",
  flick: "Flick, U. (2018). <i>An introduction to qualitative research</i> (6th ed.). Sage. (episodic interview, thematic coding)",
  merton: "Merton, R. K. & Kendall, P. L. (1946). The focused interview. <i>American Journal of Sociology, 51</i>(6), 541–557.",
  strauss: "Corbin, J. & Strauss, A. (2015). <i>Basics of qualitative research</i> (4th ed.). Sage.",
  charmaz: "Charmaz, K. (2014). <i>Constructing grounded theory</i> (2nd ed.). Sage.",
  braun: "Braun, V. & Clarke, V. (2006). Using thematic analysis in psychology. <i>Qualitative Research in Psychology, 3</i>(2), 77–101. " + doi("10.1191/1478088706qp063oa"),
  bohnsack: "Bohnsack, R., Pfaff, N. & Weller, W. (Eds.) (2010). <i>Qualitative analysis and documentary method in international educational research</i>. Barbara Budrich.",
  krueger: "Krueger, R. A. & Casey, M. A. (2015). <i>Focus groups: A practical guide for applied research</i> (5th ed.). Sage.",
  steinke: "Steinke, I. (2004). Quality criteria in qualitative research. In U. Flick, E. von Kardorff & I. Steinke (Eds.), <i>A companion to qualitative research</i> (pp. 184–190). Sage.",
  cohen: "Cohen, J. (1960). A coefficient of agreement for nominal scales. <i>Educational and Psychological Measurement, 20</i>(1), 37–46. " + doi("10.1177/001316446002000104"),
  brennan: "Brennan, R. L. & Prediger, D. J. (1981). Coefficient kappa: Some uses, misuses, and alternatives. <i>Educational and Psychological Measurement, 41</i>(3), 687–699. " + doi("10.1177/001316448104100307"),
  krippendorff: "Krippendorff, K. (2019). <i>Content analysis: An introduction to its methodology</i> (4th ed.). Sage. " + doi("10.4135/9781071878781"),
  landis: "Landis, J. R. & Koch, G. G. (1977). The measurement of observer agreement for categorical data. <i>Biometrics, 33</i>(1), 159–174. " + doi("10.2307/2529310"),
  dresing: "Dresing, T. & Pehl, T. (2015). <i>Manual (on) transcription: Transcription conventions, software guides and practical hints for qualitative researchers</i> (3rd English ed.). Marburg.",
  krippendorff2004book: "Krippendorff, K. (2004a). <i>Content analysis: An introduction to its methodology</i> (2nd ed.). Sage. (p. 241: α ≥ .800 for reliable, α ≥ .667 for tentative conclusions)",
  krippendorff2004: "Krippendorff, K. (2004b). Reliability in content analysis: Some common misconceptions and recommendations. <i>Human Communication Research, 30</i>(3), 411–433. " + doi("10.1111/j.1468-2958.2004.tb00738.x") + " · author manuscript, open access: " + lnk("https://core.ac.uk/download/76383381.pdf"),
  hayes: "Hayes, A. F. & Krippendorff, K. (2007). Answering the call for a standard reliability measure for coding data. <i>Communication Methods and Measures, 1</i>(1), 77–89. " + doi("10.1080/19312450709336664") + " (Krippendorff's alpha as computed by jellyqda)",
  feinstein: "Feinstein, A. R. & Cicchetti, D. V. (1990). High agreement but low kappa: I. The problems of two paradoxes. <i>Journal of Clinical Epidemiology, 43</i>(6), 543–549. " + doi("10.1016/0895-4356(90)90158-L"),
  raediker: "Rädiker, S. & Kuckartz, U. (2019). <i>Analyse qualitativer Daten mit MAXQDA. Text, Audio und Video</i> [Analysing qualitative data with MAXQDA: Text, audio and video]. Springer VS. " + doi("10.1007/978-3-658-22095-2") + " (German)",
  becker: "Becker, J., Moser, F., Fleßner, M. & Hannover, B. (2019). Die Beobachter_innenübereinstimmung als Kompass bei der induktiven Kategorienbildung? [Inter-observer agreement as a compass for inductive category building?]. <i>Forum Qualitative Social Research, 20</i>(3), Art. 28. " + doi("10.17169/fqs-20.3.3383") + " (German) · open access: " + lnk("https://www.ssoar.info/ssoar/handle/document/65015", "SSOAR"),
  birkholz: "Birkholz, S., Bochmann, A. & Schank, J. (2020). Ethnografie und Teilnehmende Beobachtung [Ethnography and participant observation]. In C. Wagemann, A. Goerres & M. B. Siewert (Eds.), <i>Handbuch Methoden der Politikwissenschaft</i> (pp. 325–350). Springer VS. " + doi("10.1007/978-3-658-16936-7_21") + " (German)",
  hutter: "Hutter, S. (2020). Quantitative Inhaltsanalyse [Quantitative content analysis]. In C. Wagemann, A. Goerres & M. B. Siewert (Eds.), <i>Handbuch Methoden der Politikwissenschaft</i> (pp. 837–859). Springer VS. " + doi("10.1007/978-3-658-16936-7_39") + " (German)",
  kempny: "Kempny, C., Annac, K., Yilmaz-Aslan, Y. & Brzoska, P. (2026). <i>KI in der qualitativen Forschung</i> [AI in qualitative research]. Springer. " + doi("10.1007/978-3-662-73089-8") + " (German)",
  eickenberg: "Eickenberg, V. (2026). <i>Qualitative Interviews. Von der Themenfindung bis zur Hypothesenableitung</i> [Qualitative interviews: From choosing a topic to deriving hypotheses]. Springer Gabler. " + doi("10.1007/978-3-658-52033-5") + " (German)",
  rosenthal: "Rosenthal, G. (2018). <i>Interpretive social research. An introduction</i>. Göttingen University Press (open access).",
  oevermann: "Oevermann, U., Allert, T., Konau, E. & Krambeck, J. (1979). Die Methodologie einer „objektiven Hermeneutik“ und ihre allgemeine forschungslogische Bedeutung in den Sozialwissenschaften. In H.-G. Soeffner (Ed.), <i>Interpretative Verfahren in den Sozial- und Textwissenschaften</i> (pp. 352–434). Metzler. (German original of objective hermeneutics)",
  wernet: "Wernet, A. (2014). Hermeneutics and objective hermeneutics. In U. Flick (Ed.), <i>The SAGE handbook of qualitative data analysis</i> (pp. 234–246). Sage."
};
const IVLIT = { pzi: ["witzel"], exp_theo: ["bogner", "meuser"], exp_sys: ["bogner", "glaeser"], exp_expl: ["bogner"], narrativ: ["schuetze", "rosenthal"], episodisch: ["flick"], fokussiert: ["merton"], leitfaden: ["helfferich", "brinkmann"], gruppe: ["bohnsack", "krueger"] };
