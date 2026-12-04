---
layout: default
description: Thoughts, stories, reflections and words collected along the way.
---

<section class="hero container section-space" id="home" aria-labelledby="home-title">
  <div class="hero__copy">
    <p class="eyebrow">A personal literary journal</p>
    <h1 id="home-title">Still<br>Becoming</h1>
    <p class="hero__byline">A personal literary journal by Abdul Majid.</p>
    <p class="hero__tagline">Thoughts, stories, reflections and words collected along the way.</p>
    <a class="button" href="#journal">Explore the journal <span aria-hidden="true">↓</span></a>
  </div>
  <aside class="hero__note" aria-label="About this journal">
    <span class="hero__note-mark" aria-hidden="true">S.B.</span>
    <p>A quiet place for writing, reading, and noticing.</p>
    <span class="hero__note-rule" aria-hidden="true"></span>
    <span class="meta">Words by Abdul Majid</span>
  </aside>
</section>

<section class="featured-section section-space" id="featured-writing" aria-labelledby="featured-title">
  <div class="container">
    {% include section-heading.html id="featured-title" kicker="A place for the work" title="Featured writing" description="A featured piece will live here when the journal has original writing to share." %}
    <article class="featured-piece">
      <div class="featured-piece__index" aria-hidden="true">01</div>
      <div class="featured-piece__body">
        <p class="eyebrow">Demonstration placeholder</p>
        <h3>Featured writing will appear here</h3>
        <p>This space is reserved for an author-approved essay, story, or reflection. No personal writing has been supplied yet.</p>
        <a class="text-link" href="#journal">See the journal <span aria-hidden="true">→</span></a>
      </div>
      <div class="featured-piece__aside" aria-hidden="true">
        <span>STILL</span>
        <span>BECOMING</span>
      </div>
    </article>
  </div>
</section>

<section class="section-space container" id="journal" aria-labelledby="journal-title">
  {% include section-heading.html id="journal-title" kicker="From the journal" title="Recent entries" description="Demonstration previews only. Dated journal entries will appear here after they are written and published." %}
  <div class="card-grid card-grid--two">
    {% include preview-card.html kicker="Demonstration entry" title="Journal entry preview" description="A placeholder for a future dated entry. Replace this with Abdul Majid's own writing." %}
    {% include preview-card.html kicker="Demonstration entry" title="Another entry preview" description="A second placeholder, included to show how recent writing may be presented." %}
  </div>
</section>

<section class="words-section section-space" id="my-own-words" aria-labelledby="words-title">
  <div class="container words-section__inner">
    <div>
      {% include section-heading.html id="words-title" kicker="Original writing" title="My Own Words" description="A dedicated home for Abdul Majid's original thoughts, short writing, and reflections." %}
    </div>
    <div class="words-placeholder">
      <p class="eyebrow">Demonstration placeholder</p>
      <p class="words-placeholder__text">An author-approved excerpt will be added here.</p>
      <p class="meta">Original work will be clearly attributed to Abdul Majid.</p>
    </div>
  </div>
</section>

<section class="section-space container" id="urdu-poetry" aria-labelledby="urdu-title">
  {% include section-heading.html id="urdu-title" kicker="اردو" title="Urdu &amp; Poetry" description="A dedicated space for Urdu writing, presented right-to-left with Nastaliq typography." %}
  <div class="urdu-panel" lang="ur" dir="rtl">
    <p class="eyebrow urdu-panel__label">نمونہ متن</p>
    <p class="urdu-panel__text">یہاں اپنی اردو تحریر شامل کریں۔</p>
    <p class="urdu-panel__note">یہ صرف ایک نمونہ ہے</p>
  </div>
</section>

<section class="quote-section section-space" id="quotes" aria-labelledby="quotes-title">
  <div class="container quote-section__inner">
    {% include section-heading.html id="quotes-title" kicker="Reading notes" title="Selected quotes" description="A demonstration quotation with its source included; future quotations should be checked and attributed before publication." %}
    <figure class="quote-card">
      <blockquote>
        <p>“We know what we are, but know not what we may be.”</p>
      </blockquote>
      <figcaption>— William Shakespeare, <cite>Hamlet</cite>, Act 4, Scene 5 <span class="quote-card__label">Demonstration quotation</span></figcaption>
    </figure>
  </div>
</section>

<section class="section-space container" id="bookshelf" aria-labelledby="bookshelf-title">
  {% include section-heading.html id="bookshelf-title" kicker="On the reading table" title="Bookshelf" description="A place for reading notes, reviews, and recommendations, added as Abdul Majid shares them." %}
  <div class="card-grid">
    {% include preview-card.html kicker="Demonstration placeholder" title="Book notes" description="Book titles, notes, and reviews will be added by the author. No recommendations have been supplied yet." %}
  </div>
</section>

<section class="photo-section section-space" id="photography" aria-labelledby="photography-title">
  <div class="container photo-section__inner">
    <div class="photo-section__copy">
      {% include section-heading.html id="photography-title" kicker="Through the lens" title="Photography" description="A future gallery for Abdul Majid's original photographs, with captions and image credits where needed." %}
      <p class="eyebrow">Demonstration placeholder</p>
      <p>Original photographs will be added here. This artwork is a visual placeholder, not a photograph.</p>
    </div>
    <div class="photo-art" role="img" aria-label="Abstract illustration placeholder for the future photography gallery">
      <span class="photo-art__sun" aria-hidden="true"></span>
      <span class="photo-art__ridge photo-art__ridge--back" aria-hidden="true"></span>
      <span class="photo-art__ridge photo-art__ridge--front" aria-hidden="true"></span>
      <span class="photo-art__caption" aria-hidden="true">IMAGE PLACEHOLDER</span>
    </div>
  </div>
</section>

<section class="section-space container" id="about" aria-labelledby="about-title">
  <div class="about-note">
    <div>
      {% include section-heading.html id="about-title" kicker="The author" title="About Majid" description="This journal is written and curated by Abdul Majid." %}
    </div>
    <p class="about-note__placeholder">A personal introduction will be added by the author. No biography or personal history has been assumed.</p>
  </div>
</section>
