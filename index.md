---
layout: default
description: A personal journal on life, literature, and the art of becoming.
---
{% assign journal_entries = site.posts | where_exp: "item", "item.demo != true" | sort: "date" | reverse %}
{% assign featured_entry = journal_entries | where: "featured", true | first %}
{% assign featured_entry = featured_entry | default: journal_entries.first %}
{% assign other_journal_count = journal_entries.size | minus: 1 %}
{% assign recent_thoughts = site.thoughts | sort: "date" | reverse %}
{% assign genuine_quotes = site.quotes | where_exp: "item", "item.demo != true" | sort: "date" | reverse %}
{% assign featured_quote = genuine_quotes | where: "featured", true | first %}
{% assign featured_quote = featured_quote | default: genuine_quotes.first %}
{% assign genuine_books = site.book_reviews | where_exp: "item", "item.demo != true" | sort: "date" | reverse %}
{% assign genuine_photos = site.photos | where_exp: "item", "item.demo != true" | where_exp: "item", "item.image != nil" | sort: "date" | reverse %}
{% assign homepage_settings = site.data.homepage %}
{% assign featured_poetry = homepage_settings.urdu_poetry | default: "" | strip %}
{% assign show_featured_poetry = false %}
{% if homepage_settings.show_featured_poetry and featured_poetry != empty %}{% assign show_featured_poetry = true %}{% endif %}

<section class="home-hero" aria-labelledby="home-title">
  <div class="container home-hero__inner{% unless show_featured_poetry %} home-hero__inner--poetry-hidden{% endunless %}">
    <div class="home-hero__copy">
      <p class="eyebrow">A personal literary journal</p>
      <h1 id="home-title">On life, literature and the art of <em>becoming.</em></h1>
      <div class="home-hero__actions">
        <a class="button button--light" href="/journal/">Read the journal <span aria-hidden="true">→</span></a>
        <button class="home-hero__random" type="button" data-random-discovery>Find a random note <span aria-hidden="true">→</span></button>
        <span class="visually-hidden" aria-live="polite" data-action-status></span>
      </div>
    </div>
    {% if show_featured_poetry %}
      <aside class="manuscript-panel" aria-label="Urdu poetry">
        <p class="manuscript-panel__label">A verse to begin</p>
        <p class="manuscript-panel__verse" lang="ur" dir="rtl">{{ featured_poetry | escape }}</p>
        {% assign featured_translation = homepage_settings.english_translation | default: "" | strip %}
        {% if featured_translation != empty %}<p class="manuscript-panel__translation" lang="en" dir="ltr">“{{ featured_translation | escape }}”</p>{% endif %}
        {% assign featured_poet = homepage_settings.poet | default: "" | strip %}
        {% if featured_poet != empty %}<p class="manuscript-panel__attribution">— {{ featured_poet | escape }}</p>{% endif %}
        {% assign featured_source = homepage_settings.source | default: "" | strip %}
        {% if featured_source != empty %}<p class="manuscript-panel__source">Source: {{ featured_source | escape }}</p>{% endif %}
      </aside>
    {% endif %}
  </div>
</section>

{% if featured_entry %}
<section class="home-latest section-space container" aria-labelledby="latest-title">
  <header class="section-heading">
    <p class="eyebrow">From the journal</p>
    <h2 id="latest-title">Latest writings</h2>
  </header>
  <div class="home-latest__layout{% unless other_journal_count > 0 %} home-latest__layout--single{% endunless %}">
    <article class="latest-story">
      <p class="latest-story__label">{% if featured_entry.featured %}Featured essay{% else %}Latest essay{% endif %}</p>
      <h3><a href="{{ featured_entry.url }}">{{ featured_entry.title | escape }}</a></h3>
      <p class="meta"><time datetime="{{ featured_entry.date | date_to_xmlschema }}">{{ featured_entry.date | date: "%B %-d, %Y" }}</time></p>
      {% if featured_entry.excerpt %}<p class="latest-story__excerpt">{{ featured_entry.excerpt | markdownify | strip_html | normalize_whitespace | truncate: 340 | escape }}</p>{% endif %}
      <a class="text-link" href="{{ featured_entry.url }}">Continue reading <span aria-hidden="true">→</span></a>
    </article>
    {% if other_journal_count > 0 %}
      <div class="latest-list" aria-label="More recent writings">
        {% assign other_journal_shown = 0 %}
        {% for entry in journal_entries %}
          {% unless entry.url == featured_entry.url %}
            <article class="latest-list__item">
              <p class="meta"><time datetime="{{ entry.date | date_to_xmlschema }}">{{ entry.date | date: "%B %-d, %Y" }}</time></p>
              <h3><a href="{{ entry.url }}">{{ entry.title | escape }}</a></h3>
            </article>
            {% assign other_journal_shown = other_journal_shown | plus: 1 %}
            {% if other_journal_shown == 3 %}{% break %}{% endif %}
          {% endunless %}
        {% endfor %}
      </div>
    {% endif %}
  </div>
  <a class="text-link section-more" href="/journal/">All journal entries <span aria-hidden="true">→</span></a>
