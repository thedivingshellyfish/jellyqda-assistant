/* jellyqda Assistant :: js/04-diagrams.js
   Interactive diagrams of the basics. Texts: content/<lang>/08-diagram-texts.js.
   Shared by both languages; build.py wraps all files in one function scope. */

/* ---------- Diagrams ----------
   VS keeps what is selected in each diagram (not saved). vis(name) inserts a
   diagram, rerenderVis(name) redraws it after a click (js/09-router.js).
   Every diagram reads its texts from VISTX.<name> (content/<lang>/08-diagram-texts.js). */
const VS = { logik: "mix", spek: null, karte: null, may: 0, kreis: 0, gq: "" };
function vis(name) { return '<div class="vis" id="vis-' + name + '">' + VIS[name]() + "</div>"; }
function rerenderVis(name) { const el = document.getElementById("vis-" + name); if (el) el.innerHTML = VIS[name](); }
const arrowDefs = "<defs>" + ["de", "in", "mix", "ab"].map((k) => '<marker id="ar-' + k + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="var(--' + k + ')"/></marker>').join("") + "</defs>";
const VIS = {
  quali: () => { const X = VISTX.quali; return '<div class="tblwrap"><table class="tbl"><tr>' + X.head.map((h) => "<th>" + h + "</th>").join("") + "</tr>" +
    X.rows.map((r) => "<tr><td><b>" + r[0] + "</b></td>" + r.slice(1).map((c, i, a) => (i === a.length - 1 ? '<td class="muted">' : "<td>") + c + "</td>").join("") + "</tr>").join("") + "</table></div>"; },
  logik: () => {
    const m = VS.logik, X = VISTX.logik, l = X.l;
    const lay = (y, t) => '<rect class="svgbox" x="70" y="' + y + '" width="200" height="40" rx="12"/><text class="svgt" x="170" y="' + (y + 19) + '" text-anchor="middle">' + t[0] + '</text><text class="svgs" x="170" y="' + (y + 32) + '" text-anchor="middle">' + t[1] + "</text>";
    const ar = (x1, y1, x2, y2, k, lbl, lx, anchor) => '<path d="M' + x1 + " " + y1 + " L" + x2 + " " + y2 + '" stroke="var(--' + k + ')" stroke-width="3" marker-end="url(#ar-' + k + ')"/>' + (lbl ? '<text class="svgs" x="' + lx + '" y="' + ((y1 + y2) / 2 + 4) + '" text-anchor="' + anchor + '" style="fill:var(--' + k + ')">' + lbl + "</text>" : "");
    let a = "";
    if (m === "de") a = ar(170, 62, 170, 106, "de", l.ableiten, 180, "start") + ar(170, 152, 170, 196, "de", l.anwenden, 180, "start");
    if (m === "in") a = ar(170, 196, 170, 152, "in", l.buendeln, 180, "start") + ar(170, 106, 170, 62, "in", l.verall, 180, "start");
    if (m === "mix") a = ar(120, 62, 120, 106, "de", l.haupt[0], 110, "end") + '<text class="svgs" x="110" y="98" text-anchor="end" style="fill:var(--de)">' + l.haupt[1] + "</text>" + ar(120, 152, 120, 196, "de", l.anwenden, 110, "end") +
      ar(220, 196, 220, 152, "in", l.sub[0], 230, "start") + '<text class="svgs" x="230" y="188" text-anchor="start" style="fill:var(--in)">' + l.sub[1] + "</text>" + ar(220, 106, 220, 62, "in", l.schaerfen, 230, "start");
    if (m === "ab") a = '<path d="M275 216 C330 200 330 40 275 22" stroke="var(--ab)" stroke-width="3" fill="none" marker-end="url(#ar-ab)"/><path d="M65 22 C10 40 10 200 65 216" stroke="var(--ab)" stroke-width="3" fill="none" marker-end="url(#ar-ab)"/>' +
      '<text class="svgs" x="318" y="122" text-anchor="middle" style="fill:var(--ab)" transform="rotate(-90 318 122)">' + l.ab1 + '</text><text class="svgs" x="22" y="122" text-anchor="middle" style="fill:var(--ab)" transform="rotate(-90 22 122)">' + l.ab2 + "</text>";
    return '<div class="seg" role="tablist">' + ["de", "in", "mix", "ab"].map((k) => '<button data-act="vis-logik" data-k="' + k + '" class="' + (m === k ? "on" : "") + '">' + LG[k].name + "</button>").join("") + "</div>" +
      '<svg viewBox="0 0 340 240" role="img" aria-label="' + X.aria + LG[m].name + '">' + arrowDefs + lay(20, X.layers[0]) + lay(110, X.layers[1]) + lay(196, X.layers[2]) + a + "</svg>" +
      '<div class="cap">' + X.txt[m] + "</div>";
  },
  spektrum: () => {
    const X = VISTX.spek, ids = Object.keys(IV).sort((a, b) => (IV[a].pos[0] + IV[a].pos[1]) - (IV[b].pos[0] + IV[b].pos[1]));
    let h = '<div class="spaxis"><span></span><div>' + X.axis.map((t) => "<span>" + t + "</span>").join("") + "</div></div>";
    ids.forEach((k) => {
      const iv = IV[k], c = (iv.pos[0] + iv.pos[1]) / 2;
      h += '<button class="sprow' + (VS.spek === k ? " on" : "") + '" data-act="vis-spek" data-k="' + k + '"><b>' + iv.em + " " + iv.name + '</b><span class="track"><s style="left:' + (iv.pos[0] * 100) + "%;width:" + ((iv.pos[1] - iv.pos[0]) * 100) + '%"></s><i style="left:' + (c * 100) + '%"></i></span></button>';
    });
    h += '<div class="cap">' + X.cap + "</div>";
    if (VS.spek) {
      const iv = IV[VS.spek];
      h += '<div class="panel detail" style="margin:10px 0 0"><h3>' + iv.em + " " + iv.name + '</h3><p class="small muted" style="margin:0 0 8px">' + iv.by + "</p><p>" + iv.short + '</p><p class="small"><b>' + X.wissen + "</b> " + iv.wissen + "</p>" +
        '<a class="btn small primary" href="#/compass" data-act="pick-iv" data-k="' + VS.spek + '">' + ICON.compass + X.take + "</a></div>";
    }
    return h;
  },
  karte: () => {
    const X = VISTX.karte, px = (x) => 34 + x * 280, py = (y) => 262 - y * 236;
    let s = '<svg viewBox="0 0 340 300" role="img" aria-label="' + X.aria + '">' +
      '<defs><linearGradient id="kx" x1="0" x2="1"><stop offset="0" stop-color="var(--de)" stop-opacity=".18"/><stop offset="1" stop-color="var(--in)" stop-opacity=".18"/></linearGradient></defs>' +
      '<rect x="34" y="26" width="280" height="236" rx="12" fill="url(#kx)" stroke="var(--line)"/>' +
      '<line x1="174" y1="26" x2="174" y2="262" stroke="var(--line2)" stroke-dasharray="4 4"/><line x1="34" y1="144" x2="314" y2="144" stroke="var(--line2)" stroke-dasharray="4 4"/>' +
      '<text class="svgs" x="34" y="282">' + X.x[0] + '</text><text class="svgs" x="314" y="282" text-anchor="end">' + X.x[1] + "</text>" +
      '<text class="svgs" x="18" y="262" transform="rotate(-90 18 262)">' + X.y[0] + '</text><text class="svgs" x="18" y="26" text-anchor="end" transform="rotate(-90 18 26)">' + X.y[1] + "</text>";
    const sel = S.sel.pr;
    Object.keys(PR).forEach((k) => {
      const p = PR[k], x = px(p.x), y = py(p.y), on = VS.karte === k || (!VS.karte && sel === k);
      const col = ["var(--bad)", "var(--warn)", "var(--good)"][p.sup];
      s += '<g data-act="vis-karte" data-k="' + k + '" style="cursor:pointer"><circle cx="' + x + '" cy="' + y + '" r="16" fill="transparent"/>' +
        (on ? '<circle cx="' + x + '" cy="' + y + '" r="11" fill="none" stroke="var(--text)" stroke-width="2"/>' : "") +
        '<circle cx="' + x + '" cy="' + y + '" r="6.5" fill="' + col + '" stroke="var(--card)" stroke-width="2"/>' +
        '<text class="svgt" style="font-size:10.5px" x="' + (x + (p.la === "l" ? -11 : 11)) + '" y="' + (y + 4) + '" text-anchor="' + (p.la === "l" ? "end" : "start") + '">' + p.short + "</text></g>";
    });
    s += '</svg><div class="chips small" style="gap:12px;margin-top:4px">' + [2, 1, 0].map((i) => '<span class="fit ' + FITC[i] + '">' + UI.sup[i] + "</span>").join("") + "</div>";
    const k = VS.karte || sel;
    return s + (k ? prCard(k, true) : '<div class="cap">' + X.cap + "</div>");
  },
  baum: () => {
    const X = VISTX.baum;
    return '<ul class="tree">' + X.T.map((c) => '<li style="--fc:' + c[0] + '"><span class="cf">' + c[1] + '</span><span class="n">Σ ' + c[2] + "</span><ul>" + c[3].map((s) => "<li><span>" + s[0] + '</span><span class="n">' + s[1] + "</span></li>").join("") + "</ul></li>").join("") + "</ul>" +
      '<div class="cap">' + X.cap + "</div>";
  },
  mayring: () => {
    const X = VISTX.mayring, n = VS.may;
    let h = '<div class="seg">' + X.L.map((l, i) => '<button data-act="vis-may" data-k="' + i + '" class="' + (n === i ? "on" : "") + '">' + (i + 1) + ". " + l + "</button>").join("") + "</div>";
    h += '<div class="tblwrap mt"><table class="tbl mtable"><tr>' + X.th.slice(0, n + 1).map((t) => "<th>" + t + "</th>").join("") + "</tr>";
    X.D.forEach((d) => {
      h += "<tr><td>" + d[0] + "</td>" + (n >= 1 ? '<td class="' + (n === 1 ? "new" : "") + '">' + d[1] + "</td>" : "") + (n >= 2 ? '<td class="' + (n === 2 ? "new" : "") + '">' + d[2] + "</td>" : "") +
        (n >= 3 ? '<td class="new"><span class="mcat" style="background:' + X.K[d[3]][1] + '">' + X.K[d[3]][0] + "</span></td>" : "") + "</tr>";
    });
    return h + '</table></div><div class="cap">' + X.cap[n] + "</div>";
  },
  kreis: () => {
    const X = VISTX.kreis, P = X.P, cx = 170, cy = 150, R = 112, sel = VS.kreis;
    let s = '<svg viewBox="0 0 340 300" role="img" aria-label="' + X.aria + '">' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="var(--line2)" stroke-width="2" stroke-dasharray="3 5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="48" fill="color-mix(in srgb, var(--accent) 22%, var(--card))" stroke="var(--accent)" stroke-width="2"/>' +
      '<text class="svgt" x="' + cx + '" y="' + (cy - 3) + '" text-anchor="middle">' + X.center[0] + '</text><text class="svgt" x="' + cx + '" y="' + (cy + 12) + '" text-anchor="middle">' + X.center[1] + "</text>";
    P.forEach((p, i) => {
      const a = -Math.PI / 2 + i * 2 * Math.PI / 7, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a), on = i === sel;
      s += '<line x1="' + (cx + 50 * Math.cos(a)) + '" y1="' + (cy + 50 * Math.sin(a)) + '" x2="' + (cx + (R - 22) * Math.cos(a)) + '" y2="' + (cy + (R - 22) * Math.sin(a)) + '" stroke="' + (on ? "var(--accent)" : "var(--line2)") + '" stroke-width="' + (on ? 2.5 : 1.5) + '"/>' +
        '<g data-act="vis-kreis" data-k="' + i + '" style="cursor:pointer"><circle cx="' + x + '" cy="' + y + '" r="21" fill="' + (on ? "var(--accent)" : "var(--card)") + '" stroke="var(--accent)" stroke-width="2"/>' +
        '<text x="' + x + '" y="' + (y + 5) + '" text-anchor="middle" style="font:800 14px system-ui;fill:' + (on ? "#fff" : "var(--text)") + '">' + (i + 1) + "</text></g>";
    });
    const p = P[sel];
    return s + '</svg><div class="panel detail" style="margin:6px 0 0"><h3>' + X.phase + (sel + 1) + ": " + p[0] + '</h3><p style="margin:0 0 8px">' + p[1] + '</p><span class="tag n">🪼 ' + p[2] + "</span></div>";
  },
  transkript: () => VISTX.transkript
};

