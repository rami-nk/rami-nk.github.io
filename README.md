<p align="center">
  <img src="banner.svg" alt="rami-nk" width="800">
</p>

Personal log.

## $ run

```bash
cd site
npm ci
npm run dev
```

Then open http://localhost:4321.

## $ new entry

Add a file to `site/src/content/log/`, named `YYYY-MM-DD-slug.md`:

```md
---
title: Hello, World!
date: 2026-12-06
category: diary
tags: ["meta"]
---

Your text here.
```

## $ keys

| key | does |
| --- | --- |
| `j` / `k` | move the block cursor |
| `gg` / `G` | top / bottom |
| `V` | select lines |
| `y` | copy |
| `o` / Enter | open the link in the block |
| `0` / `1` / `2` | log / projects / about |
| `:` | command line |
| `?` | help |

## $ deploy

Pushing to `main` builds the site and publishes it to GitHub Pages, see [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
