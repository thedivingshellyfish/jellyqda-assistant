/* jellyqda Assistant :: js/08a-reliability.js
   "Reliability as a path" (roadmap A3): six steps inside the basics module
   "Intercoder agreement", each with a small game:
     1 fit      scenario cards: measure, code by consensus, or both?
     2 rules    fix a minimum first, then switch unit (segments | documents)
                and level (each code | code families) on a mini data set
     3 code     "agreement while coding": B copies A, the values rise to 1
     4 measure  how rare is the code? the kappa paradox with 100 segments,
                plus the 12-segment calculator vis("kappa")
     5 read     scales as colour bands, and "uniform is not correct"
     6 act      consensus round on the deviations of step 3, loop back to
                step 3, and a text block for the methods section
   Texts and sources: VISTX.rel (content/<lang>/13-reliability.js).
   Named 08a so that it loads before 09-router.js, where the app starts.
   Shared by both languages; build.py wraps all files in one function scope. */

/* ---------- State (VS: not saved; only the current step is saved in S.relStep) ---------- */
Object.assign(VS, {
  rel: {
    fit: {},                                   // 1: answer per scenario
    min: null, unit: "seg", lvl: "code",       // 2: minimum (locked once chosen), unit, level
    agree: 0,                                  // 3: how many deviations B has copied from A
    prev: 20,                                  // 4: how common the code is (% of segments)
    same: null,                                // 5: answer of the mini quiz
    dec: {}, round: 1, devs: [3, 5, 8, 10]     // 6: decision per deviation, probe round, deviating segments of step 3
  }
});

/* ---------- Data ---------- */
// 2: three documents with four segments each; h and k are two subcodes of one code family
const REL_MINI = {
  a: ["h", "h", "", "k", "", "k", "h", "", "h", "", "k", ""],
  b: ["h", "", "", "k", "", "h", "h", "", "h", "", "k", "h"]
};
// 3 and 6: person A, twelve segments; B = A with the segments in VS.rel.devs flipped
const REL_A = [1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0];

// the agreement table of step 2 for one unit and level: [[category, stats], ...]
function relMiniStats(unit, lvl) {
  const cats = lvl === "code" ? ["h", "k"] : ["T"];
  const pick = (row, c) => row.map((s) => (c === "T" ? s !== "" : s.includes(c)) ? 1 : 0);
  const byDoc = (v) => [0, 1, 2].map((d) => v.slice(d * 4, d * 4 + 4).some(Boolean) ? 1 : 0);
  return cats.map((c) => {
    let a = pick(REL_MINI.a, c), b = pick(REL_MINI.b, c);
    if (unit === "doc") { a = byDoc(a); b = byDoc(b); }
    return [c, kappaStats(a, b)];
  });
}
// the decisive value: the smallest alpha (Krippendorff 2004, recommendation iv); null if none can be computed
function relDecisive(rows) {
  const v = rows.map((r) => r[1].a).filter((x) => x != null);
  return v.length ? Math.min(...v) : null;
}
// 3: B as it is after `agree` copied deviations
function relB() {
  const B = REL_A.map((v, i) => VS.rel.devs.includes(i) ? 1 - v : v);
  VS.rel.devs.slice(0, VS.rel.agree).forEach((i) => { B[i] = REL_A[i]; });
  return B;
}
// 4: 100 segments, the code in `prev` % of them for both persons, 4 + 4 deviations
function relRare(prev) {
  const n1 = prev, A = [], B = [];
  for (let i = 0; i < 100; i++) A.push(i < n1 ? 1 : 0);
  for (let i = 0; i < 100; i++) B.push(i < n1 - 4 || (i >= n1 && i < n1 + 4) ? 1 : 0);
  return { A, B, both: n1 - 4, onlyA: 4, onlyB: 4, none: 100 - n1 - 4 };
}