// data-act="vis-<key>" -> change VS, return the name of the diagram to redraw
const VIS_ACT = {
  logik: (k) => { VS.logik = k; return "logik"; },
  spek: (k) => { VS.spek = VS.spek === k ? null : k; return "spektrum"; },
  karte: (k) => { VS.karte = k; return "karte"; },
  may: (k) => { VS.may = +k; return "mayring"; },
  kreis: (k) => { VS.kreis = +k; return "kreis"; }
};

function prCard(k, inVis) {
  const p = PR[k];
  return '<div class="panel detail" style="margin:' + (inVis ? "10px 0 0" : "0") + '"><h3>' + p.name + '</h3><p class="small muted" style="margin:0 0 8px">' + p.by + "</p>" +
    '<div class="chips" style="gap:6px;margin-bottom:8px">' + Object.keys(LG).filter((l) => p.lg[l] === 2).map(lgTag).join("") + supTag(p.sup) + "</div><p>" + p.what + "</p>" +
    "<h4>" + UI.det.steps + '</h4><ol class="steps">' + p.steps.map((s) => "<li><small>" + s + "</small></li>").join("") + "</ol>" +
    (p.grenzen ? "<h4>" + UI.det.grenzen + '</h4><p class="small">' + p.grenzen + "</p>" : "") + box("jq", "🪼", UI.det.injq, p.jq) + "</div>";
}
