// sitemap.xml, robots.txt and the RSS feed.
import { papers, talks } from './content.mjs';
import { SITE, authorName, kind, pageURL, plain, summarize } from './helpers.mjs';
export function writeFeeds(write, sitemapFiles) {
const xml = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapFiles.map(f => `  <url><loc>${xml(pageURL(f))}</loc></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
const rfc822 = value => new Date(String(value).length <= 10 ? String(value) + 'T12:00:00Z' : value).toUTCString();
const feedItems = [
  ...papers.map(p => ({ title: plain(p.title), link: pageURL(`papers/${p.slug}.html`), date: p.date, category: kind(p), text: [(p.authors || []).map(authorName).join(', '), plain(p.publication)].filter(Boolean).join('. ') + (p.abstract ? '. ' + summarize(p.abstract, 500) : '') })),
  ...talks.map(t => ({ title: plain(t.title), link: pageURL(`talks/${t.slug}.html`), date: t.date, category: 'Talk', text: [plain(t.summary || t.event), t.abstract ? summarize(t.abstract, 500) : ''].filter(Boolean).join('. ') }))
].filter(i => Date.parse(i.date) <= Date.now() + 864e5).sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 40);
write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n<channel>\n<title>Alan Said: new papers and talks</title>\n<link>${SITE}</link>\n<atom:link href="${SITE}feed.xml" rel="self" type="application/rss+xml"/>\n<description>New papers and talks by Alan Said on recommender systems, personalization, evaluation and sustainability.</description>\n<language>en</language>\n<lastBuildDate>${rfc822(feedItems[0].date)}</lastBuildDate>\n${feedItems.map(i => `<item><title>${xml(i.title)}</title><link>${xml(i.link)}</link><guid isPermaLink="true">${xml(i.link)}</guid><pubDate>${rfc822(i.date)}</pubDate><category>${xml(i.category)}</category><description>${xml(i.text)}</description></item>`).join('\n')}\n</channel>\n</rss>\n`);
}
