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
    <p class="article-content">Reading notes and reviews, with book details supplied for each entry.</p>
  </header>
  {% assign reviews = site.book_reviews | sort: "date" | reverse %}
  {% if reviews.size > 0 %}
    <div class="book-grid">
      {% for entry in reviews %}
        {% include content-card.html item=entry label="Bookshelf" %}
      {% endfor %}
    </div>
  {% else %}
    <p class="empty-note reading-column">No books have been added to the shelf yet.</p>
  {% endif %}
</section>
