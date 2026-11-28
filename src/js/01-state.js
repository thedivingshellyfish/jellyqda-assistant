/* jellyqda Assistant :: js/01-state.js
   Saved state (localStorage only, no cookies) and the light/dark theme.
   Shared by both languages; build.py wraps all files in one function scope. */

/* ---------- Zustand (nur localStorage, keine Cookies) ---------- */
const KEY = "jellyqda-assistenz-v1";
const DEF = () => ({ theme: null, sel: {}, step: 0, read: {}, quiz: {}, tour: {}, check: {}, notice: false });
let S = DEF(), CAN_STORE = true;
try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { CAN_STORE = false; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { CAN_STORE = false; } }
function wipe() { try { localStorage.removeItem(KEY); } catch (e) {} const t = S.theme; S = DEF(); S.theme = t; S.notice = true; }

function applyTheme() {
  const sys = window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  const th = S.theme || sys;
  document.documentElement.setAttribute("data-theme", th);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", th === "light" ? "#f5f6fb" : "#0b1020");
}
