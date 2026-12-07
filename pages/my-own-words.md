---
layout: default
title: Reflections
permalink: /my-own-words/
description: Original writing, thoughts, and reflections by Majid.
---

<section class="section-space container" aria-labelledby="page-title">
  <header class="article-header reading-column">
    <p class="eyebrow">Original writing</p>
    <h1 class="article-title" id="page-title">Reflections</h1>
    <p class="article-content">A home for original thoughts, short writing and longer reflections.</p>
  </header>
  {% assign thoughts = site.thoughts | sort: "date" | reverse %}
  {% if thoughts.size > 0 %}
    <div class="editorial-list">
      {% for entry in thoughts %}
        {% include content-card.html item=entry label="Reflections" %}
      {% endfor %}
    </div>
  {% else %}
    <p class="empty-note reading-column">No reflections have been published here yet.</p>
  {% endif %}
</section>
