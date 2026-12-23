// Pieces shared by several pages: paper links, related-paper rows, homepage updates, Scholar tags, talk links.
import { papers, talks, usablePress } from './content.mjs';
import { SITE, authorName, authors, bibField, capFirst, date, doiOf, e, isoDay, isoPartial, jsonLD, kind, listNames, localFile, pageURL, paperDate, plain, safeURL, shortVenue, venueYear } from './helpers.mjs';
export function paperActions(p, base = '', buttons = false) {
  const links = [];
  const cls = buttons ? ' class="button secondary"' : '';
  if (p.doi) links.push(`<a${cls} href="https://doi.org/${e(p.doi)}">Publisher</a>`);
  if (p.url_pdf) links.push(`<a${cls} href="${safeURL(p.url_pdf)}">Paper PDF</a>`);
  for (const l of p.links || []) {
    if (l.url && /^https?:/.test(l.url)) links.push(`<a${cls} href="${e(l.url)}">${e(capFirst(l.name || 'Related resource'))}</a>`);
    else if (l.url && /^[\w.-]+\.pdf$/i.test(l.url)) links.push(`<a${cls} href="${localFile(p, l.url, base)}">${e(l.name ? l.name[0].toUpperCase() + l.name.slice(1) : 'PDF')} (PDF)</a>`);
  }
  if (p.url_poster && /^[\w.-]+\.pdf$/i.test(p.url_poster)) links.push(`<a${cls} href="${localFile(p, p.url_poster, base)}">Poster (PDF)</a>`);
  for (const [key, label] of [['url_code', 'Code'], ['url_dataset', 'Dataset'], ['url_project', 'Project'], ['url_video', 'Video']]) if (p[key]) links.push(`<a${cls} href="${safeURL(p[key])}">${label}</a>`);
  if (p.bibtex) links.push(`<button type="button" class="${buttons ? 'button secondary' : 'plain-button'}" data-cite="${e(p.slug)}" data-cite-src="${base}citations/${e(p.slug)}.bib">Cite</button><noscript><a href="${base}citations/${e(p.slug)}.bib">BibTeX</a></noscript>`);
  return links.join('');
}
// The "links" list in a talk.json: each entry has a url, and either a paper (folder name in content/papers) or a title.
// "authors" and "source" describe links that aren't papers.
export function talkReferences(t) {
  if (!t.links?.length) return '';
  const items = t.links.map(l => {
    const p = l.paper && papers.find(x => x.slug === l.paper);
    const eyebrow = e(p ? venueYear(p) : l.source || '');
    const byline = p ? authors(p) : e(l.authors || '');
    return `<div class="related-item">${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}<a href="${safeURL(l.url)}">${e(l.title || p.title)}</a>${byline ? `<p class="related-authors">${byline}</p>` : ''}</div>`;
  }).join('');
  return `<h2 class="talk-links-head">Links</h2><div class="talk-links">${items}</div>`;
}
export function related(p, note, base = '') {
  if (!p) return '';
  return `<div class="related-item"><span class="eyebrow">${e(venueYear(p))}</span><a href="${base}papers/${p.slug}.html">${e(p.title)}</a><p class="related-authors">${authors(p)}</p>${note ? `<p>${e(note)}</p>` : ''}</div>`;
}
// Recent updates on the homepage are automatic: the newest paper, talk and highlighted press item ("selected": "true"
// in content/press.json), unless a press entry has "homepage": "true", which pins it instead. Add "note" to a paper.json, talk.json or press entry to choose the line shown under it.
// A paper dated in the future (not yet published) counts from its "accepted" date in paper.json and is shown as "Accepted".
export function recentUpdates() {
  const soon = Date.now() + 864e5;
  const notFuture = x => (Date.parse(x.date) || 0) <= soon;
  const paperWhen = p => notFuture(p) ? p.date : (p.accepted && notFuture({ date: p.accepted }) ? p.accepted : null);
  const paper = papers.filter(paperWhen).sort((a, b) => paperWhen(b).localeCompare(paperWhen(a)))[0], talk = talks.find(notFuture);
  const press = usablePress.find(p => p.homepage && notFuture(p)) || usablePress.filter(p => p.selected && notFuture(p)).sort((a, b) => Date.parse(b.date) - Date.parse(a.date))[0];
  const items = [];
  if (paper) { const others = paper.authors.filter(a => a !== 'alan').map(authorName); const accepted = !notFuture(paper); items.push({ date: paperWhen(paper), shown: paperDate(paperWhen(paper)), label: `${accepted ? 'Accepted' : kind(paper)} · ${shortVenue(paper)}`, title: paper.title, href: `papers/${paper.slug}.html`, text: paper.note || (others.length ? `With ${listNames(others)}.` : plain(paper.publication)) }); }
  if (talk) items.push({ date: talk.date, label: `Talk${talk.location ? ' · ' + talk.location : ''}`, title: talk.title, href: `talks/${talk.slug}.html`, text: talk.note || talk.summary || '' });
  if (press) items.push({ date: press.date, label: 'In the media', title: press.title, href: press.link, text: [press.outlet, press.note].filter(Boolean).join(' · ') });
  return items.sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).map(i => `<article class="update"><time datetime="${isoDay(i.date)}">${i.shown || date(isoDay(i.date))}</time><div><span class="eyebrow">${e(i.label)}</span><h3><a href="${e(i.href)}">${e(i.title)}</a></h3><p>${e(i.text)}</p></div></article>`).join('');
}

