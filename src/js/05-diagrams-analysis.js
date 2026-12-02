/* jellyqda Assistant :: js/05-diagrams-analysis.js
   Interactive diagrams of the newer basics modules:
     prozess    the research process: phases to click, linear or circular
     woerter    word frequencies and keyword in context on a tiny example
     abfrage    a query (AND / OR / NOT, by group) on the same example
     grafiken   heatmap, code network and document portraits of the example
     kappa      intercoder calculator: two coders, twelve segments
     guete      quality criteria to click
   plus two helpers for the module texts: usePanel() and tourLink().
   Texts: VISTX.<name> in content/<lang>/08-diagram-texts.js; the shared
   example (two short fictional interviews) is VISTX.toy.
   Shared by both languages; build.py wraps all files in one function scope. */

/* ---------- Helpers for the module texts ---------- */

// "When is it worth it? / What does it give you? / What follows?" -- three short lists
function usePanel(U) {
  const L = UI.use, part = (k, em) => U[k] && U[k].length
    ? '<div class="use-part"><h4>' + em + " " + L[k] + "</h4><ul>" + U[k].map((x) => "<li>" + x + "</li>").join("") + "</ul></div>" : "";
  return '<div class="use">' + part("when", "⏱️") + part("gain", "🎁") + part("next", "➡️") + "</div>";
}

// link to a step of the jellyqda tour by its id (content/<lang>/04-tour.js)
function tourLink(id) {
  const i = TOUR.findIndex((t) => t.id === id);
  return i < 0 ? "" : '<a class="btn small" href="#/tool/' + (i + 1) + '">' + ICON.jelly + " " + UI.toTour + ": " + TOUR[i].t + "</a>";
}

/* ---------- State of the diagrams (not saved) ---------- */
Object.assign(VS, {
  pz: 0, pzMode: "lin",                                   // prozess: phase, linear | circular
  w: { stop: true, word: null },                          // woerter
  q: { st: {}, unit: "seg", role: "" },                   // abfrage: state per code (0-3), unit, role filter
  g: { tab: "heat", cell: null, min: 1 },                 // grafiken
  ic: { a: [1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0], b: [1, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0] },  // kappa
  gu: 0                                                   // guete: selected criterion
});

/* ---------- The shared example: units and codes ---------- */
const TOYC = () => VISTX.toy.codes;                        // [[key, name, colour], ...]
const codeName = (k) => (TOYC().find((c) => c[0] === k) || [k, k])[1];
const codeCol = (k) => (TOYC().find((c) => c[0] === k) || [k, k, "#999"])[2];
// every segment: { d: document index, i: segment number, txt, codes }
function toySegs() {
  const out = [];
  VISTX.toy.docs.forEach((d, di) => d.segs.forEach((s, si) => out.push({ d: di, i: si + 1, txt: s[0], codes: s[1] })));
  return out;
}
// units for "together": one per segment, or one per document (all its codes)
function toyUnits(unit) {
  const segs = toySegs();
  if (unit === "seg") return segs.map((s) => ({ d: s.d, segs: [s], codes: s.codes }));
  return VISTX.toy.docs.map((d, di) => {
    const ss = segs.filter((s) => s.d === di);
    return { d: di, segs: ss, codes: [...new Set([].concat(...ss.map((s) => s.codes)))] };
  });
}
const chip = (k, extra) => '<span class="cchip" style="--cc:' + codeCol(k) + '">' + codeName(k) + (extra || "") + "</span>";
const segLine = (s, on) => '<div class="tseg' + (on ? " on" : "") + '"><span class="tsrc">' + VISTX.toy.docs[s.d].short + " · " + s.i + "</span><span>" + s.txt +
  '<span class="tchips">' + s.codes.map((k) => chip(k)).join("") + "</span></span></div>";

