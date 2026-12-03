/* jellyqda Assistant :: js/06-compass.js
   The research compass (five steps) and the roadmap page.
   Shared by both languages; build.py wraps all files in one function scope. */

/* ---------- Compass ---------- */
function vKompass() {
  const sel = S.sel, k = Math.min(S.step, 5), id = STEPS[k], K = UI.komp;
  let h = head(K.title, K.sub);
  h += '<div class="stepper">' + STEPS.map((s, i) => '<button data-act="go-step" data-k="' + i + '" class="' + (i === k ? "on" : (sel[s] || (s === "plan" && sel.pr)) ? "done" : "") + '"' + (i === 5 && !sel.pr ? " disabled" : "") + "><i></i><span>" + (i + 1) + " " + UI.steps[i] + "</span></button>").join("") + "</div>";
  if (id === "plan") return h + vPlan();
  const q = K.q[id];
  const sub = id === "iv" ? (sel.zi ? q[2] : q[1]) : id === "st" ? q[1] + "<b>" + (sel.iv ? IV[sel.iv].name : "–") + "</b>" : q[1];
  h += '<p class="q">' + q[0] + '</p><p class="qsub">' + sub + "</p>";
  let items = [];
  if (id === "zi") items = Object.keys(ZI).map((x) => [x, ZI[x], null, ""]);
  if (id === "iv") items = Object.keys(IV).map((x) => [x, IV[x], null, sel.zi && ZI[sel.zi].iv.includes(x) ? '<span class="fit r">' + UI.rec + "</span>" : ""]);
  if (id === "st") items = Object.keys(ST).map((x) => [x, ST[x], fitSt(sel, x), ""]);
  if (id === "lg") items = Object.keys(LG).map((x) => [x, LG[x], fitLg(sel, x), sel.zi && ZI[sel.zi].lg === x ? '<span class="fit r">' + UI.toGoal + "</span>" : ""]);
  if (id === "pr") items = Object.keys(PR).map((x) => [x, PR[x], fitPr(sel, x), supTag(PR[x].sup)]).sort((a, b) => (b[2] || 0) - (a[2] || 0));
  if (id === "iv" && sel.zi) items.sort((a, b) => (b[3] ? 1 : 0) - (a[3] ? 1 : 0));
  h += '<div class="choices">' + items.map((it) => {
    const [key, o, f, extra] = it, on = sel[id] === key;
    return '<button class="choice' + (on ? " on" : "") + (f === 0 && !on ? " dim" : "") + '" data-act="choose" data-step="' + id + '" data-k="' + key + '" aria-pressed="' + on + '">' +
      '<span class="ct">' + (o.em ? '<span class="em">' + o.em + "</span>" : "") + "<b>" + o.name + (o.by && id === "pr" ? ' <small class="muted" style="font-weight:600">(' + o.by + ")</small>" : "") + "</b></span>" +
      "<small>" + (o.short.length > 140 ? o.short.slice(0, 137) + "…" : o.short) + "</small>" +
      (f != null || extra ? '<span class="fits">' + fitTag(f) + extra + "</span>" : "") + "</button>";
  }).join("") + "</div>";
  if (sel[id]) h += detail(id, sel[id]);
  h += '<div class="wnav">' + (k > 0 ? '<button class="btn" data-act="go-step" data-k="' + (k - 1) + '">' + ICON.left + " " + UI.back + "</button>" : "") +
    '<button class="btn primary" data-act="go-step" data-k="' + (k + 1) + '"' + (sel[id] ? "" : " disabled") + ">" + (k === 4 ? K.showPlan : UI.next) + " " + ICON.right + "</button></div>";
  return h;
}

function detail(id, key) {
  const sel = S.sel, D = UI.det;
  let h = '<div class="panel detail" id="detail">';
  if (id === "zi") {
    const z = ZI[key];
    h += "<h3>" + z.em + " " + z.name + "</h3><p>" + z.short + "</p><h4>" + D.ivFor + '</h4><div class="chips">' + z.iv.map((x) => '<span class="tag n">' + IV[x].em + " " + IV[x].name + "</span>").join("") + "</div>" +
      "<h4>" + D.lgFor + "</h4>" + lgTag(z.lg);
  }
  if (id === "iv") {
    const iv = IV[key];
    h += "<h3>" + iv.em + " " + iv.name + "</h3>" + (iv.alt ? '<p class="small muted" style="margin:-4px 0 6px">' + iv.alt + "</p>" : "") + '<p class="small muted" style="margin:0 0 8px">' + D.after + " " + iv.by + "</p><p>" + iv.short + "</p>" +
      "<h4>" + D.wissen + "</h4><p>" + iv.wissen + "</p><h4>" + D.ablauf + '</h4><div class="timeline">' + iv.ablauf.map((a) => "<div><b>" + a[0] + "</b>" + a[1] + "</div>").join("") + "</div>" +
      "<h4>" + D.achten + '</h4><ul class="md">' + iv.achten.map((a) => "<li>" + a + "</li>").join("") + "</ul>" +
      "<h4>" + D.ausw + "</h4><p>" + iv.auswertung + "</p>" +
      "<h4>" + D.next + '</h4><p class="small">' + D.nextSt + " " + Object.keys(ST).map((s) => ST[s].name.split(" ")[0] + " " + fitTag(iv.st[s])).join(" &nbsp; ") + "</p>";
  }
  if (id === "st") {
    const st = ST[key];
    h += "<h3>" + st.em + " " + st.name + " " + fitTag(fitSt(sel, key)) + "</h3>" + (sel.iv ? '<p class="small">' + IV[sel.iv].stNote[key] + "</p>" : "") + "<p>" + st.short + "</p>" +
      "<h4>" + D.beispiel + "</h4><p><i>" + st.frage + "</i></p><h4>" + D.ausw + '</h4><ul class="md">' + st.folgen.map((a) => "<li>" + a + "</li>").join("") + "</ul>" +
      box("jq", "🪼", D.seg, st.seg);
  }
  if (id === "lg") {
    const l = LG[key];
    h += "<h3>" + l.em + " " + l.name + " " + fitTag(fitLg(sel, key)) + "</h3>" + (sel.iv ? '<p class="small">' + IV[sel.iv].lgNote + "</p>" : "") + "<p>" + l.short + "</p>" +
      "<h4>" + D.wann + "</h4><p>" + l.wann + "</p>" + box("warn", "⚠️", D.risiko, l.risiko) + box("jq", "🪼", D.tools, l.tools);
  }
  if (id === "pr") return '<div id="detail" class="detail"><p class="small" style="margin:0 0 8px">' + fitTag(fitPr(sel, key)) + " " + PRWHY(sel, key) + "</p>" + prCard(key, false) + "</div>";
  return h + "</div>";
}

