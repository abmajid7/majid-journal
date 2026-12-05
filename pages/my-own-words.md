---
layout: default
title: My Own Words
permalink: /my-own-words/
description: Original writing, thoughts, and reflections by Abdul Majid.
---

<section class="section-space container" aria-labelledby="page-title">
  <header class="article-header reading-column">
    <p class="eyebrow">Original writing</p>
    <h1 class="article-title" id="page-title">My Own Words</h1>
    <p class="article-content">A home for original thoughts, short writing, and reflections. New work will be added when it is ready to share.</p>
  </header>
  <div class="reading-column words-placeholder">
    <p class="eyebrow">Coming soon</p>
    <p class="words-placeholder__text">An author-approved excerpt will be added here.</p>
    <p class="meta">Original work by Abdul Majid.</p>
  </div>
  {% assign thoughts = site.thoughts | sort: "date" | reverse %}
  {% if thoughts.size > 0 %}
    <div class="reading-column card-grid">
      {% for entry in thoughts %}
        {% include content-card.html item=entry label="Original thought" %}
      {% endfor %}
    </div>
  {% endif %}
</section>