export function scholarMeta(p) {
  const m = (name, value) => value ? `<meta name="citation_${name}" content="${e(value)}">` : '';
  const type = (p.publication_types || [])[0];
  const venue = plain(p.publication);
  const d = isoPartial(p.date).replaceAll('-', '/');
  const pages = bibField(p, 'pages').split(/\s*[-–]+\s*/);
  const pdf = (p.links || []).find(l => /^[\w.-]+\.pdf$/i.test(l.url || ''));
  const doi = doiOf(p);
  const tags = [
    m('title', plain(p.title)),
    ...(p.authors || []).map(a => m('author', authorName(a))),
    m('publication_date', d),
    type === 'article-journal' ? m('journal_title', venue || bibField(p, 'journal')) : '',
    type === 'paper-conference' || type === 'paper' ? m('conference_title', venue || bibField(p, 'booktitle')) : '',
    type === 'chapter' ? m('inbook_title', venue || bibField(p, 'booktitle')) : '',
    m('volume', bibField(p, 'volume')), m('issue', bibField(p, 'number')),
    pages[0] && pages[1] ? m('firstpage', pages[0]) + m('lastpage', pages[1]) : '',
    m('publisher', bibField(p, 'publisher')), m('isbn', bibField(p, 'isbn')), m('issn', bibField(p, 'issn')),
    m('doi', doi),
    pdf ? m('pdf_url', SITE + localFile(p, pdf.url)) : '',
    m('abstract_html_url', pageURL(`papers/${p.slug}.html`))
  ].join('');
  const article = {
    '@context': 'https://schema.org', '@type': 'ScholarlyArticle', headline: plain(p.title).slice(0, 110), name: plain(p.title),
    author: (p.authors || []).map(a => a === 'alan' ? { '@type': 'Person', name: 'Alan Said', url: SITE } : { '@type': 'Person', name: a }),
    datePublished: isoPartial(p.date), url: pageURL(`papers/${p.slug}.html`),
    ...(p.abstract ? { abstract: plain(p.abstract) } : {}),
    ...(venue ? { isPartOf: { '@type': type === 'article-journal' ? 'Periodical' : 'CreativeWork', name: venue } } : {}),
    ...(doi ? { sameAs: `https://doi.org/${doi}`, identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: doi } } : {})
  };
  return tags + jsonLD(article);
}

export function talkLinks(t, base = '') {
  const links = [];
  for (const [key,label] of [['url_slides', 'Slides'], ['url_video', 'Recording'], ['url_pdf', 'Paper PDF']]) if (t[key]) links.push(`<a href="${e(/^https?:/.test(t[key]) ? t[key] : base + t[key])}">${label}</a>`);
  return links.join('');
}
