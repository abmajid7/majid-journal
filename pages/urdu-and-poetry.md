---
layout: default
title: Urdu
permalink: /urdu-and-poetry/
description: Urdu reflections and prose, presented right-to-left with Nastaliq typography.
---

<section class="section-space container" aria-labelledby="page-title">
  <header class="article-header reading-column">
    <p class="eyebrow">اردو</p>
    <h1 class="article-title" id="page-title">Urdu</h1>
    <p class="article-content">Reflective Urdu prose, presented right-to-left in Nastaliq typography.</p>
  </header>
  {% assign poems = site.urdu_poetry | sort: "date" | reverse %}
  {% if poems.size > 0 %}
    <div class="poetry-list">
      {% for entry in poems %}
        {% include content-card.html item=entry label="Urdu" %}
      {% endfor %}
    </div>
  {% else %}
    <p class="empty-note reading-column" lang="en">No Urdu writing has been added here yet.</p>
  {% endif %}
</section>
