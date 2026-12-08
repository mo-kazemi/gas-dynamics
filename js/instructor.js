import { pageInit, fill, h, $, COURSE, qs, sessionById, bars, podium, itemPoints, tally, SCORING, fmtDate } from "./app.js?v=20261208134755";

const b = await pageInit("instructor.html");
const app = $("#app");
let me = await b.ready();

if (!me || !me.instructor) {
  const err = h("p", { class: "err" });
  const em = h("input", { type: "email", autocomplete: "username" }), pw = h("input", { type: "password", autocomplete: "current-password" });
  const go = h("button", { class: "big", onclick: async () => {
    err.textContent = "";
    try { await b.signInInstructor(em.value, pw.value); location.reload(); } catch (e) { err.textContent = e.message; }
  } }, b.mode === "demo" ? "Enter instructor view (demo)" : "Sign in");
  fill(app, h("h1", {}, "Instructor"),
    me && !me.instructor ? h("p", { class: "err" }, `You are signed in as student "${me.nick}". Sign out first.`) : null,
    h("div", { class: "card tint" }, b.mode === "demo"
      ? h("p", {}, "Demo mode has no instructor password. In real use this is your Firebase instructor account.")
      : [h("label", {}, "Instructor email"), em, h("label", {}, "Password"), pw], err, go));
  await new Promise(() => {});
}

// ---------------------------------------------------------------- keys
const KEYS = {};
async function loadKeys() {
  for (const s of COURSE.sessions) { const k = await b.get("keys/" + s.id); if (k) KEYS[s.id] = k; }
  if (b.mode === "demo" && !Object.keys(KEYS).length) {
    try { const r = await fetch("instructor-files/instructor-data.json"); if (r.ok) await storeKeys(await r.json()); } catch (e) {}
  }
}
// Accepts keys.json (session -> key) or instructor-data.json ({keys, homework, solutions}).
async function storeKeys(obj) {
  const keys = obj.keys || obj.homework || obj.solutions ? obj.keys || {} : obj;
  for (const [sid, k] of Object.entries(keys)) { await b.set("keys/" + sid, k, false); KEYS[sid] = k; }
  try {
    for (const [id, v] of Object.entries(obj.homework || {})) { await b.set("homework/" + id, v, false); HWC[id] = true; }
    for (const [id, v] of Object.entries(obj.solutions || {})) { await b.set("hwsol/" + id, v, false); HWS[id] = true; }
  } catch (e) {
    HW_RULES_OK = false;
    alert("The answer keys loaded, but Firebase refused the homework text. Publish the new firestore.rules (Firebase console → Databases & Storage → Firestore → Rules → Publish), then load the file again.");
  }
}
const HWC = {}, HWS = {};
let HW_RULES_OK = true;   // false until the homework rules are published in Firebase
for (const hw of COURSE.homework || []) {
  try {
    if (await b.get("homework/" + hw.id)) HWC[hw.id] = true;
    if (await b.get("hwsol/" + hw.id)) HWS[hw.id] = true;
  } catch (e) { HW_RULES_OK = false; break; }
}
await loadKeys();

// ---------------------------------------------------------------- layout
let sid = qs("s");
try { sid = sid || localStorage.getItem("gd-last-session"); } catch (e) {}
if (!COURSE.sessions.some(s => s.id === sid)) sid = COURSE.sessions[0].id;
try { localStorage.setItem("gd-last-session", sid); } catch (e) {}
const projector = qs("projector") === "1";
if (projector) document.body.classList.add("projector");
const sel = h("select", { onchange: () => { location.search = `?s=${sel.value}` + (projector ? "&projector=1" : ""); } },
  COURSE.sessions.map(s => h("option", { value: s.id, selected: s.id === sid ? true : null }, `${s.id} · ${s.title}`)));
