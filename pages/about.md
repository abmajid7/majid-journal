---
layout: default
title: About
permalink: /about/
description: About Majid and the Still Becoming journal.
---
{% assign about_eyebrow = site.data.about.eyebrow | default: "" %}
{% assign about_heading = site.data.about.heading | default: site.title %}
{% assign about_subtitle = site.data.about.subtitle | default: "" %}
{% assign about_introduction = site.data.about.introduction | default: "" %}
{% assign about_biography = site.data.about.biography | default: "" %}
{% assign about_body = site.data.about.body | default: "" %}
{% assign about_signature = site.data.about.signature | default: "" %}
{% assign about_portrait = site.data.about.portrait | default: "" %}

<section class="section-space container" aria-labelledby="page-title">
  <header class="article-header reading-column">
    {% if about_eyebrow != empty %}<p class="eyebrow">{{ about_eyebrow | escape }}</p>{% endif %}
    <h1 class="article-title" id="page-title">{{ about_heading | escape }}</h1>
    {% if about_subtitle != empty %}<p class="article-subtitle">{{ about_subtitle | escape }}</p>{% endif %}
  </header>
  <div class="about-page-layout{% if about_portrait != empty %} about-page-layout--portrait{% endif %}">
    <div class="about-page">
      {% if about_introduction != empty %}<p>{{ about_introduction | escape }}</p>{% endif %}
      {% if about_biography != empty %}<div class="about-page__biography">{{ about_biography | markdownify }}</div>{% endif %}
      {% if about_body != empty %}<div class="about-page__body">{{ about_body | markdownify }}</div>{% endif %}
      {% if about_signature != empty %}<p class="about-page__signature">— {{ about_signature | escape }}</p>{% endif %}
      {% include social-links.html %}
    </div>
    {% if about_portrait != empty %}
      <figure class="about-page__portrait">
        <img src="{{ about_portrait | relative_url }}" alt="{{ site.data.about.portrait_alt | default: 'Portrait of Majid' | escape }}" loading="lazy">
      </figure>
    {% endif %}
  </div>
</section>
