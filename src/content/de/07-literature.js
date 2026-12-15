/* jellyqda Assistant :: content/de/07-literature.js
   Literatur: Schlüssel → Angabe (HTML). IVLIT: Literatur je Interviewform. */

/* Links: lnk(url) zeigt die Adresse als Link, lnk(url, text) mit eigenem Text.
   Ein Link lädt nichts nach; erst ein Klick öffnet die Seite (neuer Tab, ohne Referrer). */
const lnk = (u, t) => '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + (t || u) + "</a>";
const doi = (d) => lnk("https://doi.org/" + d);

const LIT = {
  mayring: "Mayring, P. (2022). <i>Qualitative Inhaltsanalyse. Grundlagen und Techniken</i> (13. Aufl.). Beltz.",
  mayring2014: "Mayring, P. (2014). <i>Qualitative content analysis: Theoretical foundation, basic procedures and software solution</i>. Klagenfurt (Open Access, SSOAR; englische Kurzfassung, von jellyqda zitiert). " + lnk("https://nbn-resolving.org/urn:nbn:de:0168-ssoar-395173", "urn:nbn:de:0168-ssoar-395173"),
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
  braun: "Braun, V. & Clarke, V. (2006). Using thematic analysis in psychology. <i>Qualitative Research in Psychology, 3</i>(2), 77–101. " + doi("10.1191/1478088706qp063oa"),
  bohnsack: "Bohnsack, R. (2014). <i>Rekonstruktive Sozialforschung. Einführung in qualitative Methoden</i> (9. Aufl.). Budrich.",
  steinke: "Steinke, I. (1999). <i>Kriterien qualitativer Forschung</i>. Juventa.",
  cohen: "Cohen, J. (1960). A coefficient of agreement for nominal scales. <i>Educational and Psychological Measurement, 20</i>(1), 37–46. " + doi("10.1177/001316446002000104"),
  brennan: "Brennan, R. L. & Prediger, D. J. (1981). Coefficient kappa: Some uses, misuses, and alternatives. <i>Educational and Psychological Measurement, 41</i>(3), 687–699. " + doi("10.1177/001316448104100307"),
  krippendorff: "Krippendorff, K. (2019). <i>Content analysis: An introduction to its methodology</i> (4. Aufl.). Sage. " + doi("10.4135/9781071878781"),
  landis: "Landis, J. R. & Koch, G. G. (1977). The measurement of observer agreement for categorical data. <i>Biometrics, 33</i>(1), 159–174. " + doi("10.2307/2529310"),
  dresing: "Dresing, T. & Pehl, T. (2018). <i>Praxisbuch Interview, Transkription & Analyse</i> (8. Aufl.). Eigenverlag, Marburg.",
  kruse: "Kruse, J. (2015). <i>Qualitative Interviewforschung. Ein integrativer Ansatz</i> (2. Aufl.). Beltz Juventa.",
  krippendorff2004book: "Krippendorff, K. (2004a). <i>Content analysis: An introduction to its methodology</i> (2. Aufl.). Sage. (S. 241: α ≥ .800 für verlässliche, α ≥ .667 für vorläufige Schlüsse)",
  krippendorff2004: "Krippendorff, K. (2004b). Reliability in content analysis: Some common misconceptions and recommendations. <i>Human Communication Research, 30</i>(3), 411–433. " + doi("10.1111/j.1468-2958.2004.tb00738.x") + " · Manuskriptfassung frei zugänglich: " + lnk("https://core.ac.uk/download/76383381.pdf"),
  hayes: "Hayes, A. F. & Krippendorff, K. (2007). Answering the call for a standard reliability measure for coding data. <i>Communication Methods and Measures, 1</i>(1), 77–89. " + doi("10.1080/19312450709336664") + " (Krippendorffs Alpha, wie jellyqda es berechnet)",
  feinstein: "Feinstein, A. R. & Cicchetti, D. V. (1990). High agreement but low kappa: I. The problems of two paradoxes. <i>Journal of Clinical Epidemiology, 43</i>(6), 543–549. " + doi("10.1016/0895-4356(90)90158-L"),
  raediker: "Rädiker, S. & Kuckartz, U. (2019). <i>Analyse qualitativer Daten mit MAXQDA. Text, Audio und Video</i>. Springer VS. " + doi("10.1007/978-3-658-22095-2"),
  becker: "Becker, J., Moser, F., Fleßner, M. & Hannover, B. (2019). Die Beobachter_innenübereinstimmung als Kompass bei der induktiven Kategorienbildung? Erfahrungen einer Forschungsgruppe mit der Auswertung von Interviewtranskripten. <i>Forum Qualitative Sozialforschung, 20</i>(3), Art. 28. " + doi("10.17169/fqs-20.3.3383") + " · frei zugänglich: " + lnk("https://www.ssoar.info/ssoar/handle/document/65015", "SSOAR"),
  birkholz: "Birkholz, S., Bochmann, A. & Schank, J. (2020). Ethnografie und Teilnehmende Beobachtung. In C. Wagemann, A. Goerres & M. B. Siewert (Hrsg.), <i>Handbuch Methoden der Politikwissenschaft</i> (S. 325–350). Springer VS. " + doi("10.1007/978-3-658-16936-7_21"),
  hutter: "Hutter, S. (2020). Quantitative Inhaltsanalyse. In C. Wagemann, A. Goerres & M. B. Siewert (Hrsg.), <i>Handbuch Methoden der Politikwissenschaft</i> (S. 837–859). Springer VS. " + doi("10.1007/978-3-658-16936-7_39"),
  kempny: "Kempny, C., Annac, K., Yilmaz-Aslan, Y. & Brzoska, P. (2026). <i>KI in der qualitativen Forschung. Von der Studienplanung bis zur Datenauswertung</i>. Springer. " + doi("10.1007/978-3-662-73089-8"),
  eickenberg: "Eickenberg, V. (2026). <i>Qualitative Interviews. Von der Themenfindung bis zur Hypothesenableitung</i>. Springer Gabler. " + doi("10.1007/978-3-658-52033-5"),
  rosenthal: "Rosenthal, G. (2015). <i>Interpretative Sozialforschung. Eine Einführung</i> (5. Aufl.). Beltz Juventa.",
  oevermann: "Oevermann, U., Allert, T., Konau, E. & Krambeck, J. (1979). Die Methodologie einer „objektiven Hermeneutik“ und ihre allgemeine forschungslogische Bedeutung in den Sozialwissenschaften. In H.-G. Soeffner (Hrsg.), <i>Interpretative Verfahren in den Sozial- und Textwissenschaften</i> (S. 352–434). Metzler.",
  wernet: "Wernet, A. (2009). <i>Einführung in die Interpretationstechnik der Objektiven Hermeneutik</i> (3. Aufl.). VS Verlag."
};
const IVLIT = { pzi: ["witzel"], exp_theo: ["bogner", "meuser"], exp_sys: ["bogner", "glaeser"], exp_expl: ["bogner"], narrativ: ["schuetze", "rosenthal"], episodisch: ["flick"], fokussiert: ["merton"], leitfaden: ["helfferich", "kruse"], gruppe: ["bohnsack"] };
