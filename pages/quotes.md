---
layout: default
title: Quotations
permalink: /quotes/
description: Selected quotations and reading notes.
---

<section class="section-space container" aria-labelledby="page-title">
  <header class="article-header reading-column">
    <p class="eyebrow">Reading notes</p>
    <h1 class="article-title" id="page-title">Quotations</h1>
    <p class="article-content">Words gathered alongside their known attribution and source.</p>
  </header>
  {% assign quotations = site.quotes | sort: "date" | reverse %}
  {% if quotations.size > 0 %}
    <div class="quote-list">
      {% for entry in quotations %}
        {% include content-card.html item=entry label="Quotation" %}
      {% endfor %}
    </div>
  {% else %}
    <p class="empty-note reading-column">No quotations have been added here yet.</p>
  {% endif %}
</section>
