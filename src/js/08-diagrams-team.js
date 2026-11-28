/* jellyqda Assistant :: js/08-diagrams-team.js
   Interactive diagrams for the features of jellyqda 0.10:
     faelle   what a case can be: one document, several documents, or the
              speakers of a group interview -- and what the code matrix
              then compares
     team     team work in four steps: set up, hand out copies, code,
              merge (with "new / already there / conflict")
     pseudo   pseudonymising: type a key list, see the transcript change
   Texts: VISTX.faelle / .team / .pseudo in content/<lang>/12-diagram-texts-team.js.
   Shared by both languages; build.py wraps all files in one function scope. */

Object.assign(VS, {
  fa: "doc",                                              // faelle: doc | multi | group
  tm: 0,                                                  // team: step 0-3
  ps: { key: null, whole: true, nocase: false }           // pseudo: key list text (null = the example), options
});

Object.assign(VIS, {
  // cases: documents as boxes, their parts coloured by the case they belong to
  faelle: () => {
    const X = VISTX.faelle, m = X.modes[VS.fa];
    const col = (k) => X.colors[k] || "var(--line2)";
    let h = '<div class="seg">' + Object.keys(X.modes).map((k) => '<button data-act="vis-fa" data-k="' + k + '" class="' + (VS.fa === k ? "on" : "") + '">' + X.modes[k].label + "</button>").join("") + "</div>";
    h += '<div class="fadocs">' + m.docs.map((d) => '<div class="fadoc"' + (d.c ? ' style="--fc:' + col(d.c) + '"' : "") + "><b>📄 " + d.name + "</b>" +
      (d.turns ? '<div class="faturns">' + d.turns.map((t) => '<span class="faturn" style="--fc:' + col(t[1]) + '"><i>' + t[0] + "</i> " + t[2] + "</span>").join("") + "</div>" : "") +
      (d.c ? '<span class="facase" style="--fc:' + col(d.c) + '">' + X.caseL + " " + d.c + "</span>" : "") + "</div>").join("") + "</div>";
    h += '<div class="falegend">' + m.cases.map((c) => '<span class="cchip" style="--cc:' + col(c) + '">' + X.caseL + " " + c + "</span>").join("") + "</div>";
    h += '<div class="cap">' + m.cap + "</div>";
    h += '<h4 class="vh">' + X.matrixT + '</h4><div class="tblwrap"><table class="tbl famx"><tr><th>Code</th>' + m.cases.map((c) => '<th><span class="cchip" style="--cc:' + col(c) + '">' + c + "</span></th>").join("") + "</tr>" +
      X.codes.map((code, i) => "<tr><td>" + code + "</td>" + m.matrix[i].map((n) => "<td>" + (n || "–") + "</td>").join("") + "</tr>").join("") + "</table></div>";
    return h + box("jq", "🪼", X.howT, m.how);
  },

  // team work: four steps; step 4 is the merge result
  team: () => {
    const X = VISTX.team, s = VS.tm, st = X.steps[s];
    let h = '<div class="seg">' + X.steps.map((p, i) => '<button data-act="vis-tm" data-k="' + i + '" class="' + (s === i ? "on" : "") + '">' + (i + 1) + ". " + p.t + "</button>").join("") + "</div>";
    const col = (who, items) => '<div class="tmcol"><h4>' + who + "</h4><ul>" + items.map((it) => '<li class="' + (it[1] || "") + '">' + it[0] + (it[2] ? ' <span class="tmbadge ' + it[1] + '">' + it[2] + "</span>" : "") + "</li>").join("") + "</ul></div>";
    h += '<div class="tmcols">' + st.cols.map((c) => col(c[0], c[1])).join(s < 3 ? '<div class="tmarrow">' + (s === 1 ? "⇢" : "") + "</div>" : '<div class="tmarrow">⇨</div>') + "</div>";
    return h + '<div class="panel detail" style="margin:10px 0 0"><p style="margin:0">' + st.d + "</p></div>";
  },

  // pseudonymising: key list in, transcript out (output redrawn while typing)
  pseudo: () => {
    const X = VISTX.pseudo, P = VS.ps;
    if (P.key === null) P.key = X.key;
    return '<label class="vh" for="ps-key">' + X.keyL + '</label><textarea id="ps-key" class="pskey" rows="5" spellcheck="false">' + esc(P.key) + "</textarea>" +
      '<div class="psopts"><label class="tog"><input type="checkbox" data-act="vis-pswhole"' + (P.whole ? " checked" : "") + "> " + X.wholeL + '</label><label class="tog"><input type="checkbox" data-act="vis-pscase"' + (P.nocase ? " checked" : "") + "> " + X.caseL + "</label></div>" +
      '<div id="ps-out">' + pseudoOut() + "</div>";
  }
});

/* The replacement, the same rules as qda_pseudonyms() in jellyqda: longest
   names first, whole words, replacements are never replaced again. */
function pseudoOut() {
  const X = VISTX.pseudo, P = VS.ps;
  const pairs = P.key.split("\n").map((l) => l.split("=")).filter((p) => p.length >= 2 && p[0].trim())
    .map((p) => [p[0].trim(), p.slice(1).join("=").trim()]).sort((a, b) => b[0].length - a[0].length);
  const re = (s) => new RegExp((P.whole ? "(?<![\\p{L}\\p{N}])" : "") + s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + (P.whole ? "(?![\\p{L}\\p{N}])" : ""), "gu" + (P.nocase ? "i" : ""));
  const counts = pairs.map(() => 0);
  let lines = X.text.map((l) => esc(l));
  pairs.forEach((p, k) => { lines = lines.map((l) => l.replace(re(esc(p[0])), () => { counts[k]++; return "\u0001" + k + "\u0002"; })); });
  lines = lines.map((l) => l.replace(/\u0001(\d+)\u0002/g, (_, k) => '<mark class="psrep">' + esc(pairs[+k][1]) + "</mark>"));
  return '<h4 class="vh">' + X.outL + '</h4><div class="transcript">' + lines.map((l) => "<div>" + l + "</div>").join("") + "</div>" +
    '<div class="chips small mt">' + pairs.map((p, k) => '<span class="fit ' + (counts[k] ? "g" : "b") + '">' + esc(p[0]) + ": " + counts[k] + "</span>").join("") + "</div>" +
    '<div class="cap">' + (pairs.some((p, k) => !counts[k]) ? X.zero : X.ok) + "</div>";
}

Object.assign(VIS_ACT, {
  fa: (k) => { VS.fa = k; return "faelle"; },
  tm: (k) => { VS.tm = +k; return "team"; },
  pswhole: () => { VS.ps.whole = !VS.ps.whole; return "pseudo"; },
  pscase: () => { VS.ps.nocase = !VS.ps.nocase; return "pseudo"; }
});

// typing in the key list redraws only the output, so the cursor stays where it is
document.addEventListener("input", (e) => {
  if (e.target.id !== "ps-key") return;
  VS.ps.key = e.target.value;
  const out = document.getElementById("ps-out");
  if (out) out.innerHTML = pseudoOut();
});
