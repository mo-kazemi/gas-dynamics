import { pageInit, fill, h, $, COURSE, fmtDate, todayISO } from "./app.js?v=20261203105200";

const b = await pageInit("homework.html");
const app = $("#app");
let st = {};
const content = {}, answers = {}, subs = {};
const list = h("div");

function sub(path, key, store) {
  if (subs[path]) return;
  subs[path] = b.watch(path, v => { store[key] = v; render(); });
}
function unsub(path, key, store) { if (subs[path]) { subs[path](); delete subs[path]; delete store[key]; } }

function card(hw) {
  const s = st[hw.id] || {};
  const due = `Due ${fmtDate(hw.dueDate)} (${hw.due}), at the start of class`;
  if (!s.released) return h("div", { class: "card hw locked", id: hw.id },
    h("p", { class: "eyebrow" }, hw.id), h("h3", {}, hw.title),
    h("p", { class: "small muted" }, `Not released yet. Planned: out ${fmtDate(hw.outDate)} (${hw.out}); due ${fmtDate(hw.dueDate)} (${hw.due}).`));
  const body = h("div", { class: "hw-body" }); body.innerHTML = content[hw.id]?.problems || "<p class='muted'>Loading…</p>";
  let ans = null;
  if (s.sol) {
    const a = h("div", { class: "hw-body" }); a.innerHTML = answers[hw.id]?.answers || "<p class='muted'>Loading…</p>";
    ans = h("details", { class: "answers" }, h("summary", {}, "Answers"), a);
  }
  const late = hw.dueDate < todayISO();
  return h("div", { class: "card hw", id: hw.id },
    h("div", { class: "row", style: "justify-content:space-between" }, h("p", { class: "eyebrow", style: "margin:0" }, hw.id),
      h("span", { class: "phase" + (late ? " done" : " live") }, late ? "past due" : "open")),
    h("h3", {}, hw.title), h("p", { class: "small" }, h("b", {}, due), ". Work it yourself: two of its problems come back, with new numbers, on the weekly quiz."),
    body, ans);
}
function render() {
  fill(list, COURSE.homework.map(card));
  if (location.hash && !render.jumped) { const t = document.getElementById(location.hash.slice(1)); if (t) { t.scrollIntoView(); render.jumped = true; } }
}
b.watch("hwstate/main", v => {
  st = v || {};
  for (const hw of COURSE.homework) {
    const s = st[hw.id] || {};
    s.released ? sub("homework/" + hw.id, hw.id, content) : unsub("homework/" + hw.id, hw.id, content);
    s.sol ? sub("hwsol/" + hw.id, hw.id, answers) : unsub("hwsol/" + hw.id, hw.id, answers);
  }
  render();
});
fill(app,
  h("p", { class: "eyebrow" }, `${COURSE.course.code} · ${COURSE.course.term}`),
  h("h1", {}, "Homework"),
  h("p", { class: "muted" }, "Sets appear here when your instructor releases them. Hand in your attempt at the start of class on the due date. After the answers are released, correct your own paper in a different colour and hand the corrections in with the next set. AI tools are allowed for homework with a one-line note on how you used them."),
  list);
render();
