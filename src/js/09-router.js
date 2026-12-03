/* jellyqda Assistant :: js/09-router.js
   Router (#/...), click / change / input handlers, start-up.
   Shared by both languages; build.py wraps all files in one function scope. */

/* ---------- Router & events ----------
   Clicks are handled in one place: elements carry data-act="<action>" and
   data-k="<key>"; "vis-<name>" actions change a diagram (see VIS_ACT below). */
const TABS = [["home", "#/", ICON.home], ["compass", "#/compass", ICON.compass], ["basics", "#/basics", ICON.book], ["tool", "#/tool", ICON.jelly], ["more", "#/more", ICON.more]];
function render(keepScroll) {
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  const r = parts[0] || "home";
  let html;
  if (r === "compass") html = vKompass();
  else if (r === "basics") html = parts[1] ? vModule(parts[1]) : vBasics();
  else if (r === "tool") html = parts[1] ? vTourStep(+parts[1]) : vTour();
  else if (r === "more") html = vMore(parts[1]);
  else if (r === "workshop") html = vWorkshop(parts[1]);    // js/08c-workshop.js
  else html = vHome();
  const y = window.scrollY;
  document.getElementById("app").innerHTML = '<div class="view">' + html + "</div>";
  window.scrollTo(0, keepScroll ? y : 0);
  document.getElementById("tabbar").innerHTML = '<div class="in">' + TABS.map((t, i) => '<a class="tab' + (r === t[0] ? " on" : "") + '" href="' + t[1] + '">' + t[2] + "<span>" + UI.tabs[i] + "</span></a>").join("") + "</div>";
}
window.addEventListener("hashchange", () => render(false));

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el) return;
  const a = el.dataset.act, k = el.dataset.k;
  if (a === "choose") {
    S.sel[el.dataset.step] = k; save(); render(true);
    const d = document.getElementById("detail");
    if (d && window.innerWidth < 700) d.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (a === "go-step") {
    e.preventDefault();
    if (el.disabled) return;
    S.step = Math.max(0, Math.min(5, +k)); save();
    if (location.hash !== "#/compass") location.hash = "#/compass"; else render(false);
  } else if (a === "restart") {
    S.sel = {}; S.step = 0; save(); render(false);
  } else if (a === "print") {
    window.print();
  } else if (a === "copy") {
    const txt = codeStore[+el.dataset.id], done = () => toast(UI.copied);
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, () => fallbackCopy(txt, done)); else fallbackCopy(txt, done);
  } else if (a === "quiz") {
    S.quiz[k] = +el.dataset.o; save(); render(true);
  } else if (a === "read") {
    S.read[k] = !S.read[k]; save(); render(true); if (S.read[k]) toast(UI.basics.good);
  } else if (a === "tour") {
    const i = +k, was = S.tour[i]; S.tour[i] = !was; save();
    if (!was && i < TOUR.length - 1) location.hash = "#/tool/" + (i + 2); else render(true);
  } else if (a === "theme") {
    // no re-render: the jellyfish dives / surfaces by CSS, only its label changes
    S.theme = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light"; save(); applyTheme();
    el.title = diveLabel(); el.setAttribute("aria-label", el.title); el.setAttribute("aria-pressed", String(S.theme === "dark"));
  } else if (a === "settheme") {
    S.theme = k === "auto" ? null : k; save(); applyTheme(); render(true);
  } else if (a === "notice-ok") {
    S.notice = true; save(); render(true);
  } else if (a === "wipe") {
    if (confirm(UI.more.wipeQ)) { wipe(); render(true); toast(UI.more.wiped); }
  } else if (a === "pick-iv") {
    S.sel.iv = k; S.step = 2; save();
  } else if (a.startsWith("ws-")) {
    wsAct(a.slice(3), k);                     // js/08c-workshop.js
  } else if (a.startsWith("vis-")) {
    const f = VIS_ACT[a.slice(4)];            // js/04-diagrams.js, js/05-diagrams-analysis.js
    if (f) rerenderVis(f(k, el));
  }
});
document.addEventListener("change", (e) => {
  const el = e.target;
  if (el.id === "ws-file") wsImport(el);
  if (el.dataset && el.dataset.act === "check") { S.check[el.dataset.k] = el.checked; save(); el.closest(".ck").classList.toggle("on", el.checked); }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "gq") { VS.gq = e.target.value; document.getElementById("gl").innerHTML = glossList(VS.gq); }
  if (e.target.dataset && e.target.dataset.ws) { S.ws[e.target.dataset.ws] = e.target.value; save(); }   // research workshop
});
function fallbackCopy(txt, cb) {
  const ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); cb(); } catch (e) {} ta.remove();
}
if (window.matchMedia) matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => { if (!S.theme) { applyTheme(); render(true); } });
applyTheme();
render(false);
