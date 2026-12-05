---
layout: default
title: Urdu & Poetry
permalink: /urdu-and-poetry/
description: Urdu writing and poetry, presented right-to-left with Nastaliq typography.
---

<section class="section-space container" aria-labelledby="page-title">
  <header class="article-header reading-column">
    <p class="eyebrow">اردو</p>
    <h1 class="article-title" id="page-title">Urdu &amp; Poetry</h1>
    <p class="article-content">A dedicated space for Urdu writing and poetry, presented right-to-left in the site's Nastaliq-friendly type stack.</p>
  </header>
  <div class="reading-column">
    {% include section-heading.html kicker="اردو" title="A small sample" description="A placeholder showing the Urdu text treatment." %}
    <div class="urdu-panel" lang="ur" dir="rtl">
      <p class="eyebrow urdu-panel__label">نمونہ متن</p>
      <p class="urdu-panel__text">یہاں اپنی اردو تحریر شامل کریں۔</p>
      <p class="urdu-panel__note">یہ صرف ایک نمونہ ہے</p>
    </div>
    {% assign poems = site.urdu_poetry | sort: "date" | reverse %}
    {% if poems.size > 0 %}
      <div class="card-grid">
        {% for entry in poems %}
          {% include content-card.html item=entry label="اردو شاعری" %}
        {% endfor %}
      </div>
    {% endif %}
  </div>
</section>
