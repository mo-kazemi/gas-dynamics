import { pageInit, fill, h, $, COURSE, qs, sessionById, authPanel, planBar, bars, podium, itemPoints, respId, SCORING, fmtDate } from "./app.js?v=20261203105200";

const b = await pageInit("");
const app = $("#app");
const s = sessionById(qs("s") || "S1");
if (!s) { fill(app, h("p", {}, "Session not found. ", h("a", { href: "index.html" }, "Back to the schedule"))); await new Promise(() => {}); }
document.title = `${s.id} ${s.title}`;
const w = COURSE.widgets[s.widget];
const idx = COURSE.sessions.indexOf(s);
const prev = COURSE.sessions[idx - 1], next = COURSE.sessions[idx + 1];

const checkin = h("div", { id: "checkin" });
fill(app, 
  h("p", { class: "eyebrow" }, `${fmtDate(s.date, { weekday: "long", month: "long", day: "numeric" })} · ${s.id}`),
  h("h1", {}, s.title),
  (() => { const due = COURSE.homework.filter(x => x.due === s.id), out = COURSE.homework.filter(x => x.out === s.id);
    return due.length || out.length ? h("p", {}, due.map(x => [h("b", {}, `${x.id} due`), " at the start of class. "]), out.map(x => [`${x.id} goes out today (`, h("a", { href: "homework.html#" + x.id }, "Homework page"), "). "])) : null; })(),
  h("h2", { style: "margin-top:.6em" }, "Check in"),
  checkin,
  s.quiz ? h("div", { class: "card", style: "margin-top:24px; border-color:#5D6878" },
    h("p", { class: "eyebrow", style: "color:#5D6878" }, s.quiz.graded ? "Weekly quiz · 10 min · on paper" : "Practice quiz · 10 min · not graded"),
    h("h3", {}, s.quiz.title), h("p", {}, s.quiz.covers),
    h("p", { class: "small muted" }, "Closed book. Calculator and the gas-table handout allowed." + (s.quiz.graded ? " The lowest two weekly quizzes are dropped; no make-ups." : ""))) : null,
  h("div", { class: "card", style: "margin-top:24px" }, h("p", { class: "eyebrow" }, "Today's plan"), planBar(s.plan)),
  h("div", { class: "grid" },
    w ? h("div", { class: "card work" }, h("p", { class: "eyebrow o" }, "Widget lab"), h("h3", {}, w.name),
      h("p", { class: "small" }, "Predict first, then explore, then explain. Tasks are on the slide and on the widget page."),
      h("a", { class: "btn orange", href: w.file, target: "_blank", rel: "noopener" }, "Open the widget")) : null,
    h("div", { class: "card" }, h("p", { class: "eyebrow" }, "Slides"), h("h3", {}, `Week ${s.week} slides (PDF)`),
      h("p", { class: "small muted" }, "Opens at today's session. Pair-problem answers are shown in class."),
      h("a", { class: "btn secondary", href: s.deck, target: "_blank", rel: "noopener" }, "Open slides"))),
  h("p", { class: "row small", style: "margin-top:24px" },
    prev ? h("a", { href: `session.html?s=${prev.id}` }, `← ${prev.id}`) : null,
    h("a", { href: "index.html" }, "Schedule"),
    next ? h("a", { href: `session.html?s=${next.id}` }, `${next.id} →`) : null));

let me = await b.ready();
if (!me) me = await authPanel(b, checkin, "Polls, the exit ticket and the leaderboard need your semester nickname.");
if (me.instructor) { fill(checkin, h("p", {}, "You are signed in as the instructor. Run this session from the ", h("a", { href: `instructor.html?s=${s.id}` }, "instructor dashboard"), ".")); await new Promise(() => {}); }

let state = null, results = null, resp = null;
const rid = respId(s.id, me.uid);
const draft = {};          // unsent selections per item
const exitDraft = {};      // unsent exit-ticket text
let savedNote = false;
const body = h("div");
fill(checkin, body);
b.watch("state/" + s.id, v => { state = v; render(); });
b.watch("results/" + s.id, v => { results = v; render(); });
b.watch("responses/" + rid, v => { resp = v; render(); });

async function save(patch) {
  await b.set("responses/" + rid, { uid: me.uid, nick: me.nick, sid: s.id, ...patch });
}

