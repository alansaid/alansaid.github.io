// One page per talk.
import { talkLinks, talkReferences } from '../lib/components.mjs';
import { date, e, langAttr, year } from '../lib/helpers.mjs';
import { html } from '../lib/html.mjs';
export function talkPage(t) {
  const content = html`<div class="wrap">
      <header class="detail-head">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="../talks.html">Talks</a>
          <span aria-hidden="true">/</span>
          <span>${year(t)}</span>
        </nav>
        <span class="eyebrow">${e(t.event || 'Talk')} · ${date(t.date)}</span>
        <h1${langAttr(t)}>${e(t.title)}</h1>
        <p class="venue">${e(t.summary || t.location || '')}</p>
        <div class="paper-actions">${talkLinks(t, '../')}</div>
      </header>
      <div class="detail-body">
        <div>${t.abstract ? `<h2>About the talk</h2><p class="abstract"${langAttr(t)}>${e(t.abstract)}</p>` : `<p>${e(t.summary || t.title)}</p>`}${talkReferences(t)}${t.preview ? `<figure class="detail-preview"><img src="../${e(t.preview)}" alt="Presentation title slide: ${e(t.title)}" width="900" height="540"></figure>` : ''}</div>
        <aside class="detail-aside">
          <dl>
            <dt>Date</dt>
            <dd>${date(t.date)}</dd>${t.event ? `<dt>Event</dt><dd>${e(t.event)}</dd>` : ''}${t.location ? `<dt>Location</dt><dd>${e(t.location)}</dd>` : ''}${t.language ? `<dt>Language</dt><dd>${e(t.language)}</dd>` : ''}${t.address?.country ? `<dt>Country</dt><dd>${e(t.address.country)}</dd>` : ''}</dl>
        </aside>
      </div>
    </div>`;
  return content;
}
