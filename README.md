# Still Becoming

A personal literary journal by Majid.

> Thoughts, stories, reflections and words collected along the way.

This site is built with Jekyll and is intended for GitHub Pages. Its visual
identity and collection layouts are designed to present author-provided writing
without requiring starter or placeholder content.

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
_photos/               CMS-managed photography and captions
admin/                 Decap CMS dashboard and collection configuration
assets/
  css/main.css        Design tokens and reusable editorial styles
  images/             Image assets
  js/                 Search and sharing scripts
pages/                Standalone site pages
Gemfile               Local GitHub Pages-compatible dependencies
index.md              Site homepage
search.json           Generated collection search index
```

The `demo` field remains available in the CMS and search index for internal
content management, but its value is not displayed on the public website.

The design system is in `assets/css/main.css`. Its CSS custom properties define
the palette, type scale, spacing, borders and content widths; reusable classes
cover navigation, buttons, cards and article content. Urdu text uses a
Nastaliq font from Google Fonts with local/system fallbacks.

The site is published on GitHub Pages at
`https://journal.abdulmajid.me`. Its custom domain and deployment source are
configured in GitHub Pages.

Use the authenticated Decap Turbo dashboard at
`https://journal.abdulmajid.me/admin/` to create and publish entries. The
section pages list new entries automatically from `_posts/` and the five
collection directories; do not edit those pages to list individual entries.

Social links are managed from **Settings → Social Media** in Decap CMS. Only
profile links entered there are shown on the About page and in the site footer;
the profile list is managed separately from the About page. The About page
heading, subtitle, introduction, biography, main body, signature and optional
portrait are managed under **Settings → About page**. Its biography starts
empty because no author-approved biography is currently part of that page.
Image descriptions and captions can be added to appropriate collection entries
in the CMS.

The homepage verse is managed from **Settings → Homepage**. You can
show or hide the poetry panel, edit its Urdu lines, translation and attribution,
and optionally add a source. When the panel is hidden or its Urdu text is empty,
the hero expands into a single-column layout.

The public build excludes the master plan, README, local temporary directories,
credential-named files and environment files. Never add secrets to the site.
