---
layout: default
description: A personal journal on life, literature, and the art of becoming.
---
{% assign journal_entries = site.posts | sort: "date" | reverse %}
{% assign featured_entry = journal_entries | where: "featured", true | first %}
{% assign featured_entry = featured_entry | default: journal_entries.first %}
{% assign recent_thoughts = site.thoughts | sort: "date" | reverse %}
{% assign recent_quotes = site.quotes | sort: "date" | reverse %}
{% assign recent_poems = site.urdu_poetry | sort: "date" | reverse %}
{% assign recent_books = site.book_reviews | sort: "date" | reverse %}
{% assign recent_photos = site.photos | sort: "date" | reverse %}

<section class="home-intro container" aria-labelledby="home-title">
  <div class="home-intro__main">
    <p class="eyebrow">A personal literary journal</p>
    <h1 id="home-title">Still<br><em>Becoming</em></h1>
    <p class="home-intro__tagline">{{ site.tagline | escape }}</p>
    <p class="home-intro__byline">A journal by {{ site.author | escape }}</p>
    <div class="home-intro__actions">
      <a class="text-link" href="/journal/">Read the journal <span aria-hidden="true">↗</span></a>
      <button class="text-button" type="button" data-random-discovery>Find a random note <span aria-hidden="true">↗</span></button>
      <span class="visually-hidden" aria-live="polite" data-action-status></span>
    </div>
  </div>
  <aside class="home-intro__aside" aria-label="Explore the journal">
    <span class="home-intro__index" aria-hidden="true">01 / ∞</span>
    <p>Life, literature, learning, reflection and personal growth.</p>
    <a href="/about/">A little about this journal <span aria-hidden="true">→</span></a>
  </aside>
</section>

<section class="home-feature section-space" aria-labelledby="feature-title">
  <div class="container">
    {% if featured_entry %}
      <div class="section-kicker"><span>01</span><span>From the journal</span></div>
      <article class="feature-story{% unless featured_entry.image %} feature-story--text-only{% endunless %}">
        <div class="feature-story__copy">
          <p class="eyebrow">A recent entry</p>
          <h2 id="feature-title"><a href="{{ featured_entry.url }}">{{ featured_entry.title | escape }}</a></h2>
          <p class="meta"><time datetime="{{ featured_entry.date | date_to_xmlschema }}">{{ featured_entry.date | date: "%B %-d, %Y" }}</time>{% unless featured_entry.demo %} · {{ site.author | escape }}{% endunless %}</p>
          {% if featured_entry.demo %}<p class="demo-badge">Demonstration content · not Majid's original writing</p>{% endif %}
          {% if featured_entry.excerpt %}<p class="feature-story__excerpt">{{ featured_entry.excerpt | markdownify | strip_html | normalize_whitespace | truncate: 250 | escape }}</p>{% endif %}
          <a class="text-link" href="{{ featured_entry.url }}">Continue reading <span aria-hidden="true">→</span></a>
        </div>
        {% if featured_entry.image %}
          <figure class="feature-story__image">
            <a href="{{ featured_entry.url }}" tabindex="-1" aria-hidden="true">
              <img src="{{ featured_entry.image | relative_url }}" alt="" loading="lazy">
            </a>
            {% if featured_entry.caption %}<figcaption>{{ featured_entry.caption | escape }}</figcaption>{% endif %}
          </figure>
        {% endif %}
      </article>
    {% endif %}
  </div>
</section>

{% if journal_entries.size > 0 %}
<section class="section-space container home-section" aria-labelledby="journal-title">
  {% include section-heading.html id="journal-title" kicker="01 — Journal" title="Recent journal entries" description="Essays, experiences and observations, gathered over time." %}
  <div class="editorial-list">
    {% for entry in journal_entries limit: 3 %}
      {% include content-card.html item=entry label="Journal" %}
    {% endfor %}
  </div>
  <a class="text-link section-more" href="/journal/">All journal entries <span aria-hidden="true">→</span></a>
</section>
{% endif %}

{% if recent_thoughts.size > 0 %}
<section class="thoughts-section section-space" aria-labelledby="thoughts-title">
  <div class="container">
    {% include section-heading.html id="thoughts-title" kicker="02 — Reflections" title="Reflections" description="Original thoughts and reflections." %}
    <div class="thoughts-grid">
      {% for entry in recent_thoughts limit: 3 %}
        {% include content-card.html item=entry label="A thought" %}
      {% endfor %}
    </div>
    <a class="text-link section-more" href="/my-own-words/">More thoughts <span aria-hidden="true">→</span></a>
  </div>
