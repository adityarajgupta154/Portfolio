---
title: Example Work
banner: /works/example/banner.jpg
year: 2026
role: Design / Development
tags: [Interactive, Example Tag]
link: https://example.com
---

> **This is a work detail template.** Copy this file to `src/content/works/<slug>.md`, where
> `<slug>` matches the `slug` of a work item in `src/data/works.ts`. Clicking that work
> will render the full detail; otherwise a default placeholder is shown. This file's slug
> is `example` which does not match any work.

## Section Title

Body text supports standard Markdown: **bold**, *italic*, [external links](https://example.com), and lists:

- Key point 1
- Key point 2
- Key point 3

## Images and Videos

Place media files under `public/works/<slug>/` and reference them using `/works/...` absolute paths:

![Example image](/works/example/1.jpg)

<video src="/works/example/demo.mp4" autoplay muted loop playsinline></video>

---

Available frontmatter fields (all optional):

| Field | Description |
| --- | --- |
| `title` | Detail title (falls back to work name in works.ts) |
| `banner` | Top banner image path (gradient placeholder if omitted) |
| `year` | Year |
| `role` | Role / responsibility |
| `tags` | Tags array, e.g. `[Interactive, Award]` |
| `link` | External link, rendered as "Visit site" button |
