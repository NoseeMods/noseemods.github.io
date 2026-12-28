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

  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
  };
}