const s = sessionById(sid);
const itemsHost = h("div"), exitHost = h("div"), boardHost = h("div"), partHost = h("div"), keysHost = h("div"), hwHost = h("div");
fill(app, 
  h("p", { class: "eyebrow" }, "Instructor dashboard"),
  h("div", { class: "row" }, h("div", { style: "flex:1;min-width:260px" }, sel),
    h("a", { class: "btn secondary", href: `?s=${sid}` + (projector ? "" : "&projector=1") }, projector ? "Exit projector view" : "Projector view"),
    h("a", { class: "btn secondary", href: `session.html?s=${sid}`, target: "_blank" }, "Student page")),
  h("h1", { style: "margin-top:14px" }, `${s.id}: ${s.title}`),
  s.quiz ? h("div", { class: "card", style: "border-color:#5D6878" },
    h("p", { class: "eyebrow", style: "color:#5D6878" }, s.quiz.graded ? "Weekly quiz · 10 min · paper" : "Practice quiz · 10 min · not graded"),
    h("h3", {}, s.quiz.title), h("p", {}, s.quiz.covers),
    projector ? null : h("p", { class: "small" }, h("a", { href: COURSE.course.quizDoc, target: "_blank", rel: "noopener" }, "Open the quiz papers and answer key"), " (your private Claude doc; print from the Quiz papers tab).")) : null,
  itemsHost, projector ? null : exitHost, boardHost, projector ? null : hwHost, projector ? null : partHost, projector ? null : keysHost);

let state = null, results = null, resps = [];
b.watch("state/" + sid, v => { state = v || {}; render(); });
b.watch("results/" + sid, v => { results = v || {}; render(); });
b.watchWhere("responses", "sid", sid, v => { resps = v; render(); });

const setItem = (id, patch) => b.set("state/" + sid, { items: { [id]: patch } });
async function advance(item, to) {
  const st = state?.items?.[item.id] || {};
  if (to === "vote1") { await b.set("results/" + sid, { items: { [item.id]: null } }); await setItem(item.id, { phase: "vote1", open1: b.now(), open2: null }); }
  if (to === "paused") { await b.set("results/" + sid, { items: { [item.id]: { v1: tally(resps, item.id, 1) } } }); await setItem(item.id, { phase: "paused" }); }
  if (to === "vote2") await setItem(item.id, { phase: "vote2", open2: b.now() });
  if (to === "revealed") {
    const k = KEYS[sid] || {};
    const r = { v1: tally(resps, item.id, 1), correct: k[item.id] || [], why: k.why?.[item.id] || "" };
    if (st.open2) r.v2 = tally(resps, item.id, 2);
    await b.set("results/" + sid, { items: { [item.id]: r } });
    await setItem(item.id, { phase: "revealed" });
    await recompute();
  }
  if (to === "closed") { await setItem(item.id, { phase: "closed", open1: null, open2: null }); await b.set("results/" + sid, { items: { [item.id]: null } }); }
}

function itemCard(item) {
  const st = state?.items?.[item.id] || { phase: "closed" };
  const ph = st.phase;
  const n1 = resps.filter(r => r.items?.[item.id]?.v1).length, n2 = resps.filter(r => r.items?.[item.id]?.v2).length;
  const correct = (KEYS[sid] || {})[item.id] || [];
  const B = (label, to, cls = "") => h("button", { class: cls, onclick: e => { e.target.disabled = true; advance(item, to); } }, label);
  const ctrls = {
    closed: [B("Open vote", "vote1", "orange")],
    vote1: [B("Close vote, show class histogram", "paused"), B("Reveal now", "revealed", "secondary")],
    paused: [B("Open re-vote", "vote2", "orange"), B("Reveal answer", "revealed", "secondary")],
    vote2: [B("Reveal answer", "revealed")],
    revealed: [],
  }[ph] || [];
  const showBars = !projector || ph === "paused" || ph === "revealed";
  return h("div", { class: "card" + (ph.startsWith("vote") ? " work" : "") },
    h("div", { class: "row", style: "justify-content:space-between" }, h("p", { class: "eyebrow", style: "margin:0" }, item.label),
      h("span", { class: "phase" + (ph.startsWith("vote") ? " live" : ph === "revealed" ? " done" : "") }, ph)),
    h("p", { style: "font-weight:600;margin-top:8px" }, item.prompt),
    h("div", { class: "choices" + (projector ? " big" : "") }, item.options.map(o => {
      const mark = correct.includes(o.k) && (!projector || ph === "revealed");
      return h("div", { class: "choice" + (mark ? " correct" : "") }, h("span", { class: "ck" }, o.k), h("span", {}, o.t), mark && !projector ? h("span", { class: "small", style: "margin-left:auto" }, "key") : null);
    })),
    h("p", { style: "font-size:1.3em;font-weight:700" }, `${n1} voted` + (st.open2 ? ` · ${n2} re-voted` : "")),
    showBars ? h("div", {}, h("p", { class: "small muted" }, "First vote"), bars(item, tally(resps, item.id, 1), ph === "revealed" || !projector ? correct : [])) : null,
    showBars && st.open2 ? h("div", {}, h("p", { class: "small muted" }, "Re-vote"), bars(item, tally(resps, item.id, 2), ph === "revealed" || !projector ? correct : [])) : null,
    projector ? null : h("p", { class: "small muted" }, correct.length ? `Key: ${correct.join(", ")}` : "No key loaded for this item."),
    projector ? (ctrls.length ? h("div", { class: "row" }, ctrls) : null) : h("div", { class: "row" }, ctrls, ph !== "closed" ? h("button", { class: "ghost", onclick: () => confirm("Reset this poll to not-open? Answers stay stored.") && advance(item, "closed") }, "Reset") : null));
}

