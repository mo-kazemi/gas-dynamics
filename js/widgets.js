import { pageInit, fill, h, $, COURSE } from "./app.js?v=20261208131427";

await pageInit("widgets.html");
const used = k => COURSE.sessions.filter(s => s.widget === k).map(s => s.id).join(", ");
$("#app").replaceChildren(
  h("p", { class: "eyebrow" }, "Interactive labs"),
  h("h1", {}, "Widgets"),
  h("p", { class: "muted" }, "Each widget runs in your browser, on a phone or a laptop, with no sign-in. In class you will predict first, then explore, then explain."),
  h("div", { class: "grid" }, Object.entries(COURSE.widgets).map(([k, w]) =>
    h("div", { class: "card" }, h("p", { class: "eyebrow o" }, `Used in ${used(k) || "—"}`), h("h3", {}, w.name),
      h("a", { class: "btn", href: w.file, target: "_blank", rel: "noopener" }, "Open")))));