function vPlan() {
  const sel = S.sel, P = UI.plan;
  if (!(sel.iv && sel.st && sel.lg && sel.pr)) return '<div class="panel">' + P.notAll + "</div>";
  const l = links(sel), sc = score(sel), iv = IV[sel.iv], st = ST[sel.st], lg = LG[sel.lg], pr = PR[sel.pr];
  const col = (f) => f == null ? "var(--line)" : ["var(--bad)", "var(--warn)", "var(--good)"][f];
  const node = (lab, val, f, why, step) => '<li style="--nc:var(--accent);--lc:' + col(f) + '"><div class="fl">' + lab + '</div><div class="fv">' + val + ' <a href="#/compass" data-act="go-step" data-k="' + step + '" class="small noprint">' + P.change + "</a></div>" + (why ? '<div class="fw">' + why + "</div>" : "") + "</li>";
  const date = new Date().toLocaleDateString(UI.lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  let h = '<div class="printhead">' + LOGO + "<div><b>" + P.printTitle + "</b><span>" + P.printMade + date + "</span></div></div>";
  h += '<div class="hero"><div class="row"><div class="ring">' + ring(sc) + '<div class="v"><div>' + Math.round(sc * 100) + "%<small>" + P.stimmig + "</small></div></div></div><div><h3>" + P.title + "</h3><p>" +
    P.verdict[sc > .85 ? 2 : sc > .6 ? 1 : 0] + '</p></div></div><div class="btnrow noprint"><button class="btn small primary" data-act="print">' + ICON.pdf + " " + P.pdf + '</button><button class="btn small" data-act="restart">' + ICON.reset + " " + P.restart + '</button></div><p class="small noprint" style="position:relative;z-index:1;margin:8px 0 0;color:var(--muted)">' + P.pdfHint + "</p></div>";
  h += '<div class="panel"><h3>' + P.faden + '</h3><p class="small muted" style="margin:0 0 12px">' + P.fadenLegend + '</p><ul class="faden">' +
    (sel.zi ? node(P.nodes[0], ZI[sel.zi].em + " " + ZI[sel.zi].name, l.iv, "", 0) : "") +
    node(P.nodes[1], iv.em + " " + iv.name, l.st, sel.zi ? (l.iv === 2 ? P.goalOk : P.goalNo) : "", 1) +
    node(P.nodes[2], st.em + " " + st.name, l.lg, iv.stNote[sel.st], 2) +
    node(P.nodes[3], lgTag(sel.lg), l.pr, iv.lgNote, 3) +
    node(P.nodes[4], pr.name + ' <span class="muted small">(' + pr.by + ")</span>", null, PRWHY(sel, sel.pr), 4) + "</ul></div>";
  const tips = [].concat(iv.achten.slice(0, 3), [lg.risiko], st.folgen.slice(0, 1));
  if (pr.sup === 0) tips.push(P.sup0(pr.name));
  if (pr.sup === 1) tips.push(pr.jq);
  h += '<div class="panel"><h3>' + P.achten + '</h3><ul class="md">' + tips.map((t) => "<li>" + t + "</li>").join("") + "</ul></div>";
  h += '<div class="panel"><h3>' + P.stepsT + pr.name + '</h3><ol class="steps">' + pr.steps.map((s) => "<li><small>" + s + "</small></li>").join("") + "</ol></div>";
  h += '<div class="panel"><h3>' + P.jq + '</h3><ol class="steps">' + PLAN(sel).map((s) => "<li><b>" + s.t + "</b><small>" + s.d + "</small>" + (s.r ? codeBox(s.r) : "") + "</li>").join("") + "</ol>" +
    '<p class="small noprint"><a href="#/tool">' + P.allSteps + "</a></p></div>";
  h += '<div class="panel"><h3>' + P.method + '</h3><p class="small muted" style="margin:0">' + P.methodNote + "</p>" + codeBox(METHOD(sel), UI.textLabel, true) + "</div>";
  const keys = [].concat(IVLIT[sel.iv] || [], pr.lit || [], ["steinke"]).filter((v, i, a) => a.indexOf(v) === i);
  h += '<div class="panel"><h3>' + P.lit + "</h3>" + keys.map((k) => '<p class="small" style="margin:0 0 8px">' + LIT[k] + "</p>").join("") + '<p class="small muted" style="margin:0">' + P.litNote + "</p></div>";
  h += '<div class="panel noprint"><h3>🛠️ ' + P.wsT + '</h3><p class="small">' + P.ws + '</p><div class="btnrow"><a class="btn primary" href="#/workshop">' + P.wsBtn + " " + ICON.right + "</a></div></div>";
  h += '<div class="printfoot">jellyqda · ' + P.printUrl + "</div>";
  return h;
}
