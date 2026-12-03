// Shared page helpers: header, sign-in panel, plan bar, poll bars, podium, scoring.
import { backend } from "./backend.js?v=20261203105200";
import { COURSE } from "./data.js?v=20261203105200";
import { SCORING } from "./config.js?v=20261203105200";

export { COURSE, SCORING };
export const $ = (s, r = document) => r.querySelector(s);
// Dates are stored as YYYY-MM-DD (course-local). Noon avoids time-zone edge cases.
export const dateOf = iso => new Date(iso + "T12:00:00");
export const fmtDate = (iso, opt = { weekday: "short", month: "short", day: "numeric" }) => dateOf(iso).toLocaleDateString("en-US", opt);
export const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
export const scheduleById = id => (COURSE.schedule || []).find(x => x.id === id);
export function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const k of kids.flat(Infinity)) if (k != null && k !== false) e.append(k instanceof Node ? k : document.createTextNode(String(k)));
  return e;
}
export function fill(el, ...kids) { el.replaceChildren(...kids.flat(Infinity).filter(k => k != null && k !== false)); return el; }
export const sessionById = id => COURSE.sessions.find(s => s.id === id);
export const qs = k => new URLSearchParams(location.search).get(k);

export async function pageInit(current) {
  const b = await backend();
  document.title = (document.title ? document.title + " · " : "") + COURSE.course.title;
  const nav = [["index.html", "Home"], ["calendar.html", "Calendar"], ["homework.html", "Homework"], ["widgets.html", "Widgets"], ["leaderboard.html", "Leaderboard"], ["me.html", "My record"]];
  const who = h("div", { class: "whoami" });
  const navEl = h("nav", {}, nav.map(([f, t]) => h("a", { href: f, "aria-current": f === current ? "page" : null }, t)));
  const dashLink = h("a", { href: "instructor.html", class: "dash-link", "aria-current": current === "instructor.html" ? "page" : null }, "Dashboard");
  const head = h("header", { class: "top" }, h("div", { class: "wrap" },
    h("a", { class: "brand", href: "index.html" }, `${COURSE.course.code} · ${COURSE.course.title}`),
    navEl, who));
  document.body.prepend(head);
  if (b.mode === "demo") head.after(h("div", { class: "demo-bar" }, h("div", { class: "wrap" },
    "Demo mode: answers are stored in this browser only. Open a second tab to act as another student. ",
    h("a", { href: "instructor.html" }, "Instructor view"), " · ",
    h("a", { href: "#", onclick: e => { e.preventDefault(); if (confirm("Erase all demo data?")) { b.resetDemo(); location.reload(); } } }, "Reset demo"))));
  document.body.append(h("footer", {}, h("div", { class: "wrap" },
    `${COURSE.course.title} · ${COURSE.course.term} · `, h("a", { href: "instructor.html" }, "Instructor dashboard"))));
  b.onAuth(u => {
    fill(who, );
    if (u && u.instructor) { if (!dashLink.isConnected) navEl.append(dashLink); } else dashLink.remove();
    if (u) who.append(h("span", {}, u.instructor ? "Instructor" : `Signed in as ${u.nick}`), h("button", { class: "secondary", onclick: async () => { await b.signOut(); location.reload(); } }, "Sign out"));
  });
  await b.ready();
  return b;
}

// Sign-in / sign-up panel. Resolves with the user.
export function authPanel(b, host, note = "") {
  return new Promise(resolve => {
    const err = h("p", { class: "err" });
    const nick = h("input", { autocomplete: "username", autocapitalize: "none", spellcheck: "false", maxlength: "16", placeholder: "e.g. rocketfan_7" });
    const pw = h("input", { type: "password", autocomplete: "current-password", placeholder: "at least 6 characters" });
    const pw2 = h("input", { type: "password", autocomplete: "new-password", placeholder: "repeat password" });
    let mode = "in";
    const pw2wrap = h("div", { class: "hidden" }, h("label", {}, "Repeat password"), pw2);
    const go = h("button", { class: "big" }, "Sign in");
    const toggle = h("a", { href: "#" }, "First time? Create your nickname");
    const hint = h("p", { class: "small muted hidden" }, "Pick a nickname you will keep all semester. It appears on the leaderboard, so don't use your real name. Tell your instructor your nickname through the D2L survey in Week 1. There is no password reset by email: if you forget it, ask your instructor.");
    toggle.addEventListener("click", e => {
      e.preventDefault(); mode = mode === "in" ? "up" : "in";
      pw2wrap.classList.toggle("hidden", mode === "in"); hint.classList.toggle("hidden", mode === "in");
      go.textContent = mode === "in" ? "Sign in" : "Create nickname";
      toggle.textContent = mode === "in" ? "First time? Create your nickname" : "Already have a nickname? Sign in";
      pw.setAttribute("autocomplete", mode === "in" ? "current-password" : "new-password"); err.textContent = "";
    });
    const submit = async () => {
      err.textContent = ""; go.disabled = true;
      try {
        if (mode === "up" && pw.value !== pw2.value) throw new Error("The two passwords do not match.");
        const u = mode === "in" ? await b.signIn(nick.value, pw.value) : await b.signUp(nick.value, pw.value);
        card.remove(); resolve(u);
      } catch (e) { err.textContent = e.message; }
      go.disabled = false;
    };
    go.addEventListener("click", submit);
    [nick, pw, pw2].forEach(i => i.addEventListener("keydown", e => { if (e.key === "Enter") submit(); }));
    const card = h("div", { class: "card tint" }, h("p", { class: "eyebrow" }, "Sign in to take part"),
      note ? h("p", {}, note) : null, hint,
      h("label", {}, "Nickname"), nick, h("label", {}, "Password"), pw, pw2wrap, err,
      h("div", { class: "row" }, go, toggle));
    fill(host, card);
  });
}

