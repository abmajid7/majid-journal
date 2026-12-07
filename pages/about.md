---
layout: default
title: About
permalink: /about/
description: About Majid and the Still Becoming journal.
---

<section class="section-space container" aria-labelledby="page-title">
  <header class="article-header reading-column">
    <p class="eyebrow">The journal</p>
    <h1 class="article-title" id="page-title">Still Becoming</h1>
    <p class="article-subtitle">{{ site.tagline | escape }}</p>
  </header>
  <div class="about-page-layout{% if site.data.about.portrait %} about-page-layout--portrait{% endif %}">
    <div class="about-page">
      <p>Still Becoming is a personal literary journal for thoughts, experiences, observations, literature, Urdu writing, books and photography.</p>
      <p>Its philosophy is to make room for life, literature, learning, reflection and personal growth. As the journal puts it: <q>Not a finished story—just a quiet desk for the thoughts, books, verses, and frames collected along the way.</q></p>
      <p class="about-page__signature">— {{ site.author | escape }}</p>
      {% include social-links.html %}
    </div>
    {% if site.data.about.portrait %}
      <figure class="about-page__portrait">
        <img src="{{ site.data.about.portrait | relative_url }}" alt="{{ site.data.about.portrait_alt | default: 'Portrait of Majid' | escape }}" loading="lazy">
      </figure>
    {% endif %}
  </div>
</section>
