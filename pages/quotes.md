---
layout: default
title: Quotes
permalink: /quotes/
description: Selected quotations and reading notes.
---

<section class="section-space container" aria-labelledby="page-title">
  <header class="article-header reading-column">
    <p class="eyebrow">Reading notes</p>
    <h1 class="article-title" id="page-title">Quotes</h1>
    <p class="article-content">Words worth returning to, gathered alongside their sources and context.</p>
  </header>
  <div class="reading-column">
    {% include section-heading.html kicker="Collected words" title="Selected quotes" description="A space for passages and lines that stay with me." %}
    <figure class="quote-card">
      <blockquote>
        <p>A memorable line will find its place here.</p>
      </blockquote>
      <figcaption>Source and attribution will be included with each quotation.</figcaption>
    </figure>
    {% assign quotations = site.quotes | sort: "date" | reverse %}
    {% if quotations.size > 0 %}
      <div class="card-grid">
        {% for entry in quotations %}
          {% include content-card.html item=entry label="Quotation" %}
        {% endfor %}
      </div>
    {% endif %}
  </div>
</section>