function exitCard() {
  const open = !!state?.exit?.open;
  const subs = resps.filter(r => r.exit).sort((a, b) => (a.exit.t || 0) - (b.exit.t || 0));
  const model = (KEYS[sid] || {}).exit || "";
  return h("div", { class: "card" },
    h("div", { class: "row", style: "justify-content:space-between" }, h("p", { class: "eyebrow", style: "margin:0" }, "Exit ticket"), h("span", { class: "phase" + (open ? " live" : "") }, open ? "open" : "closed")),
    h("p", { style: "font-weight:600" }, s.exit),
    model ? h("p", { class: "small" }, h("b", {}, "Model answer: "), model) : null,
    h("div", { class: "row" },
      h("button", { class: open ? "" : "orange", onclick: async () => { await b.set("state/" + sid, { exit: { open: !open } }); if (open) await recompute(); } }, open ? "Close exit ticket" : "Open exit ticket"),
      model ? h("button", { class: "secondary", onclick: () => b.set("results/" + sid, { exitModel: results?.exitModel ? null : model }) }, results?.exitModel ? "Hide model answer from students" : "Share model answer with students") : null,
      h("span", { style: "font-weight:700" }, `${subs.length} submitted`)),
    subs.length ? h("div", { class: "scroll", style: "margin-top:12px" }, h("table", {},
      h("thead", {}, h("tr", {}, ["Nickname", "Answer", "Muddiest point"].map(t => h("th", {}, t)))),
      h("tbody", {}, subs.map(r => h("tr", {}, h("td", {}, r.nick), h("td", {}, r.exit.text), h("td", { class: "muted" }, r.exit.muddy || "")))))) : null);
}

function boardCard() {
  return h("div", { class: "card tint" }, h("p", { class: "eyebrow" }, `${sid} top ${SCORING.leaderboardSize}`), podium(results?.top),
    projector ? null : h("div", { class: "row", style: "margin-top:12px" }, h("button", { class: "secondary", onclick: async e => { e.target.disabled = true; await recompute(); e.target.disabled = false; } }, "Recalculate scores"),
      h("a", { href: "leaderboard.html", target: "_blank" }, "Semester leaderboard")));
}

function render() {
  fill(itemsHost, ...s.items.map(itemCard));
  fill(exitHost, exitCard());
  fill(boardHost, boardCard());
}

