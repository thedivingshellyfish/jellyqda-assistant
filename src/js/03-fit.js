/* jellyqda Assistant :: js/03-fit.js
   How well aim, interview type, openness, logic and method fit together.
   Shared by both languages; build.py wraps all files in one function scope. */

/* ---------- Fit: 2 good, 1 justify, 0 reconsider ---------- */
function fitSt(sel, s) { return sel.iv ? IV[sel.iv].st[s] : null; }
function fitLg(sel, l) {
  const f = [];
  if (sel.iv) f.push(IV[sel.iv].lg[l]);
  if (sel.st) f.push(ST[sel.st].lg[l]);
  return f.length ? Math.min.apply(null, f) : null;
}
function fitPr(sel, p) {
  const f = [];
  if (sel.iv) f.push(IV[sel.iv].good.includes(p) ? 2 : IV[sel.iv].ok.includes(p) ? 1 : 0);
  if (sel.lg) f.push(PR[p].lg[sel.lg]);
  return f.length ? Math.min.apply(null, f) : null;
}
const STEPS = ["zi", "iv", "st", "lg", "pr", "plan"];
function links(sel) {
  return {
    iv: sel.zi && sel.iv ? (ZI[sel.zi].iv.includes(sel.iv) ? 2 : 1) : null,
    st: sel.iv && sel.st ? fitSt(sel, sel.st) : null,
    lg: sel.iv && sel.lg ? fitLg(sel, sel.lg) : null,
    pr: sel.pr ? fitPr(sel, sel.pr) : null
  };
}
function score(sel) {
  const v = Object.values(links(sel)).filter((x) => x != null);
  if (!v.length) return null;
  return v.reduce((a, b) => a + b, 0) / (2 * v.length) * (Math.min.apply(null, v) === 0 ? .6 : 1);
}
