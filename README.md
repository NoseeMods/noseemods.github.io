# noseemods.github.io

The site of the Nosee mods for GTA VI: **https://noseemods.github.io**

Built with [Eleventy](https://www.11ty.dev/) and published with GitHub Pages.

## See it on your computer

```
npm install
npm start
```

Then open `http://localhost:8080`. The page reloads when you save a file.

## Add a change to a mod

Open the mod's file in `src/mods/` and add the new version at the top of the `log:` list:

```
log:
  - v: 0.1.15
    date: 2026-12-29
    untried: true
    items:
      - [new, "Something new."]
      - [changed, "Something that changed."]
      - [fixed, "Something that was fixed."]
```

`untried: true` shows "Not tried in the game yet". Remove that line once it was tried in the game. If only one item is untried, mark that item instead: `- [new, "Something new.", untried]`.

Mods in progress also have:

- `stage`: 0 Idea, 1 Building, 2 Testing, 3 Release
- `works`, `testing`, `next`: the three lists under "Where it stands"
- `gallery`: general pictures of the mod. The files go in `src/img/`. Pictures of news belong in a post, see below.

## Share news about a mod in progress

Write a blog post (see below) with `mod:` set to that mod. It shows up in four places by itself:

- as "Latest update" at the top of the mod's page
- in the mod's Devlog, open, with the older posts folded below it
- its pictures at the start of the mod's Gallery
- in the blog and on the home page

So pictures of something new go in the post, not in `gallery:`. For two posts on one day, add a time: `date: 2026-12-29 18:00:00`.

## Add a mod

Copy a file in `src/mods/` and change it.

- With a `repo` line the mod counts as released: it gets a card at the top and a download button. Without it, the mod is listed under "In progress".
- `order` is its place in the list.
- `key` is a short name. `src/img/glow-<key>.webp` is the light behind the page: a very small, blurred copy of the cover.
- `focus` is the part of a wide cover that the card shows (0% left, 100% right).
- `version` is shown on the home page and is raised by hand. The mod's own page reads the latest version from GitHub.

## Add a blog post

Add an `.md` file to `src/blog/`. The file name becomes the address.

```
---
title: Title
date: 2026-12-28
mod: nosee-graffiti
summary: One or two sentences for the list.
cover: picture.webp
coverAlt: What the picture shows
---

The text goes here. A picture: ![Description](/img/picture.webp)
```

`mod` is the name of a file in `src/mods/`, without `.md`. Leave the line out if the post is not about a mod.

## Comments

The comments on the mod pages are kept in this repo's Discussions, through [giscus](https://giscus.app). The discussion of a mod is created with its first comment. Comments are deleted or hidden, and people blocked, in Discussions. A discussion belongs to the mod's `title`: if the title changes, the old comments no longer show on the page.

## Ideas

The `/ideas/` page reads the **Ideas** category of Discussions live, so a new idea needs no publishing. It can take a minute or two to show up. The stars are the 👍 reactions of an idea.

## Publishing

Every push to `main` is published by `.github/workflows/pages.yml`. In a new repo, set this once: Settings > Pages > Source: GitHub Actions.
