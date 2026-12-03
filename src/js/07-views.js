/* jellyqda Assistant :: js/07-views.js
   Home, basics, jellyqda tour and 'More' pages.
   Shared by both languages; build.py wraps all files in one function scope. */

/* ---------- Pages ---------- */
function progress() {
  const mods = MOD.filter((m) => S.read[m.id]).length, tour = TOUR.filter((t, i) => S.tour[i]).length;
  const ckTot = CHECK.reduce((a, c) => a + c.items.length, 0), ck = CHECK.reduce((a, c) => a + c.items.filter((x, i) => S.check[c.id + i]).length, 0);
  const komp = S.sel.pr ? 1 : 0;
  return { mods, tour, ck, ckTot, p: (komp * 4 + mods + tour + ck / ckTot * 5) / (4 + MOD.length + TOUR.length + 5) };
}
function noticeBar() {
  if (S.notice) return "";
  const N = UI.notice;
  return '<div class="notice" role="note"><span style="font-size:20px">' + "🔒" + '</span><div class="t"><b>' + N.t + "</b>" + N.d + '</div><a class="btn small ghost" href="#/more/set">' + N.more + '</a><button class="btn small" data-act="notice-ok">' + N.ok + "</button></div>";
}
function vHome() {
  const P = progress(), sel = S.sel, H = UI.home;
  const th = document.documentElement.getAttribute("data-theme");
  let h = '<div class="top">' + LOGO + '<div class="grow"><h1>' + UI.title + "</h1><p>" + UI.tagline + '</p></div><a class="iconbtn langbtn" href="' + UI.other.href + location.hash + '" title="' + UI.other.title + '" lang="' + UI.other.label.toLowerCase() + '">' + UI.other.label + '</a><button class="iconbtn divebtn" data-act="theme" title="' + diveLabel() + '" aria-label="' + diveLabel() + '" aria-pressed="' + (th === "dark") + '">' + DIVE + "</button></div>";
  h += noticeBar();
  h += '<div class="hero"><div class="row"><div class="ring">' + ring(P.p) + '<div class="v"><div>' + Math.round(P.p * 100) + "%<small>" + H.progress + "</small></div></div></div><div><h3>" +
    (sel.pr ? H.heroDone : H.heroNew) + "</h3><p>" + (sel.pr ? IV[sel.iv].name + " · " + LG[sel.lg].name + " · " + PR[sel.pr].name : H.heroText) + "</p></div></div>" +
    '<div class="kpis"><div class="kpi"><b>' + P.mods + " / " + MOD.length + "</b><span>" + H.kpi[0] + '</span></div><div class="kpi"><b>' + P.tour + " / " + TOUR.length + "</b><span>" + H.kpi[1] + '</span></div><div class="kpi"><b>' + P.ck + " / " + P.ckTot + "</b><span>" + H.kpi[2] + "</span></div></div>" +
    '<div class="btnrow"><a class="btn primary" href="#/compass">' + ICON.compass + (sel.pr ? H.seePlan : sel.zi ? H.cont : H.start) + "</a></div></div>";
  h += '<div class="sectiontitle"><h3>' + H.startWith + '</h3></div><div class="tiles">' +
    tile("#/compass", "🧭", "#8b7cf6", H.tiles[0], sel.pr) + tile("#/basics", "📚", "#38bdf8", H.tiles[1], P.mods === MOD.length) +
    tile("#/tool", "🪼", "#34d399", H.tiles[2], P.tour === TOUR.length) + tile("#/more/check", "✅", "#fbbf24", H.tiles[3], P.ck === P.ckTot) +
    tile("#/workshop", "🛠️", "#f87171", H.tiles[4], false) + "</div>";
  h += '<div class="sectiontitle"><h3>' + H.faq + '</h3></div><div class="list">' + H.faqs.map((f, i) => li(f[0], f[1], f[2], i === H.faqs.length - 1 ? GLOSS.length + f[3] : f[3])).join("") + "</div>";
  return h + foot();
}
const tile = (href, ic, c, t, done) => '<a class="tile" style="--dc:' + c + ';text-decoration:none" href="' + href + '">' + (done ? '<span class="done">' + ICON.check + "</span>" : "") + '<span class="h"><span class="ic">' + ic + "</span><span><b>" + t[0] + "</b></span></span><p>" + t[1] + "</p></a>";
const li = (href, ic, t, s) => '<a class="li" style="text-decoration:none" href="' + href + '"><span style="font-size:20px">' + ic + '</span><span class="t"><b>' + t + "</b>" + (s ? "<small>" + s + "</small>" : "") + "</span>" + ICON.chev + "</a>";
const foot = () => '<div class="foot">' + UI.foot + "</div>";

