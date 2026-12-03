/* jellyqda Assistant :: js/01-state.js
   Saved state (localStorage only, no cookies) and the light/dark theme.
   Shared by both languages; build.py wraps all files in one function scope. */

/* ---------- State: what the visitor chose, read and ticked ----------
   S.sel    compass choices (zi aim, iv interview, st openness, lg logic, pr method)
   S.step   current compass step (0-5)   S.read   basics read (by module id)
   S.quiz   chosen quiz answers           S.tour   tour steps done (by index)
   S.check  ticked checklist items        S.theme  null (system) | "light" | "dark"
   S.ws     answers in the research workshop (js/08c-workshop.js) */
const KEY = "jellyqda-assistenz-v1";
const DEF = () => ({ theme: null, sel: {}, step: 0, read: {}, quiz: {}, tour: {}, check: {}, ws: {}, notice: false });
let S = DEF(), CAN_STORE = true;
try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { CAN_STORE = false; }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { CAN_STORE = false; } }
function wipe() { try { localStorage.removeItem(KEY); } catch (e) {} const t = S.theme; S = DEF(); S.theme = t; S.notice = true; }

function applyTheme() {
  const sys = window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  const th = S.theme || sys;
  document.documentElement.setAttribute("data-theme", th);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", th === "light" ? "#f5eef5" : "#231d2f");   // browser bar: page colour with a hint of the logo's coral
}