/* ---------- Small pieces ---------- */
const relF = (v) => v == null ? "–" : (Math.round(v * 100) / 100).toFixed(2).replace(".", VISTX.kappa.dec);
const relF3 = (v) => v == null ? "–" : (Math.round(v * 1000) / 1000).toFixed(3).replace(".", VISTX.kappa.dec);
const relPct = (p) => Math.round(p * 100) + " %";
const relSrc = (s) => '<p class="relsrc"><b>' + VISTX.rel.srcL + "</b> " + s + "</p>";
function relMetrics(m) {
  const X = VISTX.kappa, bar = (v) => '<span class="mbar"><i style="width:' + Math.max(0, v == null ? 0 : v) * 100 + "%;background:" + (v == null ? "var(--line)" : v >= .8 ? "var(--good)" : v >= .6 ? "var(--warn)" : "var(--bad)") + '"></i></span>';
  return '<div class="metrics">' + [["p", m.p], ["k", m.k], ["bp", m.bp], ["a", m.a]].map(([key, v]) =>
    '<div class="met"><span>' + X.m[key] + "</span><b>" + (key === "p" ? relPct(v) : relF(v)) + "</b>" + bar(v) + "</div>").join("") + "</div>";
}
// a read-only row of segments (✓ = coded), deviations outlined in red
function relRows(rows, cmp) {
  const n = rows[0][1].length;
  return '<div class="icgrid ro" style="--n:' + n + '"><span></span>' + rows[0][1].map((_, i) => '<span class="ich">' + (i + 1) + "</span>").join("") +
    rows.map(([lbl, row]) => '<span class="icr">' + lbl + "</span>" + row.map((v, i) => '<span class="icc' + (v ? " on" : "") + (cmp && rows[0][1][i] !== rows[1][1][i] ? " diff" : "") + '">' + (v ? "✓" : "") + "</span>").join("")).join("") + "</div>";
}