export function planBar(blocks) {
  const tot = blocks.reduce((a, b) => a + b[0], 0);
  const talk = blocks.filter(b => b[1] === "talk").reduce((a, b) => a + b[0], 0);
  const act = blocks.filter(b => b[1] === "active").reduce((a, b) => a + b[0], 0);
  return h("div", {},
    h("p", { class: "small" }, h("b", {}, `Talk ${talk} min`), ` · `, h("b", { class: "orange", style: "color:var(--orange)" }, `You working ${act} min`), ` · ${tot} min`),
    h("div", { class: "planbar", role: "img", "aria-label": `Session plan: ${talk} minutes talk, ${act} minutes activities` },
      blocks.map(([m, k, t]) => h("div", { class: "k-" + k, style: `flex:${m} 1 0`, title: `${m} min · ${t}` }, m >= 3 ? m : ""))),
    h("ul", { class: "planlist" }, blocks.map(([m, k, t]) => h("li", {}, h("span", { class: "sw k-" + k }), h("b", {}, `${m} min`), h("span", {}, t)))));
}

export function bars(item, counts, correct = []) {
  const n = Object.values(counts || {}).reduce((a, b) => a + b, 0);
  const max = Math.max(1, ...item.options.map(o => (counts || {})[o.k] || 0));
  return h("div", { class: "bars" }, item.options.map(o => {
    const c = (counts || {})[o.k] || 0;
    return h("div", { class: "bar" + (correct.includes(o.k) ? " correct" : "") },
      h("span", { class: "k" }, o.k), h("div", { class: "track" }, h("div", { class: "fill", style: `width:${(100 * c / max).toFixed(1)}%` })),
      h("span", { class: "n" }, n ? `${c} · ${Math.round(100 * c / n)}%` : "0"));
  }));
}

export function podium(top, myNick) {
  if (!top || !top.length) return h("p", { class: "muted" }, "No scores yet.");
  return h("div", { class: "podium" }, top.map((t, i) => h("div", { class: "p" + (t.nick === myNick ? " me" : "") },
    h("span", { class: "r" }, `#${i + 1}`), h("span", {}, t.nick), h("span", { class: "pts" }, t.points.toLocaleString()))));
}

// ------------------------------------------------------------ scoring
export function finalVote(r) {
  if (!r) return null;
  if (r.v2 && r.v2.length) return { ans: r.v2, t: r.t2, round: 2 };
  if (r.v1 && r.v1.length) return { ans: r.v1, t: r.t1, round: 1 };
  return null;
}
const same = (a, b) => a.length === b.length && [...a].sort().join() === [...b].sort().join();
export function itemPoints(itemState, resp, correct) {
  const fv = finalVote(resp);
  if (!fv || !correct || !correct.length || !same(fv.ans, correct)) return 0;
  const open = fv.round === 2 ? itemState?.open2 : itemState?.open1;
  let bonus = 0;
  if (open && fv.t) bonus = Math.round(SCORING.speedBonus * Math.max(0, 1 - (fv.t - open) / 1000 / SCORING.speedWindow));
  return SCORING.correctBase + bonus;
}
export function tally(responses, itemId, round) {
  const c = {};
  for (const r of responses) { const a = r.items?.[itemId]?.["v" + round]; if (a) for (const k of a) c[k] = (c[k] || 0) + 1; }
  return c;
}
export const respId = (sid, uid) => `${sid}__${uid}`;
