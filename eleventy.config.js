export default function (config) {
  config.addPassthroughCopy("src/css");
  config.addPassthroughCopy("src/img");
  config.addPassthroughCopy("src/js");

  config.addCollection("mods", (api) =>
    api.getFilteredByGlob("src/mods/*.md").sort((a, b) => a.data.order - b.data.order));
  config.addCollection("posts", (api) =>
    api.getFilteredByGlob("src/blog/*.md").sort((a, b) => b.date - a.date));

  config.addFilter("day", (d) =>
    new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }));
  config.addFilter("iso", (d) => new Date(d).toISOString().slice(0, 10));
  config.addFilter("out", (mods) => mods.filter((m) => m.data.repo));
  config.addFilter("making", (mods) => mods.filter((m) => !m.data.repo));
  config.addFilter("newest", (list, n) => list.slice(0, n));
  config.addFilter("forMod", (posts, slug) => posts.filter((p) => p.data.mod === slug));

  // Every picture of a mod: those of its devlog posts, newest first, then its own.
  config.addFilter("pictures", (mod, posts) => {
    const all = new Map();
    const add = (file, alt) => { if (file && !all.has(file)) all.set(file, { file, alt: alt || "" }); };
    for (const p of posts) {
      add(p.data.cover, p.data.coverAlt);
      for (const [, alt, file] of p.rawInput.matchAll(/!\[([^\]]*)\]\(\/img\/([^)\s]+)\)/g)) add(file, alt);
    }
    add(mod.cover, mod.coverAlt);
    for (const g of mod.gallery || []) add(g.file, g.alt);
    return [...all.values()];
  });

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
  };
}