// ---------------------------------------------------------------- scoring
let lastTable = null;
async function recompute() {
  const [all, users] = await Promise.all([b.list("responses"), b.list("users")]);
  const states = {};
  for (const x of COURSE.sessions) states[x.id] = await b.get("state/" + x.id) || {};
  const nick = Object.fromEntries(users.map(u => [u.id, u.nick]));
  const per = {};                       // uid -> sid -> {points, present}
  for (const u of users) per[u.id] = {};
  for (const r of all) {
    const ss = sessionById(r.sid); if (!ss) continue;
    nick[r.uid] = nick[r.uid] || r.nick;
    const st = states[r.sid].items || {};
    let pts = 0, present = false;
    for (const it of ss.items) {
      const ri = r.items?.[it.id];
      if (ri && (ri.v1 || ri.v2)) present = true;
      if (st[it.id]?.phase === "revealed") pts += itemPoints(st[it.id], ri, (KEYS[r.sid] || {})[it.id]);
    }
    if (r.exit?.text) { present = true; pts += SCORING.exitTicket; }
    (per[r.uid] = per[r.uid] || {})[r.sid] = { points: pts, present };
  }
  const totals = Object.entries(per).map(([uid, m]) => ({ uid, nick: nick[uid] || "?", total: Object.values(m).reduce((a, x) => a + x.points, 0) }))
    .sort((a, b) => b.total - a.total || a.nick.localeCompare(b.nick));
  let rank = 0, prev = null;
  totals.forEach((t, i) => { if (t.total !== prev) { rank = i + 1; prev = t.total; } t.rank = rank; });
  for (const t of totals) await b.set("scores/" + t.uid, { total: t.total, rank: t.rank, of: totals.length, sessions: per[t.uid] }, false);
  const N = SCORING.leaderboardSize;
  for (const x of COURSE.sessions) {
    const top = totals.map(t => ({ nick: t.nick, points: per[t.uid][x.id]?.points || 0 })).filter(t => t.points > 0).sort((a, b) => b.points - a.points).slice(0, N);
    if (top.length || (await b.get("results/" + x.id))?.top) await b.set("results/" + x.id, { top });
  }
  await b.set("board/semester", { top: totals.filter(t => t.total > 0).slice(0, N).map(t => ({ nick: t.nick, points: t.total })), updated: Date.now() }, false);
  lastTable = { totals, per };
  renderPart();
}

// ---------------------------------------------------------------- participation + export
const ROSTER_KEY = "gd-roster";
const roster = () => { try { return JSON.parse(localStorage.getItem(ROSTER_KEY)) || {}; } catch (e) { return {}; } };
function parseCSV(text) {
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') q = false; else cell += c; }
    else if (c === '"') q = true; else if (c === ",") { row.push(cell); cell = ""; } else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cell); rows.push(row); row = []; cell = ""; } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter(r => r.some(x => x.trim()));
}
const csvCell = v => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
function renderPart() {
  if (projector) return;
  const R = roster();
  const t = lastTable;
  const file = h("input", { type: "file", accept: ".csv,text/csv", style: "width:auto", onchange: async e => {
    const rows = parseCSV(await e.target.files[0].text());
    const hdr = rows[0].map(x => x.trim().toLowerCase());
    const ni = hdr.findIndex(x => x.includes("nick"));
    const map = {};
    for (const r of rows.slice(1)) { const n = (r[ni] || "").trim().toLowerCase(); if (n) map[n] = Object.fromEntries(hdr.map((k, i) => [k, (r[i] || "").trim()]).filter(([k]) => !k.includes("nick"))); }
    try { localStorage.setItem(ROSTER_KEY, JSON.stringify(map)); } catch (x) {}
    renderPart();
  } });
  const sessions = COURSE.sessions;
  const extra = [...new Set(Object.values(R).flatMap(o => Object.keys(o)))];
  const download = () => {
    const head = ["nickname", ...extra, ...sessions.flatMap(x => [`${x.id} present`, `${x.id} points`]), "sessions present", "total points", "rank"];
    const lines = [head.map(csvCell).join(",")];
    for (const r of t.totals) {
      const m = t.per[r.uid] || {};
      lines.push([r.nick, ...extra.map(k => R[r.nick]?.[k] || ""), ...sessions.flatMap(x => [m[x.id]?.present ? 1 : 0, m[x.id]?.points || 0]),
        sessions.filter(x => m[x.id]?.present).length, r.total, r.rank].map(csvCell).join(","));
    }
    const blob = new Blob([lines.join("\n") + "\n"], { type: "text/csv" });
    const a = h("a", { href: URL.createObjectURL(blob), download: `participation-${new Date().toISOString().slice(0, 10)}.csv` });
    document.body.append(a); a.click(); a.remove();
  };
  fill(partHost, h("div", { class: "card" }, h("p", { class: "eyebrow" }, "Attendance and participation"),
    h("p", { class: "small muted" }, "Present = answered a poll or the exit ticket. The CSV has one row per nickname, a present flag and points per session, and totals: use it for attendance and participation grades."),
    h("div", { class: "row" }, h("button", { disabled: !t, onclick: download }, "Download CSV"),
      h("label", { style: "margin:0" }, "Roster (optional):"), file,
      Object.keys(R).length ? h("span", { class: "small ok" }, `${Object.keys(R).length} nicknames matched`) : null),
    h("p", { class: "small muted" }, "The roster is a CSV with a nickname column plus any columns you like (name, student ID). It stays in this browser and is never uploaded; its columns are added to your download."),
    t ? h("div", { class: "scroll" }, h("table", {},
      h("thead", {}, h("tr", {}, h("th", {}, "Nickname"), extra.length ? h("th", {}, extra[0]) : null, sessions.map(x => h("th", {}, x.id)), h("th", {}, "Total"))),
      h("tbody", {}, t.totals.map(r => h("tr", {}, h("td", {}, r.nick), extra.length ? h("td", {}, R[r.nick]?.[extra[0]] || "") : null,
        sessions.map(x => h("td", { title: `${t.per[r.uid]?.[x.id]?.points || 0} points` }, t.per[r.uid]?.[x.id]?.present ? "✓" : "")), h("td", {}, r.total.toLocaleString())))))) : h("p", { class: "muted" }, "Loading…")));
}

