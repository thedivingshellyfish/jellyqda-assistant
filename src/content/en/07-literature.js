/* jellyqda Assistant :: content/en/07-literature.js
   Literature: key -> reference (HTML). IVLIT: literature per interview type. */

const LIT = {
  mayring: "Mayring, P. (2014). <i>Qualitative content analysis: Theoretical foundation, basic procedures and software solution</i>. Klagenfurt (open access, SSOAR).",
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
  braun: "Braun, V. & Clarke, V. (2006). Using thematic analysis in psychology. <i>Qualitative Research in Psychology, 3</i>(2), 77–101.",
  bohnsack: "Bohnsack, R., Pfaff, N. & Weller, W. (Eds.) (2010). <i>Qualitative analysis and documentary method in international educational research</i>. Barbara Budrich.",
  krueger: "Krueger, R. A. & Casey, M. A. (2015). <i>Focus groups: A practical guide for applied research</i> (5th ed.). Sage.",
  steinke: "Steinke, I. (2004). Quality criteria in qualitative research. In U. Flick, E. von Kardorff & I. Steinke (Eds.), <i>A companion to qualitative research</i> (pp. 184–190). Sage.",
  cohen: "Cohen, J. (1960). A coefficient of agreement for nominal scales. <i>Educational and Psychological Measurement, 20</i>(1), 37–46.",
  brennan: "Brennan, R. L. & Prediger, D. J. (1981). Coefficient kappa: Some uses, misuses, and alternatives. <i>Educational and Psychological Measurement, 41</i>(3), 687–699.",
  krippendorff: "Krippendorff, K. (2019). <i>Content analysis: An introduction to its methodology</i> (4th ed.). Sage.",
  landis: "Landis, J. R. & Koch, G. G. (1977). The measurement of observer agreement for categorical data. <i>Biometrics, 33</i>(1), 159–174.",
  dresing: "Dresing, T. & Pehl, T. (2015). <i>Manual (on) transcription: Transcription conventions, software guides and practical hints for qualitative researchers</i> (3rd English ed.). Marburg."
};
const IVLIT = { pzi: ["witzel"], exp_theo: ["bogner", "meuser"], exp_sys: ["bogner", "glaeser"], exp_expl: ["bogner"], narrativ: ["schuetze"], episodisch: ["flick"], fokussiert: ["merton"], leitfaden: ["helfferich", "brinkmann"], gruppe: ["bohnsack", "krueger"] };
