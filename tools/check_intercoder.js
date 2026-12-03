#!/usr/bin/env node
/* Check the intercoder calculator against jellyqda.
   Usage: node tools/check_intercoder.js [JELLYQDA_DIR]

   1. Self-tests of shown(), icNum(), icPct(), landisKoch() and icClass() from
      src/js/05-diagrams-analysis.js (rounding half away from zero, -0, limits).
   2. If JELLYQDA_DIR is given: the limits in jellyqda R/intercoder_stats.R
      (.ic_rating, .ic_class, .ic_class_alpha) must be the ones used here.
   Exits with 1 and a list of findings if anything differs. Needs only Node. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const src = fs.readFileSync(path.join(root, "src/js/05-diagrams-analysis.js"), "utf8");
const found = [];

// the block from "Shown values" up to icMetrics() is plain functions: run it on its own
const a = src.indexOf("/* ---------- Shown values"), b = src.indexOf("function icMetrics");
if (a < 0 || b < 0) { console.log("check_intercoder: block of shown values not found"); process.exit(1); }
const ctx = { VISTX: { kappa: { dec: "." } } };
vm.createContext(ctx);
vm.runInContext(src.slice(a, b) + "\nObject.assign(this, { shown, icNum, icPct, landisKoch, icClass });", ctx);
const { shown, icNum, icPct, landisKoch, icClass } = ctx;
const RATE = ["poor", "slight", "fair", "moderate", "substantial", "almost perfect"];

const eq = (what, got, want) => { if (got !== want) found.push(what + ": got " + JSON.stringify(got) + ", want " + JSON.stringify(want)); };
// [value, shown text, Landis & Koch, colour as kappa, colour as alpha]
const cases = [
  [0.205, "0.21", "fair", "lo", "lo"],
  [0.204, "0.20", "slight", "lo", "lo"],
  [-0.004, "0.00", "slight", "lo", "lo"],
  [-0.005, "-0.01", "poor", "lo", "lo"],
  [-0.125, "-0.13", "poor", "lo", "lo"],
  [0.405, "0.41", "moderate", "mid", "lo"],
  [0.604, "0.60", "moderate", "mid", "lo"],
  [0.605, "0.61", "substantial", "hi", "lo"],
  [0.65, "0.65", "substantial", "hi", "lo"],
  [0.665, "0.67", "substantial", "hi", "mid"],
  [0.664, "0.66", "substantial", "hi", "lo"],
  [0.795, "0.80", "substantial", "hi", "hi"],
  [0.805, "0.81", "almost perfect", "hi", "hi"],
  [1, "1.00", "almost perfect", "hi", "hi"]
];
cases.forEach(([v, txt, lk, ck, ca]) => {
  eq("icNum(" + v + ")", icNum(v), txt);
  eq("landisKoch(" + v + ")", RATE[landisKoch(v)], lk);
  eq("icClass(" + v + ", k)", icClass(v, "k"), ck);
  eq("icClass(" + v + ", a)", icClass(v, "a"), ca);
});
eq("shown(-0.004) is 0, not -0", Object.is(shown(-0.004), -0), false);
eq("icNum(0.6665, 3)", icNum(0.6665, 3), "0.667");
eq("icPct(10/12)", icPct(10 / 12), "83.3 %");
eq("icPct(0.9995)", icPct(0.9995), "100.0 %");
eq("icClass(0.9, p)", icClass(0.9, "p"), "n");
eq("icNum(null)", icNum(null), "–");
eq("icClass(null, k)", icClass(null, "k"), "na");

// limits in jellyqda
const jq = process.argv[2];
if (jq) {
  const r = fs.readFileSync(path.join(jq, "R/intercoder_stats.R"), "utf8");
  const body = (fn) => { const i = r.indexOf(fn + " <- function"); return i < 0 ? "" : r.slice(i, r.indexOf("\n}\n", i)); };
  const nums = (s) => (s.match(/(?<![\d.])0?\.\d+/g) || []).map(Number);
  const want = { ".ic_rating": [0.205, 0.405, 0.605, 0.805], ".ic_class": [0.605, 0.405], ".ic_class_alpha": [0.795, 0.665] };
  const here = {
    ".ic_rating": nums(src.slice(src.indexOf("const landisKoch"), src.indexOf("\n", src.indexOf("const landisKoch")))),
    ".ic_class": nums(src.slice(src.indexOf('if (kind === "k")'), src.indexOf("\n", src.indexOf('if (kind === "k")')))),
    ".ic_class_alpha": nums(src.slice(src.indexOf('if (kind === "a")'), src.indexOf("\n", src.indexOf('if (kind === "a")'))))
  };
  Object.keys(want).forEach((fn) => {
    const theirs = nums(body(fn)).filter((x) => x > 0);
    if (!theirs.length) found.push("jellyqda: " + fn + "() not found in R/intercoder_stats.R");
    else if (JSON.stringify(theirs) !== JSON.stringify(here[fn])) found.push(fn + ": jellyqda uses " + theirs.join(", ") + ", the assistant " + here[fn].join(", "));
  });
  const sh = body(".ic_shown");
  if (!/floor\(m \+ 0\.5 \+ 1e-9\)/.test(sh)) found.push(".ic_shown: rounding in jellyqda changed (expected floor(m + 0.5 + 1e-9))");
}

found.forEach((f) => console.log("  " + f));
console.log("check_intercoder: " + found.length + " finding(s)");
process.exit(found.length ? 1 : 0);
