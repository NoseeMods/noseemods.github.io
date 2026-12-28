const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Home: the light behind the page follows the card you point at.
const glows = [...document.querySelectorAll(".glow img")];
document.querySelectorAll("#cards .card").forEach((c, i) => {
  const light = () => glows.forEach((g, n) => g.classList.toggle("on", n === i));
  c.addEventListener("pointerenter", light);
  c.addEventListener("focusin", light);
});

// Mod page: pictures.
const view = document.querySelector(".view");
const thumbs = [...document.querySelectorAll(".thumbs button")];
if (view && thumbs.length) {
  let now = 0;
  const mark = (i) => {
    if (i === now || !thumbs[i]) return;
    thumbs[now].classList.remove("on");
    thumbs[i].classList.add("on");
    now = i;
    document.getElementById("cap").textContent = thumbs[i].getAttribute("aria-label");
    const row = thumbs[i].parentElement;
    row.scrollTo({ left: thumbs[i].offsetLeft - row.clientWidth / 2 + 60, behavior: calm ? "auto" : "smooth" });
  };
  const go = (i) => {
    const to = (i + thumbs.length) % thumbs.length;
    view.scrollTo({ left: to * view.clientWidth, behavior: calm || Math.abs(to - now) > 1 ? "instant" : "smooth" });
    mark(to);
  };
  let idle;
  view.addEventListener("scroll", () => {
    clearTimeout(idle);
    idle = setTimeout(() => mark(Math.round(view.scrollLeft / view.clientWidth)), 90);
  });
  thumbs.forEach((t, i) => t.addEventListener("click", () => go(i)));
  document.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => go(now + Number(b.dataset.step))));
  view.addEventListener("keydown", (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) { e.preventDefault(); go(now + step); }
  });
}

// Mod page: show only one kind of change.
const chips = [...document.querySelectorAll(".chips button")];
chips.forEach((c) => c.addEventListener("click", () => {
  const show = () => {
    chips.forEach((x) => x.setAttribute("aria-pressed", x === c));
    document.querySelectorAll(".rel").forEach((r) => {
      const rows = [...r.querySelectorAll("li")];
      rows.forEach((l) => { l.hidden = !!c.dataset.kind && l.dataset.kind !== c.dataset.kind; });
      r.hidden = rows.every((l) => l.hidden);
    });
  };
  if (document.startViewTransition && !calm) document.startViewTransition(show); else show();
}));

// Mod page: the newest version on GitHub. The number in the page stays if this fails.
const version = document.getElementById("version");
if (version) {
  fetch("https://api.github.com/repos/NoseeMods/" + version.dataset.repo + "/releases/latest")
    .then((r) => (r.ok ? r.json() : null))
    .then((r) => { if (r && r.tag_name) version.textContent = r.tag_name.replace(/^v/, ""); })
    .catch(() => {});
}
