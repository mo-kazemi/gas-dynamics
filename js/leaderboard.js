import { pageInit, fill, h, $, COURSE, podium, SCORING } from "./app.js?v=20261203105200";

const b = await pageInit("leaderboard.html");
const app = $("#app");
const me = await b.ready();
const board = h("div"), mine = h("div");
fill(app, 
  h("p", { class: "eyebrow" }, "Semester"),
  h("h1", {}, `Top ${SCORING.leaderboardSize}`),
  h("p", { class: "muted" }, `Points come from correct poll answers (up to ${SCORING.correctBase + SCORING.speedBonus} each, faster is more) and exit tickets (${SCORING.exitTicket} each). Only the top ${SCORING.leaderboardSize} nicknames are shown; everyone else sees only their own score.`),
  board, mine);
if (!me) mine.append(h("p", {}, h("a", { href: "session.html?s=S1#checkin" }, "Sign in"), " to see your own rank."));
b.watch("board/semester", v => {
  fill(board, h("div", { class: "card tint" }, podium(v?.top, me?.nick),
    v?.updated ? h("p", { class: "small muted", style: "margin-top:10px" }, "Updated " + new Date(v.updated).toLocaleString()) : null));
});
if (me && !me.instructor) b.watch("scores/" + me.uid, v => {
  fill(mine, h("div", { class: "card" }, h("p", { class: "eyebrow" }, "You"),
    v ? h("p", { style: "font-size:22px" }, h("b", {}, v.total.toLocaleString()), " points · rank ", h("b", {}, `#${v.rank}`), ` of ${v.of}`)
      : h("p", { class: "muted" }, "No points yet. They appear after your instructor reveals a poll.")));
});
