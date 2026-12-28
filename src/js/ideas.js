// The ideas are GitHub Discussions of the site's repo, read live. /ideas/ is the list, /ideas/?n=12 is one idea.
// The home page shows only the first few (data-limit).
const box = document.getElementById("ideas");
const repo = box.dataset.repo;
const limit = Number(box.dataset.limit) || Infinity;
const github = "https://github.com/" + repo + "/discussions";

async function read(path) {
  const r = await fetch("https://api.github.com/repos/" + repo + "/discussions" + path, { cache: "no-cache", headers: { Accept: "application/vnd.github.full+json" } });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
// Text goes in as text, never as HTML.
function el(tag, props = {}, ...kids) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids.filter((k) => k != null));
  return e;
}
const isIdea = (d) => d.category?.slug === "ideas";
const stars = (d) => d.reactions?.["+1"] ?? 0;
const many = (n, word) => n + " " + word + (n === 1 ? "" : "s");
const day = (t) => el("time", { dateTime: t }, new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }));
const by = (d) => el("p", { className: "by" }, el("b", {}, d.user?.login ?? "Deleted user"), d.author_association === "OWNER" ? el("span", { className: "tag" }, "Mod author") : null, day(d.created_at));
const failed = () => ["The ideas cannot be loaded right now. ", el("a", { href: github + "/categories/ideas" }, "See them on GitHub")];

const n = new URLSearchParams(location.search).get("n");
if (limit === Infinity && /^\d+$/.test(n ?? "")) one(n); else all();

// Coming back from GitHub with the back button shows a kept page: read the ideas again.
addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });

async function all() {
  const ol = box.querySelector(".ideas");
  const chips = [...box.querySelectorAll(".chips button")];
  let list;
  const draw = (order) => {
    list.sort((a, b) => (order === "stars" && stars(b) - stars(a)) || b.number - a.number);
    ol.replaceChildren(...(list.length ? list.slice(0, limit).map((d) => el("li", {}, el("a", { href: "/ideas/?n=" + d.number },
      el("span", { className: "stars", title: many(stars(d), "star") }, el("i", { ariaHidden: "true" }, "★"), String(stars(d))),
      el("div", {}, el(limit === Infinity ? "h2" : "h3", {}, d.title), by(d)),
      el("span", { className: "soft" }, many(d.comments, "comment")))))
      : [el("li", { className: "soft" }, "No ideas yet. Yours can be the first.")]));
  };
  try { list = (await read("?per_page=100")).filter(isIdea); } catch { return ol.replaceChildren(el("li", { className: "soft" }, ...failed())); }
  chips.forEach((c) => { c.onclick = () => { chips.forEach((x) => x.setAttribute("aria-pressed", x === c)); draw(c.dataset.by); }; });
  draw("stars");
}

async function one(number) {
  const page = box.querySelector(".idea");
  box.querySelector(".list").hidden = true;
  page.hidden = false;
  const back = el("p", {}, el("a", { href: "/ideas/" }, "All ideas"));
  let d;
  try { d = await read("/" + number); if (!isIdea(d)) throw 0; } catch { return page.replaceChildren(back, el("p", { className: "soft" }, ...failed())); }
  document.title = d.title + " | Nosee mods";
  const body = el("div", { className: "prose" });
  body.innerHTML = d.body_html ?? ""; // GitHub has already cleaned this HTML
  page.replaceChildren(back, el("h1", {}, d.title), by(d), body,
    el("p", { className: "soft" }, "Want this? Press 👍 below, each one is a star."),
    el("div", { className: "giscus" }));
  const s = el("script", { src: "https://giscus.app/client.js", async: true, crossOrigin: "anonymous" });
  const set = { repo, repoId: "R_kgDOWk2KZQ", mapping: "number", term: number, reactionsEnabled: "1", emitMetadata: "0", inputPosition: "top", theme: "noborder_gray", lang: "en" };
  Object.assign(s.dataset, set);
  page.append(s);
}
