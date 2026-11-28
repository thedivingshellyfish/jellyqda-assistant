/* jellyqda Assistant :: content/de/07-literature.js
   Literature: key -> reference (HTML). IVLIT: literature per interview type. */

const LIT = {
  mayring: "Mayring, P. (2022). <i>Qualitative Inhaltsanalyse. Grundlagen und Techniken</i> (13. Aufl.). Beltz.",
  kuckartz: "Kuckartz, U. & Rädiker, S. (2022). <i>Qualitative Inhaltsanalyse. Methoden, Praxis, Computerunterstützung</i> (5. Aufl.). Beltz Juventa.",
  witzel: "Witzel, A. (2000). Das problemzentrierte Interview. <i>Forum Qualitative Sozialforschung, 1</i>(1), Art. 22.",
  bogner: "Bogner, A., Littig, B. & Menz, W. (2014). <i>Interviews mit Experten. Eine praxisorientierte Einführung</i>. Springer VS.",
  meuser: "Meuser, M. & Nagel, U. (1991). ExpertInneninterviews – vielfach erprobt, wenig bedacht. In D. Garz & K. Kraimer (Hrsg.), <i>Qualitativ-empirische Sozialforschung</i> (S. 441–471). Westdeutscher Verlag.",
  glaeser: "Gläser, J. & Laudel, G. (2010). <i>Experteninterviews und qualitative Inhaltsanalyse</i> (4. Aufl.). VS Verlag.",
  helfferich: "Helfferich, C. (2011). <i>Die Qualität qualitativer Daten. Manual für die Durchführung qualitativer Interviews</i> (4. Aufl.). VS Verlag.",
  schuetze: "Schütze, F. (1983). Biographieforschung und narratives Interview. <i>Neue Praxis, 13</i>(3), 283–293.",
  flick: "Flick, U. (2011). <i>Das Episodische Interview</i>. In G. Oelerich & H.-U. Otto (Hrsg.), Empirische Forschung und Soziale Arbeit. VS Verlag.",
  merton: "Merton, R. K. & Kendall, P. L. (1946). The focused interview. <i>American Journal of Sociology, 51</i>(6), 541–557.",
  strauss: "Strauss, A. & Corbin, J. (1996). <i>Grounded Theory: Grundlagen Qualitativer Sozialforschung</i>. Beltz.",
  braun: "Braun, V. & Clarke, V. (2006). Using thematic analysis in psychology. <i>Qualitative Research in Psychology, 3</i>(2), 77–101.",
  bohnsack: "Bohnsack, R. (2014). <i>Rekonstruktive Sozialforschung. Einführung in qualitative Methoden</i> (9. Aufl.). Budrich.",
  steinke: "Steinke, I. (1999). <i>Kriterien qualitativer Forschung</i>. Juventa.",
  cohen: "Cohen, J. (1960). A coefficient of agreement for nominal scales. <i>Educational and Psychological Measurement, 20</i>(1), 37–46.",
  brennan: "Brennan, R. L. & Prediger, D. J. (1981). Coefficient kappa: Some uses, misuses, and alternatives. <i>Educational and Psychological Measurement, 41</i>(3), 687–699.",
  krippendorff: "Krippendorff, K. (2019). <i>Content analysis: An introduction to its methodology</i> (4. Aufl.). Sage.",
  landis: "Landis, J. R. & Koch, G. G. (1977). The measurement of observer agreement for categorical data. <i>Biometrics, 33</i>(1), 159–174.",
  dresing: "Dresing, T. & Pehl, T. (2018). <i>Praxisbuch Interview, Transkription & Analyse</i> (8. Aufl.). Eigenverlag, Marburg.",
  kruse: "Kruse, J. (2015). <i>Qualitative Interviewforschung. Ein integrativer Ansatz</i> (2. Aufl.). Beltz Juventa."
};
const IVLIT = { pzi: ["witzel"], exp_theo: ["bogner", "meuser"], exp_sys: ["bogner", "glaeser"], exp_expl: ["bogner"], narrativ: ["schuetze"], episodisch: ["flick"], fokussiert: ["merton"], leitfaden: ["helfferich", "kruse"], gruppe: ["bohnsack"] };