</section>
{% endif %}

{% if recent_thoughts.size > 0 %}
<section class="thoughts-section section-space" aria-labelledby="thoughts-title">
  <div class="container">
    {% include section-heading.html id="thoughts-title" kicker="Reflections" title="Reflections" description="Original thoughts and reflections." %}
    <div class="thoughts-grid">
      {% for entry in recent_thoughts limit: 3 %}
        {% include content-card.html item=entry %}
      {% endfor %}
    </div>
    <a class="text-link section-more" href="/my-own-words/">More reflections <span aria-hidden="true">→</span></a>
  </div>
</section>
{% endif %}

{% if featured_quote %}
<section class="home-quotation section-space" aria-labelledby="quotation-title">
  <div class="container home-quotation__inner">
    <p class="eyebrow" id="quotation-title">A line to keep</p>
    <div class="home-quotation__rule" aria-hidden="true"></div>
    <blockquote class="home-quotation__text" lang="{{ featured_quote.lang | default: 'en' | escape }}" dir="{% if featured_quote.dir %}{{ featured_quote.dir | escape }}{% elsif featured_quote.lang == 'ur' %}rtl{% else %}ltr{% endif %}">{{ featured_quote.content | markdownify }}</blockquote>
    {% if featured_quote.attribution %}<p class="home-quotation__attribution">— {{ featured_quote.attribution | strip | escape }}{% if featured_quote.source %}, {{ featured_quote.source | escape }}{% endif %}</p>{% endif %}
    <div class="home-quotation__rule" aria-hidden="true"></div>
    <div class="home-quotation__actions">
      <a class="text-link" href="/quotes/">All quotations <span aria-hidden="true">→</span></a>
      <button class="text-button" type="button" data-copy-quote-from="{{ featured_quote.url }}">Copy quotation</button>
      <span class="visually-hidden" aria-live="polite" data-action-status></span>
    </div>
  </div>
</section>
{% endif %}

{% if genuine_books.size > 0 %}
<section class="home-books section-space container" aria-labelledby="books-title">
  <header class="section-heading">
    <p class="eyebrow">On the reading table</p>
    <h2 id="books-title">Bookshelf</h2>
  </header>
  <div class="book-grid">
    {% for entry in genuine_books limit: 3 %}
      {% include content-card.html item=entry %}
    {% endfor %}
  </div>
  <a class="text-link section-more" href="/bookshelf/">Explore the bookshelf <span aria-hidden="true">→</span></a>
</section>
{% endif %}

{% if genuine_photos.size > 0 %}
<section class="home-photography section-space" aria-labelledby="photography-title">
  <div class="container">
    <header class="section-heading">
      <p class="eyebrow">Through the lens</p>
      <h2 id="photography-title">Photography</h2>
    </header>
    {% assign wide_photo = genuine_photos.first %}
    {% assign second_photo = genuine_photos[1] %}
    <div class="home-photography__grid">
      <figure class="home-photography__item home-photography__item--wide">
        <a href="{{ wide_photo.url }}">
          <img src="{{ wide_photo.image | relative_url }}" alt="{{ wide_photo.image_alt | default: wide_photo.caption | default: wide_photo.title | escape }}" loading="lazy">
        </a>
        {% if wide_photo.caption %}<figcaption>{{ wide_photo.caption | escape }}</figcaption>{% endif %}
      </figure>
      {% if second_photo %}
        <figure class="home-photography__item home-photography__item--narrow">
          <a href="{{ second_photo.url }}">
            <img src="{{ second_photo.image | relative_url }}" alt="{{ second_photo.image_alt | default: second_photo.caption | default: second_photo.title | escape }}" loading="lazy">
          </a>
          {% if second_photo.caption %}<figcaption>{{ second_photo.caption | escape }}</figcaption>{% endif %}
        </figure>
      {% endif %}
    </div>
    <a class="text-link section-more" href="/photography/">View the photographs <span aria-hidden="true">→</span></a>
  </div>
</section>
{% endif %}
