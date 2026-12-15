/* jellyqda Assistant :: js/08d-sequence.js
   Uncovering exercise of the basics module "Sequential analysis & readings":
   one sequence after the other is uncovered; for each, example readings,
   the check of the earlier readings and a follow-up hypothesis can be shown.
   Texts: VISTX.seq (content/<lang>/16-sequence.js).
   Named 08d so that it loads before 09-router.js, where the app starts.
   Shared by both languages; build.py wraps all files in one function scope. */

Object.assign(VS, { sq: 0, sqShow: false });        // uncovered sequence, example shown (not saved)

Object.assign(VIS, {
  sequenz: () => {
    const X = VISTX.seq, n = X.S.length, k = Math.max(0, Math.min(n - 1, VS.sq)), s = X.S[k], last = k === n - 1;
    const stTag = (v) => '<span class="fit ' + { "+": "g", "-": "b", "~": "o" }[v] + '">' + X.st[v] + "</span>";
    let h = '<p class="small">' + X.intro + '</p><ol class="seqtxt">' + X.S.map((q, i) =>
      i < k ? '<li class="done">' + q.t + "</li>" : i === k ? '<li class="cur"><b>' + q.t + "</b></li>" :
      '<li class="cov" aria-label="' + X.seqL + " " + (i + 1) + ": " + X.cover + '"><span>' + X.cover + "</span></li>").join("") + "</ol>";
    h += '<div class="btnrow noprint"><button class="btn small" data-act="vis-sq" data-k="show" aria-expanded="' + VS.sqShow + '">' + (VS.sqShow ? X.hide : X.show) + "</button></div>";
    if (VS.sqShow) {
      h += '<div class="relcard">';
      if (s.check) h += "<p><b>" + X.checkT + '</b></p><ul class="seqles">' + s.check.map((c) =>
        "<li>" + stTag(c[1]) + " <b>" + c[0] + "</b> " + (c[1] === "-" ? "<s>" + c[2] + "</s>" : c[2]) + "</li>").join("") + "</ul>";
      if (s.les) h += "<p><b>" + X.newT + '</b></p><ul class="seqles">' + s.les.map((l) => "<li><b>" + l[0] + "</b> " + l[1] + "</li>").join("") + "</ul>";
      if (s.folge) h += "<p><b>" + X.folgeT + '</b></p><p class="small">' + s.folge + "</p>";
      if (last) h += "<p><b>" + X.endT + "</b></p><p>" + X.end + '</p><p class="small muted">' + X.endNote + "</p>";
      h += "</div>";
    }
    h += '<div class="btnrow noprint">' + (k > 0 ? '<button class="btn small" data-act="vis-sq" data-k="back">' + ICON.left + " " + X.back + "</button>" : "") +
      (!last ? '<button class="btn small primary" data-act="vis-sq" data-k="next">' + X.next + " " + ICON.right + "</button>" :
        '<button class="btn small" data-act="vis-sq" data-k="reset">' + X.restart + "</button>") + "</div>";
    return h;
  }
});

Object.assign(VIS_ACT, {
  sq: (k) => {
    if (k === "show") VS.sqShow = !VS.sqShow;
    else { VS.sq = k === "next" ? VS.sq + 1 : k === "back" ? VS.sq - 1 : 0; VS.sqShow = false; }
    return "sequenz";
  }
});
