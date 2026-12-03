import { pageInit, fill, h, $, COURSE, authPanel, respId } from "./app.js?v=20261202224344";

const b = await pageInit("me.html");
const app = $("#app");
const host = h("div");
fill(app, h("p", { class: "eyebrow" }, "Private to you and your instructor"), h("h1", {}, "My record"), host);
let me = await b.ready();
if (!me) me = await authPanel(b, host);
if (me.instructor) { fill(host, h("p", {}, "Instructor: see the ", h("a", { href: "instructor.html" }, "dashboard"), ".")); await new Promise(() => {}); }

const score = await b.get("scores/" + me.uid);
const rows = [];
for (const s of COURSE.sessions) {
  const r = await b.get("responses/" + respId(s.id, me.uid));
  const pts = score?.sessions?.[s.id]?.points;
  const answered = r ? s.items.filter(i => r.items?.[i.id]?.v1 || r.items?.[i.id]?.v2).length : 0;
  rows.push(h("tr", {},
    h("td", {}, h("a", { href: `session.html?s=${s.id}` }, s.id)), h("td", {}, s.title),
    h("td", {}, r ? "✓" : "—"),
    h("td", {}, `${answered}/${s.items.length}`),
    h("td", {}, r?.exit ? "✓" : "—"),
    h("td", {}, pts != null ? pts.toLocaleString() : "—")));
}
fill(host, 
  h("div", { class: "card tint" }, h("p", {}, `Nickname: `, h("b", {}, me.nick)),
    score ? h("p", { style: "font-size:22px;margin:0" }, h("b", {}, score.total.toLocaleString()), " points · rank ", h("b", {}, `#${score.rank}`), ` of ${score.of}`)
      : h("p", { class: "muted", style: "margin:0" }, "Points appear after your instructor reveals a poll.")),
  h("div", { class: "card scroll" }, h("table", {},
    h("thead", {}, h("tr", {}, ["Session", "Topic", "Present", "Polls", "Exit ticket", "Points"].map(t => h("th", {}, t)))),
    h("tbody", {}, rows))),
  h("p", { class: "small muted" }, "Present means you answered at least one poll or the exit ticket in that session. Your participation grade comes from this record."));
