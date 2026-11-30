// Small shared helpers: escaping, dates, venue labels, author lists and research themes.
import { papers, site } from './content.mjs';
export const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const clean = value => String(value ?? '').replace(/\*|<[^>]*>/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').trim();
export const safeURL = value => /^(https?:|mailto:)/.test(String(value)) ? e(value) : '';
export const SITE = 'https://alansaid.com/';
export const pageURL = file => SITE + (file === 'index.html' ? '' : file);
export const plain = value => clean(value).replace(/\\(?:emph|textit|textbf|textsc)\{([^}]*)\}/g, '$1').replace(/([a-z])--([a-z])/gi, '$1–$2').replace(/\s+/g, ' ').trim();
export const summarize = (value, max = 160) => {
  const text = plain(value);
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–—-]+$/, '') + '…';
};
export const authorName = a => a === 'alan' ? 'Alan Said' : a;
export const jsonLD = obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
export const bibField = (p, name) => {
  const m = String(p.bibtex || '').match(new RegExp(`^\\s*${name}\\s*=\\s*[{"](.*?)[}"]\\s*,?\\s*$`, 'mi'));
  return m ? m[1].replace(/[{}]/g, '').trim() : '';
};
export const doiOf = p => p.doi || bibField(p, 'doi');
// Files that the old Hugo site hosted next to a paper; they live in papers/files/<slug>/.
export const localFile = (p, file, base = '') => `${base}papers/files/${encodeURIComponent(p.slug)}/${encodeURIComponent(file)}`;
export const profiles = ['https://scholar.google.se/citations?user=j4cTzn0AAAAJ', 'https://orcid.org/0000-0002-2929-0529', 'https://dblp.uni-trier.de/pid/71/7413.html', 'https://github.com/alansaid', 'https://www.linkedin.com/in/alansaid', 'https://bsky.app/profile/alansaid.com', 'https://www.gu.se/en/about/find-staff/alansaid', 'https://speakers.acm.org/speakers/said_21322', 'https://recsys.social/@alansaid', 'https://dl.acm.org/profile/81413593442', 'https://www.scopus.com/authid/detail.uri?authorId=27868044600', 'https://www.webofscience.com/wos/author/rid/AAC-4905-2019'];
export const person = { '@type': 'Person', name: 'Alan Said', url: SITE, image: SITE + 'assets/alan-said.webp', jobTitle: 'Professor of Computer Science', affiliation: { '@type': 'CollegeOrUniversity', name: 'University of Gothenburg', url: 'https://www.gu.se/en' }, sameAs: profiles, knowsAbout: ['Recommender systems', 'Personalization', 'Evaluation and reproducibility', 'Human-centered AI', 'Sustainable AI'] };
export const date = value => new Date(String(value).slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const year = p => String(p.date).slice(0, 4);
// Many records only know the year (stored as YYYY-01-01) or the month (YYYY-MM-01); show only what is known.
export const datePrecision = d => { const s = String(d).slice(0, 10); return s.slice(5) === '01-01' ? 'year' : s.slice(8) === '01' ? 'month' : 'day'; };
export const paperDate = d => { const s = String(d).slice(0, 10), pr = datePrecision(s); return pr === 'year' ? s.slice(0, 4) : pr === 'month' ? new Date(s + 'T12:00:00Z').toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' }) : date(s); };
export const isoPartial = d => { const s = String(d).slice(0, 10), pr = datePrecision(s); return pr === 'year' ? s.slice(0, 4) : pr === 'month' ? s.slice(0, 7) : s; };
export const bySlug = slug => papers.find(p => p.slug === slug);
export const shortVenue = p => {
  const title = clean(p.publication_short || p.publication);
  if (/Transactions on Recommender/i.test(title)) return 'ACM TORS';
  if (/Transactions on Interactive/i.test(title)) return 'ACM TIIS';
  if (/Recommender Systems/i.test(title) && /Proceedings|Conference/i.test(title)) return 'ACM RecSys';
  if (/User Modeling, Adaptation and Personalization/i.test(title) && /Proceedings|Conference/i.test(title)) return 'ACM UMAP';
  return title;
};
// "ACM RecSys · 2024", but "UMAP 2026" alone when the venue name already carries the year.
export const venueYear = p => shortVenue(p).includes(year(p)) ? shortVenue(p) : `${shortVenue(p)} · ${year(p)}`;
export const capFirst = t => String(t).charAt(0).toUpperCase() + String(t).slice(1);
export const kind = p => ({ 'paper-conference': 'Conference', 'article-journal': 'Journal article', 'chapter': 'Book chapter', 'book': 'Book', 'Edited Volume': 'Edited volume', 'thesis': 'Thesis', 'manuscript': 'Manuscript', 'paper': 'Paper' }[(p.publication_types || [])[0]] || 'Publication');
export const authors = p => (p.authors || []).map(a => a === 'alan' || a === 'Alan Said' ? '<strong>Alan Said</strong>' : e(a)).join(', ');
export const themes = site.themes;
export function topics(p) {
  const text = (p.title + ' ' + p.abstract).toLowerCase();
  const result = [];
  if (/evaluat|reproduc|replicat|benchmark|sampling|metric|experimental|framework|default/.test(text)) result.push('evaluation');
  if (/preferenc|trust|user study|user studies|explanat|music|listening|interaction|human|wellbeing|well-being|health|people/.test(text)) result.push('people');
  if (/sustainab|carbon|energy|environmental|fairness|responsib|accountab|social good|societal|green ai|emission/.test(text)) result.push('sustainability');
  return result;
}
export const isoDay = value => { const d = new Date(Date.parse(value)); return /^\d{4}-\d{2}-\d{2}/.test(String(value)) ? String(value).slice(0, 10) : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const listNames = names => names.length <= 1 ? names.join('') : names.length <= 3 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : `${names.slice(0, 2).join(', ')} and others`;
export const langCodes = { English: 'en', Swedish: 'sv', German: 'de', Danish: 'da', Norwegian: 'no', Spanish: 'es', French: 'fr', Italian: 'it', Portuguese: 'pt' };
export const langAttr = t => t.language && t.language !== 'English' && langCodes[t.language] ? ` lang="${langCodes[t.language]}"` : '';