function itemCard(item) {
  const st = state?.items?.[item.id] || { phase: "closed" };
  const mine = resp?.items?.[item.id] || {};
  const res = results?.items?.[item.id];
  const ph = st.phase;
  const label = { closed: "Not open yet", vote1: "Vote now", paused: "Discuss", vote2: "Re-vote now", revealed: "Answer revealed" }[ph] || ph;
  const card = h("div", { class: "card" }, h("div", { class: "row", style: "justify-content:space-between" },
    h("p", { class: "eyebrow", style: "margin:0" }, item.label), h("span", { class: "phase" + (ph.startsWith("vote") ? " live" : ph === "revealed" ? " done" : "") }, label)),
    h("p", { style: "font-weight:600;margin-top:8px" }, item.prompt), item.multi ? h("p", { class: "small muted" }, "Pick every answer that is true.") : null);

  if (ph === "vote1" || ph === "vote2") {
    const round = ph === "vote1" ? 1 : 2;
    const sent = mine["v" + round] || null;
    const key = item.id + round;
    if (!draft[key]) draft[key] = new Set(sent || (round === 2 ? mine.v1 || [] : []));
    const sel = draft[key];
    const opts = h("div", { class: "opts" }, item.options.map(o => h("button", {
      class: "opt", "aria-pressed": String(sel.has(o.k)), onclick: () => {
        if (item.multi) sel.has(o.k) ? sel.delete(o.k) : sel.add(o.k); else { sel.clear(); sel.add(o.k); }
        render();
      } }, h("span", { class: "k" }, o.k), h("span", {}, o.t))));
    const msg = h("p", { class: "small" });
    const btn = h("button", { class: "big", disabled: !sel.size, onclick: async () => {
      btn.disabled = true;
      try { await save({ items: { [item.id]: { ["v" + round]: [...sel].sort(), ["t" + round]: b.now() } } }); }
      catch (e) { msg.textContent = e.message; btn.disabled = false; }
    } }, sent ? "Change my answer" : (round === 2 ? "Submit re-vote" : "Submit"));
    card.append(opts, h("div", { class: "row" }, btn, sent ? h("span", { class: "ok" }, `Sent: ${sent.join(", ")}`) : h("span", { class: "small muted" }, "Faster correct answers earn more points.")), msg);
    if (round === 2 && res?.v1) card.append(h("p", { class: "small muted", style: "margin-top:10px" }, "First vote, whole class:"), bars(item, res.v1));
  } else if (ph === "paused") {
    card.append(h("p", {}, mine.v1 ? `Your first vote: ${mine.v1.join(", ")}. ` : "You did not vote in round 1. ", "Convince your neighbour, then re-vote."));
    if (res?.v1) card.append(h("p", { class: "small muted" }, "First vote, whole class:"), bars(item, res.v1));
  } else if (ph === "revealed" && res) {
    const fin = mine.v2 || mine.v1 || [];
    const correct = res.correct || [];
    card.append(h("div", { class: "opts" }, item.options.map(o => h("div", {
      class: "opt " + (correct.includes(o.k) ? "correct" : fin.includes(o.k) ? "wrong" : "") },
      h("span", { class: "k" }, o.k), h("span", {}, o.t, fin.includes(o.k) ? h("b", {}, "  ← your answer") : null)))));
    if (res.why) card.append(h("p", {}, h("b", {}, "Why: "), res.why));
    const pts = itemPoints(st, mine, correct);
    card.append(h("p", { class: pts ? "ok" : "muted" }, fin.length ? (pts ? `Correct: +${pts} points` : "Not this time: 0 points") : "No answer recorded."));
    const tallies = [res.v1 && ["First vote", res.v1], res.v2 && ["Re-vote", res.v2]].filter(Boolean);
    for (const [t, c] of tallies) card.append(h("p", { class: "small muted" }, `${t}, whole class:`), bars(item, c, correct));
  } else {
    card.append(h("p", { class: "muted" }, "This opens in class."));
  }
  return card;
}

function exitCard() {
  const open = !!state?.exit?.open;
  const mine = resp?.exit;
  const card = h("div", { class: "card" }, h("div", { class: "row", style: "justify-content:space-between" },
    h("p", { class: "eyebrow", style: "margin:0" }, "Exit ticket"),
    h("span", { class: "phase" + (open ? " live" : mine ? " done" : "") }, open ? "Open" : mine ? "Submitted" : "Not open")),
    h("p", { style: "font-weight:600;margin-top:8px" }, s.exit));
  if (open) {
    const a = h("textarea", { id: "exit-a", placeholder: "Your answer (one or two sentences)" }); a.value = exitDraft.text ?? mine?.text ?? "";
    const m = h("textarea", { id: "exit-m", placeholder: "Muddiest point today (optional)", style: "min-height:60px" }); m.value = exitDraft.muddy ?? mine?.muddy ?? "";
    a.addEventListener("input", () => exitDraft.text = a.value); m.addEventListener("input", () => exitDraft.muddy = m.value);
    const msg = h("span", { class: "small" });
    const btn = h("button", { class: "big", onclick: async () => {
      if (!a.value.trim()) { msg.textContent = "Write an answer first."; return; }
      btn.disabled = true;
      try { await save({ exit: { text: a.value.trim().slice(0, 2000), muddy: m.value.trim().slice(0, 1000), t: b.now() } }); delete exitDraft.text; delete exitDraft.muddy; savedNote = true; render(); return; }
      catch (e) { msg.textContent = e.message; }
      btn.disabled = false;
    } }, mine ? "Update" : "Submit");
    if (savedNote && mine) { msg.className = "ok"; msg.textContent = "Saved. You can edit until it closes."; }
    card.append(h("label", {}, "Answer"), a, h("label", {}, "Muddiest point"), m, h("div", { class: "row", style: "margin-top:10px" }, btn, msg));
  } else if (mine) {
    card.append(h("p", {}, h("b", {}, "Your answer: "), mine.text), mine.muddy ? h("p", { class: "small muted" }, "Muddiest point: " + mine.muddy) : null,
      h("p", { class: "ok" }, `+${SCORING.exitTicket} points`));
  } else card.append(h("p", { class: "muted" }, "This opens at the end of class."));
  if (results?.exitModel) card.append(h("p", { class: "small", style: "margin-top:8px" }, h("b", {}, "Model answer: "), results.exitModel));
  return card;
}

function render() {
  const focus = document.activeElement?.id, sel = focus && document.activeElement.selectionStart;
  fill(body, 
    h("p", { class: "small muted" }, `Signed in as ${me.nick}. Your answers are visible only to you and your instructor; the class sees totals.`),
    s.items.map(itemCard), exitCard(),
    results?.top?.length ? h("div", { class: "card tint" }, h("p", { class: "eyebrow" }, `${s.id} top ${SCORING.leaderboardSize}`), podium(results.top, me.nick),
      h("p", { class: "small", style: "margin-top:10px" }, h("a", { href: "leaderboard.html" }, "Semester leaderboard"))) : null);
  if (focus && document.getElementById(focus)) { const e = document.getElementById(focus); e.focus(); try { e.setSelectionRange(sel, sel); } catch (x) {} }
}
render();
