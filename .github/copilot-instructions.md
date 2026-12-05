# Content publishing instructions

Use the authenticated Decap Turbo dashboard at `/admin/` to create, edit, and publish website content. Do not invent personal experiences, original writing, quotations, source details, book details, or biography. Only use text and attribution supplied or explicitly approved by Abdul Majid.

## Content locations and formats

- Journal entries: dated Markdown files in `_posts/`. Include `layout: entry`, a title, an ISO-formatted date, optional categories, and the author-provided body.
- Original thoughts: Markdown files in `_thoughts/`. Include `layout: entry`, a title, an ISO-formatted date, `author: Abdul Majid`, optional categories, and the author-provided body.
- Quotations: Markdown files in `_quotes/`. Include `layout: entry`, a title, an ISO-formatted date, the supplied `attribution`, any known `source`, optional categories, and the exact quotation/notes supplied by the author. Never guess attribution or source details.
- Urdu poetry: Markdown files in `_urdu_poetry/`. Include `layout: entry`, a title, an ISO-formatted date, `lang: ur`, `dir: rtl`, optional poet attribution/categories, and the supplied Urdu text. Preserve the author's line breaks and wording.
- Book reviews: Markdown files in `_book_reviews/`. Include `layout: entry`, a review title, an ISO-formatted date, the supplied book title and author if provided, `reviewer: Abdul Majid`, optional categories, and the author's review text. Never infer bibliographic details or write the review.

The CMS supplies the entry layout and metadata fields. New entries appear automatically on their matching section page; do not edit listing pages to add an entry.

## Publishing and Git safety

- Do not create published content from examples, placeholders, or assumptions.
- Do not commit, push, merge, deploy, or publish independently.
- Do not use a personal access token or expose credentials.
- CMS changes and publishing are permitted only when Abdul Majid initiates the action in the authenticated Decap Turbo dashboard.
- Do not alter the custom domain, navigation, CSS, homepage, or GitHub Pages deployment settings as part of content work.
