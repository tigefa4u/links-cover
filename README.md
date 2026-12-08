# Links Cover

A minimal link-in-bio (link.tree-style) [Hugo](https://gohugo.io) theme built on the [Bootstrap 5.3 Cover example](https://getbootstrap.com/docs/5.3/examples/cover/) and [Bootstrap Icons](https://icons.getbootstrap.com). One page, centered, dark by default, with a stack of full-width social link buttons and a row of icon-only social links.

![Links Cover screenshot](https://raw.githubusercontent.com/tigefa4u/links-cover/main/images/screenshot.png)

## Features

- Bootstrap 5.3 Cover layout: full-viewport centered column, content top-aligned, footer pinned to the bottom.
- Link buttons (`links/` section pages) rendered full-width and stacked, each with a Bootstrap icon, title, and description.
- Icon-only social row built from a simple `params.social` map — no per-platform template code.
- Auto dark/light mode following the OS, with a manual toggle that persists to `localStorage`.
- Vendored assets: no external CDN, works offline.
- RSS feed of your links (`/index.xml`).
- `hugo new link "name"` archetype for adding links.
- **Vanta NET animated background** (three.js r134 vendored, configurable via `params.vanta`).
- i18n-ready (`site.Language.Locale`), responsive, 404 page.
- **Multilingual** (see [Configuration](https://gohugo.io/configuration/languages/)): built-in English + Indonesian UI strings, language switcher, per-language params and content. See the [English docs](https://example.org/docs/en/) / [dokumentasi Indonesia](https://example.org/docs/id/).

## Requirements

- Hugo extended ≥ 0.130.0 (any recent Hugo works; extended not required).
- No external dependencies; Bootstrap 5.3.3 and Bootstrap Icons 1.11.3 are vendored under `static/vendor/`.

## Installation

Clone the theme into your site's themes directory:

```sh
git clone https://github.com/tigefa4u/links-cover.git themes/links-cover
```

Or add it as a Hugo module (adjust the module path):

```toml
[module]
  [[module.imports]]
    path = "github.com/tigefa4u/links-cover"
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
locale = "en-US"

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

### Multilingual

Links Cover is fully multilingual. Define languages under `languages`:

```toml
[languages]
  [languages.en]
    locale = "en-US"
    label = "English"
    weight = 1
  [languages.id]
    locale = "id-ID"
    label = "Indonesia"
    weight = 2
```

- Each language gets `locale`, `label` (used by the auto-rendered language switcher), and `weight`.
- Per-language `params` (description, tagline, …) override global ones:

```toml
[languages.id.params]
  description = "Penggemar Analytical Engine dan pemecah kode."
  tagline = "Analis & insinyur"
```

- Content translations go in a folder named after the language key: `content/id/links/github.md` for Indonesian.
- UI strings (Back, Open link, Page not found, …) live in `i18n/en.toml` (English) and `i18n/id.toml` (Indonesian). Add any language as `i18n/<lang>.toml`; missing keys fall back to English.
- Language switcher renders automatically (top-left) for multilingual sites.

Full walkthrough: [Configuration docs (English)](https://example.org/docs/en/) and [dokumentasi konfigurasi (Indonesia)](https://example.org/docs/id/).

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

### Vanta NET background (optional)

Animated 3D [Vanta](https://github.com/tengbao/vanta) **NET** background behind all content. `three.js r134` and `vanta.net.min.js` are vendored under `static/vendor/` — no CDN.

```toml
[params.vanta]
  enabled = true
  color = "#7aa2f7"      # point & line color
  backgroundColor = ""   # empty → follows theme (dark/light)
  points = 12            # points per axis
  maxDistance = 22       # line draw distance
  spacing = 15           # point grid spacing
  showLines = true
  mouseControls = true
  touchControls = true
  gyroControls = false
```

All keys optional; defaults as above. Set `enabled = false` to disable. The background color tracks the theme toggle; `color` stays fixed.

## Theme metadata for themes.gohugo.io

This repo ships everything the [Hugo theme gallery](https://themes.gohugo.io/) requires:

- `theme.toml` with metadata
- `hugo.toml` declaring supported Hugo versions
- `images/screenshot.png` (1500×1000) and `images/tn.png` (900×600)

## License

MIT. Bootstrap and Bootstrap Icons are © their respective authors and licensed under the MIT License; vendored copies retain their upstream copyright notices.
