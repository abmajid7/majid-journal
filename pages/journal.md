---
layout: default
title: Journal
permalink: /journal/
description: Personal journal entries and reflections by Majid.
---

<section class="section-space container" aria-labelledby="page-title">
  <header class="article-header reading-column">
    <p class="eyebrow">A personal literary journal</p>
    <h1 class="article-title" id="page-title">Journal</h1>
    <p class="article-content">Essays, experiences and observations, gathered over time.</p>
  </header>
  {% assign journal_entries = site.posts | sort: "date" | reverse %}
  {% if journal_entries.size > 0 %}
    <div class="editorial-list">
      {% for entry in journal_entries %}
        {% include content-card.html item=entry label="Journal" %}
      {% endfor %}
    </div>
  {% else %}
    <p class="empty-note reading-column">No journal entries have been published here yet.</p>
  {% endif %}
</section>
