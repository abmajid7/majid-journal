---
layout: default
title: Search
permalink: /search/
description: Search journal entries, thoughts, quotations, Urdu poetry, books, and photography.
---

<section class="section-space container search-page" aria-labelledby="page-title">
  <header class="article-header reading-column">
    <p class="eyebrow">Across the journal</p>
    <h1 class="article-title" id="page-title">Search</h1>
    <p class="article-content">Find writing, quotations, poetry, books and photographs.</p>
  </header>
  <form class="search-form reading-column" role="search" data-search-form>
    <label for="site-search">Search in English or Urdu</label>
    <div class="search-form__controls">
      <input id="site-search" name="q" type="search" autocomplete="off" dir="auto" required>
      <button class="button" type="submit">Search</button>
    </div>
  </form>
  <p class="search-status reading-column" aria-live="polite" data-search-status>Enter a word or phrase to begin.</p>
  <ol class="search-results reading-column" data-search-results></ol>
</section>
