// Community service page (data in content/service.json).
import { serviceData } from '../lib/content.mjs';
import { e } from '../lib/helpers.mjs';
import { html } from '../lib/html.mjs';
export function servicePage() {
  const sv = serviceData;
  const svcItem = (title, url, text, time) => `<div class="service-item"><div><strong>${url ? `<a href="${e(url)}">${e(title)}</a>` : e(title)}</strong>${text ? `<p>${e(text)}</p>` : ''}</div>${time || ''}</div>`;
  const ul = (items, cls = '') => `<ul${cls ? ` class="${cls}"` : ''}>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const service = html`<div class="wrap">
      <header class="page-head">
        <span class="eyebrow">Community service</span>
        <h1>Community <em>service</em>
        </h1>
        <p class="lede">Conference leadership, editorial work, research meetings and peer review in recommender systems and personalization.</p>
      </header>
      <div class="service-layout">
        <nav class="side-nav" aria-label="Service sections">
          <a href="#leadership">Leadership</a>
          <a href="#editorial">Editorial work</a>
          <a href="#meetings">Research meetings</a>
          <a href="#review">Peer review</a>
        </nav>
        <div>`
    + html`<section class="service-section" id="leadership">
        <h2>Leadership &amp; conferences</h2>${sv.leadership.map(x => svcItem(x.title, x.url, x.role, `<time>${e(x.years)}</time>`)).join('')}<details>
          <summary>Earlier conference roles</summary>${ul(sv.earlierRoles.map(e))}<h3>Earlier committee roles</h3>${ul(sv.earlierCommittees.map(e))}</details>
      </section>`
    + html`<section class="service-section" id="editorial">
        <h2>Editorial work</h2>${sv.editorial.map(x => svcItem(x.title, x.url, x.role, '')).join('')}<h3>Guest editing</h3>${ul(sv.guestEditing.map(x => `${e(x.journal)} · <em>${e(x.title)}</em>${x.call ? ` · <a href="${e(x.call)}">Call for papers</a>` : ''}`))}<details>
          <summary>Journal reviewing</summary>${ul(sv.journalReviewing.map(x => x.url ? `<a href="${e(x.url)}">${e(x.name)}</a>` : e(x.name)), 'columns')}</details>
      </section>`
    + html`<section class="service-section" id="meetings">
        <h2>Workshops &amp; research meetings</h2>${sv.meetings.map(x => svcItem(x.title, x.editions.at(-1).url, x.description, `<time class="edition-years">${x.editions.map(ed => `<a href="${e(ed.url)}" aria-label="${e(x.title)} ${e(ed.year)}">${e(ed.year)}</a>`).join(', ')}</time>`)).join('')}<details>
          <summary>Earlier workshops and events</summary>${ul(sv.earlierMeetings.map(x => `<a href="${e(x.url)}">${e(x.name)}</a> · ${e(x.description)}`))}</details>
      </section>`
    + html`<section class="service-section" id="review">
        <h2>Peer review</h2>
        <p class="service-intro">${e(sv.review.intro)}</p>
        <details>
          <summary>Programme committees</summary>${ul(sv.review.programmeCommittees.map(e), 'columns')}</details>
        <details>
          <summary>Conference reviewing</summary>${ul(sv.review.conferenceReviewing.map(e), 'columns')}</details>
        <details>
          <summary>Workshop programme committees</summary>${ul(sv.review.workshopCommittees.map(e))}</details>
      </section>`
    + `</div></div></div>`;
  return service;
}
