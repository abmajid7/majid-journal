---
layout: default
title: Journal
permalink: /journal/
description: Personal journal entries and reflections by Abdul Majid.
---

<section class="section-space container" aria-labelledby="page-title">
  <header class="article-header reading-column">
    <p class="eyebrow">A personal literary journal</p>
    <h1 class="article-title" id="page-title">Journal</h1>
    <p class="article-content">A quiet place for dated entries, thoughts, and reflections. New writing will appear here as it is shared.</p>
  </header>
  <div class="reading-column">
    {% include section-heading.html kicker="From the journal" title="Recent entries" description="Entries will be collected here as the journal grows." %}
    <div class="card-grid card-grid--two">
      {% include preview-card.html kicker="Coming soon" title="A first entry" description="A placeholder for a future dated journal entry." %}
      {% include preview-card.html kicker="Coming soon" title="Another reflection" description="More writing will find its way here in time." %}
    </div>
    {% if site.posts.size > 0 %}
      <div class="card-grid card-grid--two">
        {% for entry in site.posts %}
          {% include content-card.html item=entry label="Journal entry" %}
        {% endfor %}
      </div>
    {% endif %}
  </div>
</section>
