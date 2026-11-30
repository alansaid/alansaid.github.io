// Press & media page (data in content/press.json).
import { site, usablePress } from '../lib/content.mjs';
import { bySlug, e, safeURL } from '../lib/helpers.mjs';
import { html } from '../lib/html.mjs';
export function mediaPage() {
  const pressRows = usablePress.slice().sort((a, b) => (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0));
  // Republished copies of the same article share a "syndication_group" in content/press.json. The entry marked
  // "syndication_lead": "true" is listed; the others appear under it as "also published by", sorted by outlet.
  const pressGroupLead = group => { const members = pressRows.filter(p => p.syndication_group === group); return members.find(p => p.syndication_lead) || members.at(-1); };
  // Opinion pieces ("category": "opinion") are articles Alan wrote, and commentary ("category": "commentary") is where he
  // comments as an expert on other news; each gets its own section. Everything else is coverage of his research, grouped by
  // "topic", in the order of media.topics in content/site.json; coverage without a known topic is listed last.
  const opinionRows = pressRows.filter(p => p.category === 'opinion');
  const commentaryRows = pressRows.filter(p => p.category === 'commentary');
  const coverageRows = pressRows.filter(p => p.category !== 'opinion' && p.category !== 'commentary');
  const isListed = p => !p.syndication_group || pressGroupLead(p.syndication_group) === p;
  const topics = site.media?.topics || [];
  const topicGroups = [...topics.map(t => ({ ...t, rows: coverageRows.filter(p => p.topic === t.id) })),
    { id: 'other', title: 'Other coverage', rows: coverageRows.filter(p => !topics.some(t => t.id === p.topic)) }]
    .map(t => ({ ...t, listed: t.rows.filter(isListed) })).filter(t => t.listed.length);
  const pressListRows = coverageRows.filter(isListed);
  // One row in a press list; level is the heading level for the title, so headings nest correctly in each section.
  const pressItem = (p, level, others = []) => html`<article class="press-item"${others ? ` data-press-search="${e([p, ...others].map(x => [x.title, x.outlet, x.language].join(' ')).join(' '))}"` : ''}>
      <div class="outlet">${e(p.outlet)}<time>${e(p.date)}</time>
      </div>
      <div>
        <h${level} class="press-title">
          <a href="${safeURL(p.link)}">${e(p.title)}</a>
        </h${level}>${others?.length ? `<details class="press-group"><summary>${p.syndication_note ? `${e(p.syndication_note)} · ` : ''}Also published by ${others.length} other ${others.length === 1 ? 'outlet' : 'outlets'}</summary><ul>${others.map(o => `<li><a href="${safeURL(o.link)}">${e(o.outlet)}</a>${o.title !== p.title ? ` <span class="caption">· ${e(o.title)}</span>` : ''}</li>`).join('')}</ul></details>` : ''}</div>
      <span class="language">${e(p.language)}</span>
    </article>`;
  const pressCopies = lead => lead.syndication_group ? pressRows.filter(p => p.syndication_group === lead.syndication_group && p !== lead).sort((a, b) => a.outlet.localeCompare(b.outlet, 'en', { sensitivity: 'base' })) : [];
  // Highlights at the top of the media page: every entry in content/press.json with "selected": "true", newest first.
  const pressHighlights = pressRows.filter(p => p.selected);
  const press = html`<div class="wrap">
      <header class="page-head">
        <span class="eyebrow">Press &amp; media</span>
        <h1>Press <em>and media</em>
        </h1>
        <p class="lede">Coverage and commentary on music preferences, responsible AI, recommendation and research integrity.</p>
      </header>
      <div class="press-intro">
        <div>${site.media?.comment ? `<p class="press-comment">${e(site.media.comment)}</p>` : ''}<p>For interviews, background on a story, or an event biography and photograph, you can reach me directly.</p>
        </div>
        <div class="buttons">
          <a class="button" href="contact.html">Media enquiries</a>
          <a class="text-link" href="about.html#short-bio">Bio &amp; portrait</a>
        </div>
      </div>${pressHighlights.length ? html`<section class="press-highlights" aria-labelledby="press-highlights-heading">
      <h2 id="press-highlights-heading">Highlights</h2>
      <div class="highlight-grid">${pressHighlights.map(p => `<article class="highlight-card"><span class="eyebrow">${e(p.outlet)}</span><h3><a href="${safeURL(p.link)}">${e(p.title)}</a></h3><p class="caption">${e(p.date)}${p.language && p.language !== 'English' ? ` · ${e(p.language)}` : ''}${p.icon === 'audio' ? ' · Radio' : p.icon === 'video' ? ' · Video' : ''}</p></article>`).join('')}</div>
    </section>` : ''}${opinionRows.length ? html`<section class="press-opinion" aria-labelledby="press-opinion-heading">
      <h2 id="press-opinion-heading">Opinion articles</h2>
      <p class="caption opinion-intro">Articles I have written or co-written.</p>
      <div class="press-list compact">${opinionRows.map(p => pressItem(p, 3, null)).join('')}</div>
    </section>` : ''}${commentaryRows.length ? html`<section class="press-opinion" aria-labelledby="press-commentary-heading">
      <h2 id="press-commentary-heading">Commentary</h2>
      <p class="caption opinion-intro">Where journalists asked me to comment as an expert.</p>
      <div class="press-list compact">${commentaryRows.map(p => pressItem(p, 3, null)).join('')}</div>
    </section>` : ''}<h2 class="press-all-heading">Coverage</h2>
      <p class="caption opinion-intro">Reporting on my research, grouped by topic.</p>
      <noscript>
        <p class="noscript-note">All media entries are shown below. JavaScript adds keyword search.</p>
      </noscript>
      <div class="field" data-press-controls hidden style="max-width:630px;margin-bottom:25px">
        <label for="press-search">Search the coverage</label>
        <input type="search" id="press-search" placeholder="Search outlet, title or language…">
      </div>
      <p id="press-count" class="caption" role="status" style="margin-bottom:20px">${pressListRows.length} stories · ${coverageRows.length} articles in total, with republished copies grouped</p>
      <div class="press-list">${topicGroups.map(t => { const paper = t.paper ? bySlug(t.paper) : null; return html`<section class="press-topic" data-press-topic aria-labelledby="press-topic-${e(t.id)}">
        <h3 id="press-topic-${e(t.id)}">${e(t.title)}</h3>
        <p class="caption">${t.listed.length} ${t.listed.length === 1 ? 'story' : 'stories'}${paper ? ` · Based on <a href="papers/${e(paper.slug)}.html">${e(paper.title)}</a>` : ''}</p>${t.listed.map(p => pressItem(p, 4, pressCopies(p))).join('')}</section>`; }).join('')}<div class="no-results" id="press-empty" hidden>
          <h2>No matching coverage.</h2>
          <p>Try a different title, outlet or language.</p>
        </div>
      </div>
    </div>`;
  return press;
}