/* ---------- Diagrams ---------- */
Object.assign(VIS, {
  // the research process: click a phase; linear plan or circular (grounded theory)
  prozess: () => {
    const X = VISTX.prozess, P = X.P, sel = VS.pz, circ = VS.pzMode === "circ";
    let h = '<div class="seg">' + X.modes.map((m, i) => '<button data-act="vis-pzmode" data-k="' + ["lin", "circ"][i] + '" class="' + (VS.pzMode === ["lin", "circ"][i] ? "on" : "") + '">' + m + "</button>").join("") + "</div>";
    h += '<ol class="phases' + (circ ? " circ" : "") + '">' + P.map((p, i) => {
      const inLoop = circ && i >= X.loop[0] && i <= X.loop[1];
      return '<li class="' + (i === sel ? "on " : "") + (inLoop ? "loop" : "") + '"><button data-act="vis-pz" data-k="' + i + '"><span class="pn">' + (i + 1) + "</span><span><b>" + p.t + "</b><small>" + p.s + "</small></span></button></li>";
    }).join("") + "</ol>";
    if (circ) h += '<div class="cap loopcap">↻ ' + X.loopTxt + "</div>";
    const p = P[sel];
    return h + '<div class="panel detail" style="margin:10px 0 0"><h3>' + (sel + 1) + ". " + p.t + "</h3><p>" + p.what + "</p>" +
      (p.tip ? box("tip", "💡", X.tipL, p.tip) : "") + (p.jq ? '<span class="tag n">🪼 ' + p.jq + "</span>" : "") + "</div>";
  },

  // word frequencies + keyword in context
  woerter: () => {
    const X = VISTX.woerter, stop = new Set(X.stop), segs = toySegs(), cnt = {};
    segs.forEach((s) => (s.txt.toLowerCase().match(/[\p{L}-]+/gu) || []).forEach((w) => {
      if (w.length < 2 || (VS.w.stop && stop.has(w))) return;
      cnt[w] = (cnt[w] || 0) + 1;
    }));
    const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a] || a.localeCompare(b)).slice(0, 8), max = cnt[top[0]] || 1;
    let h = '<label class="tog"><input type="checkbox" data-act="vis-wstop"' + (VS.w.stop ? " checked" : "") + "> " + X.stopLbl + "</label>";
    h += '<h4 class="vh">' + X.top + '</h4><div class="bars">' + top.map((w) => '<button class="bar' + (VS.w.word === w ? " on" : "") + '" data-act="vis-wword" data-k="' + esc(w) + '"><span class="bw">' + esc(w) +
      '</span><span class="bt"><i style="width:' + (100 * cnt[w] / max) + '%"></i></span><span class="bn">' + cnt[w] + "</span></button>").join("") + "</div>";
    if (!VS.w.word) return h + '<div class="cap">' + (VS.w.stop ? X.capOn : X.capOff) + " " + X.pick + "</div>";
    const re = new RegExp("(^|[^\\p{L}])(" + VS.w.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?=[^\\p{L}]|$)", "iu");
    const lines = segs.filter((s) => re.test(s.txt)).map((s) => {
      const m = s.txt.match(re), at = m.index + m[1].length, w = m[2];
      return '<div class="kw"><span class="kl">' + esc(s.txt.slice(Math.max(0, at - 38), at)) + '</span><b>' + esc(w) + '</b><span class="kr">' + esc(s.txt.slice(at + w.length, at + w.length + 38)) +
        '</span><span class="tsrc">' + VISTX.toy.docs[s.d].short + " · " + s.i + "</span></div>";
    });
    return h + '<h4 class="vh">' + X.kwic + ": „" + esc(VS.w.word) + "“</h4>" + '<div class="kwic">' + lines.join("") + "</div>" + '<div class="cap">' + X.kwicCap + "</div>";
  },

  // query: each code cycles through ignore / AND / OR / NOT; unit and group filter
  abfrage: () => {
    const X = VISTX.abfrage, st = VS.q.st, codes = TOYC().map((c) => c[0]);
    const all = codes.filter((k) => st[k] === 1), any = codes.filter((k) => st[k] === 2), none = codes.filter((k) => st[k] === 3);
    let h = '<div class="qcodes">' + codes.map((k) => '<button class="qc s' + (st[k] || 0) + '" data-act="vis-qcode" data-k="' + k + '" style="--cc:' + codeCol(k) + '"><span>' + codeName(k) +
      "</span><small>" + X.short[st[k] || 0] + "</small></button>").join("") + "</div>";
    h += '<div class="cap" style="margin-top:4px">' + X.how + "</div>";
    h += '<div class="qopts"><div class="seg">' + X.unit.map((u, i) => '<button data-act="vis-qunit" data-k="' + ["seg", "doc"][i] + '" class="' + (VS.q.unit === ["seg", "doc"][i] ? "on" : "") + '">' + u + "</button>").join("") + "</div>" +
      '<div class="seg">' + [""].concat(VISTX.toy.roles).map((r) => '<button data-act="vis-qrole" data-k="' + esc(r) + '" class="' + (VS.q.role === r ? "on" : "") + '">' + (r || X.allRoles) + "</button>").join("") + "</div></div>";
    if (!all.length && !any.length) return h + '<div class="qsay muted">' + X.empty + "</div>";
    const units = toyUnits(VS.q.unit).filter((u) => !VS.q.role || VISTX.toy.docs[u.d].role === VS.q.role);
    const hit = (u) => all.every((k) => u.codes.includes(k)) && (!any.length || any.some((k) => u.codes.includes(k))) && !none.some((k) => u.codes.includes(k));
    const hits = units.filter(hit);
    h += '<div class="qsay">🔎 ' + X.say(all.map(codeName), any.map(codeName), none.map(codeName), VS.q.unit, VS.q.role) + "</div>";
    h += '<div class="qres"><b>' + X.hits(hits.length, units.length, VS.q.unit) + "</b></div>";
    h += '<div class="tsegs">' + units.map((u) => VS.q.unit === "seg" ? segLine(u.segs[0], hit(u))
      : '<div class="tdoc' + (hit(u) ? " on" : "") + '"><b>' + VISTX.toy.docs[u.d].name + '</b><div class="tchips">' + u.codes.map((k) => chip(k)).join("") + "</div></div>").join("") + "</div>";
    return h;
  },

  // graphics: heatmap / network / portraits of the example (segment = "together")
  grafiken: () => {
    const X = VISTX.grafiken, codes = TOYC().map((c) => c[0]), segs = toySegs(), tab = VS.g.tab;
    const n = (a, b) => segs.filter((s) => s.codes.includes(a) && s.codes.includes(b)).length;
    let h = '<div class="seg">' + X.tabs.map((t, i) => '<button data-act="vis-gtab" data-k="' + ["heat", "net", "port"][i] + '" class="' + (tab === ["heat", "net", "port"][i] ? "on" : "") + '">' + t + "</button>").join("") + "</div>";
    if (tab === "heat") {
      const max = Math.max(...codes.map((a) => Math.max(...codes.filter((b) => b !== a).map((b) => n(a, b)))), 1);
      h += '<div class="tblwrap mt"><table class="heat"><tr><th></th>' + codes.map((k) => "<th>" + chip(k) + "</th>").join("") + "</tr>" +
        codes.map((a) => "<tr><th>" + chip(a) + "</th>" + codes.map((b) => {
          const v = n(a, b), dia = a === b, on = VS.g.cell === a + "|" + b || VS.g.cell === b + "|" + a;
          return '<td><button class="hc' + (dia ? " dia" : "") + (on ? " on" : "") + '" data-act="vis-gcell" data-k="' + a + "|" + b + '" style="--h:' + (dia ? 0 : v / max) + '">' + v + "</button></td>";
        }).join("") + "</tr>").join("") + "</table></div>";
      if (VS.g.cell) {
        const [a, b] = VS.g.cell.split("|"), ss = segs.filter((s) => s.codes.includes(a) && s.codes.includes(b));
        h += '<h4 class="vh">' + (a === b ? X.cellOne(codeName(a), ss.length) : X.cellTwo(codeName(a), codeName(b), ss.length)) + "</h4>" + '<div class="tsegs">' + ss.map((s) => segLine(s, true)).join("") + "</div>";
      } else h += '<div class="cap">' + X.heatCap + "</div>";
    } else if (tab === "net") {
      const R = 95, cx = 170, cy = 120, pos = {};
      codes.forEach((k, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / codes.length; pos[k] = [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
      let s = '<svg viewBox="0 0 340 240" role="img" aria-label="' + X.tabs[1] + '">';
      codes.forEach((a, i) => codes.slice(i + 1).forEach((b) => {
        const v = n(a, b);
        if (v >= VS.g.min) s += '<line x1="' + pos[a][0] + '" y1="' + pos[a][1] + '" x2="' + pos[b][0] + '" y2="' + pos[b][1] + '" stroke="var(--line2)" stroke-width="' + (1.5 + v * 2.5) + '" stroke-linecap="round"/>' +
          '<text class="svgs" x="' + ((pos[a][0] + pos[b][0]) / 2) + '" y="' + ((pos[a][1] + pos[b][1]) / 2 - 4) + '" text-anchor="middle">' + v + "</text>";
      }));
      codes.forEach((k) => {
        const tot = segs.filter((x) => x.codes.includes(k)).length, [x, y] = pos[k];
        s += '<circle cx="' + x + '" cy="' + y + '" r="' + (9 + tot * 2.2) + '" fill="' + codeCol(k) + '" stroke="var(--card)" stroke-width="2"/>' +
          '<text class="svgt" x="' + x + '" y="' + (y + (y < cy ? -22 : 30)) + '" text-anchor="middle">' + codeName(k) + "</text>";
      });
      h += s + "</svg>" + '<div class="seg">' + [1, 2].map((m) => '<button data-act="vis-gmin" data-k="' + m + '" class="' + (VS.g.min === m ? "on" : "") + '">' + X.min(m) + "</button>").join("") + "</div>" +
        '<div class="cap">' + X.netCap + "</div>";
    } else {
      h += '<div class="ports">' + VISTX.toy.docs.map((d, di) => '<div class="port"><b>' + d.name + '</b><div class="strip">' +
        segs.filter((s) => s.d === di).map((s) => '<span class="blk" title="' + esc(s.i + ": " + s.txt) + '">' + (s.codes.length ? s.codes.map((k) => '<i style="background:' + codeCol(k) + '"></i>').join("") : '<i class="none"></i>') + "</span>").join("") +
        '</div></div>').join("") + '</div><div class="chips small mt">' + codes.map((k) => chip(k)).join("") + '</div><div class="cap">' + X.portCap + "</div>";
    }
    return h + box("tip", "👀", X.readT, X.read[tab]);
  },

  // intercoder calculator
  kappa: () => {
    const X = VISTX.kappa, A = VS.ic.a, B = VS.ic.b, m = kappaStats(A, B);
    let h = '<div class="seg">' + X.presets.map((p) => '<button data-act="vis-icpre" data-k="' + p[0] + '">' + p[1] + "</button>").join("") + "</div>";
    h += '<div class="icgrid" style="--n:' + A.length + '"><span></span>' + A.map((_, i) => '<span class="ich">' + (i + 1) + "</span>").join("") +
      [["a", A], ["b", B]].map(([r, row], ri) => '<span class="icr">' + X.rows[ri] + "</span>" + row.map((v, i) => '<button class="icc' + (v ? " on" : "") + (A[i] !== B[i] ? " diff" : "") + '" data-act="vis-iccell" data-k="' + r + i + '" aria-label="' + X.rows[ri] + " " + (i + 1) + '">' + (v ? "✓" : "") + "</button>").join("")).join("") + "</div>";
    h += '<div class="cap">' + X.how + "</div>";
    const f = (v) => v == null ? "–" : (Math.round(v * 100) / 100).toFixed(2).replace(".", X.dec);
    const bar = (v) => '<span class="mbar"><i style="width:' + Math.max(0, (v == null ? 0 : v)) * 100 + "%;background:" + (v == null ? "var(--line)" : v >= .8 ? "var(--good)" : v >= .6 ? "var(--warn)" : "var(--bad)") + '"></i></span>';
    h += '<div class="metrics">' + [["p", m.p], ["k", m.k], ["bp", m.bp], ["a", m.a]].map(([key, v]) => '<div class="met"><span>' + X.m[key] + "</span><b>" + (key === "p" ? Math.round(v * 100) + " %" : f(v)) + "</b>" + bar(v) + "</div>").join("") + "</div>";
    h += '<p class="small" style="margin:8px 0 0">' + X.rating + " <b>" + (m.k == null ? "–" : X.rate[landisKoch(m.k)]) + "</b> · " + X.diffs(m.d) + "</p>";
    const next = m.k == null ? X.next.none : m.p >= .8 && m.k < .6 ? X.next.rare : m.k >= .8 ? X.next.hi : m.k >= .6 ? X.next.mid : X.next.lo;
    return h + box(m.k != null && m.k >= .8 ? "tip" : "warn", "➡️", X.nextT, next);
  },

  // quality criteria after Steinke
  guete: () => {
    const X = VISTX.guete, C = X.C, c = C[VS.gu];
    return '<div class="crit">' + C.map((x, i) => '<button class="' + (i === VS.gu ? "on" : "") + '" data-act="vis-gu" data-k="' + i + '"><span>' + x.em + "</span>" + x.t + "</button>").join("") + "</div>" +
      '<div class="panel detail" style="margin:10px 0 0"><h3>' + c.em + " " + c.t + "</h3><p>" + c.what + '</p><h4>' + X.howL + "</h4><p>" + c.how + "</p>" + '<span class="tag n">🪼 ' + c.jq + "</span></div>";
  }
});

/* ---------- Agreement measures for two coders, one code, yes/no per segment ---------- */
function kappaStats(A, B) {
  const N = A.length, d = A.filter((v, i) => v !== B[i]).length, p = (N - d) / N;
  const a1 = A.filter(Boolean).length / N, b1 = B.filter(Boolean).length / N;
  const pe = a1 * b1 + (1 - a1) * (1 - b1);
  const k = pe >= 1 ? null : (p - pe) / (1 - pe);                    // Cohen (1960)
  const bp = (p - 0.5) / 0.5;                                        // Brennan & Prediger (1981), two categories
  const n1 = A.filter(Boolean).length + B.filter(Boolean).length, n0 = 2 * N - n1, n = 2 * N;
  const a = n0 * n1 === 0 ? null : 1 - (n - 1) * d / (n0 * n1);       // Krippendorff's alpha, nominal, two coders
  return { p, k, bp, a, d };
}
// verbal rating after Landis & Koch (1977): index into VISTX.kappa.rate.
// Same limits as jellyqda (R/intercoder_stats.R, .ic_rating): the bands of the paper apply to
// values rounded to two places, so e.g. .204 is still "slight" and .205 already "fair".
const landisKoch = (k) => k < 0 ? 0 : k < .205 ? 1 : k < .405 ? 2 : k < .605 ? 3 : k < .805 ? 4 : 5;
const IC_PRESETS = {
  good: [[1, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0], [1, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0]],
  chance: [[1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0], [1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0]],
  rare: [[0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0]]
};

/* ---------- Clicks ---------- */
Object.assign(VIS_ACT, {
  pz: (k) => { VS.pz = +k; return "prozess"; },
  pzmode: (k) => { VS.pzMode = k; return "prozess"; },
  wstop: () => { VS.w.stop = !VS.w.stop; VS.w.word = null; return "woerter"; },
  wword: (k) => { VS.w.word = VS.w.word === k ? null : k; return "woerter"; },
  qcode: (k) => { VS.q.st[k] = ((VS.q.st[k] || 0) + 1) % 4; return "abfrage"; },
  qunit: (k) => { VS.q.unit = k; return "abfrage"; },
  qrole: (k) => { VS.q.role = k; return "abfrage"; },
  gtab: (k) => { VS.g.tab = k; return "grafiken"; },
  gcell: (k) => { VS.g.cell = VS.g.cell === k ? null : k; return "grafiken"; },
  gmin: (k) => { VS.g.min = +k; return "grafiken"; },
  icpre: (k) => { VS.ic.a = IC_PRESETS[k][0].slice(); VS.ic.b = IC_PRESETS[k][1].slice(); return "kappa"; },
  iccell: (k) => { const row = k[0] === "a" ? VS.ic.a : VS.ic.b, i = +k.slice(1); row[i] = row[i] ? 0 : 1; return "kappa"; },
  gu: (k) => { VS.gu = +k; return "guete"; }
});
