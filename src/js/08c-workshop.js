/* jellyqda Assistant :: js/08c-workshop.js
   Research workshop (roadmap A2): ask once, use three times.
     #/workshop            questions A–F, game, quiz, sources
     #/workshop/consent    information sheet and consent form (draft, A4)
     #/workshop/data       data protection concept (draft, A4)
     #/workshop/ethics     concept for the ethics review (draft, A4)
   Answers live in S.ws (localStorage only); export/import as a local JSON file.
   Texts and sources: WSTX (content/<lang>/15-workshop.js).
   Named 08c so that it loads before 09-router.js, where the app starts. */

Object.assign(VS, { wg: {}, wgc: {} });             // game: chosen documents / checked (not saved)
if (!S.ws || typeof S.ws !== "object") S.ws = {};

const WSQ = () => WSTX.blocks.reduce((a, b) => a.concat(b.q), []);
const wsQ = (k) => WSQ().find((q) => q.k === k);
// raw answer: what was typed, or else the compass pre-fill
function wsRaw(k) {
  if (k in S.ws) return S.ws[k];
  const q = wsQ(k);
  return q && q.pre ? q.pre() : undefined;
}
const wsGap = (ph) => '<span class="gap">[' + ph + "]</span>";
// accessors handed to the draft templates
const wsG = (k, ph) => { const v = wsRaw(k); return typeof v === "string" && v.trim() ? esc(v.trim()) : wsGap(ph); };
const wsY = (k) => { const v = S.ws[k]; return typeof v === "number" ? v : null; };
function wsC(k, ph) {
  const q = wsQ(k), v = S.ws[k], d = typeof S.ws[k + "_d"] === "string" ? S.ws[k + "_d"].trim() : "";
  const picked = (Array.isArray(v) ? v : typeof v === "number" ? [v] : []).map((i) => q.opts[i]).filter(Boolean);
  if (d) picked.push(esc(d));
  return picked.length ? picked.join(", ") : wsGap(ph);
}
function wsDone(q) {
  const v = wsRaw(q.k);
  return Array.isArray(v) ? v.length > 0 : typeof v === "number" || (typeof v === "string" && v.trim() !== "");
}

/* ---------- Overview ---------- */
function vWorkshop(sub) {
  if (sub && WSTX.docs[sub]) return wsDoc(sub);
  const X = WSTX, all = WSQ(), done = all.filter(wsDone).length;
  let h = head("🛠️ " + X.title, X.sub, "#/");
  h += '<div class="panel"><div class="md"><p>' + X.intro + "</p></div>" + relSrc(X.introSrc) +
    box("warn", "⚠️", X.draftT, X.draft) + relSrc(X.draftSrc) +
    '<h4 class="vh">' + X.lawT + '</h4><div class="md"><p>' + X.law + "</p></div>" + relSrc(X.lawSrc) + "</div>";
  h += '<div class="panel">' + box("tip", "🔒", X.privT, X.priv) +
    '<div class="btnrow"><button class="btn small" data-act="ws-export">' + ICON.dl + X.exp + '</button><button class="btn small" data-act="ws-import">' + ICON.ul + X.imp +
    '</button><button class="btn small" data-act="ws-wipe">' + ICON.reset + X.wipe + '</button><input type="file" id="ws-file" accept="application/json,.json" hidden></div>' +
    '<p class="small muted">' + X.answered(done, all.length) + "</p></div>";
  X.blocks.forEach((b) => { h += '<div class="panel"><h3>' + b.id + " · " + b.t + "</h3>" + b.q.map((q, i) => wsQuestion(q, b.id + (i + 1))).join("") + "</div>"; });
  h += '<div class="panel"><h3>' + X.docsT + '</h3><p class="small muted">' + X.docsIntro + '</p><div class="tiles">' +
    X.docTiles.map((t) => '<a class="tile" style="--dc:#f87171;text-decoration:none" href="#/workshop/' + t[0] + '"><span class="h"><span class="ic">' + t[1] + "</span><span><b>" + t[2] + "</b></span></span><p>" + t[3] + "</p></a>").join("") + "</div></div>";
  h += '<div class="panel"><h3>' + X.gameT + '</h3><p class="small muted">' + X.gameIntro + "</p>" + vis("wsgame") + "</div>";
  h += '<div class="panel"><h3>' + X.quizT + "</h3>" + quizList("ws", X.quiz) + "</div>";
  h += '<div class="panel"><h3>' + X.litT + "</h3>" + X.litKeys.map((k) => '<p class="small" style="margin:0 0 8px">' + LIT[k] + "</p>").join("") + '<p class="small muted" style="margin:0">' + X.litNote + "</p></div>";
  return h + foot();
}