/* ---------- The six steps ---------- */
const REL_STEP = [
  // 1 fit: measure, consensus or both?
  () => {
    const X = VISTX.rel.s1;
    return X.cards.map((c, ci) => {
      const ans = VS.rel.fit[ci], ok = c.a === "any" || ans === c.a;
      return '<div class="relcard"><p><b>' + c.q + "</b></p>" +
        '<div class="seg">' + X.opts.map((o) => '<button data-act="vis-relfit" data-k="' + ci + ":" + o[0] + '" class="' + (ans === o[0] ? "on" : "") + '">' + o[1] + "</button>").join("") + "</div>" +
        (ans ? '<div class="verdict"><b class="' + (ok ? "ok" : "no") + '">' + (c.a === "any" ? X.open : ok ? X.right : X.wrong(X.opts.find((o) => o[0] === c.a)[1])) + "</b> " + c.ex + relSrc(c.src) + "</div>" : "") + "</div>";
    }).join("");
  },

  // 2 rules first: minimum, then unit and level
  () => {
    const X = VISTX.rel.s2, R = VS.rel;
    let h = '<p class="small">' + X.data + '</p><div class="mt"><b>' + X.minQ + '</b><div class="seg mt">' + X.mins.map((m) => '<button data-act="vis-relmin" data-k="' + m[0] + '" class="' + (R.min === m[0] ? "on" : "") + '"' + (R.min != null ? " disabled" : "") + ">" + m[1] + "</button>").join("") + "</div>" +
      (R.min != null ? '<div class="cap">🔒 ' + X.locked + "</div>" : '<div class="cap">' + X.minWhy + "</div>") + "</div>";
    if (R.min == null) return h;
    h += '<div class="relopts"><div class="seg">' + X.units.map((u) => '<button data-act="vis-relunit" data-k="' + u[0] + '" class="' + (R.unit === u[0] ? "on" : "") + '">' + u[1] + "</button>").join("") + "</div>" +
      '<div class="seg">' + X.lvls.map((u) => '<button data-act="vis-rellvl" data-k="' + u[0] + '" class="' + (R.lvl === u[0] ? "on" : "") + '">' + u[1] + "</button>").join("") + "</div></div>";
    const rows = relMiniStats(R.unit, R.lvl), dv = relDecisive(rows), pass = dv != null && dv >= R.min;
    h += '<div class="tblwrap mt"><table class="tbl"><tr>' + X.head.map((t) => "<th>" + t + "</th>").join("") + "</tr>" +
      rows.map(([c, m]) => "<tr><td><b>" + X.cats[c] + "</b></td><td>" + relPct(m.p) + "</td><td>" + relF(m.k) + "</td><td>" + relF3(m.a) + "</td></tr>").join("") + "</table></div>";
    h += box(dv == null ? "warn" : pass ? "tip" : "warn", dv == null ? "❔" : pass ? "✅" : "⚠️", X.decT, dv == null ? X.none : X.dec(relF3(dv), relF3(R.min), pass));
    // all four combinations: what one could pick afterwards
    const combos = [["seg", "code"], ["seg", "fam"], ["doc", "code"], ["doc", "fam"]].map(([u, l]) => [u, l, relDecisive(relMiniStats(u, l))]);
    h += '<details class="relmore"><summary>' + X.afterT + "</summary><p>" + X.after + '</p><ul class="small">' + combos.map(([u, l, v]) =>
      "<li>" + X.units.find((x) => x[0] === u)[1] + " · " + X.lvls.find((x) => x[0] === l)[1] + ": <b>" + (v == null ? X.notComp : "α = " + relF3(v)) + "</b>" + (v != null && v >= R.min ? " ✅" : "") + "</li>").join("") + "</ul></details>";
    return h + box("jq", "🪼", VISTX.rel.s3.jqT, X.jq) + relSrc(X.src);
  },

  // 3 code independently: what happens when B looks at A's codings
  () => {
    const X = VISTX.rel.s3, B = relB(), m = kappaStats(REL_A, B), n = VS.rel.devs.length, all = VS.rel.agree >= n;
    let h = (VS.rel.round > 1 ? '<p class="small"><span class="tag n">' + X.round(VS.rel.round) + "</span></p>" : "") +
      relRows([[VISTX.kappa.rows[0], REL_A], [VISTX.kappa.rows[1], B]], true) + relMetrics(m);
    h += '<div class="btnrow"><button class="btn small" data-act="vis-relagree" data-k="1"' + (all ? " disabled" : "") + ">🤫 " + X.peek + "</button>" +
      (VS.rel.agree ? '<button class="btn small" data-act="vis-relagree" data-k="0">↺ ' + X.reset + "</button>" : "") + "</div>";
    h += VS.rel.agree === 0 ? '<div class="cap">' + X.start + "</div>" : all ? box("warn", "🚩", X.bannerT, X.banner) : '<div class="cap">' + X.rising + "</div>";
    return h + box("jq", "🪼", X.jqT, X.jq + "<br>" + tourLink("intercoder")) + relSrc(X.src);
  },

  // 4 measure: the kappa paradox, then the calculator
  () => {
    const X = VISTX.rel.s4, r = relRare(VS.rel.prev), m = kappaStats(r.A, r.B), N = 100;
    const a1 = (r.both + r.onlyA) / N, b1 = (r.both + r.onlyB) / N, pe = a1 * b1 + (1 - a1) * (1 - b1);
    let h = '<p class="mt"><b>' + X.q + '</b></p><div class="seg">' + [50, 30, 20, 10, 5].map((p) => '<button data-act="vis-relprev" data-k="' + p + '" class="' + (VS.rel.prev === p ? "on" : "") + '">' + p + " %</button>").join("") + "</div>";
    h += '<div class="cap">' + X.how + "</div>" + relMetrics(m);
    h += '<div class="cap">' + (VS.rel.prev <= 10 ? X.low : X.high) + "</div>";
    const c = (v) => "<td>" + v + "</td>";
    h += '<details class="relmore"><summary>' + X.wayT + '</summary><div class="tblwrap"><table class="tbl four"><tr><th></th><th>' + X.bYes + "</th><th>" + X.bNo + "</th></tr>" +
      "<tr><th>" + X.aYes + "</th>" + c(r.both) + c(r.onlyA) + "</tr><tr><th>" + X.aNo + "</th>" + c(r.onlyB) + c(r.none) + "</tr></table></div>" +
      '<ol class="small">' + X.way(r, relF3(m.p), relF3(a1), relF3(b1), relF3(pe), relF3(m.k)).map((s) => "<li>" + s + "</li>").join("") + "</ol>" +
      '<p class="small">' + X.maxqda + "</p></details>";
    h += relSrc(X.src) + '<h4 class="vh">' + X.tryT + "</h4>" + vis("kappa");
    return h;
  },

  // 5 read: scales are conventions; uniform is not correct
  () => {
    const X = VISTX.rel.s5, r = relRare(VS.rel.prev), m = kappaStats(r.A, r.B);
    const band = (cuts, labels, v, cls) => '<div class="relband ' + cls + '">' + labels.map((l, i) => '<span style="flex:' + (cuts[i + 1] - cuts[i]) + '">' + l + "</span>").join("") +
      (v == null ? "" : '<i style="left:' + Math.max(0, Math.min(1, v)) * 100 + '%"></i>') + "</div>";
    let h = '<p class="small">' + X.from(VS.rel.prev, relF(m.k), relF(m.a)) + "</p>";
    h += '<h4 class="vh">' + X.lkT + "</h4>" + band([0, .2, .4, .6, .8, 1], VISTX.kappa.rate.slice(1), m.k, "lk") +
      '<h4 class="vh">' + X.kaT + "</h4>" + band([0, .667, .8, 1], X.ka, m.a, "ka");
    h += '<div class="cap">' + X.conv + "</div>";
    // mini quiz: A and B agree completely, but both miss the model answer
    const M = [1, 0, 1, 1, 0, 0, 1, 0], AB = [1, 0, 0, 1, 1, 0, 0, 0];
    h += '<div class="relcard mt"><p><b>' + X.qT + "</b></p>" + relRows([[X.model, M], [VISTX.kappa.rows[0], AB], [VISTX.kappa.rows[1], AB]], false) +
      '<p class="small">' + X.qtxt(relF(kappaStats(AB, AB).k), relPct(kappaStats(M, AB).p)) + '</p><div class="seg">' +
      X.qo.map((o, i) => '<button data-act="vis-relsame" data-k="' + i + '" class="' + (VS.rel.same === i ? "on" : "") + '">' + o + "</button>").join("") + "</div>" +
      (VS.rel.same != null ? '<div class="verdict"><b class="' + (VS.rel.same === 1 ? "ok" : "no") + '">' + (VS.rel.same === 1 ? VISTX.rel.s1.right : X.no) + "</b> " + X.ex + "</div>" : "") + "</div>";
    return h + relSrc(X.src);
  },

  // 6 act: consensus round, loop, text block
  () => {
    const X = VISTX.rel.s6, R = VS.rel, B = REL_A.map((v, i) => R.devs.includes(i) ? 1 - v : v), m = kappaStats(REL_A, B);
    let h = '<p class="small">' + X.intro(R.devs.length, relF(m.k)) + "</p>";
    if (!R.devs.length) h += box("tip", "🎉", X.noneT, X.none);
    h += R.devs.map((i) => {
      const d = R.dec[i];
      return '<div class="reldev"><span><b>' + X.seg(i + 1) + "</b> " + X.who(REL_A[i]) + '</span><div class="seg">' + X.acts.map((a) =>
        '<button data-act="vis-reldec" data-k="' + i + ":" + a[0] + '" class="' + (d === a[0] ? "on" : "") + '">' + a[1] + "</button>").join("") + "</div>" +
        (d ? '<div class="cap">' + X.why[d] + "</div>" : "") + "</div>";
    }).join("");
    const done = R.devs.length && R.devs.every((i) => R.dec[i]);
    if (done) {
      const sharp = R.devs.filter((i) => R.dec[i] === "sharp").length;
      h += box("tip", "📌", X.afterT, X.after(relF(m.k), R.devs.length - sharp));
      h += '<div class="btnrow"><button class="btn small primary" data-act="vis-relnext">↻ ' + X.loop + "</button></div>";
    }
    // the text block for the methods section
    const S2 = VISTX.rel.s2, unit = S2.units.find((u) => u[0] === R.unit)[1], lvl = S2.lvls.find((u) => u[0] === R.lvl)[1];
    h += '<h4 class="vh">' + X.textT + '</h4><p class="small muted">' + X.textHow + "</p>" +
      codeBox(X.text({ unit: R.unit, lvl: R.lvl, unitT: unit, lvlT: lvl, min: R.min == null ? null : relF3(R.min), k: relF(m.k), a: relF(m.a), p: relPct(m.p), round: R.round }), X.textL, true) +
      '<div class="btnrow noprint"><button class="btn small" data-act="print">' + ICON.pdf + " " + X.print + "</button></div>";
    return h + relSrc(X.src);
  }
];

