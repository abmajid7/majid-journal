---
layout: default
title: Bookshelf
permalink: /bookshelf/
description: Reading notes, book recommendations, and reviews.
---

<section class="section-space container" aria-labelledby="page-title">
  <header class="article-header reading-column">
    <p class="eyebrow">On the reading table</p>
    <h1 class="article-title" id="page-title">Bookshelf</h1>
    <p class="article-content">A growing collection of reading notes, thoughtful recommendations, and reviews.</p>
  </header>
  <div class="reading-column">
    {% include section-heading.html kicker="Books and reading" title="Notes from the shelf" description="Books and reflections will be added as they are read." %}
    <div class="card-grid">
      {% include preview-card.html kicker="Coming soon" title="A book note" description="A place for a future book title, reading note, or review." %}
    </div>
    {% assign reviews = site.book_reviews | sort: "date" | reverse %}
    {% if reviews.size > 0 %}
      <div class="card-grid">
        {% for entry in reviews %}
          {% include content-card.html item=entry label="Book review" %}
        {% endfor %}
      </div>
    {% endif %}
  </div>
</section>