function wsQuestion(q, nr) {
  const X = WSTX, raw = wsRaw(q.k), fromK = !(q.k in S.ws) && q.pre && q.pre();
  let h = '<div class="wsq"><label class="wsl" for="ws-' + q.k + '"><b>' + nr + "</b> " + q.t + "</label>" +
    '<span class="wsdocs">' + q.docs.split("").map((d) => '<span class="tag n">' + X.docsL[d] + "</span>").join("") + (fromK ? '<span class="tag de">' + X.fromKompass + "</span>" : "") + "</span>";
  if (q.type === "text") h += '<input class="wsin" id="ws-' + q.k + '" data-ws="' + q.k + '" maxlength="400" placeholder="' + esc(q.ph || "") + '" value="' + esc(raw || "") + '">';
  if (q.type === "area") h += '<textarea class="wsin" id="ws-' + q.k + '" data-ws="' + q.k + '" maxlength="2000" rows="3" placeholder="' + esc(q.ph || "") + '">' + esc(raw || "") + "</textarea>";
  if (q.type === "choice" || q.type === "yn") {
    const opts = q.type === "yn" ? X.yn : q.opts, v = S.ws[q.k];
    const on = (i) => Array.isArray(v) ? v.includes(i) : v === i;
    h += '<div class="seg" role="group" aria-label="' + esc(q.t) + '">' + opts.map((o, i) => '<button data-act="ws-pick" data-k="' + q.k + ":" + i + '" class="' + (on(i) ? "on" : "") + '" aria-pressed="' + on(i) + '">' + o + "</button>").join("") + "</div>";
    if (q.detail && (q.type === "choice" || v === 0)) h += '<input class="wsin" id="ws-' + q.k + '_d" data-ws="' + q.k + '_d" maxlength="400" placeholder="' + esc(q.detail) + '" aria-label="' + esc(q.detail) + '" value="' + esc(S.ws[q.k + "_d"] || "") + '">';
  }
  return h + '<details class="relmore wswhy"><summary>' + X.why + "</summary><p>" + q.why + "</p>" + relSrc(q.src) + "</details></div>";
}