function vBasics() {
  const B = UI.basics;
  let h = head(B.title, B.read(MOD.filter((m) => S.read[m.id]).length, MOD.length));
  h += '<div class="tiles">' + MOD.map((m) => {
    const q = m.quiz.filter((x, i) => S.quiz[m.id + i] === x.a).length;
    return '<a class="tile" style="--dc:' + m.color + ';text-decoration:none" href="#/basics/' + m.id + '">' + (S.read[m.id] ? '<span class="done">' + ICON.check + "</span>" : "") +
      '<span class="h"><span class="ic">' + m.icon + "</span><span><b>" + m.title + "</b><small>" + B.quiz + " " + q + "/" + m.quiz.length + "</small></span></span><p>" + m.blurb + "</p></a>";
  }).join("") + "</div>";
  return h + foot();
}
function vModule(id) {
  const B = UI.basics, i = MOD.findIndex((m) => m.id === id), m = MOD[i];
  if (!m) return vBasics();
  let h = head(m.icon + " " + m.title, B.crumb + " · " + (i + 1) + " / " + MOD.length, "#/basics");
  h += '<div class="panel">' + m.body() + "</div>";
  h += '<div class="panel"><h3>' + B.quizT + "</h3>" + quizList(m.id, m.quiz) + "</div>";
  h += '<div class="btnrow">' + (i > 0 ? '<a class="btn" href="#/basics/' + MOD[i - 1].id + '">' + ICON.left + " " + UI.back + "</a>" : "") +
    '<button class="btn' + (S.read[id] ? "" : " primary") + '" data-act="read" data-k="' + id + '">' + ICON.check + (S.read[id] ? B.isRead : B.mark) + "</button>" +
    (i < MOD.length - 1 ? '<a class="btn" href="#/basics/' + MOD[i + 1].id + '">' + UI.next + " " + ICON.right + "</a>" : "") + "</div>";
  return h;
}
// multiple-choice questions; answers are saved in S.quiz under <id><index>
function quizList(id, quiz) {
  const B = UI.basics;
  return quiz.map((q, qi) => {
    const k = id + qi, ans = S.quiz[k];
    return '<div class="mt"><b>' + q.q + '</b><div class="opts">' + q.o.map((o, oi) => {
      const cls = ans == null ? "" : oi === q.a ? " right" : oi === ans ? " wrong" : "";
      return '<button class="opt' + cls + '" data-act="quiz" data-k="' + k + '" data-o="' + oi + '"' + (ans != null ? " disabled" : "") + '><span class="k">' + "ABCD"[oi] + "</span><span>" + o + "</span></button>";
    }).join("") + "</div>" + (ans != null ? '<div class="verdict"><b class="' + (ans === q.a ? "ok" : "no") + '">' + (ans === q.a ? B.right : B.wrong) + "</b>" + q.ex + "</div>" : "") + "</div>";
  }).join("");
}
function vTour() {
  const T = UI.tour, n = TOUR.filter((t, i) => S.tour[i]).length;
  let h = head(T.title, T.done(n, TOUR.length));
  h += '<div class="panel" style="padding:12px 14px"><div class="bar"><i style="width:' + (100 * n / TOUR.length) + '%"></i></div></div>';
  h += '<div class="list">' + TOUR.map((t, i) => '<a class="li" style="text-decoration:none" href="#/tool/' + (i + 1) + '"><span class="num' + (S.tour[i] ? " ok" : "") + '">' + (S.tour[i] ? "✓" : i + 1) + '</span><span class="t"><b>' + t.t + '</b><small><span class="tag ' + T.tags[t.tag][0] + '">' + T.tags[t.tag][1] + "</span></small></span>" + ICON.chev + "</a>").join("") + "</div>";
  return h + '<p class="hint">' + T.more + "</p>";
}
function vTourStep(n) {
  const T = UI.tour, i = n - 1, t = TOUR[i];
  if (!t) return vTour();
  let h = head(t.t, T.step + " " + n + " / " + TOUR.length + ' · <span class="tag ' + T.tags[t.tag][0] + '">' + T.tags[t.tag][1] + "</span>", "#/tool");
  h += '<div class="panel"><div class="md"><p>' + t.txt + "</p></div>" + t.img.map((x) => shot(x[0], x[1])).join("") + (t.r ? '<div class="small muted mt">' + T.asR + "</div>" + codeBox(t.r) : "") +
    t.tips.map((x) => box("tip", "💡", T.tip, x)).join("") + "</div>";
  h += '<div class="btnrow">' + (i > 0 ? '<a class="btn" href="#/tool/' + (n - 1) + '" aria-label="' + UI.back + '">' + ICON.left + "</a>" : "") +
    '<button class="btn' + (S.tour[i] ? "" : " primary") + '" data-act="tour" data-k="' + i + '">' + ICON.check + (S.tour[i] ? T.isDone : T.doneNext) + "</button>" +
    (i < TOUR.length - 1 ? '<a class="btn" href="#/tool/' + (n + 1) + '" aria-label="' + UI.next + '">' + ICON.right + "</a>" : "") + "</div>";
  return h;
}
function vMore(sub) {
  const M = UI.more;
  sub = sub || "check";
  let h = head(M.title, M.sub);
  h += '<div class="seg" style="margin-bottom:14px">' + M.tabs.map((x) => '<a href="#/more/' + x[0] + '" style="text-decoration:none"><button class="' + (sub === x[0] ? "on" : "") + '" tabindex="-1">' + x[1] + "</button></a>").join("") + "</div>";
  if (sub === "check") {
    CHECK.forEach((c) => {
      const d = c.items.filter((x, i) => S.check[c.id + i]).length;
      h += '<div class="sectiontitle"><h3>' + c.em + " " + c.t + "</h3><span>" + d + " / " + c.items.length + '</span></div><div class="list">' +
        c.items.map((it, i) => { const k = c.id + i; return '<label class="ck' + (S.check[k] ? " on" : "") + '"><input type="checkbox" data-act="check" data-k="' + k + '"' + (S.check[k] ? " checked" : "") + "><span>" + it + "</span></label>"; }).join("") + "</div>";
    });
  }
  if (sub === "glossar") h += '<div class="searchbox">' + ICON.search + '<input id="gq" type="search" placeholder="' + M.search + '" aria-label="' + M.search + '" value="' + esc(VS.gq) + '"></div><div class="list" id="gl">' + glossList(VS.gq) + "</div>";
  if (sub === "lit") h += '<div class="list">' + Object.keys(LIT).map((k) => '<div class="lit">' + LIT[k] + "</div>").join("") + '</div><p class="hint">' + M.litHint + "</p>";
  if (sub === "set") {
    const th = S.theme || "auto";
    h += '<div class="panel"><h3>' + M.privT + '</h3><div class="md">' + M.priv + "</div>" + (CAN_STORE ? "" : box("warn", "⚠️", "", M.noStore)) + "</div>";
    h += '<div class="list"><div class="setrow"><div class="t"><b>' + M.theme + "</b><small>" + M.themeSub + '</small></div><div class="seg">' +
      M.themes.map((x) => '<button data-act="settheme" data-k="' + x[0] + '" class="' + (th === x[0] ? "on" : "") + '">' + x[1] + "</button>").join("") + "</div></div>" +
      '<div class="setrow"><div class="t"><b>' + M.wipe + "</b><small>" + M.wipeSub + '</small></div><button class="btn small" data-act="wipe">' + ICON.reset + M.wipeBtn + "</button></div></div>";
  }
  return h + foot();
}
function glossList(q) {
  const ql = q.trim().toLowerCase();
  const hl = (s) => ql ? esc(s).replace(new RegExp("(" + ql.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), "<mark>$1</mark>") : esc(s);
  const r = GLOSS.filter((g) => !ql || (g[0] + " " + g[1]).toLowerCase().includes(ql))
    .sort((a, b) => a[0].localeCompare(b[0], UI.lang, { sensitivity: "base" }));
  return r.length ? r.map((g) => '<div class="gl"><b>' + hl(g[0]) + "</b><div>" + hl(g[1]) + "</div></div>").join("") : '<div class="gl muted">' + UI.more.noHit + "</div>";
}
