// Talks list.
import { talkLinks } from '../lib/components.mjs';
import { site, talks } from '../lib/content.mjs';
import { date, e, langAttr, year } from '../lib/helpers.mjs';
import { html } from '../lib/html.mjs';
export function talksPage() {
  const talkCards = talks.map(t => html`<article class="talk-card" data-talk-year="${year(t)}">${t.preview ? `<a class="talk-image" href="talks/${t.slug}.html" tabindex="-1" aria-hidden="true"><img src="${e(t.preview)}" alt="" loading="lazy" width="900" height="540"></a>` : ''}<span class="eyebrow">${date(t.date)}${t.language ? ` · ${e(t.language)}` : ''}</span>
      <h2${langAttr(t)}>
        <a href="talks/${t.slug}.html">${e(t.title)}</a>
    </h2>
    <p>${e(t.event || t.summary || '')}${t.location ? ' · ' + e(t.location) : ''}</p>
    <div class="paper-actions">
      <a href="talks/${t.slug}.html">Talk details</a>${talkLinks(t)}</div>
    </article>`).join('');
  const page = html`<div class="wrap">
      <header class="page-head">
        <span class="eyebrow">Talks &amp; lectures</span>
        <h1>Talks <em>and lectures</em>
        </h1>
        <p class="lede">Invited talks and lectures on recommender systems, personalization, evaluation and responsible AI.</p>${site.talks?.speakerProfile ? html`<p class="speaker-note">I am an ACM Distinguished Speaker. Organisers can request one of my lectures through ACM.</p>
    <div class="buttons">
      <a class="button secondary" href="${e(site.talks.speakerProfile)}">ACM Distinguished Speaker profile</a>
    </div>` : ''}</header>
      <div class="talk-filters" data-talk-controls hidden>
        <label for="talk-year">Browse by year</label>
        <select id="talk-year">
          <option value="">All years</option>${[...new Set(talks.map(year))].map(y => `<option>${y}</option>`).join('')}</select>
        <span id="talk-count" class="caption" role="status" style="margin-left:15px">${talks.length} talks</span>
      </div>
      <div class="talk-grid">${talkCards}</div>
    </div>`;
  return page;
}