</section>
{% endif %}

{% if recent_quotes.size > 0 %}
<section class="quote-feature section-space" aria-labelledby="quotes-title">
  <div class="container quote-feature__inner">
    <div>
      {% include section-heading.html id="quotes-title" kicker="03 — Quotations" title="Words to keep" description="Lines collected with their attribution and source." %}
      <a class="text-link" href="/quotes/">Browse quotations <span aria-hidden="true">→</span></a>
    </div>
    {% assign featured_quote = recent_quotes | where: "featured", true | first %}
    {% assign featured_quote = featured_quote | default: recent_quotes.first %}
    <article class="quote-feature__card">
      {% if featured_quote.demo %}<p class="demo-badge">Demonstration content · not Majid's original writing</p>{% endif %}
      <a class="quote-feature__link" href="{{ featured_quote.url }}" aria-label="Read {{ featured_quote.title | escape }}">
        <span class="quote-mark" aria-hidden="true">“</span>
        <h3>{{ featured_quote.title | escape }}</h3>
        <p lang="{{ featured_quote.lang | default: 'en' | escape }}" dir="{% if featured_quote.dir %}{{ featured_quote.dir | escape }}{% elsif featured_quote.lang == 'ur' or featured_quote.url contains '/quotes/' %}auto{% else %}ltr{% endif %}">{{ featured_quote.content | markdownify | strip_html | normalize_whitespace | truncate: 210 | escape }}</p>
        {% if featured_quote.attribution %}<span class="meta">— {{ featured_quote.attribution | escape }}{% if featured_quote.source %}, {{ featured_quote.source | escape }}{% endif %}</span>{% endif %}
      </a>
      <div class="quote-feature__actions">
        <a class="text-link" href="{{ featured_quote.url }}">Read this quotation <span aria-hidden="true">→</span></a>
        <button class="text-button" type="button" data-copy-quote-from="{{ featured_quote.url }}">Copy quotation</button>
      </div>
    </article>
  </div>
</section>
{% endif %}

{% if recent_poems.size > 0 %}
<section class="poetry-section section-space" aria-labelledby="poetry-title">
  <div class="container">
    {% include section-heading.html id="poetry-title" kicker="04 — Urdu" title="Urdu" description="Reflective Urdu prose, set in its original direction and script." %}
    <div class="poetry-preview-grid">
      {% for entry in recent_poems limit: 2 %}
        {% include content-card.html item=entry label="Urdu" %}
      {% endfor %}
    </div>
    <a class="text-link section-more" href="/urdu-and-poetry/">All Urdu writing <span aria-hidden="true">→</span></a>
  </div>
</section>
{% endif %}

{% if recent_books.size > 0 %}
<section class="section-space container home-section" aria-labelledby="books-title">
  {% include section-heading.html id="books-title" kicker="05 — Bookshelf" title="On the reading table" description="Books and reading notes." %}
  <div class="book-grid">
    {% for entry in recent_books limit: 3 %}
      {% include content-card.html item=entry label="From the bookshelf" %}
    {% endfor %}
  </div>
  <a class="text-link section-more" href="/bookshelf/">Explore the bookshelf <span aria-hidden="true">→</span></a>
</section>
{% endif %}

{% if recent_photos.size > 0 %}
<section class="photo-home section-space" aria-labelledby="photos-title">
  <div class="container">
    {% include section-heading.html id="photos-title" kicker="06 — Photography" title="A way of looking" description="Photographs and the stories around them." %}
    <div class="photo-grid">
      {% for entry in recent_photos limit: 3 %}
        {% include content-card.html item=entry label="Photography" %}
      {% endfor %}
    </div>
    <a class="text-link section-more" href="/photography/">View the photographs <span aria-hidden="true">→</span></a>
  </div>
</section>
{% endif %}

<section class="home-about section-space container" aria-labelledby="home-about-title">
  <p class="eyebrow">A note on the journal</p>
  <h2 id="home-about-title">Life, literature, and the art of becoming.</h2>
  <a class="text-link" href="/about/">About {{ site.author | escape }} and the journal <span aria-hidden="true">→</span></a>
</section>
