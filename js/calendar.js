import { pageInit, fill, h, $, COURSE, dateOf, fmtDate, todayISO, sessionById } from "./app.js?v=20261202182507";

const b = await pageInit("calendar.html");
const app = $("#app");
const C = COURSE.calendar;
const today = todayISO();

// ------------------------------------------------------------ events by date
const byDate = {};
const add = (d, e) => (byDate[d] ||= []).push(e);
for (const s of COURSE.schedule) {
  add(s.date, { type: s.kind, sid: s.id, text: `${s.id} · ${s.short}`, title: s.title, link: sessionById(s.id) ? `session.html?s=${s.id}` : null });
  if (s.quiz) add(s.date, { type: "quiz", text: s.quiz, title: `${s.quiz}: 10 min, on paper, in class` });
  for (const ev of s.events) if (!/worksheet/i.test(ev)) add(s.date, { type: "project", text: ev, title: ev });
}
for (const hw of COURSE.homework) {
  add(hw.outDate, { type: "hwout", text: `${hw.id} out`, title: `${hw.id}: ${hw.title}`, link: "homework.html#" + hw.id });
  add(hw.dueDate, { type: "hwdue", text: `${hw.id} due`, title: `${hw.id} due at the start of class`, link: "homework.html#" + hw.id });
}
for (const n of C.notes || []) add(n.date, { type: "note", text: n.label, title: n.label });
const inRange = (d, r) => d >= r.from && d <= r.to;
const isBreak = d => (C.breaks || []).find(r => inRange(d, r));
const isFinals = d => C.finals && inRange(d, C.finals);

const LEGEND = [["class", "Class"], ["quiz", "Quiz"], ["hwdue", "HW due"], ["hwout", "HW out"], ["exam", "Exam"], ["studio", "Studio"], ["project", "Project"]];
const chip = e => {
  const t = e.link ? h("a", { href: e.link, class: "ev ev-" + e.type, title: e.title }, e.text) : h("span", { class: "ev ev-" + e.type, title: e.title }, e.text);
  return t;
};

// ------------------------------------------------------------ month grid
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function month(y, m) {
  const first = new Date(y, m, 1, 12), days = new Date(y, m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < first.getDay(); i++) cells.push(h("div", { class: "cal-cell empty" }));
  for (let d = 1; d <= days; d++) {
    const k = iso(new Date(y, m, d, 12));
    const br = isBreak(k), fin = isFinals(k);
    cells.push(h("div", { class: "cal-cell" + (k === today ? " today" : "") + (br ? " brk" : "") + (fin ? " fin" : ""), id: "d" + k },
      h("span", { class: "dn" }, d),
      br && dateOf(k).getDay() > 0 && dateOf(k).getDay() < 6 ? h("span", { class: "ev ev-break" }, br.label) : null,
      fin && k === C.finals.from ? h("span", { class: "ev ev-exam" }, "Final exam week") : null,
      (byDate[k] || []).map(chip)));
  }
  return h("div", { class: "cal-month" }, h("h3", {}, first.toLocaleDateString("en-US", { month: "long", year: "numeric" })),
    h("div", { class: "cal-grid" }, ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => h("div", { class: "cal-hd" }, d)), cells));
}
const start = dateOf(C.start), end = dateOf(C.finals?.to || C.end);
const months = [];
for (let y = start.getFullYear(), m = start.getMonth(); y < end.getFullYear() || (y === end.getFullYear() && m <= end.getMonth()); m === 11 ? (y++, m = 0) : m++) months.push(month(y, m));

// ------------------------------------------------------------ agenda list
const dates = Object.keys(byDate).sort();
const list = h("div", { class: "cal-list" });
let lastWeek = null, brShown = false;
for (const d of dates) {
  if (!brShown && C.breaks?.length && d > C.breaks[0].to) {
    list.append(h("div", { class: "agenda brk" }, h("p", { class: "ad" }, `${fmtDate(C.breaks[0].from)} – ${fmtDate(C.breaks[0].to)}`), h("div", {}, h("span", { class: "ev ev-break" }, C.breaks[0].label))));
    brShown = true;
  }
  list.append(h("div", { class: "agenda" + (d === today ? " today" : "") + (d < today ? " past" : ""), id: "a" + d },
    h("p", { class: "ad" }, fmtDate(d)), h("div", { class: "evs" }, byDate[d].map(chip))));
}
if (C.finals) list.append(h("div", { class: "agenda" }, h("p", { class: "ad" }, `${fmtDate(C.finals.from)} – ${fmtDate(C.finals.to)}`), h("div", {}, h("span", { class: "ev ev-exam" }, C.finals.label))));

