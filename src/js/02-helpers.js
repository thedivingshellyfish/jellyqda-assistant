/* jellyqda Assistant :: js/02-helpers.js
   Small HTML helpers: escaping, icons, logo, boxes, code boxes, screenshots, toast.
   Shared by both languages; build.py wraps all files in one function scope. */

/* ---------- Helpers ---------- */
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const I = (p) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + "</svg>";
const ICON = {
  home: I('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'),
  compass: I('<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'),
  book: I('<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 21.5V4.5"/>'),
  jelly: I('<path d="M5 12a7 7 0 0 1 14 0c0 .8-.6 1.3-1.3 1.3H6.3C5.6 13.3 5 12.8 5 12z"/><path d="M8 14c0 3-1.5 4-1.5 6M11 14c0 3 1 4 0 7M14 14c0 3-1 4 0 7M17 14c0 3 1.5 4 1.5 6"/>'),
  more: I('<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'),
  back: I('<path d="M15 18 9 12l6-6"/>'), chev: I('<path d="m9 6 6 6-6 6"/>'), right: I('<path d="m9 18 6-6-6-6"/>'), left: I('<path d="m15 18-6-6 6-6"/>'),
  check: I('<path d="M20 6 9 17l-5-5"/>'), copy: I('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
  search: I('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  pdf: I('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M12 12v6M9 15l3 3 3-3"/>'),
  sun: I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: I('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'), reset: I('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
  lock: I('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  dl: I('<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/>'), ul: I('<path d="M12 21V9"/><path d="m7 14 5-5 5 5"/><path d="M5 3h14"/>')
};
// Theme button: the diving jellyfish, as in jellyqda (app + website) and
// jellyqda drift & play. Light: it floats near the surface; dark: it turns
// over and dives into deep blue water. Animation in pure CSS
// (css/02-layout.css, keyed on data-theme), so no re-render is needed.
const DIVE = '<svg class="dive" viewBox="0 0 64 64" aria-hidden="true"><rect class="tw" x="2" y="2" width="60" height="60" rx="16"/>' +
  '<g class="tbubs"><circle cx="14" cy="50" r="2.4"/><circle cx="50" cy="44" r="1.8"/><circle cx="46" cy="56" r="1.5"/></g>' +
  '<g class="tj"><g class="tj-in"><path class="tbell" d="M16 30c0-9 7-16 16-16s16 7 16 16c0 2-1.5 3-3 3H19c-1.5 0-3-1-3-3z"/>' +
  '<path class="ttent" d="M22 35c0 6-3 8-3 12M28 35c0 6 2 8 0 13M36 35c0 6-2 8 0 13M42 35c0 6 3 8 3 12"/>' +
  '<circle class="teye" cx="27" cy="25" r="2.3"/><circle class="teye" cx="37" cy="25" r="2.3"/></g></g></svg>';
// tooltip of the jellyfish: what a click will do
const diveLabel = () => document.documentElement.getAttribute("data-theme") === "light" ? UI.themeDive : UI.themeSurface;
// the Assistant's logo: violet -> coral -> yellow (same as jellyqda-logo.svg, the tab icon)
const LOGO = '<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset=".5" stop-color="#f78fb3"/><stop offset="1" stop-color="#f8d338"/></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
  '<rect width="64" height="64" rx="18" fill="url(#lg)"/><rect width="64" height="64" rx="18" fill="url(#gl)"/><path d="M16 32c0-9 7-16 16-16s16 7 16 16c0 2-1.5 3-3 3H19c-1.5 0-3-1-3-3z" fill="#fff"/>' +
  '<path d="M22 37c0 6-3 8-3 12M28 37c0 6 2 8 0 13M36 37c0 6-2 8 0 13M42 37c0 6 3 8 3 12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>' +
  '<circle cx="27" cy="27" r="2.3" fill="#4c3fb0"/><circle cx="37" cy="27" r="2.3" fill="#4c3fb0"/><path d="M29.5 30.5q2.5 2 5 0" stroke="#4c3fb0" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
const FITC = ["b", "o", "g"];
const fitTag = (f) => f == null ? "" : '<span class="fit ' + FITC[f] + '">' + UI.fit[f] + "</span>";
const box = (k, em, t, d) => '<div class="box ' + k + '"><span>' + em + "</span><div><b>" + t + "</b>" + d + "</div></div>";
const head = (t, sub, back) => '<div class="pagehead">' + (back ? '<a class="iconbtn" href="' + back + '" aria-label="' + UI.back + '">' + ICON.back + "</a>" : "") +
  '<div style="flex:1;min-width:0"><h2>' + t + "</h2>" + (sub ? '<div class="sub">' + sub + "</div>" : "") + "</div></div>";
function ring(p) {
  const r = 32, c = 2 * Math.PI * r;
  return '<svg viewBox="0 0 78 78"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--accent2)"/></linearGradient></defs><circle cx="39" cy="39" r="' + r + '" stroke="var(--line)" stroke-width="8" fill="none"/>' +
    (p > 0 ? '<circle cx="39" cy="39" r="' + r + '" stroke="url(#rg)" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="' + (c * p).toFixed(1) + " " + c.toFixed(1) + '"/>' : "") + "</svg>";
}
const codeStore = [];
function hlR(code) {
  return esc(code).replace(/(#.*)$/gm, '<span class="c-com">$1</span>')
    .replace(/(&quot;[^&]*?&quot;)/g, '<span class="c-str">$1</span>')
    .replace(/\b(qda_\w+|library|source)\(/g, '<span class="c-fn">$1</span>(');
}
function codeBox(code, label, prose) {
  const id = codeStore.push(code) - 1;
  return '<div class="codebox"><div class="codebar"><span class="lang">' + (label || "R") + '</span><button data-act="copy" data-id="' + id + '">' + ICON.copy + " " + UI.copy + "</button></div>" +
    '<pre class="' + (prose ? "prose" : "") + '">' + (prose ? esc(code) : hlR(code)) + "</pre></div>";
}
const shot = (f, cap) => '<figure class="shot" data-missing="' + esc(UI.shotMissing) + '"><img src="' + IMG + f + '" alt="' + esc(cap) + '" loading="lazy" onerror="this.parentNode.classList.add(\'noimg\')"><figcaption>' + cap + "</figcaption></figure>";
const lgTag = (k) => '<span class="tag ' + LG[k].cls + '">' + LG[k].name + "</span>";
const supTag = (s) => '<span class="fit ' + FITC[s] + '">' + UI.supPre + UI.sup[s] + "</span>";
function toast(msg) { const t = document.getElementById("toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("show"), 1800); }
