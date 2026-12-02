import { pageInit, fill, h, $, COURSE } from "./app.js";

const b = await pageInit("index.html");
const app = $("#app");
const c = COURSE.course;

// Which sessions are live right now (a poll or exit ticket open)?
const live = new Set();
const liveCard = h("div");
function renderLive() {
  fill(liveCard, );
  const ids = COURSE.sessions.filter(s => live.has(s.id));
  if (!ids.length) return;
  liveCard.append(h("div", { class: "card work" }, h("p", { class: "eyebrow o" }, "Happening now"),
    ids.map(s => h("p", {}, h("a", { class: "btn big orange", href: `session.html?s=${s.id}#checkin` }, `Check in to ${s.id}: ${s.title}`)))));
}
for (const s of COURSE.sessions) {
  b.watch("state/" + s.id, st => {
    const on = st && (Object.values(st.items || {}).some(i => ["vote1", "paused", "vote2"].includes(i.phase)) || st.exit?.open);
    on ? live.add(s.id) : live.delete(s.id); renderLive();
  });
}

// Instructor shortcut: shown only to the signed-in instructor
const instrCard = h("div");
b.onAuth(u => {
  fill(instrCard, );
  if (!u || !u.instructor) return;
  const sel = h("select", { style: "width:auto; max-width:100%" }, COURSE.sessions.map(s => h("option", { value: s.id }, `${s.id} · ${s.title}`)));
  try { const last = localStorage.getItem("gd-last-session"); if (last) sel.value = last; } catch (e) {}
  const go = p => { try { localStorage.setItem("gd-last-session", sel.value); } catch (e) {} location.href = `instructor.html?s=${sel.value}${p ? "&projector=1" : ""}`; };
  instrCard.append(h("div", { class: "card", style: "border-color:var(--navy)" },
    h("p", { class: "eyebrow" }, "Instructor"),
    h("h3", {}, "Run a session"),
    h("div", { class: "row" }, sel,
      h("button", { onclick: () => go(false) }, "Open dashboard"),
      h("button", { class: "secondary", onclick: () => go(true) }, "Projector view"))));
});

const weeks = [...new Set(COURSE.sessions.map(s => s.week))];
fill(app, 
  h("p", { class: "eyebrow" }, `${c.code} · ${c.term}`),
  h("h1", {}, c.title),
  h("p", { class: "muted" }, "Sessions are short talks plus things you do: a warm-up poll, a widget lab, a pair problem and an exit ticket. Bring a phone or laptop to every class."),
  instrCard,
  liveCard,
  h("div", { class: "row" },
    h("a", { class: "btn", href: c.syllabus, target: "_blank", rel: "noopener" }, "Syllabus"),
    h("a", { class: "btn secondary", href: "widgets.html" }, "All widgets"),
    h("a", { class: "btn secondary", href: "leaderboard.html" }, "Leaderboard"),
    h("a", { class: "btn secondary", href: "me.html" }, "My record")),
  h("p", { class: "small muted" }, "Instructor? ", h("a", { href: "instructor.html" }, "Open the dashboard"), "."),
  h("h2", {}, "Schedule"),
  weeks.map(w => h("div", {},
    h("h3", { style: "margin-top:18px" }, `Week ${w}`),
    h("div", { class: "grid" }, COURSE.sessions.filter(s => s.week === w).map(s =>
      h("a", { class: "card", href: `session.html?s=${s.id}`, style: "text-decoration:none;color:inherit;display:block" },
        h("p", { class: "eyebrow" }, `${s.id} · ${s.day}`, s.quiz ? h("span", { class: "quiz-badge" }, s.quiz.title) : null), h("h3", {}, s.title),
        h("p", { class: "small muted" }, `Widget lab: ${COURSE.widgets[s.widget].name}`))))))
);
