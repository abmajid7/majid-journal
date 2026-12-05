# Still Becoming

A personal literary journal by Abdul Majid.

> Thoughts, stories, reflections and words collected along the way.

This site is built with Jekyll and is intended for GitHub Pages. Its content and
design will be developed in stages; personal details and writing will only be
added when provided by the author.

## Local development

Install Ruby and Bundler, then from the repository root run:

```sh
bundle install
bundle exec jekyll serve
```

Open the local address printed by Jekyll (usually
`http://127.0.0.1:4000/`). Press `Ctrl+C` to stop the server.

## Project structure

```text
_config.yml           Jekyll and GitHub Pages settings
_includes/            Reusable Liquid/HTML fragments
_layouts/             Shared page and entry templates
_posts/               Dated Markdown journal entries
_thoughts/            Original thoughts and short writing
_quotes/               Attributed quotations and sources
_urdu_poetry/          Urdu poetry and writing
_book_reviews/         Book reviews and reading notes
admin/                 Decap CMS dashboard and collection configuration
assets/
  css/main.css        Design tokens and reusable editorial styles
  images/             Original images
  js/                 Vanilla JavaScript
pages/                Standalone site pages
Gemfile               Local GitHub Pages-compatible dependencies
index.md              Site homepage
```

The design system is in `assets/css/main.css`. Its CSS custom properties define
the palette, type scale, spacing, borders and content widths; reusable classes
cover navigation, buttons, cards and article content. Urdu text uses a
Nastaliq font from Google Fonts with local/system fallbacks.

The site is published on GitHub Pages at
`https://journal.abdulmajid.me`. Its custom domain and deployment source are
configured in GitHub Pages.

Use the authenticated Decap Turbo dashboard at
`https://journal.abdulmajid.me/admin/` to create and publish entries. The
section pages list new entries automatically from `_posts/` and the four
collection directories; do not edit those pages to list individual entries.
