# Links Cover

A minimal link-in-bio (link.tree-style) [Hugo](https://gohugo.io) theme built on the [Bootstrap 5.3 Cover example](https://getbootstrap.com/docs/5.3/examples/cover/) and [Bootstrap Icons](https://icons.getbootstrap.com). One page, centered, dark by default, with a stack of full-width social link buttons and a row of icon-only social links.

![Links Cover screenshot](https://raw.githubusercontent.com/example/links-cover/main/images/screenshot.png)

## Features

- Bootstrap 5.3 Cover layout: full-viewport centered column, content top-aligned, footer pinned to the bottom.
- Link buttons (`links/` section pages) rendered full-width and stacked, each with a Bootstrap icon, title, and description.
- Icon-only social row built from a simple `params.social` map — no per-platform template code.
- Auto dark/light mode following the OS, with a manual toggle that persists to `localStorage`.
- Vendored assets: no external CDN, works offline.
- RSS feed of your links (`/index.xml`).
- `hugo new link "name"` archetype for adding links.
- i18n-ready (`site.Language.LanguageCode`), responsive, 404 page.

## Requirements

- Hugo extended ≥ 0.130.0 (any recent Hugo works; extended not required).
- No external dependencies; Bootstrap 5.3.3 and Bootstrap Icons 1.11.3 are vendored under `static/vendor/`.

## Installation

Clone the theme into your site's themes directory:

```sh
git clone https://github.com/example/links-cover.git themes/links-cover
```

Or add it as a Hugo module (adjust the module path):

```toml
[module]
  [[module.imports]]
    path = "github.com/example/links-cover"
```

Then set `theme = "links-cover"` in your site config.

## Quick start

Copy the example site and run:

```sh
cp -r themes/links-cover/exampleSite .
hugo server -D --themesDir ../..
```

Open <http://localhost:1313>.

## Configuration

```toml
baseURL = "https://example.org/"
title = "Ada Lovelace"
theme = "links-cover"
languageCode = "en-us"

[params]
  description = "Short bio shown under the name."
  tagline = "Analyst & engineer"        # lead line under the name
  author = "Ada Lovelace"
  avatar = "/images/avatar.jpg"         # square image, rendered as a rounded circle
  favicon = "/images/avatar.svg"
  themeColor = "#0d1117"                # meta theme-color
  footer = 'Crafted with <a href="https://gohugo.io">Hugo</a>'  # HTML allowed, shown above the © line
  opengraph = true

  [params.social]                       # icon-only row on the home page
    github = "https://github.com/example"
    x = "https://x.com/example"
    email = "mailto:ada@example.org"
    rss = "/index.xml"
```

The `social` map keys map to Bootstrap Icons via `layouts/partials/social-icon.html` — add any key, or extend that partial for your own icon.

### Links

Each link is a page in the `links` (or `social`) section. Create with the archetype:

```sh
hugo new links/github.md
```

Front matter:

```toml
---
title: "GitHub"
href: "https://github.com/example"   # destination; empty → the page itself
icon: "bi-github"                    # optional; auto-detected from title if omitted
description: "Source code and projects."
---
```

The body of the link page doubles as its detail page (rendered with `single.html`).

## Theme metadata for themes.gohugo.io

This repo ships everything the [Hugo theme gallery](https://themes.gohugo.io/) requires:

- `theme.toml` with metadata
- `hugo.toml` declaring supported Hugo versions
- `images/screenshot.png` (1500×1000) and `images/tn.png` (900×600)

## License

MIT. Bootstrap and Bootstrap Icons are © their respective authors and licensed under the MIT License; vendored copies retain their upstream copyright notices.