function renderKeys() {
  const n = Object.keys(KEYS).length;
  const file = h("input", { type: "file", accept: ".json,application/json", style: "width:auto", onchange: async e => {
    try { await storeKeys(JSON.parse(await e.target.files[0].text())); renderKeys(); render(); renderHW(); } catch (x) { alert("Could not read that file: " + x.message); }
  } });
  fill(keysHost, h("div", { class: "card" }, h("p", { class: "eyebrow" }, "Answer keys"),
    h("p", { class: "small" }, `${n} of ${COURSE.sessions.length} sessions have keys loaded. Keys are stored where only you can read them, so they never ship with the public site.`),
    h("div", { class: "row" }, h("label", { style: "margin:0" }, "Load keys.json or instructor-data.json:"), file),
    h("p", { class: "small muted" }, `Homework sets loaded: ${Object.keys(HWC).length}. instructor-data.json holds the answer keys plus the homework text and answers.`)));
}
renderKeys();
// ---------------------------------------------------------------- homework release
let HWST = {};
function renderHW() {
  const hws = COURSE.homework || [];
  const row = hw => {
    const s = HWST[hw.id] || {};
    const flip = (k) => b.set("hwstate/main", { [hw.id]: { released: !!s.released, sol: !!s.sol, [k]: !s[k] } })
      .catch(() => alert("Firebase refused the change. Publish the new firestore.rules (Firebase console → Databases & Storage → Firestore → Rules → Publish) and try again."));
    return h("tr", {},
      h("td", {}, h("b", {}, hw.id), " ", hw.title),
      h("td", { class: "small" }, `${fmtDate(hw.outDate)} → ${fmtDate(hw.dueDate)}`),
      h("td", {}, HWC[hw.id] ? h("span", { class: "small ok" }, "loaded") : h("span", { class: "small muted" }, "not written yet")),
      h("td", {}, h("button", { class: s.released ? "secondary" : "orange", disabled: !HWC[hw.id] && !s.released, onclick: () => flip("released") }, s.released ? "Hide" : "Release")),
      h("td", {}, h("button", { class: "secondary", disabled: (!HWS[hw.id] || !s.released) && !s.sol, onclick: () => flip("sol") }, s.sol ? "Hide answers" : "Release answers")));
  };
  fill(hwHost, h("div", { class: "card" }, h("p", { class: "eyebrow" }, "Homework"),
    HW_RULES_OK ? null : h("p", { style: "font-weight:600; color:var(--bad)" }, "Homework release is off until you publish the new firestore.rules in Firebase (Databases & Storage → Firestore → Rules → Publish). Then reload this page and load instructor-data.json."),
    h("p", { class: "small" }, "Students see a set on the Homework page as soon as you release it, and its answers only when you release those. Until then the text stays where only you can read it. ",
      h("a", { href: "homework.html", target: "_blank" }, "Open the student Homework page")),
    h("div", { class: "scroll" }, h("table", {}, h("thead", {}, h("tr", {}, ["Set", "Out → due", "Content", "Students", "Answers"].map(t => h("th", {}, t)))),
      h("tbody", {}, hws.map(row))))));
}
b.watch("hwstate/main", v => { HWST = v || {}; renderHW(); });
render();
recompute();