/* ---------- Drafts (A4) ---------- */
function wsDoc(id) {
  const X = WSTX, D = X.docs[id];
  const date = new Date().toLocaleDateString(UI.lang === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
  const body = D.sections.map((s) => '<section class="wssec"><h3>' + s.h + "</h3>" + s.body(wsG, wsY, wsC) + relSrc(s.src) + "</section>").join("");
  const gaps = (body.match(/class="gap"/g) || []).length;
  let h = head("🛠️ " + D.title, X.title, "#/workshop");
  h += '<div class="printhead">' + LOGO + "<div><b>" + D.title + "</b><span>" + X.docMade + date + "</span></div></div>";
  h += '<div class="btnrow noprint"><button class="btn small primary" data-act="print">' + ICON.pdf + " " + X.print + '</button><a class="btn small" href="#/workshop">' + ICON.left + " " + X.backWs + "</a></div>";
  h += '<p class="small noprint wsgaps">' + X.gapsLeft(gaps) + "</p>";
  h += '<div class="panel wsdoc">' + box("warn", "⚠️", X.draftT, X.docHead) + body + relSrc(D.src) + "</div>";
  h += '<div class="printfoot">jellyqda · ' + X.printUrl + "</div>";
  return h;
}

/* ---------- Game: which documents does this question belong to? ---------- */
Object.assign(VIS, {
  wsgame: () => {
    const X = WSTX;
    return X.gameCards.map((k) => {
      const q = wsQ(k), pick = VS.wg[k] || "", checked = VS.wgc[k];
      const ok = pick.split("").sort().join("") === q.docs.split("").sort().join("");
      return '<div class="relcard"><p><b>' + q.t + '</b></p><div class="seg">' + "EDK".split("").map((d) =>
        '<button data-act="vis-wg" data-k="' + k + ":" + d + '" class="' + (pick.includes(d) ? "on" : "") + '" aria-pressed="' + pick.includes(d) + '">' + X.docsL[d] + "</button>").join("") + "</div> " +
        '<button class="btn small" data-act="vis-wgc" data-k="' + k + '"' + (pick ? "" : " disabled") + ">" + X.check + "</button>" +
        (checked ? '<div class="verdict"><b class="' + (ok ? "ok" : "no") + '">' + (ok ? X.gameOk : X.gameNo(q.docs.split("").map((d) => X.docsL[d]).join(", "))) + "</b> " + q.why + relSrc(q.src) + "</div>" : "") + "</div>";
    }).join("");
  }
});
Object.assign(VIS_ACT, {
  wg: (key) => { const [k, d] = key.split(":"), p = VS.wg[k] || ""; VS.wg[k] = p.includes(d) ? p.replace(d, "") : p + d; VS.wgc[k] = false; return "wsgame"; },
  wgc: (k) => { VS.wgc[k] = true; return "wsgame"; }
});

/* ---------- Actions (called from js/09-router.js) ---------- */
function wsAct(a, k) {
  const X = WSTX;
  if (a === "pick") {
    const [qk, i] = k.split(":"), q = wsQ(qk), n = +i;
    if (q.multi) { const v = Array.isArray(S.ws[qk]) ? S.ws[qk] : []; S.ws[qk] = v.includes(n) ? v.filter((x) => x !== n) : v.concat(n).sort(); }
    else if (S.ws[qk] === n) delete S.ws[qk]; else S.ws[qk] = n;
    save(); render(true);
  } else if (a === "export") {
    const blob = new Blob([JSON.stringify({ app: "jellyqda-werkstatt", v: 1, ws: S.ws }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob), link = document.createElement("a");
    link.href = url; link.download = "jellyqda-werkstatt.json"; document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } else if (a === "import") {
    document.getElementById("ws-file").click();
  } else if (a === "wipe") {
    if (confirm(X.wipeQ)) { S.ws = {}; save(); render(true); toast(X.wiped); }
  }
}
// keep only known keys with the right type, so a foreign file cannot inject anything
function wsClean(ws) {
  const out = {};
  WSQ().forEach((q) => {
    const v = ws[q.k], d = ws[q.k + "_d"];
    const n = q.type === "yn" ? 3 : q.opts ? q.opts.length : 0;
    if ((q.type === "text" || q.type === "area") && typeof v === "string") out[q.k] = v.slice(0, q.type === "area" ? 2000 : 400);
    if (!q.multi && n && Number.isInteger(v) && v >= 0 && v < n) out[q.k] = v;
    if (q.multi && Array.isArray(v)) out[q.k] = v.filter((x) => Number.isInteger(x) && x >= 0 && x < n);
    if (q.detail && typeof d === "string") out[q.k + "_d"] = d.slice(0, 400);
  });
  return out;
}
function wsImport(input) {
  const f = input.files && input.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const j = JSON.parse(r.result);
      if (!j || j.app !== "jellyqda-werkstatt" || typeof j.ws !== "object") throw new Error("format");
      S.ws = wsClean(j.ws); save(); render(true); toast(WSTX.impOk);
    } catch (e) { toast(WSTX.impBad); }
    input.value = "";
  };
  r.readAsText(f);
}
