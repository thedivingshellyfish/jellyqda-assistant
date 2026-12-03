/* jellyqda Assistant :: js/08b-transparency.js
   "Transparency in your own work" (roadmap A4), a section of the basics module
   "Transcription, data protection & ethics":
     - how to disclose AI help (rules from the jellyqda ethics page)
     - a small game: cite, disclose, or better not?
     - how to cite software (APA), with jellyqda as the example
     - the two questions of the ethics page as a reflection exercise
   Texts and sources: VISTX.transp (content/<lang>/14-transparency.js).
   Named 08b so that it loads before 09-router.js, where the app starts.
   Shared by both languages; build.py wraps all files in one function scope. */

Object.assign(VS, { tp: {} });                      // answer per scenario (not saved)

const extLink = (u, t) => '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + t + "</a>";

// the whole section, inserted into the module text with ${transpSection()}
function transpSection() {
  const X = VISTX.transp;
  let h = '<h3 class="mt">' + X.title + '</h3><div class="md"><p>' + X.intro + "</p><ol>" + X.rules.map((r) => "<li>" + r + "</li>").join("") + "</ol></div>";
  h += relSrc(X.rulesSrc);
  h += '<h4 class="vh">' + X.gameT + "</h4>" + vis("transp");
  h += '<h4 class="vh">' + X.citeT + '</h4><div class="md"><p>' + X.cite + "</p></div>" + codeBox(X.citeRef, "APA", true) + codeBox(X.citeR) +
    '<p class="small">' + X.citeMore + "</p>" + relSrc(X.citeSrc);
  h += '<h4 class="vh">' + X.reflT + '</h4><p class="small">' + X.reflIntro + "</p>" + X.questions.map((q) =>
    '<div class="relcard"><p><b>' + q.t + "</b></p><p>" + q.ctx + "</p><p><b>" + q.q + '</b></p><p class="small">' + extLink(q.url, X.discuss + " (" + q.nr + ")") + (q.hint ? " · " + q.hint : "") + "</p></div>").join("");
  h += '<p class="small mt">' + X.reflNote + "</p>" + relSrc(X.reflSrc);
  return h;
}

Object.assign(VIS, {
  // cite, disclose or better not? one card per scenario
  transp: () => {
    const X = VISTX.transp;
    return X.cards.map((c, ci) => {
      const ans = VS.tp[ci], ok = ans === c.a;
      return '<div class="relcard"><p><b>' + c.q + '</b></p><div class="seg">' + X.opts.map((o) =>
        '<button data-act="vis-tp" data-k="' + ci + ":" + o[0] + '" class="' + (ans === o[0] ? "on" : "") + '">' + o[1] + "</button>").join("") + "</div>" +
        (ans ? '<div class="verdict"><b class="' + (ok ? "ok" : "no") + '">' + (ok ? X.right : X.wrong(X.opts.find((o) => o[0] === c.a)[1])) + "</b> " + c.ex + relSrc(c.src) + "</div>" : "") + "</div>";
    }).join("");
  }
});

Object.assign(VIS_ACT, {
  tp: (k) => { const [i, a] = k.split(":"); VS.tp[i] = a; return "transp"; }
});