// ------------------------------------------------------------ .ics download
function ics() {
  const nd = d => d.replace(/-/g, "");
  const next = d => { const x = dateOf(d); x.setDate(x.getDate() + 1); return iso(x); };
  const esc = t => String(t).replace(/[\\,;]/g, m => "\\" + m);
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gas Dynamics course site//EN", "CALSCALE:GREGORIAN", `X-WR-CALNAME:${esc(COURSE.course.title)}`];
  const ev = (d, sum, desc, uid, to) => L.push("BEGIN:VEVENT", `UID:${uid}@gas-dynamics`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${nd(d)}`, `DTEND;VALUE=DATE:${nd(next(to || d))}`, `SUMMARY:${esc(sum)}`, desc ? `DESCRIPTION:${esc(desc)}` : null, "END:VEVENT");
  for (const s of COURSE.schedule) ev(s.date, `${COURSE.course.title} ${s.id}: ${s.short}` + (s.quiz ? ` · ${s.quiz}` : ""), s.title, s.id);
  for (const hw of COURSE.homework) ev(hw.dueDate, `${hw.id} due (start of class)`, hw.title, hw.id + "-due");
  for (const r of C.breaks || []) ev(r.from, r.label, "", "break-" + r.from, r.to);
  if (C.finals) ev(C.finals.from, C.finals.label, "", "finals", C.finals.to);
  L.push("END:VCALENDAR");
  const blob = new Blob([L.filter(Boolean).join("\r\n") + "\r\n"], { type: "text/calendar" });
  const a = h("a", { href: URL.createObjectURL(blob), download: "gas-dynamics-spring-2027.ics" }); document.body.append(a); a.click(); a.remove();
}

// ------------------------------------------------------------ page
let view = matchMedia("(max-width: 760px)").matches ? "list" : "month";
const host = h("div");
const tabs = h("div", { class: "row" });
function render() {
  fill(tabs,
    h("button", { class: view === "month" ? "" : "secondary", onclick: () => { view = "month"; render(); } }, "Month"),
    h("button", { class: view === "list" ? "" : "secondary", onclick: () => { view = "list"; render(); } }, "List"),
    h("button", { class: "secondary", onclick: () => { const t = $(view === "list" ? `#a${nextDate()}` : `#d${today}`) || $(`#a${nextDate()}`); t?.scrollIntoView({ behavior: "smooth", block: "center" }); } }, "Today"),
    h("button", { class: "secondary", onclick: ics }, "Add to my calendar (.ics)"));
  fill(host, view === "month" ? months : list);
}
const nextDate = () => dates.find(d => d >= today) || dates[dates.length - 1];
fill(app,
  h("p", { class: "eyebrow" }, `${COURSE.course.code} · ${COURSE.course.term}`),
  h("h1", {}, "Course calendar"),
  h("p", { class: "muted" }, `Classes meet Mon/Wed/Fri from ${fmtDate(COURSE.schedule[0].date)} to ${fmtDate(COURSE.schedule.at(-1).date)}, with spring break ${fmtDate(COURSE.calendar.breaks[0].from, { month: "short", day: "numeric" })}–${fmtDate(COURSE.calendar.breaks[0].to, { month: "short", day: "numeric" })}. Dates follow the `,
    h("a", { href: C.source, target: "_blank", rel: "noopener" }, "SRU 2026–27 academic calendar"), ". Homework is due at the start of class."),
  tabs,
  h("div", { class: "legend" }, LEGEND.map(([t, l]) => h("span", { class: "ev ev-" + t }, l))),
  host);
render();
