// Publications list with search and filters.
import { paperActions } from '../lib/components.mjs';
import { papers } from '../lib/content.mjs';
import { authors, clean, e, kind, themes, topics, year } from '../lib/helpers.mjs';
import { html } from '../lib/html.mjs';
export function papersPage() {
  const years = [...new Set(papers.map(year))];
  const types = [...new Set(papers.map(kind))];
  let lastYear = '';
  const archiveRows = papers.map(p => {
    let heading = '';
    if (year(p) !== lastYear) { lastYear = year(p); heading = `<h2 class="year-heading" data-year-heading="${lastYear}">${lastYear}</h2>`; }
  return html`${heading}<article class="publication-row" data-publication data-year="${year(p)}" data-kind="${e(kind(p))}" data-topics="${topics(p).join(' ')}">
        <div class="publication-kind">${kind(p)}</div>
        <div>
          <h3>
            <a href="papers/${p.slug}.html">${e(p.title)}</a>
        </h3>
        <p class="authors">${authors(p)}</p>
        <p class="venue">${e(clean(p.publication))}</p>
        <div class="paper-actions">
          <a href="papers/${p.slug}.html">Details</a>${paperActions(p)}</div>
      </div>
      </article>`;
  }).join('');
  const archive = html`<div class="wrap archive-wrap">
      <header class="page-head">
        <span class="eyebrow">Publications · ${years.at(-1)}–${years[0]}</span>
        <h1>Publications</h1>
        <p class="lede">Publications on recommender systems, personalization, evaluation and related topics.</p>
        <a class="text-link" href="https://scholar.google.se/citations?user=j4cTzn0AAAAJ">Also on Google Scholar</a>
      </header>
      <noscript>
        <p class="noscript-note">The full publication list is available below. Enable JavaScript to search and filter it.</p>
      </noscript>
      <div class="archive-toolbar" data-filter-controls hidden>
        <div class="search-row">
          <div class="field">
            <label for="publication-search">Find a publication</label>
            <input id="publication-search" type="search" data-abstracts="papers/abstracts.json" placeholder="Search title, author, venue or keyword…" autocomplete="off">
          </div>
          <div class="field">
            <label for="publication-year">Year</label>
            <select id="publication-year">
              <option value="">All years</option>${years.map(y => `<option>${y}</option>`).join('')}</select>
          </div>
          <div class="field">
            <label for="publication-kind">Publication type</label>
            <select id="publication-kind">
              <option value="">All types</option>${types.map(t => `<option>${t}</option>`).join('')}</select>
          </div>
        </div>
        <div class="filter-topics" role="group" aria-label="Filter by research theme">
          <button type="button" class="chip" data-topic="" aria-pressed="true">All research</button>${themes.map(t => `<button type="button" class="chip" data-topic="${t.id}" aria-pressed="false">${e(t.label)}</button>`).join('')}</div>
      </div>
      <div class="archive-summary">
        <span id="publication-count" role="status" aria-live="polite">${papers.length} publications</span>
        <button type="button" class="plain-button" id="reset-filters" hidden>Reset filters</button>
      </div>
      <div id="publication-list">${archiveRows}</div>
      <div class="no-results" id="no-results" hidden>
        <h2>No publications found.</h2>
        <p>Try another keyword, year or research theme.</p>
        <button type="button" class="button secondary" data-reset-filters>Show all publications</button>
      </div>
      <a class="back-to-top" href="#main">Back to top</a>
    </div>`;
  return archive;
}