/* ---------- The path ---------- */
Object.assign(VIS, {
  rel: () => {
    const X = VISTX.rel, st = Math.max(0, Math.min(5, S.relStep || 0)), s = X.steps[st];
    let h = '<div class="stepper relsteps">' + X.steps.map((x, i) => '<button data-act="vis-relstep" data-k="' + i + '" class="' + (i === st ? "on" : i < st ? "done" : "") + '"><i></i><span>' + "①②③④⑤⑥"[i] + " " + x.t + "</span></button>").join("") + "</div>";
    h += '<div class="relhead"><h3>' + "①②③④⑤⑥"[st] + " " + s.t + '</h3><p class="small"><b>' + X.goalL + "</b> " + s.goal + "</p></div>";
    h += REL_STEP[st]();
    h += '<div class="btnrow noprint">' + (st > 0 ? '<button class="btn small" data-act="vis-relstep" data-k="' + (st - 1) + '">' + ICON.left + " " + X.steps[st - 1].t + "</button>" : "") +
      (st < 5 ? '<button class="btn small primary" data-act="vis-relstep" data-k="' + (st + 1) + '">' + X.steps[st + 1].t + " " + ICON.right + "</button>" : "") + "</div>";
    return h;
  }
});

/* ---------- Clicks ---------- */
Object.assign(VIS_ACT, {
  relstep: (k) => { S.relStep = +k; save(); setTimeout(() => { const e = document.getElementById("vis-rel"); if (e && e.getBoundingClientRect().top < 0) e.scrollIntoView({ block: "start" }); }); return "rel"; },
  relfit: (k) => { const [i, a] = k.split(":"); VS.rel.fit[i] = a; return "rel"; },
  relmin: (k) => { if (VS.rel.min == null) VS.rel.min = +k; return "rel"; },
  relunit: (k) => { VS.rel.unit = k; return "rel"; },
  rellvl: (k) => { VS.rel.lvl = k; return "rel"; },
  relagree: (k) => { VS.rel.agree = k === "0" ? 0 : Math.min(VS.rel.devs.length, VS.rel.agree + 1); return "rel"; },
  relprev: (k) => { VS.rel.prev = +k; return "rel"; },
  relsame: (k) => { VS.rel.same = +k; return "rel"; },
  reldec: (k) => { const [i, a] = k.split(":"); VS.rel.dec[i] = a; return "rel"; },
  // next probe: only deviations whose rule was sharpened disappear (a consensus fixes the case, not the rule)
  relnext: () => {
    const R = VS.rel;
    R.devs = R.devs.filter((i) => R.dec[i] !== "sharp"); R.dec = {}; R.agree = 0; R.round += 1;
    S.relStep = 2; save(); return "rel";
  }
});
