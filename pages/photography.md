---
layout: default
title: Photography
permalink: /photography/
description: Photographs and visual notes from Still Becoming.
---

<section class="section-space container" aria-labelledby="page-title">
  <header class="article-header reading-column">
    <p class="eyebrow">06 — Through the lens</p>
    <h1 class="article-title" id="page-title">Photography</h1>
    <p class="article-content">Photographs and visual notes, with their captions and stories.</p>
  </header>
  {% assign photographs = site.photos | sort: "date" | reverse %}
  {% if photographs.size > 0 %}
    <div class="photo-grid">
      {% for entry in photographs %}
        {% include content-card.html item=entry label="Photography" %}
      {% endfor %}
    </div>
  {% else %}
    <p class="empty-note reading-column">No photographs have been added here yet.</p>
  {% endif %}
</section>
