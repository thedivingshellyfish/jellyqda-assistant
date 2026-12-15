/* jellyqda Assistant :: content/en/16-sequence.js
   Texts of the uncovering exercise "Sequential analysis & readings" (drawn in js/08d-sequence.js),
   inserted in the basics module basics/085-sequenz.js.
   S = sequences { t text, check: [[reading, status, reason]] (checking the earlier readings
   when this sequence is uncovered; status + supported, - refuted, ~ open),
   les: [[reading, text]] new readings, folge follow-up hypothesis }.
   The text is invented. Procedure after Rosenthal (2018) and Wernet (2014). */

Object.assign(VISTX, {
  seq: {
    intro: "An invented beginning of a life story, answering the request “Please tell me your life story”. For each sequence, first note your own readings – then compare them with the examples.",
    seqL: "Sequence", cover: "still covered",
    show: "Show example", hide: "Hide example",
    next: "Uncover the next sequence", back: "Back", restart: "Start again",
    checkT: "Checking the earlier readings", newT: "Readings of this sequence", folgeT: "Follow-up hypothesis: what would have to come next?",
    st: { "+": "supported", "-": "refuted", "~": "open" },
    endT: "Provisional case structure hypothesis",
    end: "The person presents their life story as self-assertion against the family of origin: the real beginning is leaving, not birth. The missing recognition by the mother stays unresolved – and shapes the narrative (“still”).",
    endNote: "Provisional means: the hypothesis is checked further against the whole interview and may still fall. In biographical case reconstruction, the analysis of the biographical data (what actually happened when) is a separate step.",
    S: [
      { t: "“Well, um … where should I start?”",
        les: [["A", "The person is unsure what is expected of them."], ["B", "There is so much to tell that starting is hard – an eventful story."], ["C", "A filler to gain time; the person has a ready-made version in mind."]],
        folge: "If A is right, a question to the interviewer follows. If B, the narrative jumps into the middle of an event. If C, a smooth, chronological CV begins (“I was born …”)." },
      { t: "“I was born in 1968, in a small village – but that’s not really important.”",
        check: [["A", "-", "no question back, the person starts on their own"], ["B", "~", "no jump into an event yet"], ["C", "~", "a chronological start – but immediately taken back"]],
        les: [["D", "The person knows the pattern “a life story starts with birth” – and breaks it: they want to decide for themselves what counts."], ["E", "Their origin, the village, is something they set themselves apart from."]],
        folge: "If D or E is right, the person will soon set their own, “real” beginning – probably an event to do with leaving or setting themselves apart." },
      { t: "“It only gets important when I left home at sixteen.”",
        check: [["B", "+", "the narrative starts at a turning point"], ["C", "-", "the person leaves the chronology and sets their own beginning"], ["D", "+", "the real beginning is self-chosen"], ["E", "+", "leaving home means setting oneself apart from one’s origin"]],
        les: [["F", "Leaving as liberation: the person presents themselves as self-made."], ["G", "Leaving as a rupture: something was lost then that still has an effect today."]],
        folge: "If F is right, a story of success or advancement follows. If G, signs of a conflict with the family appear." },
      { t: "“My mother still hasn’t understood it to this day.”",
        check: [["F", "~", "no success story yet – but not refuted either"], ["G", "+", "the conflict with the family reaches into the present"]],
        les: [["H", "The narrative is also addressed to the mother: the person justifies their path."], ["I", "Recognition by the family is missing – and matters despite all the distance."]],
        folge: "If H is right, argumentative passages follow: reasons, a balance sheet, a “still”." },
      { t: "“But anyway – I still made something of myself.”",
        check: [["F", "+", "here comes the self-assertion: “made something of myself”"], ["H", "+", "taking stock and justifying: “still”"], ["I", "+", "“but anyway” brushes the missing recognition aside without resolving it"]] }
    ]
  }
});
